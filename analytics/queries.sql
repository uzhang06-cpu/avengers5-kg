-- 复联5知识图谱 · 常用取数 SQL（PostgreSQL 方言）
-- 两种跑法（都是在线查生产库）：
--   1) 后台 /admin 页面底部「在线 SQL 取数」：从模板下拉选一条，或把下面任意一条粘进去点运行
--   2) 命令行：python analytics/query.py --api <线上地址> --token <ADMIN_TOKEN> --file analytics/queries.sql
-- 说明：
--   analytics.sessions 表：一行 = 一个会话。started_at / last_seen_at 是 timestamptz（UTC 存储）；
--     duration_ms 是停留时长（毫秒，页面可见时间累计）；page_views 是会话内浏览次数；device 是 电脑/手机/平板；
--     referrer 是来源域名；entry_path 是入口路径。
--   analytics.events 表：一行 = 一次点击/搜索/筛选（只追加）。occurred_at 是 timestamptz（UTC，服务端入库时间）；
--     event_type 和 value / name 取值：
--       node_view（点开人物，value=人物 id，name=称号）
--       edge_view（点开关系，value=关系 id，name=关系名）
--       search（搜索并点开结果，name=搜索词，value=点开的角色）
--       filter（筛选条件，value='life:dead' 这种「分组:值」，分组只有 factions / life / era / release 四个；name='生死 · 已牺牲'）
--       filter_open / filter_reset / legend_open（打开筛选面板 / 清空筛选 / 打开图例，value、name 为空）
--   时间：库里存 UTC，按北京时间看用  started_at AT TIME ZONE 'Asia/Shanghai'。
--   打开页面本身不记 events，浏览量看 sessions.page_views。

-- 01 总览：会话数、浏览量、访客数、平均/中位/最长停留、10 秒内离开占比
SELECT count(*) AS "会话数",
       sum(page_views) AS "浏览量",
       count(DISTINCT visitor_id) AS "访客数",
       round(avg(duration_ms) / 1000.0, 1) AS "平均停留秒",
       round((percentile_cont(0.5) WITHIN GROUP (ORDER BY duration_ms::float8) / 1000.0)::numeric, 1) AS "中位停留秒",
       round(max(duration_ms) / 1000.0, 1) AS "最长停留秒",
       round(100.0 * count(*) FILTER (WHERE duration_ms < 10000) / NULLIF(count(*), 0), 1) AS "10秒内离开占比"
FROM analytics.sessions;

-- 02 按天：浏览量、访客数、会话数、平均停留（北京时间自然日）
SELECT (started_at AT TIME ZONE 'Asia/Shanghai')::date AS "日期",
       sum(page_views) AS "浏览量",
       count(DISTINCT visitor_id) AS "访客数",
       count(*) AS "会话数",
       round(avg(duration_ms) / 1000.0, 1) AS "平均停留秒"
FROM analytics.sessions
GROUP BY 1
ORDER BY 1;

-- 03 一天里哪些小时人最多（按会话开始时间，北京时间 0-23）
SELECT extract(hour FROM started_at AT TIME ZONE 'Asia/Shanghai')::int AS "小时",
       count(*) AS "会话数",
       count(DISTINCT visitor_id) AS "访客数"
FROM analytics.sessions
GROUP BY 1
ORDER BY 1;

-- 04 停留时长分布
SELECT CASE
         WHEN duration_ms < 10000 THEN '0-10 秒'
         WHEN duration_ms < 30000 THEN '10-30 秒'
         WHEN duration_ms < 60000 THEN '30-60 秒'
         WHEN duration_ms < 180000 THEN '1-3 分钟'
         WHEN duration_ms < 300000 THEN '3-5 分钟'
         ELSE '5 分钟以上'
       END AS "时长段",
       count(*) AS "会话数",
       round(100.0 * count(*) / (SELECT count(*) FROM analytics.sessions), 1) AS "占比"
FROM analytics.sessions
GROUP BY 1
ORDER BY min(duration_ms);

-- 05 设备分布
SELECT device AS "设备",
       count(*) AS "会话数",
       count(DISTINCT visitor_id) AS "访客数",
       round(100.0 * count(*) / (SELECT count(*) FROM analytics.sessions), 1) AS "占比"
FROM analytics.sessions
GROUP BY device
ORDER BY "会话数" DESC;

-- 06 流量来源 Top 15
SELECT referrer AS "来源",
       count(*) AS "会话数",
       count(DISTINCT visitor_id) AS "访客数",
       round(avg(duration_ms) / 1000.0, 1) AS "平均停留秒"
FROM analytics.sessions
GROUP BY referrer
ORDER BY "会话数" DESC
LIMIT 15;

-- 07 哪个角色被点开最多
SELECT name AS "人物",
       value AS "id",
       count(*) AS "点开次数",
       count(DISTINCT visitor_id) AS "点开人数",
       count(DISTINCT session_id) AS "覆盖会话数"
FROM analytics.events
WHERE event_type = 'node_view'
GROUP BY value, name
ORDER BY "点开次数" DESC
LIMIT 20;

-- 08 哪条关系被点开最多
SELECT name AS "关系",
       value AS "id",
       count(*) AS "点开次数",
       count(DISTINCT visitor_id) AS "点开人数"
