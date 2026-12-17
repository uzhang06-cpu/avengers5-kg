"""复联5知识图谱 · 数据层（PostgreSQL）

生产形态：应用不自己存文件，数据落到独立的 PostgreSQL 实例。
- 读写连接池：DATABASE_URL（应用账号，建表、写埋点、看看板）
- 只读连接池：ANALYST_DATABASE_URL（只读账号，只用于在线 SQL 取数；不配则在线取数关闭）
- 启动时执行 schema.sql（幂等），并按需创建/授权只读账号

对外函数：
  init()                         启动时调用一次：等库就绪、建表、配只读账号、开连接池
  ingest(sid, vid, events, device)  写入一批埋点（一个事务）
  compute_stats(days)            看板用的聚合数据
  run_query(sql, max_rows)       在线只读 SQL（单条，读超时 5 秒，行数封顶）
  sql_enabled()                  是否配置了只读账号
  ping()                         健康检查
"""
from __future__ import annotations

import math
import os
import re
import sys
import time
from collections import Counter, defaultdict
from datetime import date, datetime, timedelta, timezone
from decimal import Decimal
from pathlib import Path
from urllib.parse import unquote, urlparse

import psycopg
from psycopg import sql as psql
from psycopg.rows import tuple_row
from psycopg_pool import ConnectionPool

from query import semicolon_positions

BASE_DIR = Path(__file__).resolve().parent
SCHEMA_FILE = BASE_DIR / "schema.sql"

MAX_BATCH = 40
MAX_DURATION_MS = 6 * 3600 * 1000
EVENT_TYPES = {"node_view", "edge_view", "filter", "filter_reset", "filter_open", "legend_open", "search"}
DURATION_BUCKETS = [
    ("0-10 秒", 0, 10_000),
    ("10-30 秒", 10_000, 30_000),
    ("30-60 秒", 30_000, 60_000),
    ("1-3 分钟", 60_000, 180_000),
    ("3-5 分钟", 180_000, 300_000),
    ("5 分钟以上", 300_000, None),
]
QUERY_TIMEOUT_MS = 5000
QUERY_MAX_ROWS = 1000
QUERY_DEFAULT_ROWS = 500
QUERY_MIN_ROWS = 1

DATABASE_URL = (os.environ.get("DATABASE_URL") or "").strip()
ANALYST_DATABASE_URL = (os.environ.get("ANALYST_DATABASE_URL") or "").strip()
TZ_HOURS = float(os.environ.get("TZ_OFFSET_HOURS") or 8)
TZ = timezone(timedelta(hours=TZ_HOURS))


def _tz_interval() -> str:
    """给 SQL 里 AT TIME ZONE %s::interval 用的固定偏移，例如 +08:00"""
    total_min = int(round(TZ_HOURS * 60))
    sign = "+" if total_min >= 0 else "-"
    total_min = abs(total_min)
    return f"{sign}{total_min // 60:02d}:{total_min % 60:02d}"


TZ_INTERVAL = _tz_interval()

_pool: ConnectionPool | None = None
_analyst_pool: ConnectionPool | None = None


class QueryError(Exception):
    """SQL 本身有问题（语法错、不是只读查询、多语句等），返回给前端 400"""


class QueryDisabled(Exception):
    """没有配置只读账号，在线取数不可用"""


def sql_enabled() -> bool:
    return _analyst_pool is not None


def _options(extra: str = "") -> str:
    base = "-c timezone=UTC"
    return base + (" " + extra if extra else "")


def _make_pool(url: str, max_size: int, extra_options: str = "") -> ConnectionPool:
    return ConnectionPool(
        conninfo=url,
        min_size=1,
        max_size=max_size,
        timeout=10,
        kwargs={"application_name": "a5-kg-analytics", "connect_timeout": 5, "options": _options(extra_options)},
        open=False,
    )


def _parse_url(url: str) -> dict:
    p = urlparse(url)
    if p.scheme not in ("postgres", "postgresql"):
        raise ValueError("连接串必须以 postgresql:// 开头")
    return {
        "user": unquote(p.username or ""),
        "password": unquote(p.password or ""),
        "host": p.hostname or "",
        "port": p.port or 5432,
        "dbname": (p.path or "/").lstrip("/"),
    }


