# 复联5知识图谱 · 访问统计（生产形态：应用 + PostgreSQL + 在线只读取数）

一套按生产方式搭的埋点统计：图谱是公开前端，埋点写进独立的 PostgreSQL 数据库，后台看板看数，分析时通过只读账号**在线**写 SQL 取数（后台 SQL 面板 / 命令行 / 数据库客户端），不用拷库文件。

```
浏览器（index.html + 内联 analytics.js）
   │  GET / 页面          POST /api/collect 埋点（批量 JSON）
   ▼
应用容器 a5-kg（analytics/server.py  HTTP 层）
   │  DATABASE_URL 读写连接池（psycopg_pool）      ANALYST_DATABASE_URL 只读连接池
   ▼                                                 ▼
PostgreSQL 数据库应用（独立部署，Sealos 上单独一个数据库）
   库 a5kg · schema analytics · 表 sessions / events
   ▲
   │ 在线取数：后台 /admin「在线 SQL 取数」→ POST /api/query
   │           python analytics/query.py（走 /api/query）
   │           DBeaver / psql 直连只读账号（数据库有对外地址时）
```

## 目录

| 文件 | 作用 |
| --- | --- |
| `server.py` | HTTP 层：托管首页/看板、埋点接收与清洗、鉴权、限流、`/api/stats`、`/api/query`、`/api/sql/samples` |
| `db.py` | 数据层：PostgreSQL 连接池、启动建表、只读账号自动配置、埋点写入、看板聚合、只读 SQL 执行 |
| `schema.sql` | 表结构：`analytics.sessions`、`analytics.events` 及索引（幂等，启动自动执行） |
| `query.py` | 在线取数命令行（零依赖，只用标准库）：把 SQL 发到线上 `/api/query`，打印表格 / CSV |
| `queries.sql` | 17 条常用分析 SQL（PostgreSQL 方言），也是后台「模板」下拉的来源 |
| `admin.html` | 后台看板（`/admin`）：指标卡片、图表、排行、最近访问、在线 SQL 取数面板 |
| `Dockerfile` | 应用镜像（构建上下文是项目根目录） |
| `requirements.txt` | 应用依赖：`psycopg[binary]`、`psycopg-pool` |
| `requirements-dev.txt` / `dev.py` | 本地无 Docker 运行：`embedded-postgres` 嵌入式 PostgreSQL + 应用一键起 |
| `../docker-compose.yml` | 本地有 Docker 时：PostgreSQL 容器 + 应用容器 |
| `../_src/analytics.js` | 前端埋点脚本，`python _src/build.py` 时内联进 `index.html` |

## 数据存储（生产逻辑）

- **数据在独立数据库里**：应用容器无状态、不存文件，重启/多实例都不影响数据；数据在 PostgreSQL 的持久卷里。
- **schema `analytics`，两张表**（完整定义见 `schema.sql`）：

| 表 | 粒度 | 主要字段 | 写入方式 |
| --- | --- | --- | --- |
| `analytics.sessions` | 一行 = 一个会话（`session_id`） | `visitor_id`、`started_at`、`last_seen_at`、`duration_ms`、`page_views`、`device`、`referrer`、`entry_path` | 收到 `page_view` 时 `INSERT ... ON CONFLICT DO UPDATE`（浏览数 +1）；收到 `dwell` 时 `duration_ms = GREATEST(旧值, 新值)` |
| `analytics.events` | 一行 = 一次操作（点人物 / 点关系 / 搜索 / 筛选 / 打开面板） | `session_id`、`visitor_id`、`event_type`、`value`、`name`、`occurred_at` | 只追加（append-only），一批埋点一个事务写入 |

