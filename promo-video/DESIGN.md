# DESIGN.md — 复联5 人物关系图谱 · 30s 推广视频

> 模式：**自主自由创作**（用户一次性授权，全流程自主决策，不逐阶段等待确认）。
> 规格：1920×1080 / 30fps / 900 帧 = 30.0s / 中文文案 / 带 BGM。
> 交付：`out/promo.mp4`（带 BGM）+ `out/promo-nobgm.mp4`（去 BGM、保留全部 SFX），同一时间线靠 `bgm` inputProp 分流。

---

## 1. 产品简报

- **产品**：复联5（Avengers: Doomsday）人物关系图谱 —— 单文件网页 `index.html`（由 `_src` 经 `python _src/build.py` 生成）。
- **核心价值**：把 35 位人物、86 段关系、11 个阵营画成一张可交互的关系图；支持搜索人物档案、点开连线看"大白话"关系解说、按阵营筛选。
- **受众**：上映前想快速理清人物关系的漫威观众 / 影迷；也作为作者（AI 产品经理）的 vibe coding 作品展示。
- **记忆点（视频里必须让观众记住的 5 件事）**：
  1. 毁灭博士一个人连着 13 条关系（关系网的核心）；
  2. 35 位人物、86 段关系、11 个阵营，一张图看清；
  3. 钢铁侠没复活，长着同一张脸的是毁灭博士（搜索"钢铁侠"→打开的是托尼档案，点明身份）；
  4. 选「X战警」，全图只剩 7 个人、13 条关系；
  5. 点开一条连线（雷神—洛基「冤种兄弟」），大白话讲清这段关系。
- **调性**：深空暗色 + 玻璃拟态 + 金红品牌渐变，正片预告片式的聚光与颗粒质感。
- **数据合规**：页面底部自带声明（原文）："数据截至 2026.12.14 · 仅基于官方预告、主创访谈、片尾彩蛋与已上映作品，不含剧透 · 头像为公开宣传素材裁切，仅作影迷交流"；视频只展示页面本身的公开演示数据，不引入任何个人/内部/实时数据。

## 2. 视觉方向

**一句话**：从产品自身的深空底、玻璃面板、金→橙→红品牌渐变出发，用"舞台聚光 + 3D 页面相机 + 真实页面纹理"讲产品，而不是另造一套宣传片皮肤。

- 所有页面画面来自真实 `index.html` 的 Playwright 截屏（dsf 2–4 超采样纹理），不手搓 UI 复刻。
- 开场/收尾为非复刻场景：品牌标（BrandMark）直接复刻产品 SVG 的三段渐变、轨道虚线与 A 字路径。
- **styleframe 跳过说明**：拍摄对象与视觉 token 全部来自真实页面的既有设计系统（颜色、字体、圆角、玻璃面已由产品定义），不存在需要探索的新美术风格；按 pipeline 允许在自主模式下跳过独立 styleframe，直接以 `index.html` 真实截图为视觉锚点，逐镜头静帧自检。
- 配色只做两处克制扩展：金色高亮条 `#FBBF24`（字幕/字卡强调）、青色 `#22D3EE`（S6 连线光轨的终点色），均取自页面既有阵营色/品牌色。

## 3. 设计 tokens（取自产品 `_src/style.css`，`src/theme.ts`）

| 类别 | token | 值 |
|---|---|---|
| 表面 | bg0 / bg1 / bg2 | `#090B10` / `#0D111B` / `#111625` |
| 文字 | text → text4 | `#F1F5F9` / `#A8B3C7` / `#738096` / `#4C586E`；高亮 `#F8FAFC` |
| 玻璃 | glass / glassStrong | `rgba(13,17,27,0.62)` / `rgba(11,15,24,0.9)` |
| 品牌 | goldHi → gold → red | `#FDE68A` → `#F59E0B` → `#EF4444` |
| 扩展 | goldBar / cyan / xmen / emerald / ink | `#FBBF24` / `#22D3EE` / `#3B82F6` / `#34D399` / `#14110C` |
| 字体 | FONT_SANS | `"Noto Sans SC"` 可变字重（100–900，本地 `fonts/NotoSansSC-VF.ttf`） |
| 字体 | FONT_MONO | `"Promo Mono"`（`fonts/consola.ttf` / `consolab.ttf`） |
| 字号 | 字标 132 / 字卡 118 / 字幕 58 / 眉题 36 / 微字 36 / 卡眉题 32 | 满足 Q11（字幕 ≥56px、辅助 ≥32px） |

