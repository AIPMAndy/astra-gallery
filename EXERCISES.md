# 原创练习 / Original exercises

由 Andy 独立整理，每组给出任务与验收要求。Use your own or cleared material. Model outputs will vary.

## 三维场景 / 3D worlds

### 屋顶菜园 / Rooftop allotment

搭一个雨后菜园的三维场景，布置四排菜床、半透明雨棚和接水桶。相机从楼梯口走到屋檐边，近处的叶片先掠过镜头，远处才显出城市天际线。交付可拖动进度的 12 秒网页镜头。

**验收**　暂停在半程，确认栏杆遮住远景，叶片没有穿过镜头。

Model a rooftop vegetable garden after rain with four raised beds, a translucent awning and a barrel. Walk the camera from the stairs to the eaves, letting leaves cross the lens before the skyline appears. Deliver a 12-second shot with a scrubber in a web page.

**Check**　Pause halfway. The railing should occlude the skyline and no leaf should clip the camera.

### 潮汐图书馆 / Tidal library

设计一座退潮时才能走进的海边图书馆。让台阶按高度依次露出，潮线以下的石头变暗。用同一个滑杆控制水位、倒影和可通行的区域，给出一个离线 HTML 文件。

**验收**　拖动到最高水位，入口应关闭。退潮后步道连续。

Build a seaside library accessible at low tide. Reveal steps by elevation and darken submerged stone. Drive the water, reflections and accessible floor area with one slider in a standalone HTML file.

**Check**　The entrance closes at high tide and the path is continuous at low tide.

### 夜班渡口 / Night ferry

用 Blender 基础几何体搭一座夜间渡口。仅用候船室的暖灯和船舷的冷灯交代空间。交付可重复运行的场景脚本、俯视图和一个乘客视角，写清相机焦距和灯位。

**验收**　重复运行不产生重叠物件，两个机位能认出同一条栈桥。

Model a night ferry terminal in Blender with primitives. Light the space only with the warm waiting room and cool lights along the boat. Return a repeatable scene script, overhead and passenger views, plus camera and light positions.

**Check**　Rerunning adds no duplicate objects. Both angles show the same pier.

## 动画短片 / Motion

### 候鸟与风 / Birds in a crosswind

用简单三角形画一群候鸟。做一段 12 秒的横屏动画，侧风在第 4 秒吹散队形，领飞者在第 8 秒重新定向。让邻近个体延迟跟随，交付带暂停键的网页。

**验收**　逐帧看转弯，鸟不能同步瞬移，前后间距应自然恢复。

Animate a flock of triangular birds for 12 seconds. A crosswind breaks the formation at second four. The lead bird turns at second eight and neighbors follow after a delay. Deliver a widescreen page with a pause button.

**Check**　Check the turn frame by frame. No teleporting or synchronized snapping, and spacing recovers gradually.

### 纸张的四季 / Paper seasons

让一张米白色纸通过折叠表现春芽、夏帆、秋叶和冬山。每个季节停两秒，每次变形保留上一种形状的一条折痕。输出可慢放的 SVG 动画和四张关键帧。

**验收**　半速播放检查折痕延续，关闭动效时能看到完整四季。

Fold an ivory sheet into a sprout, a sail, a leaf and a mountain. Hold each season for two seconds and carry one crease into each transition. Return a slowable SVG animation and four keyframes.

**Check**　Check crease continuity at half speed. Reduced motion should reveal all four stills.

### 心跳字幕 / Pulse captions

给「等一等，雨就停了」做 9 秒动态字。用字距表现等待，用标点做节拍器，最后一个字落定时背景雨线停止。用系统字体，提供横竖屏两版。

**验收**　静音仍能读出节奏，窄屏不裁字。

Animate “Wait a little, the rain will stop” over nine seconds. Use tracking for anticipation and punctuation for rhythm. Stop the rain when the last word settles. Use system fonts in portrait and landscape.

**Check**　The cadence reads in silence and no word is cropped on a narrow screen.

## 代码与建模 / Rendering

### 轨道雕塑 / Orbital sculpture

用三角函数参数化一条绕轴折返的空间曲线，沿曲线布局一万颗金色微粒。以远近控制亮度，提供旋转和暂停。用原生 Canvas，给出离线页面和性能记录方法。

