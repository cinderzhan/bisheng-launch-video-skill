---
name: bisheng-launch-video
description: >-
  End-to-end production guide and code-driven video editing workflow (Remotion + React + FFmpeg + Python Audio DSP)
  for creating BISHENG-style flagship product launch and feature demo videos (90-120s, pure white studio minimalism,
  typing title cards, snappy focal zoom framing, frame-synced multi-act BGM/SFX, native 2K mastering, and matching
  16:9 / 4:3 / 3:4 WeChat Channels covers). Use when editing or producing BISHENG product promos, feature demos,
  or release videos from screen recordings.
---

# BISHENG 产品发布片剪辑与动效制作规范（Code-Driven Video Skill）

本 Skill 沉淀了 **BISHENG 3.0 旗舰发布片** 的完整「代码驱动视频工程（Remotion + React + FFmpeg + Python 音频合成）」SOP，确保团队任何同事都能高效产出风格统一、节奏明快、原生 2K 锐利的产品发布视频与配套封面。

---

## 一、核心视觉与剪辑美学（不可偏离的 6 条原则）

1. **展示「交付结果」，不做慢速教程**
   - 严禁从头到尾 1:1 播放等待加载、空白页或冗长输入。
   - 每个能力遵循 **「提出任务（1.5–2.5s）→ 跳过等待 → 直接呈现惊艳成品（3.5–5.5s）」** 的结果导向节奏。
   - 整片总时长建议控制在 **90–110 秒**（30fps，无配音，靠极简文字卡 + 画面动效 + 动感电子配乐推进）。

2. **纯白极简 Studio 画风 + 0° 平面锐利画框**
   - **背景**：纯白 `#FFFFFF`（文字卡/开场/结尾）或极浅冷灰渐变 `#F8FAFC → #EEF2F7`（录屏展示）；仅深色录屏才启用 `darkMode`。
   - **画框**：居中浮动圆角窗口（`1620 × 911`，`marginTop: 54`，`borderRadius: 16`），柔和环境阴影，**默认 0° 平面展示**（严禁过度 3D 倾斜导致 UI 模糊或裁切）。
   - **配色**：主墨色 `#111827` / `#22262E`，品牌强调蓝 `#0052FF` / `#165DFF`，辅助灰 `#475569` / `#64748B`。

3. **文字与标签克制清晰、零遮挡**
   - **转场文字卡（`TitleCard`）**：纯白 `#FFFFFF` 单行居中、无副标题堆砌，`58px` Medium 字重，主墨色 + 品牌蓝强调词，逐字打字机淡入（`4..28f`）+ 微弱呼吸缩放（`0.992 → 1.008`）。
   - **左上角说明栏（`ResultBadge`）**：固定放在窗口上方留白区（`top: 28, left: 150`），由 **蓝色竖条 + `32px` 粗体模块名 + 细竖线 + `23px` 一句话亮点** 组成，**绝不压住录屏 UI**。
   - **底部任务胶囊（`TaskPromptBar`）**：仅在“任务输入”镜头出现，毛玻璃白底胶囊 + 蓝色标签 + 打字机提示词 + 发送按钮脉冲，且屏幕上录屏打字应从后半段切入与之对齐。

4. **克制而精准的运镜与缩放（`StageFrame`）**
   - 若原录屏**已自带录屏软件缩放**（如 Screen Studio 录制的三个工作台、用量看板），务必保持 **`scale: 1.0`**，绝不二次放大导致画面裁切。
   - 若原录屏是**超宽屏**（如 `2792×1440` > 16:9），务必设置 `objectFit="contain"`，避免左右边缘文字被裁。
   - 若原录屏末尾画面完全静止（如海报预览），使用 `tailZoom`（缓慢线性推近 `+0.08~0.09`）保持画面呼吸感。
   - 居中预览成品（如 Word 公文、竖版海报）必须确认 `panX: 0`，杜绝偏移。