FROM analytics.events
WHERE event_type = 'edge_view'
GROUP BY value, name
ORDER BY "点开次数" DESC
LIMIT 20;

-- 09 搜索词：搜了什么、最后点开了谁
SELECT name AS "搜索词",
       value AS "点开的角色",
       count(*) AS "次数",
       count(DISTINCT visitor_id) AS "人数"
FROM analytics.events
WHERE event_type = 'search'
GROUP BY name, value
ORDER BY "次数" DESC
LIMIT 20;

-- 10 筛选条件使用排行
SELECT name AS "筛选项",
       value AS "代码",
       count(*) AS "点选次数",
       count(DISTINCT visitor_id) AS "人数"
FROM analytics.events
WHERE event_type = 'filter'
GROUP BY value, name
ORDER BY "点选次数" DESC
LIMIT 20;

-- 11 各类操作总次数（点人物 / 点关系 / 搜索 / 筛选 / 打开面板 / 图例）
SELECT event_type AS "操作类型",
       count(*) AS "次数",
       count(DISTINCT visitor_id) AS "人数",
       count(DISTINCT session_id) AS "会话数"
FROM analytics.events
GROUP BY event_type
ORDER BY "次数" DESC;

-- 12 每个访客来过几次（看回访）
SELECT "会话数", count(*) AS "访客数"
FROM (SELECT visitor_id, count(*) AS "会话数" FROM analytics.sessions GROUP BY visitor_id) t
GROUP BY "会话数"
ORDER BY "会话数";

-- 13 新访客 vs 回访访客（按天）
WITH per_day AS (
  SELECT visitor_id, (started_at AT TIME ZONE 'Asia/Shanghai')::date AS day
  FROM analytics.sessions
), first_seen AS (
  SELECT visitor_id, min(day) AS first_day FROM per_day GROUP BY visitor_id
)
SELECT p.day AS "日期",
       count(DISTINCT p.visitor_id) FILTER (WHERE f.first_day = p.day) AS "新访客",
       count(DISTINCT p.visitor_id) FILTER (WHERE f.first_day < p.day) AS "回访访客"
FROM per_day p
JOIN first_seen f USING (visitor_id)
GROUP BY p.day
ORDER BY p.day;

-- 14 行为分组：点开过人物 / 只点过关系、搜索或筛选 / 只看首页啥也没点，各自平均停留
SELECT CASE
         WHEN EXISTS (SELECT 1 FROM analytics.events e WHERE e.session_id = s.session_id AND e.event_type = 'node_view') THEN '点开过人物'
         WHEN EXISTS (SELECT 1 FROM analytics.events e WHERE e.session_id = s.session_id) THEN '只点过关系/搜索/筛选'
         ELSE '只看首页，啥也没点'
       END AS "行为",
       count(*) AS "会话数",
       round(avg(s.duration_ms) / 1000.0, 1) AS "平均停留秒",
       round(max(s.duration_ms) / 1000.0, 1) AS "最长停留秒"
FROM analytics.sessions s
GROUP BY 1
ORDER BY "平均停留秒" DESC;

-- 15 点开某人物的会话平均停留（先按「会话 + 人物」去重，同一会话反复点同一个人只算一次；样本 >= 2 个会话才列出）
SELECT e.name AS "人物",
       count(*) AS "点开会话数",
       round(avg(s.duration_ms) / 1000.0, 1) AS "这些会话平均停留秒"
FROM (SELECT DISTINCT session_id, value, name FROM analytics.events WHERE event_type = 'node_view') e
JOIN analytics.sessions s ON s.session_id = e.session_id
GROUP BY e.value, e.name
HAVING count(*) >= 2
ORDER BY "这些会话平均停留秒" DESC
LIMIT 15;

-- 16 最近 30 个会话的行为流（按时间顺序：打开面板 > 点人物 > 搜索……；不含打开页面本身）
SELECT (s.started_at AT TIME ZONE 'Asia/Shanghai')::date AS "日期",
       to_char(s.started_at AT TIME ZONE 'Asia/Shanghai', 'HH24:MI') AS "开始时间",
       round(s.duration_ms / 1000.0) AS "停留秒",
       s.device AS "设备",
       COALESCE(
         (SELECT string_agg(e.event_type, ' > ' ORDER BY e.occurred_at, e.id)
            FROM analytics.events e WHERE e.session_id = s.session_id),
         '(没有点击操作)'
       ) AS "行为流"
FROM analytics.sessions s
ORDER BY s.started_at DESC
LIMIT 30;

-- 17 最近 40 个会话明细（全量，不限天数；时间这里带年份，后台「最近访问」表只显示所选天数内的会话和 月-日 时:分）
SELECT to_char(started_at AT TIME ZONE 'Asia/Shanghai', 'YYYY-MM-DD HH24:MI') AS "进入时间",
       to_char(last_seen_at AT TIME ZONE 'Asia/Shanghai', 'YYYY-MM-DD HH24:MI') AS "最后活动",
       round(duration_ms / 1000.0, 1) AS "停留秒",
       page_views AS "浏览",
       device AS "设备",
       referrer AS "来源",
       entry_path AS "入口"
FROM analytics.sessions
ORDER BY started_at DESC
LIMIT 40;
