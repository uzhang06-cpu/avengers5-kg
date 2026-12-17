#!/usr/bin/env python3
"""复联5知识图谱 · 在线 SQL 取数（零依赖，只用 Python 标准库）

不连数据库、不拷库文件：把 SQL 发到线上应用的只读取数接口（POST /api/query），
由服务端用只读数据库账号执行（单条语句、5 秒超时、最多 500 行），再把结果打印成表格或 CSV。

用法（在项目根目录执行）：
  python analytics/query.py --api https://xxx.xxxx.sealos.run --token <ADMIN_TOKEN> --file analytics/queries.sql
  python analytics/query.py --api https://xxx.xxxx.sealos.run --token <ADMIN_TOKEN> "SELECT event_type, count(*) AS n FROM analytics.events GROUP BY event_type ORDER BY n DESC"
  python analytics/query.py --api ... --token ... --csv "SELECT * FROM analytics.events WHERE event_type='search'" --out searches.csv

也可以先把地址和密码放进环境变量，命令里就不用每次写：
  set A5_API=https://xxx.xxxx.sealos.run
  set A5_ADMIN_TOKEN=<ADMIN_TOKEN>
  python analytics/query.py --file analytics/queries.sql

在 Sealos 容器里（kubectl exec）可以直接跑，密码自动读容器的 ADMIN_TOKEN：
  kubectl exec -n <namespace> <pod名> -- python /app/query.py --file /app/queries.sql
"""
from __future__ import annotations

import argparse
import contextlib
import csv
import json
import os
import sys
import unicodedata
import urllib.error
import urllib.request
from pathlib import Path

DEFAULT_API = "http://127.0.0.1:8080"
DEFAULT_MAX_WIDTH = 80


# ---------------------------------------------------------------- 文本处理
def display_width(s: str) -> int:
    return sum(2 if unicodedata.east_asian_width(ch) in ("W", "F") else 1 for ch in s)


def truncate_display(text: str, width: int) -> str:
    if width <= 0 or display_width(text) <= width:
        return text
    out = []
    used = 0
    for ch in text:
        w = 2 if unicodedata.east_asian_width(ch) in ("W", "F") else 1
        if used + w > width - 1:
            break
        out.append(ch)
        used += w
    return "".join(out) + "…"


def render_table(columns: list, rows: list, max_width: int = DEFAULT_MAX_WIDTH) -> tuple[str, bool]:
    """返回 (表格文本, 是否有单元格被截断)"""
    cells = [["NULL" if v is None else _cell(v) for v in row] for row in rows]
    widths = []
    for i, col in enumerate(columns):
        w = display_width(str(col))
        for r in cells:
            w = max(w, display_width(r[i]))
        if max_width > 0:
            w = min(w, max_width)
        widths.append(w)
    numeric = []
    for i in range(len(columns)):
        vals = [row[i] for row in rows if row[i] is not None]
        numeric.append(bool(vals) and all(isinstance(v, (int, float)) and not isinstance(v, bool) for v in vals))

    truncated = False
    shown = []
    for r in cells:
        row_out = []
        for v, w in zip(r, widths):
            t = truncate_display(v, w)
            if t != v:
                truncated = True
            row_out.append(t)
        shown.append(row_out)

    def fmt_row(values):
        parts = []
        for v, w, num in zip(values, widths, numeric):
            text = str(v)
            pad = " " * (w - display_width(text))
            parts.append((pad + text) if num else (text + pad))
        return "| " + " | ".join(parts) + " |"

    line = "+" + "+".join("-" * (w + 2) for w in widths) + "+"
    out = [line, fmt_row([str(c) for c in columns]), line]
    for r in shown:
        out.append(fmt_row(r))
    out.append(line)
    out.append(f"({len(rows)} 行)")
    if truncated:
        out.append(f"注意：有单元格超过 {max_width} 列被截断成「…」，完整内容用 --csv / --out，或加 --max-width 0（不截断）")
    return "\n".join(out), truncated


def _cell(v) -> str:
    if isinstance(v, (dict, list)):
        return json.dumps(v, ensure_ascii=False)
    if isinstance(v, bool):
        return "true" if v else "false"
    return str(v)


def read_sql_file(path: Path) -> str | None:
    try:
        raw = path.read_bytes()
    except OSError as exc:
        sys.stderr.write(f"读不了 SQL 文件：{path}（{exc}）\n")
        return None
    if raw.startswith((b"\xff\xfe", b"\xfe\xff")):
        try:
            return raw.decode("utf-16")
        except UnicodeDecodeError:
            pass
    try:
        return raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        pass
    try:
        return raw.decode("gb18030")
    except UnicodeDecodeError:
        sys.stderr.write(f"读取 {path} 失败：请把 .sql 文件另存为 UTF-8 编码后再试。\n")
        return None