- **时间一律 `timestamptz` 存 UTC**，连接会话 `timezone=UTC`；按北京时间看数时在 SQL 里写 `started_at AT TIME ZONE 'Asia/Shanghai'`（看板接口内部用 `TZ_OFFSET_HOURS` 固定偏移，默认 +8）。不再像旧版那样落一个 `day` 字符串列。
- **索引**：`sessions(started_at)`、`sessions(visitor_id)`、`events(event_type, occurred_at)`、`events(occurred_at)`、`events(session_id)`。
- **events 只追加、不设外键**：会话行缺失时事件也能落库，不整批丢。
- **两个数据库账号，最小权限**：
  - 应用读写账号（`DATABASE_URL`）：建表 + 写埋点 + 读看板数据；
  - 只读账号（`ANALYST_DATABASE_URL`，默认 `a5_analyst`）：只有 `analytics` schema 的 `SELECT` 权限，只给在线取数用。应用启动时会自动创建/更新这个账号并授权（`DATABASE_URL` 是数据库超级用户如 Sealos 默认的 `postgres` 时可用；没权限会打印提示，可手动执行下面的 SQL）。

```sql
-- 手动创建只读账号（在 PostgreSQL 里用一个有权限的账号执行；密码换成你自己的）
CREATE ROLE a5_analyst LOGIN PASSWORD '<只读密码>';
GRANT CONNECT ON DATABASE a5kg TO a5_analyst;
GRANT USAGE ON SCHEMA analytics TO a5_analyst;
GRANT SELECT ON ALL TABLES IN SCHEMA analytics TO a5_analyst;
ALTER DEFAULT PRIVILEGES IN SCHEMA analytics GRANT SELECT ON TABLES TO a5_analyst;
REVOKE CREATE ON SCHEMA public FROM a5_analyst;
-- 如果数据库是 PostgreSQL 12-14（public schema 默认允许所有人建表），再补一句：
-- REVOKE CREATE ON SCHEMA public FROM PUBLIC;
```

要求 PostgreSQL 15 及以上（Sealos 数据库应用、`postgres:16` 镜像、本地嵌入式 PG 18 都满足）；15 起 `public` schema 默认只有 USAGE，只读账号拿不到建表权。

## 统计口径

| 指标 | 口径 |
| --- | --- |
| 浏览量 PV | `sessions.page_views` 之和：页面加载次数；同一标签页 30 分钟内刷新算同一会话，浏览数累加 |
| 访客数 UV | 按浏览器去重：首次访问时在 localStorage 里生成匿名 ID（`a5_vid`） |
| 会话数 | 同一标签页内 30 分钟内连续使用算一次；切走或关闭超过 30 分钟再回来算新会话（`a5_sid`） |
| 停留时长 | 页面**可见状态**下的累计时长。每 20 秒心跳一次，切后台/关页时再补报；同一会话刷新会接着累计；服务端取 `GREATEST` 最大值 |
| 平均停留 / 中位停留 | 区间内所有会话 `duration_ms` 的平均值 / 中位数（`percentile_cont(0.5)`） |
| 10 秒内离开占比 | 停留不到 10 秒的会话比例 |
| 人物 / 关系点击 | `node_view` / `edge_view` 事件，一次点击一行 |
| 搜索词 | `search` 事件：`name` = 搜索词，`value` = 点开的角色（搜了没点开不记） |
| 筛选条件使用 | `filter` 事件：`value` = `life:dead` 这种「分组:值」，`name` = 中文名 |

不记录 IP、不写 Cookie、不接第三方统计；UA 只用来分「电脑 / 手机 / 平板」，Referer 只取域名，常见爬虫 UA 直接丢弃。想让自己这台浏览器不被统计：控制台执行 `localStorage.setItem('a5_optout', '1')`。

## 谁能看到什么（鉴权）