def _redact(url: str) -> str:
    """日志里隐藏连接串里的密码"""
    try:
        info = _parse_url(url)
        return f"{info['user']}@{info['host']}:{info['port']}/{info['dbname']}"
    except Exception:
        return "(invalid url)"


# ---------------------------------------------------------------- 初始化
def _wait_connect(url: str, retries: int, delay: float, log) -> psycopg.Connection:
    last: Exception | None = None
    for i in range(retries):
        try:
            conn = psycopg.connect(url, connect_timeout=5, autocommit=True, options=_options())
            return conn
        except psycopg.OperationalError as exc:
            last = exc
            if i < retries - 1:
                log(f"[db] 等待数据库就绪 ({i + 1}/{retries}) {_redact(url)}: {str(exc).splitlines()[0]}")
                time.sleep(delay)
    raise RuntimeError(f"连不上数据库 {_redact(url)}：{last}")


def _setup_analyst(log) -> None:
    """创建/更新只读账号并授权。需要 DATABASE_URL 对应的账号有 CREATEROLE 权限（Sealos 数据库默认的 postgres 超级用户有）。"""
    if not ANALYST_DATABASE_URL:
        log("[db] 未设置 ANALYST_DATABASE_URL：在线 SQL 取数关闭（看板埋点统计不受影响）")
        return
    role = "?"
    try:
        info = _parse_url(ANALYST_DATABASE_URL)
        role = info["user"] or "?"
        if not info["user"]:
            log("[db] ANALYST_DATABASE_URL 里没有用户名，跳过只读账号配置")
            return
        with _wait_connect(DATABASE_URL, 1, 0, log) as conn:
            admin_user = conn.execute("SELECT current_user").fetchone()[0]
            dbname = conn.execute("SELECT current_database()").fetchone()[0]
            if role == admin_user:
                log(f"[db] 提示：只读账号和读写账号都是 {role}，在线取数将不受只读限制，建议在 ANALYST_DATABASE_URL 里换成单独的只读账号")
                return
            exists = conn.execute("SELECT 1 FROM pg_roles WHERE rolname = %s", (role,)).fetchone()
            ident = psql.Identifier(role)
            if exists:
                if info["password"]:
                    conn.execute(psql.SQL("ALTER ROLE {} WITH LOGIN PASSWORD {}").format(ident, psql.Literal(info["password"])))
            else:
                if info["password"]:
                    conn.execute(psql.SQL("CREATE ROLE {} WITH LOGIN PASSWORD {}").format(ident, psql.Literal(info["password"])))
                else:
                    conn.execute(psql.SQL("CREATE ROLE {} WITH LOGIN").format(ident))
            conn.execute(psql.SQL("GRANT CONNECT ON DATABASE {} TO {}").format(psql.Identifier(dbname), ident))
            conn.execute(psql.SQL("GRANT USAGE ON SCHEMA analytics TO {}").format(ident))
            conn.execute(psql.SQL("GRANT SELECT ON ALL TABLES IN SCHEMA analytics TO {}").format(ident))
            conn.execute(psql.SQL("ALTER DEFAULT PRIVILEGES IN SCHEMA analytics GRANT SELECT ON TABLES TO {}").format(ident))
            # 防止这个账号被人改密码后拿到别的库/别的 schema 权限：只收回 public schema 的建表权（有就收，没有也不报错）
            try:
                conn.execute(psql.SQL("REVOKE CREATE ON SCHEMA public FROM {}").format(ident))
            except psycopg.Error:
                pass
        log(f"[db] 只读账号 {role} 已就绪（只有 analytics schema 的 SELECT 权限）")
    except Exception as exc:
        # 只读账号是可选功能：配置写错、没权限都不能拖垮整个服务（看板和埋点照常）
        log(f"[db] 只读账号 {role} 自动配置失败（连接串写错，或当前账号没有 CREATEROLE 权限）。"
            f"请检查 ANALYST_DATABASE_URL，或用管理员账号手动执行 README 里的「只读账号 SQL」。原因：{str(exc).splitlines()[0] if str(exc) else exc.__class__.__name__}")