**动效 tokens**（`src/lib/polish.tsx`）：
- 缓动：`snappy(0.2,0.8,0.2,1)`、`out(0.16,1,0.3,1)`、`smooth`、`swift(0.45,0,0.15,1)`、`exit(0.7,0,0.84,0)`、`overshoot(0.34,1.56,0.64,1)`。
- 质感：`Grain` 胶片颗粒（0.06–0.07）、`SpeedBlur` 速度模糊、`Motes` 空气尘埃（30 粒，固定种子 11）、全片唯一 glint（S0 的「5」一次）。
- 确定性：全部随机来自 mulberry32 / hash，无 `Date.now` / `Math.random`。

## 4. 需求 → 执行决策表

| 需求 | 执行决策 | 理由 |
|---|---|---|
| 30 秒卡死 | 900 帧，镜头切点全部落在 BGM 拍点上（b4/b12/b16/b24/b32/b36/b44/b51） | 强节奏 tech-house，切点卡拍最稳 |
| 开场 3 秒内抓住人 | S0 品牌标 + 字标 94f（~3.1s），随后 S1 聚光锁定毁灭博士 | 先给"谁是核心"的钩子 |
| 讲清 4 个功能 | 总览 / 搜索 / 筛选 / 连线各占一个镜头，各配一句大白话字幕 | 一个镜头只讲一个动效 |
| 真实页面质感 | 真实截屏 + PageCam（平推/3D 推近）+ 高倍超采样局部纹理 | 复刻页面必须用真实截图 |
| 电影感 | 聚光手电、3D 推近、浮起注记、归位冲击、收尾合影飞入 | 单主角完整动作弧 + 物理隐喻 |
| 品牌收束 | S6 9 个真实页面元素飞入合影 + 字标落定 + 停留 ≥1s 再淡出 | R1 字标 hold 预算 |
| 音乐 | `bgm-tech-house.mp3`，124.018 BPM，拍网格拟合平均误差 2.7ms | 用户选定素材库 BGM |
| 音效 | Freesound CC0，22 个文件，50 个 cue，全部按"动作峰值帧"钉帧 | sound-design §4.6 |
| 后期可换音乐 | `bgm` inputProp 出两版 MP4 | SKILL 第 5 条 |
| 可二次微调 | `src/workbench.ts` 清单接入动效工作台 | workbench.md §2–3 |

## 5. 功能 → 镜头映射

| 产品功能 / 内容 | 镜头 | 主运动语法 |
|---|---|---|
| 品牌 / 片名 | S0 开场字标 | 轨道标志组装 → 字标逐字落墨 → 打字机眉题 → 单个 glint |
| 核心钩子：毁灭博士 & 13 条关系 | S1 聚光锁定 | 舞台灯游走 → 锁定 → 3D 推近（rotateX/Y/Z）→ 主角节点浮起 → 悬浮注记 + 马克笔高亮 → 归位冲击 |
| 全景总览：35 人 / 86 关系 / 11 阵营 | 字卡① → S2 拉远看全图 | 大字卡 → 从 X 战警特写拉远到全图，阵营浮标 |
| 搜索人物档案（钢铁侠→毁灭博士） | S3 搜索档案 | 推近搜索框 → 逐字打字 → 结果行展开 → 点击 → 金色光圈（iris）从点击点展开选中态底图 + 相机拉回 + 档案抽屉滑入 |
| 按阵营筛选 | 字卡② → S4 筛选 X 战警 | 大字卡 → 点击筛选按钮 → 面板展开 → 选 X 战警 → 镜头下移 → 完成 → 拉回全图只剩 7 人 13 线 |
| 点开连线看关系解说 | S5 点开连线档案 | 推近连线 → 暗场走廊 → 光轨画出 → 标签弹出 → 点击 → 金色光圈（iris）从标签展开选中态底图 + 相机拉回 → 关系抽屉滑入 |
| 品牌收束 + 行动号召 | S6 合影收尾 | 9 个真实页面剪影四方飞入合影 → 字标落定 → 金线收束 → 副标 + 数据微字 → 停留 → 淡出 |

## 6. 分镜表