| 路径 | 谁能访问 | 怎么保护的 |
| --- | --- | --- |
| `/` 图谱首页 | 所有人 | 公开 |
| `/api/collect` 埋点上报 | 所有人（浏览器自动上报） | 公开写接口：事件白名单、字段长度上限、16KB 包体上限、每 IP 每分钟 300 次限流、爬虫 UA 丢弃 |
| `/admin` 看板页面 | 页面 HTML 公开，但**页面里没有任何数据** | 数据全靠接口取 |
| `/api/stats`、`/api/sql/samples`、`/api/query` | **只有持有 `ADMIN_TOKEN` 的人** | 请求头 `Authorization: Bearer <ADMIN_TOKEN>`；不接受 `?token=`；同一 IP 5 分钟内输错 10 次返回 429 锁定一会；响应 `Cache-Control: no-store` |
| `/healthz` | 所有人 | 顺便 ping 数据库：正常 200 `ok`，库挂了 503 `db down` |

- 后台密码只在部署时的环境变量 `ADMIN_TOKEN`（Sealos 用 Secret 注入），不进镜像、不写日志（没设时随机生成并打印一次）。看板输入一次存在这台浏览器 localStorage，换设备或点「退出」要重新输。
- 在线 SQL 用的是只读账号 + 只读连接（`default_transaction_read_only=on`）+ 只允许 `SELECT / WITH / TABLE / VALUES` 单条语句 + 服务端 5 秒超时 + 最多返回 500 行（上限 1000），写操作会被数据库直接拒绝。
- 埋点上报接口是公开的，懂技术的人可以伪造假访问；UA 过滤和限流只挡普通爬虫。个人作品展示够用。

## 在线取数（SQL 分析）

三种方式，查的都是线上同一份库，**不需要下载数据库文件**：

### 1. 后台看板里的「在线 SQL 取数」

打开 `https://<你的域名>/admin` 登录后，页面底部就是：

- 下拉框「从模板选择」：`queries.sql` 里的 17 条现成查询，选中自动填进输入框；
- 输入框里自己写任意 `SELECT / WITH`，点「运行查询」或按 `Ctrl+Enter`；
- 结果以表格显示，带行数、耗时、NULL 样式；写操作或语法错会在下方红字给出数据库的报错原文；
- 限制：单条语句、5 秒超时、最多 500 行（结果被截断会提示）、每 IP 每分钟 60 次。

### 2. 命令行 `query.py`（在你电脑上直接在线查，零依赖）

```powershell
# 在项目根目录执行；不需要装任何第三方包，只要有 Python
python analytics/query.py --api https://xxx.xxxx.sealos.run --token <ADMIN_TOKEN> --file analytics\queries.sql
python analytics/query.py --api https://xxx.xxxx.sealos.run --token <ADMIN_TOKEN> "SELECT event_type, count(*) AS 次数 FROM analytics.events GROUP BY event_type ORDER BY 次数 DESC"
python analytics/query.py --api https://xxx.xxxx.sealos.run --token <ADMIN_TOKEN> --csv "SELECT * FROM analytics.events WHERE event_type = 'search'" --out .\searches.csv
```

- 嫌每次都写地址密码，可以设环境变量 `A5_API`、`A5_ADMIN_TOKEN` 后直接 `python analytics/query.py --file analytics\queries.sql`。
- `--csv` 输出 CSV，`--out 文件名` 写文件（UTF-8 带 BOM，Excel 双击不乱码、pandas 直接读；别用 PowerShell 的 `>` 重定向，会写成 UTF-16/GBK）。表格模式超过 `--max-width`（默认 80 列）的长文本会截断并提示，完整内容用 `--csv` 或 `--max-width 0`。
- `--max-rows` 默认 500、上限 1000。
- 也可以进容器里跑，密码自动读容器的 `ADMIN_TOKEN`：
  ```bash
  kubectl exec -n <namespace> <pod名> -- python /app/query.py --file /app/queries.sql
  ```

### 3. 数据库客户端直连（DBeaver / DataGrip / psql）

如果你把 PostgreSQL 应用对外暴露了地址（或本地 docker-compose 跑的 `127.0.0.1:55432`），用**只读账号** `a5_analyst` 直连：