def init(retries: int = 15, delay: float = 2.0, log=print) -> None:
    """等数据库就绪 → 建表 → 配置只读账号 → 开连接池。失败抛 RuntimeError。"""
    global _pool, _analyst_pool
    if not DATABASE_URL:
        raise RuntimeError("缺少环境变量 DATABASE_URL（PostgreSQL 连接串，形如 postgresql://用户:密码@主机:5432/库名?sslmode=disable）")
    log(f"[db] 连接数据库 {_redact(DATABASE_URL)}")
    with _wait_connect(DATABASE_URL, retries, delay, log) as conn:
        ddl = SCHEMA_FILE.read_text(encoding="utf-8")
        conn.execute(ddl)
        ver = conn.execute("SHOW server_version").fetchone()[0]
    log(f"[db] 表结构检查完成（PostgreSQL {ver}，schema analytics）")
    _setup_analyst(log)

    _pool = _make_pool(DATABASE_URL, max_size=8)
    _pool.open(wait=True, timeout=15)

    if ANALYST_DATABASE_URL:
        try:
            _analyst_pool = _make_pool(
                ANALYST_DATABASE_URL,
                max_size=4,
                extra_options=f"-c default_transaction_read_only=on -c statement_timeout={QUERY_TIMEOUT_MS} -c lock_timeout=1000",
            )
            _analyst_pool.open(wait=True, timeout=10)
            with _analyst_pool.connection() as c:
                c.execute("SELECT 1 FROM analytics.sessions LIMIT 0").fetchall()
            log(f"[db] 只读连接池就绪 {_redact(ANALYST_DATABASE_URL)}，在线 SQL 取数已开启")
        except Exception as exc:
            log(f"[db] 只读账号连接失败（{_redact(ANALYST_DATABASE_URL)}）：{str(exc).splitlines()[0]}；在线 SQL 取数已关闭")
            if _analyst_pool is not None:
                try:
                    _analyst_pool.close()
                except Exception:
                    pass
            _analyst_pool = None


def close() -> None:
    global _pool, _analyst_pool
    for p in (_analyst_pool, _pool):
        if p is not None:
            try:
                p.close()
            except Exception:
                pass
    _analyst_pool = None
    _pool = None


def ping() -> bool:
    if _pool is None:
        return False
    try:
        with _pool.connection() as conn:
            conn.execute("SELECT 1").fetchone()
        return True
    except Exception:
        return False


# ---------------------------------------------------------------- 埋点写入
UPSERT_SESSION = """
INSERT INTO analytics.sessions
    (session_id, visitor_id, started_at, last_seen_at, duration_ms, page_views, device, referrer, entry_path)
VALUES (%s, %s, %s, %s, 0, 1, %s, %s, %s)
ON CONFLICT (session_id) DO UPDATE SET
    page_views  = analytics.sessions.page_views + 1,
    last_seen_at = EXCLUDED.last_seen_at,
    device      = COALESCE(NULLIF(analytics.sessions.device, ''), EXCLUDED.device)
"""

INSERT_DWELL = """
UPDATE analytics.sessions
   SET duration_ms = GREATEST(duration_ms, %s), last_seen_at = %s
 WHERE session_id = %s
"""

INSERT_EVENT = """
INSERT INTO analytics.events (session_id, visitor_id, event_type, value, name, occurred_at)
VALUES (%s, %s, %s, %s, %s, %s)
"""


