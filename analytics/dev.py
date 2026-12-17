#!/usr/bin/env python3
"""本地一键起（不需要 Docker）：嵌入式 PostgreSQL + 统计服务

第一次用先装依赖（建议装在项目里的虚拟环境，或直接装到当前 Python）：
  python -m pip install -r analytics/requirements-dev.txt
然后：
  python analytics/dev.py
看板密码默认 dev-admin-token，图谱 http://127.0.0.1:8080/ ，看板 http://127.0.0.1:8080/admin 。
数据库文件默认在 %LOCALAPPDATA%\\a5kg-dev\\pgdata（Windows）或 ~/.a5kg-dev/pgdata（其他系统）——
故意不放项目目录：项目路径含中文时，Windows 上嵌入式 PostgreSQL 的 initdb 会因编码问题失败。
首次会初始化，之后复用；删掉这个目录就是全新空库。
Ctrl+C 会同时停掉应用和嵌入式数据库。
"""
from __future__ import annotations

import argparse
import os
import subprocess
import sys
import time
from pathlib import Path
from urllib.parse import parse_qsl, quote, urlencode, urlsplit, urlunsplit

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_PGDATA = Path(os.environ.get("LOCALAPPDATA") or Path.home()) / "a5kg-dev" / "pgdata"


def _db_uri(base_uri: str, dbname: str, user: str | None = None, password: str | None = None) -> str:
    """在嵌入式 PostgreSQL 返回的连接串基础上换库名 / 换账号，保留它原有的查询参数（Linux/macOS 上是 ?host=<socket目录>）。"""
    parts = urlsplit(base_uri)
    userinfo, hostport = (parts.netloc.rsplit("@", 1) if "@" in parts.netloc else ("", parts.netloc))
    if user:
        netloc = f"{quote(user, safe='')}:{quote(password or '', safe='')}@{hostport}"
    else:
        netloc = f"{userinfo}@{hostport}" if userinfo else hostport
    query = dict(parse_qsl(parts.query, keep_blank_values=True))
    query["sslmode"] = "disable"
    return urlunsplit(("postgresql", netloc, "/" + dbname, urlencode(query), ""))


def main(argv: list[str] | None = None) -> int:
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass
    parser = argparse.ArgumentParser(description="本地起嵌入式 PostgreSQL + 复联5知识图谱统计服务")
    parser.add_argument("--port", type=int, default=8080, help="应用监听端口，默认 8080")
    parser.add_argument("--pgdata", default=str(DEFAULT_PGDATA), help="嵌入式 PostgreSQL 数据目录（路径别带中文，默认在用户目录下）")
    parser.add_argument("--db-name", default="a5kg", help="业务库名，默认 a5kg")
    parser.add_argument("--admin-token", default="dev-admin-token", help="看板密码，默认 dev-admin-token")
    parser.add_argument("--analyst-password", default="dev-analyst-pass", help="自动创建的只读账号 a5_analyst 的密码")
    args = parser.parse_args(argv)

    try:
        import embedded_postgres
        import psycopg
        from psycopg import sql as psql
    except ImportError as exc:
        sys.stderr.write(f"缺依赖（{exc.name}）。先执行：python -m pip install -r analytics/requirements-dev.txt\n")
        return 1

    pgdata = Path(args.pgdata).expanduser().resolve()
    pgdata.mkdir(parents=True, exist_ok=True)
    print(f"[dev] 启动嵌入式 PostgreSQL，数据目录 {pgdata}")
    with embedded_postgres.get_server(str(pgdata)) as pg:
        base_uri = pg.get_uri()
        with psycopg.connect(base_uri, autocommit=True) as conn:
            exists = conn.execute("SELECT 1 FROM pg_database WHERE datname = %s", (args.db_name,)).fetchone()
            if not exists:
                conn.execute(psql.SQL("CREATE DATABASE {}").format(psql.Identifier(args.db_name)))
                print(f"[dev] 已创建数据库 {args.db_name}")
        database_url = _db_uri(base_uri, args.db_name)
        analyst_url = _db_uri(base_uri, args.db_name, "a5_analyst", args.analyst_password)
        env = dict(os.environ)
        env.update({
            "PORT": str(args.port),
            "HOST": "127.0.0.1",
            "DATABASE_URL": database_url,
            "ANALYST_DATABASE_URL": analyst_url,
            "ADMIN_TOKEN": args.admin_token,
        })
        print(f"[dev] 图谱 http://127.0.0.1:{args.port}/   看板 http://127.0.0.1:{args.port}/admin   密码 {args.admin_token}")
        print("[dev] Ctrl+C 停止")
        sys.stdout.flush()
        proc = subprocess.Popen([sys.executable, str(BASE_DIR / "server.py")], env=env)
        try:
            return proc.wait()
        except KeyboardInterrupt:
            proc.terminate()
            try:
                proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                proc.kill()
            return 0


if __name__ == "__main__":
    sys.exit(main())