| # | 镜头 | 帧段（时长） | 画面内容 | 文案 / 字幕 | 转场 | 关键 SFX |
|---|---|---|---|---|---|---|
| S0 | 开场字标（非复刻） | 0–94（94f / 3.13s） | bg-empty 深空底；BrandMarkTile 轨道组装；字标"复联5 人物关系图谱"逐字落墨，"5"金色渐变 + 单次 glint；眉题打字机 | 眉题：AVENGERS: DOOMSDAY · 开画前速通 | 尾部上浮虚化退出 | soft-hit、Shine Chime |
| S1 | 聚光锁定毁灭博士（真实页面 3D） | 94–210（116f / 3.87s） | 全图暗场；手电光池游走 → 锁毁灭博士 → 3D 推近（zoom 2.15）；毁灭博士节点从页面拔起悬浮（38–48）、轮廓光束两圈、注记浮起 + 金色马克笔高亮（62–74）、节点归位落定（70–86，LAND=86） | 注记：毁灭博士一个人，/ 连着 13 条关系。 | 硬切（卡拍） | Switch、Whoosh、Low Thud、Cinematic Woosh、Shine Chime、Impact |
| 卡① | 引导字卡 A | 210–268（58f） | 深空底；眉题 + 两行大字逐块错峰上浮（START 2 / GAP 3 / LINE_PAUSE 4），文字 lf 29 全部落定，"一张图"金色渐变 + 下划线生长（lf 24–36，成片 234–246） | 01 · 全景总览 / 35 位人物，86 段关系 / 谁跟谁有过节，*一张图*看清。 | 淡出 8f（lf 50–58） | Transition Swoosh、soft-hit（峰值 lf 30 = 下划线绘制约 80% 处） |
| S2 | 拉远看全图（真实页面 2D） | 268–384（116f） | 从 X 战警阵营特写（zoom 1.72）平滑拉远到全图 1.0；蓝色阵营浮标"X战警 · 7 人" | 字幕（from +28）：*11 个阵营*，按颜色分区，一眼看清谁跟谁一伙。 | 边缘暗角渐入 | Low Thud、Cinematic Woosh 011、Shine Chime |
| S3 | 搜索档案（真实页面 2D+抽屉） | 384–500（116f） | 推近搜索框（zoom 2.6）；逐字键入"钢铁侠"；结果行展开；光标点击（lf 44）；金色光圈（iris）从点击点展开，圈内揭示选中态真实底图（lf 45–57，半径按相机 zoom 补偿，金边为放大版点击涟漪），同时相机 lf 42→60 连续拉回全图（无跳切）；档案抽屉在屏幕空间从右滑入（lf 47–65）；结尾缓推托尼档案 | 字幕（from +40）：钢铁侠没复活。/ 长着同一张脸的，是*毁灭博士*。 | 点击点 iris 揭示（lf 45–57）+ 相机连续拉回，无全屏闪帧 | 键盘 ×3、Switch、Mouse Click、Swoosh、Shine Chime |
| 卡② | 引导字卡 B | 500–558（58f） | 同字卡①（一行一段，文字 lf 26 落定、下划线 lf 21–33，成片 521–533） | 02 · 筛选人物 / 想只看 X 战警？ / 用「*筛选人物*」，按阵营挑人。 | 淡出 8f（lf 50–58） | Sub Drop（音乐 drop 垫底，0.10）、Swoosh、soft-hit（峰值 lf 27 = 下划线绘制约 80% 处） |
| S4 | 筛选 X 战警（真实页面 2D） | 558–674（116f） | 平视 → 推近"筛选人物"按钮 → 面板展开 → 点 X 战警 chip（29，面板两态真实截图硬切，lf 32）→ 镜头下移看命中数（FRAME_B 1520,745,2.4，命中行与完成按钮在字幕之上）→ 点完成（58）→ 面板收起 → 拉回全图显示筛选后真实截图（7 人 13 线） | 字幕（from +31）：选「X战警」，全图只剩 *7 个人、13 条关系*。 | 面板 dx/scale + 截图交叉淡化（61–71） | Mouse Click ×3、soft-hit、Whoosh、Cinematic Woosh、Shine Chime |
| S5 | 点开连线档案（真实页面 2D+光轨） | 674–776（102f） | 全图 → 推近雷神—洛基连线（zoom 2.2）→ 暗场走廊遮罩 + 光轨从雷神画向洛基（12–28）→ 标签"冤种兄弟"弹出 → 光标点击（36）→ 金色光圈（iris）从标签点展开，圈内揭示选中态真实底图（lf 37–49），相机 lf 34→50 连续拉回全图 → 关系抽屉在屏幕空间滑入（lf 38–56）→ 镜头缓推到"雷神+洛基+标签在上、抽屉在右"的构图（lf 56→78） | 字幕（from +40）：点开连线，*大白话*讲清这段关系。 | 标签点 iris 揭示（lf 37–49）+ 相机连续拉回，无全屏闪帧 | Low Thud、Whoosh ×2、Shine Chime ×2、Mouse Click、Swoosh |
| S6 | 合影收尾（非复刻 + 真实剪影） | 776–900（124f / 4.13s） | 深空底 + 虚化全图；9 个真实页面剪影（品牌标/搜索条/统计胶囊/档案抽屉/筛选面板/毁灭博士头像/连线快照/手机版/筛选条）四方飞入合影（cue lf 2–18，lf 30 全部落定）；字标落定（~830 字符全部落定，无 glint）；金线展开（lf 46–58）；副标与数据微字（lf 54–72） | 字标：复联5 人物关系图谱 / 开画前，先把人认全。/ AVENGERS: DOOMSDAY · 35 人物 · 86 关系 · 11 阵营 | 尾部 10f 淡出到 #05070B（lf 114–124 = 成片 890–900） | Cinematic Woosh、Riser Hit（b53）、Low Thud、Sparkle Burst（b55） |