**验收**　缩放画布保持构图，暂停后没有后台重绘。

Parametrize a looping curve in space with trigonometry. Arrange ten thousand gold points, shade by depth and add rotation and pause. Use native Canvas and supply an offline page with a way to measure performance.

**Check**　Resizing preserves composition. Pausing stops redraws.

### 给沙丘铺线 / Dune lines

用确定性的正弦叠加生成远近沙丘，每条线被前景遮挡的部分必须隐藏。天空落日用色阶表现。参数控制起伏、风速和日照，输出自包含 HTML。

**验收**　相同参数产生相同地形，地平线前没有穿透的线。

Layer sine waves deterministically into dunes. Hide line segments behind nearer hills. Paint a banded sunset. Expose relief, wind speed and sun position in a standalone page.

**Check**　Matching inputs reproduce the terrain with no lines showing through the foreground.

### 玻璃积木 / Glass blocks

做一座等距投影的积木城，先画后排再画前排，用三个明度区分顶面和左右面。点击高楼切换昼夜，保留同一布局，用一个种子复现。

**验收**　昼夜切换时建筑位置不变，前排遮挡正确。

Build an isometric block city back to front. Use three values for top and side faces. Click a tower to change day into night and preserve a seeded layout.

**Check**　Buildings stay fixed through the lighting change and occlusion is correct.

## 声音与音乐 / Sound

### 三杯水的音阶 / Three glass notes

用浏览器合成三只水杯的敲击声。每只杯子设两个衰减不同的泛音，用滑杆改变水量和音高。用户点击后才播放，支持录制和循环回放八拍。

**验收**　连续循环四轮无叠拍。按停止后没有残余声音。

Synthesize three struck glasses in a browser. Give each two overtones with different decay times. Map fill level to pitch, play only after a click and let the listener record and loop eight beats.

**Check**　Loop four times without drift. Stop must silence all voices.

### 一首会留白的圆舞曲 / A waltz with space

写十六小节原创三拍子双手钢琴曲。先给四小节动机，第八小节休止一拍，尾声把动机倒过来。交付 MusicXML 和逐小节的左右手节奏说明。

**验收**　每小节合计三拍，左右手休止位置一致。

Write sixteen bars of original piano music in triple time. Introduce a four-bar motif, leave one beat silent in bar eight and reverse the motif at the end. Supply MusicXML and a bar-by-bar rhythm guide for each hand.

**Check**　Each bar totals three beats and the notated silence aligns across hands.

### 声音地图 / A map of sound

用我提供且获准使用的环境录音，分别标出近处连续声、远处突发声和无法识别的片段。按秒给出简表，再做一张无外部依赖的 SVG 声音地图。在没有音频时先索取文件。

**验收**　抽听三处边界。不能确认的声源保留问号。

Use my authorized field recording to distinguish continuous nearby sound, distant transients and ambiguous intervals. Ask for the file if missing. Return timed notes and a self-contained SVG sound map.

**Check**　Replay three boundaries. Leave uncertain sources marked with a question mark.

## 视听理解 / Perception

### 接力棒在哪一帧交手 / The relay exchange

分析我有权分享的接力赛短片，分别定位递出、共同持握、完全松开的时间区间。给出每个判断所用的可见证据和误差范围。缺视频或手部被挡时明确说明。

**验收**　按标记回放，遮挡处避免伪造精确帧号。

In my authorized relay clip, locate the offer, shared grip and release. Give the visible evidence and timing uncertainty for each. Flag a missing clip or occlusion explicitly.

**Check**　Scrub to each marker. Never supply a precise frame through an occlusion.

### 画面和声音谁先到 / Sound or picture first

使用我录制并提供的击掌素材，找出每次双手接触和响声峰值的时间差。统一以毫秒列出，说明正负号约定。判断是固定延迟还是逐渐漂移，列出无法判断的片段。

**验收**　随机核对首尾两次，结论与偏移量方向一致。

Take my supplied clapping video. Measure the offset between each visible hand contact and audio peak. Use milliseconds, state the sign convention and separate fixed latency from drift. Mark missing or unclear evidence.

**Check**　Check the first and last claps. The conclusion must match the signed offsets.

### 一段无声的手工课 / A silent craft lesson