def ingest(sid: str, vid: str, events: list, device: str, ref: str, entry: str, now: datetime | None = None) -> None:
    """一个事务里落一整批上报。page_view 建/更新会话，dwell 更新停留最大值，其余进 events。"""
    if _pool is None:
        raise RuntimeError("数据库连接池还没初始化")
    ts = now or datetime.now(timezone.utc)
    rows_events = []
    with _pool.connection() as conn:
        for ev in events[:MAX_BATCH]:
            if not isinstance(ev, dict):
                continue
            t = ev.get("t")
            if t == "page_view":
                conn.execute(UPSERT_SESSION, (sid, vid, ts, ts, device, ref, entry))
            elif t == "dwell":
                dur = ev.get("dur")
                if isinstance(dur, (int, float)) and dur >= 0:
                    dur = int(min(dur, MAX_DURATION_MS))
                    conn.execute(INSERT_DWELL, (dur, ts, sid))
            elif t in EVENT_TYPES:
                value = ev.get("value")
                name = ev.get("name")
                rows_events.append((sid, vid, t, None if value is None else str(value), None if name is None else str(name), ts))
        if rows_events:
            with conn.cursor() as cur:
                cur.executemany(INSERT_EVENT, rows_events)


# ---------------------------------------------------------------- 看板聚合
def _local_day(ts: datetime) -> str:
    return ts.astimezone(TZ).strftime("%Y-%m-%d")


def _dbm(ts: datetime | None) -> str | None:
    if ts is None:
        return None
    return ts.astimezone(TZ).strftime("%m-%d %H:%M")