5. **转场规范（`@remotion/transitions`）**
   - **跨大章节 / 进入纯白文字卡**：使用 `fade()`，`10 frames`（0.33s）。
   - **同一场景「输入 → 成品」或「同类型多案例连续展示（如三大工作台）」**：使用水平右滑 `slide({ direction: "from-right" })`，`10 frames`，且三大工作台内部不再插入多余文字卡，直接同屏切换左上角 `ResultBadge`。
   - **最后一个业务场景 → 品牌结尾页（`ClosingSlate`）**：末尾 `20f` 微缩（`1.0 → 0.965`）+ 淡出至纯白，配合 `20f` 长 `fade()` 叠化 + 结尾页延迟 `6f` 缓入，实现 Keynote 级丝滑收尾。

6. **强约束：版本隔离、硬链接与视觉抽帧自检**
   - **严禁覆盖**：原始素材、历史渲染版本（`v1, v2, ...`）永不覆盖，每次迭代递增版本号。
   - **Remotion 媒体引入**：`public/media/` 下必须使用 **硬链接（`ln -f`）或复制（`cp`）**，不可用软链接（`ln -s`），否则 Remotion 打包器会报 404。
   - **合规脱敏**：严禁在视频中直接露出真实客户看板/业务数据；如需展示 BI/ERP 对接效果，一律使用纯 React/SVG 编写 100% 虚构脱敏 Mock 界面。
   - **渲染必自检**：每次渲染后必须用 `ffmpeg` 抽取关键帧并用多模态视觉逐张检查（确认无加载圈、无文字裁切、无偏移、无穿帮鼠标）后再交付。

---

## 二、标准制作流程（6 步 SOP）

### Step 1：素材入库与接触表分析（Contact Sheet）
1. 将原始录屏硬链接进 `public/media/`。
2. 运行本 Skill 自带的 [scripts/inspect_clips.sh](./scripts/inspect_clips.sh) 获取每条素材的分辨率、帧率、时长，并生成拼图接触表（注意：macOS Homebrew FFmpeg 若无 `drawtext` 滤镜，不要在滤镜里使用 `drawtext`）。
3. 查看接触表，记录每条素材的精确切入/切出秒数：
   - 跳过开头空白与加载转圈（spinner）；
   - 弹窗类镜头（如配置模型价格）在**关闭弹窗前**果断切出；
   - 文档对比类镜头避开末尾大片空白页；
   - 若某段静态背景处有碍眼静止鼠标（如发现广场右侧纯白边），用 Python/PIL 定位其像素框与背景 RGB，用 `ffmpeg drawbox` 生成 `_nocursor.mp4` 副本（不改原片）。

### Step 2：搭建/复用 Remotion 工程与核心组件
- 推荐直接基于现有工程 `template/` 复制新目录，或参考 [references/components_and_motion.md](./references/components_and_motion.md) 搭建核心组件：
  - `src/styles/theme.ts`（品牌色、字体栈、阴影）
  - `src/components/TitleCard.tsx`（纯白单行打字机文字卡）
  - `src/components/StageFrame.tsx`（画框、弹簧推进、`cameraTrack`、`tailZoom`、`objectFit`）
  - `src/components/ResultBadge.tsx`（左上角无遮挡标题栏）
  - `src/components/TaskPromptBar.tsx`（底部毛玻璃任务输入胶囊）
  - `src/components/BrandLockup.tsx`（官方图形 Logo + 粗体 `BISHENG` + 纯蓝 `3.0`，无多余蓝底块）
  - `src/components/OpeningFlowAnimation.tsx`（开场「万物收束进 BISHENG → 展开六大场景」，控制在 ~`120f` 避免尾帧死停）
  - `src/scenes/ClosingSlate.tsx`（官方 Logo + 标语 + `bisheng.ai` 打字机 + 鼠标滑向「联系我们」并触发蓝色点击波纹）