看我提供的授权无声折纸短片，按纸面朝向变化拆分成步骤。每步给起止时间、折痕方向、下一步前的可见结果。缺输入先索取，镜头外动作单列为未知。

**验收**　按步骤试折一次，标记无法从视频确认的折法。

Read my cleared silent origami clip. Split it at changes of paper orientation. For each step list timestamps, crease direction and visible result. Request missing input and list off-camera actions as unknown.

**Check**　Try the sequence once and flag any fold that the footage cannot establish.

## 剪辑叙事 / Editing

### 把等待剪掉 / Cut the waiting

用我有权使用的操作录屏，保留目标、关键动作和成功反馈，把重复点击与等待压到一秒内。交付 25 秒内的时间码剪辑表，注明每段的原始入点、出点和成片时长。未收到录屏先索取。

**验收**　累加时长不超限。每个动作之后能看到对应反馈。

From my cleared screen recording, keep the goal, key action and result. Compress repeated clicks and waiting to under a second. Ask for missing footage. Return an edit list under 25 seconds with source in/out points and final durations.

**Check**　Sum the durations. Each action must have visible feedback and the total stays in budget.

### 同一场雨的两种剪法 / Two cuts of the rain

用我提供并获授权的六段雨景拍摄素材，各剪一版 18 秒的「归家」和「错过」。只能改变镜头顺序、时长与原声。先核对素材，交付两套时间线和情绪转折帧。

**验收**　去掉标题给观众看，记录两版被理解为不同情节的原因。

Check the six cleared rain shots I supply. Edit two 18-second stories about homecoming and a missed connection using only timing, shot order and location sound. Ask for missing clips. Return both timelines and the frame where each mood turns.

**Check**　Hide the titles and record what makes a viewer read the stories differently.

### 采访的呼吸 / Breathing room in an interview

检查我提供的已授权采访，提炼三个连贯的意思，保留提问语境和一次自然停顿。做一版不超过 45 秒的纸面剪辑与 SRT，逐句对应原始时间码。缺素材先说明。

**验收**　对照原话确认没有反转语义，字幕无重叠。

Inspect the cleared interview I provide and select three connected ideas. Keep the question in context and preserve one natural pause. Return a paper edit under 45 seconds and SRT, mapping every line to the source. Flag missing footage.

**Check**　Check meaning against the original and verify that captions never overlap.

## 游戏互动 / Play

### 雪地脚印 / Tracks in snow

做一个 7×7 的足迹推理游戏。每步走到相邻格，雪会在五步后盖住旧脚印。玩家要找回三个遗落的信封再回小屋。生成关卡时验证有解，用方向键或触屏操作。

**验收**　固定种子重玩，信封不重复计分，能到达终点。

Build a 7×7 tracking puzzle. Move one cell at a time. Snow covers footprints after five steps. Recover three letters and return home. Verify solvability on generation and support arrows and touch.

**Check**　Replay a fixed seed. Letters only score once and the exit is reachable.

### 守灯人 / Light keeper

做一款只需一个按钮的灯塔小游戏。按住让光束减速，松手恢复旋转。让三艘船依次进港，照亮浮标即可指引它们。加上潮汐、失败重试和静音选项。

**验收**　每次重试都重置船位和时钟，单手可完成。

Create a one-button lighthouse game. Hold to slow the beam and release to resume rotation. Guide three boats in order by lighting buoys. Include tides, retry and mute.

**Check**　Retry resets boats and time. A single hand can finish a round.

### 风铃邮局 / Wind chime post

用网页做一关声音记忆小游戏。四个邮箱各有一种短音和形状。播放三段序列，玩家照顺序投信。难度随关卡递增，提供等价的无声视觉提示。

**验收**　静音时可通关，切换标签页不会丢失输入。

Build a browser memory game with four mailboxes, each with a shape and chime. Play a three-part sequence for the player to repeat with letters. Increase length by level and include equivalent silent cues.

**Check**　Complete it silently. Switching tabs preserves the current turn.

## 产品设计 / Design

### 借书卡变身 / Library card redesign

为社区图书馆做一个手机借书页。只显示当前借阅、到期日和续借。用虚构数据展示可续借、有人排队和已续借三种状态。输出可点击的 HTML。

**验收**　宽度 320 像素时日期不换行，键盘能完成续借。