## 7. 帧时间线（拍点 = BGM 拟合网格）

- BGM：`bgm-tech-house.mp3`（已拷入 `public/audio/bgm.mp3`），librosa 网格拟合：BPM 124.018，T=0.4838003548s，t0=0.2532584099s，网格拟合平均 2.7ms / 最大 18.2ms（`scripts/analyze_bgm.py`、`scripts/bgm_grid.py`，结果在 `analysis/beat_data.json`）。
- 公式（`src/Main.tsx`）：
  - `beatF(n) = round(BGM_START + OUTPUT_AUDIO_OFFSET_F + (SOURCE_BEAT0 + n·BEAT_INT)·30)`
  - `sfx.from = round(targetPeakFrame − SOURCE_PEAK_LAG_F[src] − OUTPUT_AUDIO_OFFSET_F)`
  - `BGM_START = round(28 − OUTPUT_AUDIO_OFFSET_F)`，源曲 t=0 落在成片第 28 帧。
  - `OUTPUT_AUDIO_OFFSET_F`：渲染管线音频时延，首轮渲染后对成片抽轨与 SFX 源文件做互相关实测（见 §7.2）。
- 拍点表（拍号 → 成片帧，偏移 1.28 时）：b0=36, b4=94, b8=152, b12=210, b16=268, b20=326, b24=384, b28=442, b32=500, b36=558, b40=616, b44=674, b47=718, b48=733, b51=776, b53=805, b55=834。
- 镜头切点：0 / 94(b4) / 210(b12) / 268(b16) / 384(b24) / 500(b32) / 558(b36) / 674(b44) / 776(b51) / 900。字幕入点：296（S2+28）、424（S3+40）、589（S4+31）、714（S5+40）。
- 注：DESIGN 的 S2–S6 为分镜序号；源码文件名沿用镜头卡编号（S3Overview / S4Search / S5Filter / S6Edge / S7Outro），二者指同一镜头。
- 整画面级冲击（R4）：全片 0 处全屏闪白/闪金帧。S3、S5 的状态切换是元素级 iris 光圈 + 相机连续拉回（无跳切、无满屏覆盖）；S1 归位（180）与 S6 字标 riser→impact（805）为元素层动效。全片无抖动镜头（Q3）。
- BGM 音量包络：0→14 帧淡入（EASE.smooth）；静区 0.30；448→470 升到 0.34（进 drop，b32=500）；738→758 升到 0.38（收尾能量峰，进 b53=805）；846→末帧淡出。SFX 音量按终版实测重配（见 §8.2–8.3）。

### 7.1 关键帧预算（R1 / Q 系列自检）