- Host / Port：数据库应用的内网地址（或对外地址）、`5432`
- Database：`a5kg`，User：`a5_analyst`，Password：`ANALYST_DATABASE_URL` 里的密码
- 建议把连接设为只读并加 `statement_timeout`（例如 `SET default_transaction_read_only = on; SET statement_timeout = '10s';`）

### queries.sql 里有什么

| 编号 | 内容 |
| --- | --- |
| 01-06 | 总览（会话/浏览/访客/平均/中位/最长停留/10 秒离开占比）、按天、按小时、停留时长分布、设备分布、来源 Top 15 |
| 07-11 | 人物被点开排行、关系被点开排行、搜索词、筛选条件使用、各类操作总次数 |
| 12-16 | 访客来访次数分布、新老访客（按天）、行为分组平均停留、点开某人物会话的平均停留（按会话去重）、最近 30 个会话的行为流 |
| 17 | 最近 40 个会话明细（全量，不限天数；时间带年份，后台「最近访问」表只显示所选天数内的会话） |

表结构和字段含义见 `queries.sql` 文件头注释，也可以直接查：

```sql
SELECT column_name, data_type FROM information_schema.columns
WHERE table_schema = 'analytics' AND table_name = 'events' ORDER BY ordinal_position;
```

## 本地跑一下

**方式 A：不用 Docker（嵌入式 PostgreSQL，最省事）**

```powershell
python -m pip install -r analytics\requirements-dev.txt
python analytics\dev.py
```

会在 `%LOCALAPPDATA%\a5kg-dev\pgdata`（其他系统是 `~/.a5kg-dev/pgdata`）起一个真实的 PostgreSQL（首次初始化，之后复用；删掉这个目录就是空库；不要指到带中文的路径，Windows 上嵌入式的 initdb 处理不了），应用跑在 `http://127.0.0.1:8080`，看板密码 `dev-admin-token`，自动建好只读账号并开启在线 SQL 取数。Ctrl+C 同时停掉应用和数据库。可用 `--pgdata`、`--port`、`--admin-token`、`--analyst-password` 改默认值。

**方式 B：有 Docker**

```powershell
docker compose up --build
```

PostgreSQL 容器 + 应用容器，地址同上（密码 `dev-admin-token-change-me`，数据库端口只映射到本机 `127.0.0.1:55432`）。

**方式 C：连已有的 PostgreSQL**

```powershell
python -m pip install -r analytics\requirements.txt
$env:ADMIN_TOKEN = "自己设个密码"
$env:DATABASE_URL = "postgresql://postgres:密码@主机:5432/a5kg?sslmode=disable"
$env:ANALYST_DATABASE_URL = "postgresql://a5_analyst:只读密码@主机:5432/a5kg?sslmode=disable"
python analytics\server.py
```

直接双击 `index.html`（`file://`）不会发任何统计请求，离线单文件照样能用。

环境变量：

| 变量 | 默认 | 说明 |
| --- | --- | --- |
| `PORT` | `8080` | 监听端口 |
| `HOST` | `0.0.0.0` | 监听地址 |
| `DATABASE_URL` | 无（必填） | PostgreSQL 应用账号连接串，启动时用它建表、写埋点、看看板 |
| `ANALYST_DATABASE_URL` | 无 | 只读账号连接串；配了才开放在线 SQL 取数，不配看板照常 |
| `ADMIN_TOKEN` | 随机生成 | 后台密码；不设会随机生成并打印一次（设了则日志不打印密码） |
| `WEB_DIR` | 项目根目录 / `/app/web` | 静态文件目录 |
| `TZ_OFFSET_HOURS` | `8` | 看板按哪个时区切天/小时 |
| `TRUST_PROXY` | `auto` | 是否相信 `X-Forwarded-For`。`auto`：只有直连来源是内网/回环地址（同机代理或 Sealos ingress）才信；`1` 总是信；`0` 从不信（直接对公网暴露、没有反代时设成 `0`） |

## 当前线上部署（2026-12-17，Sealos 杭州区）

