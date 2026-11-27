# BISHENG Launch Video Skill & Remotion Template

一套基于 **Remotion + React + FFmpeg + Python Audio DSP** 的「代码驱动产品发布片」标准 Skill 与轻量化组件模板，帮助团队快速产出风格统一、节奏明快、原生 2K 超清的 BISHENG 风格产品发布视频与配套视频号极简封面（16:9 / 4:3 / 3:4）。

## 目录结构

```text
.
├── skills/
│   └── bisheng-launch-video/          # 可直接安装给 AI Agent 的标准 Skill
│       ├── SKILL.md                   # 完整剪辑美学、6步 SOP 与避坑清单
│       ├── references/
│       │   ├── components_and_motion.md   # 文字卡/画框/运镜/转场/结尾动效参数
│       │   └── audio_and_covers.md        # 五幕配乐、帧级音效踩点与极简封面规范
│       └── scripts/
│           ├── inspect_clips.sh       # 一键查看素材元数据并生成接触表
│           └── generate_bgm.py        # 5 幕递进式科技电子配乐 + 帧级对齐音效合成
└── template/                          # 轻量 Remotion 模板工程（纯代码 + 品牌 Logo）
    ├── src/
    │   ├── components/                # TitleCard, StageFrame, ResultBadge, TaskPromptBar, OpeningFlowAnimation, BrandLockup
    │   ├── scenes/                    # 示例场景与 ClosingSlate（含网址打字 + 鼠标点击动效）
    │   ├── covers/                    # 16:9 / 4:3 / 3:4 极简视频号封面组件
    │   └── styles/theme.ts            # 统一 Design Tokens
    ├── public/brand/                  # BISHENG 官方图形 Logo
    ├── package.json
    ├── tsconfig.json
    └── remotion.config.ts
```

## 快速上手（同事复用 3 步）

### 1. 安装 Skill 到本地 Agent
```bash
git clone https://github.com/cinderzhan/bisheng-launch-video-skill.git

# 全局生效（推荐，Antigravity / Gemini 等所有项目可用）
mkdir -p ~/.gemini/config/skills
cp -R bisheng-launch-video-skill/skills/bisheng-launch-video ~/.gemini/config/skills/

# 或者仅在当前项目生效（支持 Antigravity / Claude Code / Codex / Cursor）
mkdir -p <你的项目目录>/.agents/skills
cp -R bisheng-launch-video-skill/skills/bisheng-launch-video <你的项目目录>/.agents/skills/
```

### 2. 安装模板依赖
需本机已安装 **Node.js 18+**、**FFmpeg**、**Python 3（含 numpy）**：
```bash
cd bisheng-launch-video-skill/template
npm install
```

### 3. 直接让 Agent 按同风格剪辑
将新录屏素材硬链接（`ln -f`，注意不要用软链接）或复制到 `template/public/media/`，然后对 Agent 说：

> 「请按 `bisheng-launch-video` skill 的规范，帮我把这些素材剪成一条 BISHENG 风格的 2K 产品发布视频，并生成 16:9 / 4:3 / 3:4 极简视频号封面。」

## 核心输出命令速查

```bash
# 1080p 快速预览
npx remotion render src/index.ts BishengPromoDemo out/preview.mp4 --codec=h264 --crf=18 --concurrency=6

# 原生 2K（2560×1440）高码率母版
npx remotion render src/index.ts BishengPromoDemo out/final_2K.mp4 --scale=1.3333333333333333 --codec=h264 --crf=15 --concurrency=6

# 一键输出 16:9 / 4:3 / 3:4 极简视频号封面
npx remotion still src/index.ts CoverMinimal-Apple out/covers/cover_16x9.png --scale=1.3333333333333333
npx remotion still src/index.ts CoverMinimal-Apple-4x3 out/covers/cover_4x3.png --scale=1.2
npx remotion still src/index.ts CoverMinimal-Apple-3x4 out/covers/cover_3x4.png --scale=1.2
```