| 检查 | 结果 |
|---|---|
| 字标落定 hold ≥1s（R1） | S0：字标 ~34 帧完成，82 帧起退场 → 持 48f（1.6s）；S6(收尾)：字符约 830 全部落定，890 起淡出 → 持 60f（2.0s） |
| 批量动效收尾留 0.5s（15f） | 收尾 9 个剪影 lf 2–18 飞入、lf 30 全部落定，字标 ~830 落定后 ~60f 纯停 |
| 字幕 ≥56px（Q11） | 4 条字幕均 58px（实测字高 55–58px）；S0 眉题 36px（字高 ~32px）；S1 人名标签 17.5px（×zoom 2.15 后实测 ~36px）；S6 微字 36px（字高 ~32px）；字卡眉题 32px |
| 字幕停留可读 | S2 88f(2.9s) / S3 76f(2.5s，约 8.3 字/秒) / S4 85f(2.8s) / S5 62f(2.1s)，入 10f 淡入 |
| 字卡停留 | 卡①：文字 lf 29 落定、下划线 lf 24–36，lf 50 起 8f 淡出 → 完整停留 14f（0.47s），可视 ~33f；卡②：文字 lf 26 落定、下划线 lf 21–33 → 完整停留 17f（0.57s），可视 ~35f |
| 全片单 glint（Q4） | 仅 S0 的「5」一次；收尾字标不做 glint |
| 静止构图 / 呼吸 | 每个镜头结尾均有 ≥0.5s 稳定段；S1 归位后 30f 稳定；S4 结尾 30f 稳定 |

## 8. 声音设计

### 8.1 SFX 选材

- 来源：Freesound（全部 CC0 1.0），经 skill 的 `sfx-source.py` 搜索、详情页复核许可、下载 MP3 预览到 `public/audio/sfx/`；22 个文件、哈希、来源 URL、作者与许可记录在 `public/audio/sfx/audio-manifest.json`，署名见 `public/audio/sfx/FREESOUND-CREDITS.md`。
- 动作语义映射：软击（soft-hit fs-653910）、低频落地（Low Thud fs-879272）、开关（Switch fs-842480）、机械键盘（fs-348238/348239）、鼠标点击（fs-678248）、各类 Whoosh（fs-812681/812682/812688、Cinematic Woosh fs-648729/648732）、过渡嗖声（fs-632763）、闪耀铃音（Shine Chime fs-879797）、Sparkle Burst（fs-880771）、Riser Hit（fs-511865）、Distorted Impact（fs-558238）、Sub Drop（fs-428073）。
- 每个文件取"能量峰值时间" `SOURCE_PEAK_LAG_F[src]`（`audio-manifest.json` 的 analysis.energy_peak_seconds × 30），让音效的**峰值**而不是开头落在画面动作帧上。

### 8.2 实测对齐记录（2026-12-15，终版两版成片实测）