| 项 | 值 |
| --- | --- |
| 图谱首页 / 看板 | `https://whvyyxyifxcl.sealoshzh.site/` 、`https://whvyyxyifxcl.sealoshzh.site/admin` |
| 应用 | `a5-kg`，1 实例，CPU 100m / 内存 256Mi，容器端口 8080（公网 https） |
| 镜像 | `ghcr.io/uzhang06-cpu/avengers5-kg:latest`，推送 `analytics/**` 后由 `.github/workflows/docker-publish.yml` 自动构建（linux/amd64）并推到 GHCR |
| 数据库 | `a5-pg`（PostgreSQL 16.4），0.5 Core / 512Mi / 磁盘 3Gi，内网 `a5-pg-postgresql.ns-lcx71hsw.svc:5432`，业务库 `a5kg` |
| 账号 | 读写 `postgres`；只读 `a5_analyst`（应用启动时自动创建授权） |
| 密钥 | `ADMIN_TOKEN`、`DATABASE_URL`、`ANALYST_DATABASE_URL` 只配在 Sealos 应用管理的「环境变量」里，不在仓库里 |

改了后端代码要上线：`git push` 到 main → 等 GitHub Actions 的 `build-app-image` 跑完 → 在 Sealos 应用管理里点 `a5-kg` 的「重启」（镜像 tag 是 `latest`，重启拉新镜像）。

## 部署到 Sealos

线上是两块：**一个 PostgreSQL 数据库应用** + **一个 a5-kg 应用**。应用无状态，数据库单独管数据。

### 1. 建 PostgreSQL 数据库应用

在 Sealos 桌面/应用商店里新建数据库，类型选 **PostgreSQL**（低配即可，记得开持久化/备份），命名如 `a5-pg`。部署好后记下：

- 内网 Host（形如 `postgresql-postgresql.ns-xxxx.svc`）、端口 `5432`
- 管理员用户名（一般是 `postgres`）和密码
- 默认库是 `postgres`；新建一个业务库：

```sql
CREATE DATABASE a5kg;
```

（用数据库应用自带的连接/终端，或者用 DBeaver 连上执行一次。）

### 2. 构建并推送应用镜像（linux/amd64）

```powershell
# 在项目根目录（复联5知识图谱）执行；先 docker login
docker buildx build --platform linux/amd64 -f analytics/Dockerfile -t <dockerhub用户名>/a5-kg:2.0.0 --push .
```

国内构建慢加 `--build-arg PIP_INDEX_URL=https://pypi.tuna.tsinghua.edu.cn/simple`。没有 Docker 的替代方案：在 Sealos Devbox 里上传源码，用 Devbox「发布版本」打成镜像，再在应用管理里引用（按钮以控制台为准）。

### 3. 在 Sealos「应用管理」创建应用 a5-kg

| 字段 | 填什么 |
| --- | --- |
| 镜像 | `<dockerhub用户名>/a5-kg:2.0.0` |
| 部署模式 / 实例数 | 固定 1 个即可；现在数据在数据库里，多实例也不丢数（每个实例最多 8 + 4 = 12 个连接，没配只读账号时 8 个） |
| CPU / 内存 | 最小规格够用 |
| 容器端口 | `8080`，协议选 `https`（自动签发证书、分配公网域名） |
| 环境变量 | `DATABASE_URL` = `postgresql://postgres:<数据库密码>@<内网Host>:5432/a5kg?sslmode=disable`<br>`ANALYST_DATABASE_URL` = `postgresql://a5_analyst:<自己定的只读密码>@<内网Host>:5432/a5kg?sslmode=disable`<br>`ADMIN_TOKEN` = 你的后台密码（建议用 Sealos Secret 注入） |
| 存储卷 | 不需要（数据在 PostgreSQL 里） |

密码里有 `@ : / # ?` 等特殊字符要做 URL 编码（例如 `@` 写成 `%40`）。数据库若要求 SSL，把 `sslmode=disable` 改成 `sslmode=require`。**不需要**在 Sealos 上单独暴露数据库端口：看板和 SQL 取数都通过应用容器访问数据库；只有你要用 DBeaver 等直连时才考虑给数据库开对外地址。