def compute_stats(days: int) -> dict:
    if _pool is None:
        raise RuntimeError("数据库连接池还没初始化")
    now_local = datetime.now(TZ)
    today = now_local.date()
    start_date = today - timedelta(days=days - 1)
    start_ts = datetime(start_date.year, start_date.month, start_date.day, tzinfo=TZ)

    with _pool.connection() as conn:
        tot = conn.execute(
            """SELECT count(*)::int AS sessions,
                      COALESCE(sum(page_views), 0)::int AS pv,
                      count(DISTINCT visitor_id)::int AS uv,
                      COALESCE(avg(duration_ms), 0)::float8 AS avg_dur,
                      COALESCE(percentile_cont(0.5) WITHIN GROUP (ORDER BY duration_ms::float8), 0)::float8 AS median_dur,
                      count(*) FILTER (WHERE duration_ms < 10000)::int AS short_n
                 FROM analytics.sessions
                WHERE started_at >= %s""",
            (start_ts,),
        ).fetchone()
        all_row = conn.execute(
            """SELECT count(*)::int AS sessions,
                      COALESCE(sum(page_views), 0)::int AS pv,
                      count(DISTINCT visitor_id)::int AS uv,
                      min(started_at) AS first_ts
                 FROM analytics.sessions"""
        ).fetchone()
        daily_rows = conn.execute(
            """WITH days AS (
                   SELECT generate_series(%s::date, %s::date, interval '1 day')::date AS day
               ), agg AS (
                   SELECT (started_at AT TIME ZONE %s::interval)::date AS day,
                          sum(page_views) AS pv,
                          count(DISTINCT visitor_id) AS uv,
                          count(*) AS sessions,
                          avg(duration_ms) AS avg_dur
                     FROM analytics.sessions
                    WHERE started_at >= %s
                    GROUP BY 1
               )
               SELECT to_char(d.day, 'YYYY-MM-DD') AS day,
                      COALESCE(a.pv, 0)::int AS pv,
                      COALESCE(a.uv, 0)::int AS uv,
                      COALESCE(a.sessions, 0)::int AS sessions,
                      COALESCE(round(a.avg_dur), 0)::int AS avg_dur
                 FROM days d LEFT JOIN agg a ON a.day = d.day
                ORDER BY d.day""",
            (start_date, today, TZ_INTERVAL, start_ts),
        ).fetchall()
        hourly_rows = conn.execute(
            """SELECT extract(hour FROM (started_at AT TIME ZONE %s::interval))::int AS h, count(*)::int AS c
                 FROM analytics.sessions WHERE started_at >= %s
                GROUP BY 1""",
            (TZ_INTERVAL, start_ts),
        ).fetchall()
        device_rows = conn.execute(
            """SELECT device, count(*)::int AS c FROM analytics.sessions
                WHERE started_at >= %s GROUP BY device ORDER BY c DESC, device""",
            (start_ts,),
        ).fetchall()
        ref_rows = conn.execute(
            """SELECT referrer, count(*)::int AS c FROM analytics.sessions
                WHERE started_at >= %s GROUP BY referrer ORDER BY c DESC, referrer LIMIT 10""",
            (start_ts,),
        ).fetchall()
        bucket_rows = conn.execute(
            """SELECT CASE WHEN duration_ms < 10000 THEN 0 WHEN duration_ms < 30000 THEN 1
                           WHEN duration_ms < 60000 THEN 2 WHEN duration_ms < 180000 THEN 3
                           WHEN duration_ms < 300000 THEN 4 ELSE 5 END AS b,
                      count(*)::int AS c
                 FROM analytics.sessions WHERE started_at >= %s GROUP BY 1""",
            (start_ts,),
        ).fetchall()
        event_rows = conn.execute(
            """SELECT event_type, COALESCE(value, '') AS value, COALESCE(name, '') AS name, count(*)::int AS c
                 FROM analytics.events WHERE occurred_at >= %s
                GROUP BY 1, 2, 3""",
            (start_ts,),
        ).fetchall()
        recent_rows = conn.execute(
            """SELECT started_at, last_seen_at, duration_ms, page_views, device, referrer, entry_path
                 FROM analytics.sessions WHERE started_at >= %s
                ORDER BY started_at DESC LIMIT 40""",
            (start_ts,),
        ).fetchall()

    sessions_n, pv, uv = tot[0], tot[1], tot[2]
    avg_dur = int(round(tot[3] or 0))
    median_dur = int(round(tot[4] or 0))
    short_n = tot[5]
    bounce_rate = round(short_n / sessions_n, 4) if sessions_n else 0

    hourly = [0] * 24
    for h, c in hourly_rows:
        if h is not None and 0 <= int(h) < 24:
            hourly[int(h)] = c

    buckets = [0] * len(DURATION_BUCKETS)
    for b, c in bucket_rows:
        if b is not None and 0 <= int(b) < len(buckets):
            buckets[int(b)] = c

    by_type: dict[str, list[dict]] = defaultdict(list)
    ev_counts: Counter = Counter()
    for etype, value, name, c in event_rows:
        ev_counts[etype] += c
        if etype in ("node_view", "edge_view", "filter", "search"):
            by_type[etype].append({"value": value, "name": name, "count": c})

    def top(t: str, limit: int = 15) -> list[dict]:
        items = sorted(by_type.get(t, []), key=lambda x: (-x["count"], x["name"]))
        return items[:limit]

    recent = [
        {
            "time": _dbm(r[0]),
            "dur": r[2],
            "pv": r[3],
            "device": r[4] or "",
            "referrer": r[5] or "",
            "entry": r[6] or "/",
            "last": _dbm(r[1]),
        }
        for r in recent_rows
    ]

    return {
        "generatedAt": int(time.time()),
        "days": days,
        "rangeStart": start_date.isoformat(),
        "totals": {
            "pv": pv,
            "uv": uv,
            "sessions": sessions_n,
            "avgDur": avg_dur,
            "medianDur": median_dur,
            "bounceRate": bounce_rate,
            "avgDurPerPv": int(round(avg_dur / pv)) if pv else 0,
        },
        "allTime": {
            "pv": all_row[1],
            "uv": all_row[2],
            "sessions": all_row[0],
            "since": _dbm(all_row[3]) if all_row[3] else None,
        },
        "daily": [
            {"day": d[0], "pv": d[1], "uv": d[2], "sessions": d[3], "avgDur": d[4]}
            for d in daily_rows
        ],
        "hourly": hourly,
        "devices": [{"name": r[0], "count": r[1]} for r in device_rows],
        "referrers": [{"name": r[0], "count": r[1]} for r in ref_rows],
        "durations": [{"name": b[0], "count": c} for b, c in zip(DURATION_BUCKETS, buckets)],
        "events": dict(ev_counts),
        "topNodes": top("node_view"),
        "topEdges": top("edge_view"),
        "topFilters": top("filter"),
        "topSearches": top("search", 15),
        "recent": recent,
    }


# ---------------------------------------------------------------- 在线只读 SQL
_ALLOWED_HEAD = re.compile(r"^\s*(select|with|table|values)\b", re.I | re.S)