- **渲染管线四要素**：Remotion 4.0.484 · 系统 Chrome（`remotion.config.ts` 的 `setBrowserExecutable`）· h264 High / yuvj420p / 1920×1080 / 30fps · AAC LC 48kHz 立体声 mp4（30.06s 容器，音轨 30.000s）。
- **探针与测法**（`scripts/measure_sync.py`）：ffmpeg 解码成片音轨与源文件为 48kHz float，对成片窗口与源波形做归一化互相关取峰值位置；搜索窗 ±24 帧（瞬态点击 / 键盘 ±6 帧）；多条同源 cue 重叠时按中位数 ±1f 剔除离群探针。
- **SFX 探针（11 条，带 BGM 版 / 无 BGM 版）**：S0 soft-hit 1.29f、S1 Switch 1.27f、S1 Low Thud 1.28f、S1 Distorted Impact 1.28f、S2 Low Thud 1.28f、S3 机械键盘 1.27f、S3 Mouse Click 1.27f、S4 chip Mouse Click 1.27f、S5 标签 Mouse Click 1.27f、S6 Riser Hit 1.28f、S6 Low Thud 1.29f（无 BGM 版 11/11 入列；带 BGM 版 S6 Low Thud 与 Riser Hit 重叠曾被误捕为离群值，不参与统计）→ 中位数 **1.27–1.28f**，极差 0.02f。
- **BGM 探针（6 个音乐窗口：40–88 / 222–264 / 560–640 / 640–700 / 700–770 / 820–870 帧）**：互相关得分 0.78–0.97，测得偏移全部 1.27f。
- **结论**：`OUTPUT_AUDIO_OFFSET_F = 1.28`（设计假设值 1.28 被实测确认：实测 1.27–1.28f，取 1.28 时拍点残差 ≤0.5f，公式不改）；`SOURCE_BEAT0 = 0.2532584…`、`BEAT_INT = 0.4838003…` 仍为源分析原值，源分析与输出偏移分开记账。
- **渲后拍点残差**（精确拍点帧 − `beatF`，实测偏移 1.27f）：b4 −0.07, b8 −0.02, b12 +0.04, b16 +0.10, b20 +0.15, b24 +0.21, b28 +0.27, b32 +0.32, b36 +0.38, b40 +0.43, b44 +0.49, b47 +0.03, b48 −0.45, b51 +0.09, b53 +0.12, b55 +0.14；全部 ≤0.5f，无系统性同向偏移（验收线 ≤3f）。
- **SFX 峰值帧残差**：`sfxFrom` 取整误差 ≤0.5f + 实测偏移波动 0.02f；峰值滞后按 `SOURCE_PEAK_LAG_F` 逐文件补偿。
- **混音实测**（`scripts/measure_mix.py`，真立体声逐声道）：带 BGM 版峰值 L −0.71 / R −0.64 dBFS，削波采样 0；无 BGM 版 L −2.91 / R −2.48 dBFS，削波采样 0。整体 RMS：带 BGM −19.91、SFX −23.16、BGM 估计（带 BGM 版 − 无 BGM 版）−22.68 dBFS。BGM 估计分段 RMS：S0 −31.3 / S1 −29.0 / 字卡① −28.6 / S2 −26.0 / S3 −25.0 / 字卡② −20.0 / S4 −20.2 / S5 −20.1 / S6 −20.1 dBFS。总混音分段 RMS：S0 −27.47 / S1 −21.83 / 字卡① −26.87 / S2 −22.95 / S3 −21.72 / 字卡② −18.49 / S4 −18.31 / S5 −17.34 / S6 −17.24 dBFS，收尾核心段 780–845 帧 −15.40 dBFS → 全片能量峰在收尾（b53 riser→impact→b55 sparkle，A4）。
- **调平记录**：首轮实测发现点击类与 Riser Hit 素材源峰值本身超过 0 dBFS 导致削波、Shine Chime / Sparkle Burst / Switch 源峰值仅 −10 ~ −4.6 dBFS 被 BGM 盖住，且 drop 段 BGM 抬得过高。已按实测重配：Mouse Click 0.58–0.62→0.34、Riser Hit 0.6→0.42、Low Thud（收尾）0.45→0.38；Shine Chime 0.30–0.42→0.80–0.85、Sparkle Burst 0.5→0.9、Switch 0.6–0.75→0.9–1.0、键盘 0.38–0.56→0.52–0.60、drop 段 whoosh / swoosh 上调 0.1–0.2；BGM 包络 quiet 0.30 / groove 0.34（原 0.4）/ outro 0.38；Sub Drop 0.26→0.10。终版每条 cue 在无 BGM 版中峰值 −11.7 … −2.5 dBFS，峰值高出同窗口 BGM 估计 RMS 至少 +9.2 dB（最低为 cue 44 关系抽屉 Shine Chime），CHECK 项 0。
- **两版一致性**：各 900 帧 / 30.000s；逐帧灰度比对平均绝对差 0.138 灰阶（0–255），单帧最大平均差 0.70 灰阶（f441），为两次 x264 编码的噪声级差异，画面内容与时间线一致；无 BGM 版保留全部 50 条 SFX，探针偏移 11/11 入列（1.27–1.29f），BGM 窗口相关分 <0.13（脚本按 0.5 门槛跳过）。

### 8.3 SFX cue 表（50 条；`from` 为 Sequence 起始帧，峰值目标帧 = from + 源峰值滞后 + 1.28）