### 4. 验证

- 打开公网域名就是图谱；点几个节点、筛一下、搜一下
- 打开 `https://xxx.xxxx.sealos.run/admin`，输入 `ADMIN_TOKEN`：能看 PV/UV/停留，往下能看到「在线 SQL 取数」，选模板 01 点运行有数据
- 应用日志应有：`表结构检查完成（PostgreSQL …）`、`只读账号 a5_analyst 已就绪`、`只读连接池就绪 …，在线 SQL 取数已开启`
- `python analytics/query.py --api https://xxx.xxxx.sealos.run --token <ADMIN_TOKEN> "SELECT count(*) FROM analytics.sessions"` 能出结果

### 5. 运维备忘

- **备份**：PostgreSQL 应用本身可开自动备份；手动导出用 `pg_dump`（容器里 `kubectl exec -n <namespace> <pod名> -- pg_dump -U postgres a5kg > backup.sql`，具体 pod 名以控制台为准）。在线取数只读，不会改数据。
- **清空数据**：用管理员账号执行 `TRUNCATE analytics.events, analytics.sessions RESTART IDENTITY;`。
- **改只读密码**：改 `ANALYST_DATABASE_URL` 里的密码并重启应用，启动时会自动同步到数据库账号。
- **查故障**：`/healthz` 返回 503 说明应用连不上数据库（先看数据库应用是否在运行、内网 Host 是否写对）；日志里的 `[db]`、`[collect]`、`[query]` 前缀分别对应启动、埋点写入、在线取数。

## 接口速查

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/` | 图谱首页（gzip + ETag） |
| GET | `/admin` | 后台看板页面 |
| GET | `/healthz` | 健康检查（含数据库 ping） |
| POST | `/api/collect` | 埋点上报。体 `{ "sid": "...", "vid": "...", "events": [ {"t": "page_view", "ref": "..."}, {"t": "dwell", "dur": 12345}, {"t": "node_view", "value": "tony", "name": "钢铁侠"} ] }`，一次最多 40 条，16KB 上限 |
| GET | `/api/stats?days=30` | 看板数据，`Authorization: Bearer <ADMIN_TOKEN>`，`days` 1–365 |
| GET | `/api/sql/samples` | 查询模板列表 + 是否开启在线取数，同上鉴权 |
| POST | `/api/query` | 在线只读取数。体 `{"sql": "SELECT ...", "max_rows": 500}`，同上鉴权；返回 `{columns, rows, rowCount, truncated, elapsedMs}`；SQL 有问题 400，没配只读账号 503 |

## 以后想加指标

- 新埋点事件：`_src/app.js` 里调 `track('事件名', { value, name })`，同时把事件名加进 `analytics/db.py` 的 `EVENT_TYPES` 白名单；改完 `python _src/build.py` 重新生成 `index.html`。
- 新看板指标：在 `db.py` 的 `compute_stats` 里加 SQL 和字段，`admin.html` 的 `render` 里加卡片。
- 新表/改表：改 `analytics/schema.sql`（保持幂等，比如 `ADD COLUMN IF NOT EXISTS`），重启应用自动执行。

## 关于旧版

上一版用 SQLite 单文件存数据（`analytics/data/analytics.db`、`run_sql.py`、`DATA_DIR` 环境变量）。现在已经换成 PostgreSQL，旧的 `analytics.db` 不再被读取，`DATA_DIR` 也不再使用；如果之前部署过旧版并想保留数据，可以写个小脚本把 `sessions` / `events` 两张表导入 PostgreSQL（列名有变化：`sid→session_id`、`vid→visitor_id`、`pv→page_views`、`last_seen→last_seen_at`、`entry→entry_path`；时间从 Unix 秒转 `to_timestamp(ts)`；`day` 列新表没有，由查询时按北京时间计算）。