def _leading_code(s: str) -> str:
    """跳过开头的空白和注释（块注释支持嵌套），返回第一条真正 SQL 代码的起点（用来判断语句类型）。"""
    i, n = 0, len(s)
    while i < n:
        if s[i].isspace():
            i += 1
            continue
        if s[i:i + 2] == "--":
            j = s.find("\n", i)
            i = n if j == -1 else j + 1
            continue
        if s[i:i + 2] == "/*":
            depth, i = 1, i + 2
            while i < n and depth:
                if s[i:i + 2] == "/*":
                    depth, i = depth + 1, i + 2
                elif s[i:i + 2] == "*/":
                    depth, i = depth - 1, i + 2
                else:
                    i += 1
            continue
        break
    return s[i:]


def _strip_one_statement(sql_text: str) -> str:
    """只保留一条语句：顶层分号之外的内容不能出现第二条；结尾分号、分号后的注释可以有。"""
    if not isinstance(sql_text, str):
        raise QueryError("sql 必须是字符串")
    s = sql_text.strip()
    parts, prev = [], 0
    for pos in semicolon_positions(s) + [len(s)]:
        parts.append(s[prev:pos])
        prev = pos + 1
    stmts = [p.strip() for p in parts if _leading_code(p).strip()]
    if not stmts:
        raise QueryError("SQL 是空的")
    if len(stmts) > 1:
        raise QueryError("一次只能执行一条 SQL 语句（把中间的分号去掉，拆成多次运行）")
    s = stmts[0]
    if not _ALLOWED_HEAD.match(_leading_code(s)):
        raise QueryError("只支持 SELECT / WITH / TABLE / VALUES 查询（在线取数是只读的）")
    return s


def _jsonable(v):
    if v is None or isinstance(v, (bool, int, str)):
        return v
    if isinstance(v, float):
        return v if math.isfinite(v) else str(v)  # JSON 不认 NaN / Infinity
    if isinstance(v, Decimal):
        f = float(v)
        return f if f == f and f not in (float("inf"), float("-inf")) else str(v)
    if isinstance(v, datetime):
        return v.isoformat(sep=" ")
    if isinstance(v, date):
        return v.isoformat()
    if isinstance(v, (bytes, bytearray, memoryview)):
        return "\\x" + bytes(v).hex()
    if isinstance(v, (dict, list)):
        return v
    return str(v)


def run_query(sql_text: str, max_rows: int = QUERY_DEFAULT_ROWS) -> dict:
    """在只读账号 + 只读事务 + 5 秒超时 + 行数上限下执行一条查询。"""
    if _analyst_pool is None:
        raise QueryDisabled("没有配置 ANALYST_DATABASE_URL（只读账号），在线 SQL 取数未开启")
    try:
        max_rows = int(max_rows)
    except (TypeError, ValueError):
        max_rows = QUERY_DEFAULT_ROWS
    max_rows = max(QUERY_MIN_ROWS, min(max_rows, QUERY_MAX_ROWS))
    stmt = _strip_one_statement(sql_text)
    t0 = time.perf_counter()
    try:
        with _analyst_pool.connection() as conn:
            conn.execute(f"SET LOCAL statement_timeout = {int(QUERY_TIMEOUT_MS)}")
            with conn.cursor(name="a5_sql_query") as cur:
                cur.execute(stmt)
                oflag = cur.description is not None
                cols = [d.name for d in cur.description] if oflag else []
                rows = cur.fetchmany(max_rows + 1) if oflag else []
    except psycopg.Error as exc:
        msg = str(exc).strip() or exc.__class__.__name__
        # 服务端游标报错会把内部的 DECLARE 语句和 LINE 提示带出来，对使用者没用，砍掉
        cut = msg.find("\nLINE ")
        if cut != -1:
            msg = msg[:cut]
        raise QueryError(msg)
    elapsed = int((time.perf_counter() - t0) * 1000)
    truncated = len(rows) > max_rows
    rows = rows[:max_rows]
    return {
        "columns": cols,
        "rows": [[_jsonable(v) for v in r] for r in rows],
        "rowCount": len(rows),
        "truncated": truncated,
        "elapsedMs": elapsed,
    }