### Step 3：时间轴编排与帧数精算
- 在 `BishengPromoDemo.tsx` 中用 `TransitionSeries` 串联所有场景。
- **精确计算总帧数**：`TOTAL_DURATION_FRAMES = sum(所有 Sequence 帧数) - sum(所有 Transition 帧数)`。
- **精确反算音效锚点**：
  - 仅在真正发生视觉横滑/大转场的中点（`transitionStartFrame + duration/2`）放置柔和气声（Whoosh），切忌在每次普通淡入淡出乱加气声；
  - 精确算出 `ClosingSlate` 起始帧、`bisheng.ai` 打字起止帧与「联系我们」点击帧（`closingStart + 84`）。

### Step 4：生成分章节递进配乐与帧级对齐音效
- 详细参数见 [references/audio_and_covers.md](./references/audio_and_covers.md)，可直接运行 [scripts/generate_bgm.py](./scripts/generate_bgm.py) 生成 5 幕递进式科技电子配乐（避免 100 秒机械重复 4 小节循环），并自动在准确毫秒位置混入：
  - 转场柔和气声（Whoosh）
  - 结尾网址打字机细腻键击声
  - 「联系我们」清脆点击瞬态 + 上扬双音晶莹确认尾音

### Step 5：预览渲染 → 抽帧自检 → 原生 2K 母版导出
- **快速预览迭代（1080p）**：
  ```bash
  npx tsc --noEmit && npx remotion render src/index.ts BishengPromoDemo out/项目名_v1.mp4 --codec=h264 --crf=18 --concurrency=6
  ```
- **抽帧自检**：用 `ffmpeg -ss <sec> -i out/项目名_v1.mp4 -frames:v 1` 抽取每个新改镜头并肉眼核验。
- **终版原生 2K 母版（2560×1440，CRF 15）**：
  因矢量文字/SVG + 2K 录屏全链路支持高分渲染，直接加 `--scale=1.3333333333333333` 即可零损耗输出真 2K：
  ```bash
  npx remotion render src/index.ts BishengPromoDemo out/项目名_final_2K.mp4 --scale=1.3333333333333333 --codec=h264 --crf=15 --concurrency=6
  ```
- **无损封装 MP4 封面 + 网页秒开**：
  ```bash
  ffmpeg -y -i out/项目名_final_2K.mp4 -i out/cover_2K.jpg -map 0 -map 1 -c copy -disposition:v:1 attached_pic -movflags +faststart out/项目名_final_2K_带封面.mp4
  ```

### Step 6：配套极简视频号封面（16:9 / 4:3 / 3:4）
- 使用 Remotion `<Still>` 一键输出 3 种比例的极简高清封面（小巧无白边 Logo + 清晰大字主副标 + 底部磨砂胶囊 + 柔和淡蓝光晕与流光曲线，绝不用杂乱界面拼贴或俗气实景图），规范见 [references/audio_and_covers.md](./references/audio_and_covers.md)。

---

## 三、常见避坑清单（团队踩坑总结）

| 问题现象 | 根因 | 标准解法 |
| :--- | :--- | :--- |
| Remotion 渲染报 `404` 找不到视频 | `public/media/` 用了软链接 `ln -s` | 改用硬链接 `ln -f` 或 `cp` |
| 居中预览的 Word/海报偏左 | `StageFrame` 的 `panX` 设了负值 | 确认原片已居中后将 `panX` 设为 `0` |
| 超宽屏录屏（如 2792×1440）左右被裁 | `StageFrame` 默认 `objectFit="cover"` | 传 `objectFit="contain"` 完整保留边缘 |
| 二次放大导致工作台画面看不全 | 原录屏自带 Zoom-in 又叠加了 `cameraTrack` | 自带缩放的录屏一律保持 `scale: 1.0` |
| 转场气声听起来和画面错拍 | 改了某镜头时长后未重算 BGM 锚点 | 每次改帧数后必须同步更新 `WHOOSHES` 与 `CLICK_T` 并重跑 `generate_bgm.py` |
| Remotion `<Still id="...">` 报错 | ID 中包含下划线 `_` | Still/Composition ID 仅用字母、数字和短横线 `-` |
| 视频号/小红书/抖音限流 | 正文直接放了官网 URL / 域名 | 仅 B 站简介与 X 第一条自评放官网，其余平台引导私信或搜官网 |