Design a community library mobile page for loans, due dates and renewal. Use fictional records to demonstrate eligibility, waitlist and already renewed states. Supply clickable HTML.

**Check**　At 320 px, dates stay on one line. Renew using only a keyboard.

### 一张会呼吸的海报 / A breathing poster

虚构一个海边旧物交换会，做两版共用同一网格的网页海报。潮线每八秒往返一次，标题和地点保持静止。给出适合打印的 A4 样式。

**验收**　打印预览一页，无裁切。减少动态效果时文字仍清楚。

Invent a coastal swap meet. Design two web posters on the same grid. Animate the tide over eight seconds while keeping the title and venue still. Supply A4 print styles.

**Check**　Print preview fits one page with no clipping. Reduced motion preserves readability.

### 手作杯的产品页 / Studio ceramics

为三只虚构手作杯设计选购页，用户可按容量和釉色筛选。用内嵌图形画侧视图，把高度按同一比例展示。加入无匹配和一键清空条件。

**验收**　同一筛选组合在手机和桌面返回同样的杯子。

Make a shopping page for three fictional studio cups. Filter by volume and glaze, draw inline profiles at the same scale and include empty results plus reset.

**Check**　The same filters return identical cups on mobile and desktop.

## 模拟与科学 / Simulation

### 偏心摆阵 / Pendulum array

用 Canvas 并排画十二根不同长度的摆，按小角度单摆公式计算周期。提供重力、暂停、重置和轨迹开关。把模型假设写在画面下方。

**验收**　同一重力下把长度变为四倍，周期约为两倍。

Draw twelve pendulums of varying lengths on Canvas with periods from the small-angle model. Provide gravity, pause, reset and trace controls. Document the assumptions below the canvas.

**Check**　At fixed gravity, quadrupling length should double the period.

### 车站的两条队伍 / Two queues

写一个可重放的两窗口排队模拟器。比较各排一队和共享一队，保持乘客到达序列和服务时长不变。展示等待时间分布和 95 分位数。

**验收**　没有人消失或被重复服务，导出数据可复算分位数。

Build a replayable two-counter simulation. Compare separate and shared queues with identical arrivals and service durations. Show wait distributions and the 95th percentile.

**Check**　Every arrival is served exactly once. Exported rows reproduce the percentile.

### 纸上造山 / Contour maker

从三个可拖动的高斯山峰生成一张等高线地图。用同一高度函数绘制平面图与剖面。给出等高距控制和当前剖面最高点。

**验收**　沿剖面采样，曲线与等高线交点高度一致。

Generate contours from three draggable Gaussian peaks. Use one height function for both the map and profile. Include a contour interval control and report the profile maximum.

**Check**　Profile heights match the contour levels at their intersections.

## 对照实测 / Experiments

### 同题双盲试做 / A blind design trial

为两套匿名模型输出设计对照表。题目固定为公交换乘指示牌。先锁定必含信息、阅读距离和三项等权评分标准，再随机展示两版。缺作品时只交空表。

**验收**　交换顺序复测，保存原始分数和两次差异。

Design a blind comparison of two bus transfer signs. Fix required information, reading distance and three equally weighted criteria before showing randomized versions. If no outputs are supplied, return a blank scorecard.

**Check**　Reverse the order and keep both raw scores and the difference.

### 多给十分钟有用吗 / Ten extra minutes

同一离线页面分两阶段制作。第一阶段先完成倒计时功能并存档，第二阶段只修复测试暴露的问题。分别记录实际用时、缺陷和改动。无法计时时写未知。

**验收**　两版都用相同测试，检查切走标签页后的剩余时间。

Build a standalone countdown in two stages. Save the first working version. In stage two only fix failures found in testing. Log measured time, defects and changes, marking unavailable timings unknown.

**Check**　Run identical tests on both versions, including time left after switching tabs.

### 复现一次失败 / Reproduce a failure

给一张可排序的示例表格设计边界测试。使用虚构数据覆盖空值、同名、长标题、时区与多语言。先记录预期，再运行并为第一处失败提供最小输入。

**验收**　标清未运行项，修复后重复原测试并附结果。

Test a sortable sample table with fictional nulls, duplicate names, long titles, time zones and mixed languages. Write expected outcomes first, then run the tests and minimize the first failing input.

**Check**　Label unrun tests. After a fix, repeat the same suite and attach results.