| # | from | 峰值目标帧 | 音效 | 音量 | 时长(f) | 说明 |
|---|---|---|---|---|---|---|
| 1 | 8 | 10 | soft-hit (`fs-653910`) | 0.50 | 12 | S0 品牌标落地 soft-hit |
| 2 | 27 | 34 | Shine Chime (`fs-879797`) | 0.80 | 72 | S0 字标完成 / 「5」glint Shine Chime |
| 3 | 94 | 95 | Switch (`fs-842480`) | 0.90 | 10 | S1 舞台灯推闸 Switch |
| 4 | 97 | 105 | Whoosh 051 (`fs-812688`) | 0.30 | 40 | S1 光池游走 Whoosh |
| 5 | 117 | 119 | Low Thud (`fs-879272`) | 0.50 | 18 | S1 光池锁定毁灭博士 Low Thud |
| 6 | 113 | 133 | Cinematic Woosh 010 (`fs-648729`) | 0.46 | 52 | S1 3D 推近 Cinematic Woosh |
| 7 | 139 | 146 | Shine Chime (`fs-879797`) | 0.80 | 60 | S1 轮廓光束第一圈 Shine Chime |
| 8 | 144 | 150 | Whoosh 045 (`fs-812682`) | 0.26 | 40 | S1 注记浮起 Whoosh |
| 9 | 162 | 164 | soft-hit (`fs-653910`) | 0.40 | 12 | S1 马克笔高亮 soft-hit |
| 10 | 174 | 180 | Distorted Impact (`fs-558238`) | 0.50 | 60 | S1 主角节点归位 Impact |
| 11 | 207 | 211 | Transition Swoosh (`fs-632763`) | 0.42 | 24 | 字卡 A 入场 Transition Swoosh |
| 12 | 238 | 240 | soft-hit (`fs-653910`) | 0.32 | 12 | 字卡 A 强调下划线 soft-hit |
| 13 | 267 | 269 | Low Thud (`fs-879272`) | 0.42 | 18 | S3 切入 X战警 特写 Low Thud |
| 14 | 277 | 310 | Cinematic Woosh 011 (`fs-648732`) | 0.42 | 70 | S3 拉远看全图 Cinematic Woosh 011 |
| 15 | 337 | 344 | Shine Chime (`fs-879797`) | 0.85 | 60 | S3 全图落定 Shine Chime |
| 16 | 383 | 385 | soft-hit (`fs-653910`) | 0.40 | 12 | S4 切入 soft-hit |
| 17 | 386 | 392 | Whoosh 044 (`fs-812681`) | 0.34 | 40 | S4 推近搜索框 Whoosh |
| 18 | 397 | 399 | 机械键盘 01 (`fs-348239`) | 0.60 | 12 | S4 打字「钢」MECH-KEYBOARD-01 |
| 19 | 403 | 405 | 机械键盘 02 (`fs-348238`) | 0.52 | 12 | S4 打字「铁」MECH-KEYBOARD-02 |
| 20 | 409 | 411 | 机械键盘 01 (`fs-348239`) | 0.52 | 12 | S4 打字「侠」MECH-KEYBOARD-01 |
| 21 | 415 | 416 | Switch (`fs-842480`) | 1.00 | 10 | S4 结果行展开 Switch |
| 22 | 412 | 428 | Mouse Click (`fs-678248`) | 0.34 | 24 | S4 点击结果行 Mouse Click |
| 23 | 426 | 430 | Transition Swoosh (`fs-632763`) | 0.50 | 24 | S4 切换档案页 Transition Swoosh |
| 24 | 432 | 439 | Shine Chime (`fs-879797`) | 0.85 | 60 | S4 档案抽屉滑入 Shine Chime |
| 25 | 458 | 464 | Whoosh 045 (`fs-812682`) | 0.34 | 40 | S4 缓推档案 Whoosh |
| 26 | 484 | 500 | Sub Drop (`fs-428073`) | 0.10 | 100 | 字卡 B 音乐 drop 垫底 Sub Drop |
| 27 | 497 | 501 | Transition Swoosh (`fs-632763`) | 0.44 | 24 | 字卡 B 入场 Transition Swoosh |
| 28 | 525 | 527 | soft-hit (`fs-653910`) | 0.32 | 12 | 字卡 B 强调下划线 soft-hit |
| 29 | 557 | 559 | soft-hit (`fs-653910`) | 0.42 | 12 | S5 切入 soft-hit |
| 30 | 550 | 566 | Mouse Click (`fs-678248`) | 0.34 | 24 | S5 点击「筛选人物」Mouse Click |
| 31 | 565 | 569 | Transition Swoosh (`fs-632763`) | 0.50 | 24 | S5 筛选面板展开 Transition Swoosh |
| 32 | 571 | 587 | Mouse Click (`fs-678248`) | 0.34 | 24 | S5 点击「X战警」chip Mouse Click (b38) |
| 33 | 585 | 587 | soft-hit (`fs-653910`) | 0.42 | 12 | S5 chip 选中 soft-hit |
| 34 | 591 | 599 | Whoosh 051 (`fs-812688`) | 0.50 | 40 | S5 镜头下移到命中数 Whoosh |
| 35 | 600 | 616 | Mouse Click (`fs-678248`) | 0.34 | 24 | S5 点击「完成」Mouse Click (b40) |
| 36 | 604 | 624 | Cinematic Woosh 010 (`fs-648729`) | 0.54 | 52 | S5 面板收起 / 拉回全图 Cinematic Woosh |
| 37 | 625 | 632 | Shine Chime (`fs-879797`) | 0.85 | 60 | S5 7 人重排落定 Shine Chime (b41) |
| 38 | 673 | 675 | Low Thud (`fs-879272`) | 0.42 | 18 | S6 切入软肋特写 Low Thud |
| 39 | 673 | 679 | Whoosh 045 (`fs-812682`) | 0.44 | 40 | S6 推近连线 Whoosh |
| 40 | 693 | 701 | Whoosh 051 (`fs-812688`) | 0.46 | 40 | S6 光线画出 Whoosh |
| 41 | 695 | 702 | Shine Chime (`fs-879797`) | 0.85 | 60 | S6 光线抵达洛基 Shine Chime |
| 42 | 694 | 710 | Mouse Click (`fs-678248`) | 0.34 | 24 | S6 点击「冤种兄弟」标签 Mouse Click |
| 43 | 708 | 710 | soft-hit (`fs-653910`) | 0.40 | 12 | S6 标签点击 soft-hit |
| 44 | 707 | 711 | Transition Swoosh (`fs-632763`) | 0.50 | 24 | S6 切换关系档案 Transition Swoosh |
| 45 | 709 | 716 | Shine Chime (`fs-879797`) | 0.85 | 60 | S6 关系抽屉滑入 Shine Chime |
| 46 | 736 | 742 | Whoosh 044 (`fs-812681`) | 0.44 | 40 | S6 缓推关系抽屉 Whoosh |
| 47 | 766 | 786 | Cinematic Woosh 010 (`fs-648729`) | 0.50 | 52 | S7 合影元素四方飞入 Cinematic Woosh |
| 48 | 780 | 805 | Riser Hit 019 (`fs-511865`) | 0.42 | 108 | S7 riser→impact 字标落定 (b53) |
| 49 | 803 | 805 | Low Thud (`fs-879272`) | 0.38 | 18 | S7 落定低频垫层 Low Thud |
| 50 | 830 | 834 | Sparkle Burst (`fs-880771`) | 0.90 | 68 | S7 金线收束 Sparkle Burst (b55) |