def _dollar_tag(text: str, i: int) -> str | None:
    """text[i] == '$'：如果是美元引号开头（$$ 或 $tag$）返回整个标签，否则 None。"""
    n = len(text)
    j = i + 1
    if j < n and text[j] == "$":
        return "$$"
    if j < n and (text[j].isalpha() or text[j] == "_"):
        j += 1
        while j < n and (text[j].isalnum() or text[j] == "_"):
            j += 1
        if j < n and text[j] == "$":
            return text[i:j + 1]
    return None


def _is_escape_string(text: str, i: int) -> bool:
    """text[i] 是单引号：判断它是不是 E'...' 这种带反斜杠转义的字符串开头。"""
    return i > 0 and text[i - 1] in ("e", "E") and (i < 2 or not (text[i - 2].isalnum() or text[i - 2] == "_"))


def _skip_quoted(text: str, i: int) -> int:
    """text[i] 是引号（' 或 "），返回字符串结束后的下标；支持 '' 双写和 E'\\'' 反斜杠转义。"""
    quote, n = text[i], len(text)
    backslash = quote == "'" and _is_escape_string(text, i)
    j = i + 1
    while j < n:
        ch = text[j]
        if backslash and ch == "\\":
            j += 2
            continue
        if ch == quote:
            if j + 1 < n and text[j + 1] == quote:
                j += 2
                continue
            return j + 1
        j += 1
    return n


def semicolon_positions(text: str) -> list[int]:
    """返回所有「顶层」分号的下标：不在字符串（'...'、"..."、$$...$$ / $tag$...$tag$）和注释（--、可嵌套的 /* */）里的分号。"""
    out: list[int] = []
    i, n = 0, len(text)
    while i < n:
        ch = text[i]
        if ch == "-" and i + 1 < n and text[i + 1] == "-":
            j = text.find("\n", i)
            i = n if j == -1 else j
            continue
        if ch == "/" and i + 1 < n and text[i + 1] == "*":
            depth, i = 1, i + 2
            while i < n and depth:
                if text[i:i + 2] == "/*":
                    depth, i = depth + 1, i + 2
                elif text[i:i + 2] == "*/":
                    depth, i = depth - 1, i + 2
                else:
                    i += 1
            continue
        if ch in ("'", '"'):
            i = _skip_quoted(text, i)
            continue
        if ch == "$":
            tag = _dollar_tag(text, i)
            if tag:
                j = text.find(tag, i + len(tag))
                i = n if j == -1 else j + len(tag)
                continue
        if ch == ";":
            out.append(i)
        i += 1
    return out


def split_statements(text: str) -> list[tuple[str, str]]:
    """把 .sql 文件拆成 (标题, 语句) 列表。

    识别 '单引号' / "双引号" / $$美元引号$$ 字符串、-- 行注释、可嵌套的 /* */ 块注释，
    只在字符串和注释之外的分号处切分。语句前紧挨着的注释行取最后一行作为标题；同一行里分号后面的内容属于下一条语句。
    """
    stmts: list[tuple[str, str]] = []
    cur: list[str] = []
    title: str | None = None
    i, n = 0, len(text)

    def flush():
        nonlocal cur, title
        stmt = "".join(cur).strip()
        if stmt:
            stmts.append((title or "", stmt))
        cur = []
        title = None

    while i < n:
        ch = text[i]
        if ch == "-" and i + 1 < n and text[i + 1] == "-":
            j = text.find("\n", i)
            if j == -1:
                j = n
            comment = text[i + 2:j].strip()
            if not "".join(cur).strip():
                title = comment
            else:
                cur.append(text[i:j])
            i = j
            continue
        if ch == "/" and i + 1 < n and text[i + 1] == "*":
            depth, j = 1, i + 2
            while j < n and depth:
                if text[j:j + 2] == "/*":
                    depth, j = depth + 1, j + 2
                elif text[j:j + 2] == "*/":
                    depth, j = depth - 1, j + 2
                else:
                    j += 1
            if "".join(cur).strip():
                cur.append(text[i:j])
            i = j
            continue
        if ch in ("'", '"'):
            j = _skip_quoted(text, i)
            cur.append(text[i:j])
            i = j
            continue
        if ch == "$":
            tag = _dollar_tag(text, i)
            if tag:
                j = text.find(tag, i + len(tag))
                j = n if j == -1 else j + len(tag)
                cur.append(text[i:j])
                i = j
                continue
        if ch == ";":
            flush()
            i += 1
            continue
        cur.append(ch)
        i += 1
    flush()
    return stmts


# ---------------------------------------------------------------- HTTP
class ApiError(Exception):
    pass