## 9. 素材与工程结构

- `public/textures/`：真实页面截屏纹理。`bg-empty.png`（纯 `.bg` 底 3840×2160）、`hi-graph-default.png`（5760×3240，dsf3）、`hi-filtered-xmen.png`、`hi-filter-panel-open.png`、`hi-filter-panel-xmen.png`、`hi-searchbase-focus.png`（5760×3240，dsf3，35 节点 / 86 连线完整性校验通过）、`hi-search-results-tony.png`、`hi-drawer-tony.png`、`hi-drawer-edge.png`、`hi-tony-focus-bg.png`、`hi-edge-focus-bg.png`（均 dsf3）、`graph-default.png`（收尾虚化背景 / S5 底图 2x）、元素级抠图 `cut-*.png` / `crop-*.png` / `mobile.png` / `avatars/doom.jpeg`。坐标表 `src/layout.json` 来自 `scripts/capture.py`。
- `scripts/`：采集（capture.py / capture_hires.py / capture_bg.py / capture_focus.py / capture_searchbase.py）、BGM 分析（analyze_bgm.py / bgm_grid.py）、时间线导出（export_timeline.mjs）、音频实测（measure_sync.py / measure_mix.py）、成片抽帧 QA（qa_extract.py / stills.mjs / sheet.py）。
- `src/`：`Main.tsx`（时间线唯一事实源）、`Root.tsx`、`theme.ts`、`workbench.ts`（工作台清单）、`lib/`（polish / PageCam / fonts / bits）、`scenes/`（S0Open / S1Hero / TitleCard / S3Overview / S4Search / S5Filter / S6Edge / S7Outro）。
- 渲染命令：`npm run render`、`npm run render:nobgm`。
- 工作台：`node workbench/scripts/open.mjs <本目录>`（skill 根目录执行）→ http://localhost:5198。