def call_query(api: str, token: str, sql: str, max_rows: int) -> dict:
    url = api.rstrip("/") + "/api/query"
    body = json.dumps({"sql": sql, "max_rows": max_rows}).encode("utf-8")
    req = urllib.request.Request(url, data=body, method="POST", headers={
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token,
        "User-Agent": "a5-query-cli",
    })
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        raw = exc.read().decode("utf-8", "replace")
        try:
            data = json.loads(raw)
        except ValueError:
            data = {}
        if exc.code == 401:
            raise ApiError("后台密码不对或没传（--token / 环境变量 A5_ADMIN_TOKEN），或该 IP 输错次数太多被暂时锁定")
        if exc.code == 429:
            raise ApiError("请求太频繁或该 IP 被暂时锁定，稍后再试")
        if exc.code == 503:
            raise ApiError("服务端没开在线取数：" + str(data.get("message") or data.get("error") or "未配置只读账号"))
        if exc.code == 400:
            raise ApiError("SQL 出错：" + str(data.get("message") or raw[:300]))
        raise ApiError(f"请求失败 HTTP {exc.code}：{raw[:200]}")
    except urllib.error.URLError as exc:
        raise ApiError(f"连不上 {url}：{exc.reason}")
    except (TimeoutError, OSError) as exc:
        raise ApiError(f"请求超时或网络错误：{exc}")


def run_one(api: str, token: str, sql: str, title: str, args) -> bool:
    try:
        res = call_query(api, token, sql, args.max_rows)
    except ApiError as exc:
        sys.stderr.write(f"✗ {title + '：' if title else ''}{exc}\n")
        return False
    cols = res.get("columns") or []
    rows = res.get("rows") or []
    if args.csv:
        if title:
            sys.stderr.write(f"# {title}\n")
        writer = csv.writer(sys.stdout, lineterminator="\n")
        writer.writerow(cols)
        for row in rows:
            writer.writerow(["" if v is None else _cell(v) for v in row])
    else:
        if title:
            print(f"\n## {title}  ({res.get('rowCount', len(rows))} 行, {res.get('elapsedMs', 0)} ms)")
        if cols:
            text, _ = render_table(cols, rows, args.max_width)
            print(text)
        else:
            print("(语句没有返回结果集)")
    notes = []
    if res.get("truncated"):
        notes.append(f"只取了前 {len(rows)} 行（还有更多，加 --max-rows 最多到 1000，或用 LIMIT/聚合收窄）")
    if notes:
        if args.csv:
            sys.stderr.write("注意：" + "；".join(notes) + "\n")
        else:
            print("注意：" + "；".join(notes))
    return True


def main(argv: list[str] | None = None) -> int:
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass

    parser = argparse.ArgumentParser(
        description="在线 SQL 取数：把 SQL 发到线上应用的只读接口执行并打印结果（零依赖）",
        epilog="示例：python analytics/query.py --api https://xxx.sealos.run --token <ADMIN_TOKEN> --file analytics/queries.sql",
    )
    parser.add_argument("sql", nargs="?", help="一条 SQL 语句")
    parser.add_argument("--api", default=os.environ.get("A5_API") or DEFAULT_API, help="线上应用地址（默认读环境变量 A5_API，再默认 http://127.0.0.1:8080）")
    parser.add_argument("--token", default=os.environ.get("A5_ADMIN_TOKEN") or os.environ.get("ADMIN_TOKEN") or "", help="后台密码（默认读环境变量 A5_ADMIN_TOKEN，其次 ADMIN_TOKEN）")
    parser.add_argument("--file", help="从 .sql 文件读取多条查询，逐条发到线上执行（UTF-8 / GBK / UTF-16 都行）")
    parser.add_argument("--csv", action="store_true", help="输出 CSV（给 Excel / pandas 用）")
    parser.add_argument("--out", metavar="FILE", help="把结果写进文件（UTF-8 带 BOM），不带它输出到屏幕")
    parser.add_argument("--max-width", type=int, default=DEFAULT_MAX_WIDTH, help=f"表格模式单列最大显示宽度，默认 {DEFAULT_MAX_WIDTH}；0 表示不截断")
    parser.add_argument("--max-rows", type=int, default=500, help="每条查询最多取多少行，默认 500，上限 1000")
    args = parser.parse_args(argv)

    if not args.sql and not args.file:
        parser.print_help()
        return 2
    if not args.token:
        sys.stderr.write("缺少后台密码：用 --token 传入，或设置环境变量 A5_ADMIN_TOKEN。\n")
        return 2

    if args.file:
        text = read_sql_file(Path(args.file).expanduser())
        if text is None:
            return 1
        stmts = split_statements(text)
        if not stmts:
            sys.stderr.write("文件里没有可执行的 SQL 语句。\n")
            return 1
    else:
        stmts = [("", args.sql)]

    out_fh = None
    try:
        if args.out:
            out_fh = open(args.out, "w", encoding="utf-8-sig", newline="")
        ctx = contextlib.redirect_stdout(out_fh) if out_fh else contextlib.nullcontext()
        ok = True
        with ctx:
            for title, stmt in stmts:
                if not run_one(args.api, args.token, stmt, title, args):
                    ok = False
        if out_fh:
            out_fh.close()
            out_fh = None
            if ok:
                print(f"已写入 {args.out}")
        return 0 if ok else 1
    except BrokenPipeError:
        return 0
    finally:
        if out_fh:
            out_fh.close()


if __name__ == "__main__":
    sys.exit(main())
