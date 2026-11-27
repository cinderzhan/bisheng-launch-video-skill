# 组件规范、动效曲线与转场参考

本文件提供 BISHENG 风格视频的核心设计 Token、弹簧参数与组件实现模式，确保所有同事产出的视频在视觉与手感上完全一致。

---

## 1. 核心 Design Tokens (`src/styles/theme.ts`)

```ts
export const THEME = {
  fontFamily:
    "'PingFang SC', 'SF Pro Display', 'Hiragino Sans GB', 'Helvetica Neue', -apple-system, BlinkMacSystemFont, sans-serif",
  monoFamily: "'SF Mono', 'JetBrains Mono', Menlo, monospace",
  colors: {
    white: "#FFFFFF",
    studioBgTop: "#F8FAFC",
    studioBgBottom: "#EEF2F7",
    darkBgTop: "#070B14",
    darkBgBottom: "#10192E",
    brandBlue: "#165DFF",      // 文字卡/强调蓝（也常用 #0052FF）
    brandBlueLight: "#3B82F6",
    brandBlueSoft: "rgba(22, 93, 255, 0.08)",
    brandBlueBorder: "rgba(22, 93, 255, 0.18)",
    inkPrimary: "#111827",
    inkSecondary: "#64748B",
    inkMuted: "#94A3B8",
    emerald: "#10B981",
  },
};
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
```

---

## 2. 五大核心组件参数速查

### 2.1 `TitleCard`（纯白单行打字机文字卡）
- **适用场景**：每个核心章节的开篇（如「把材料，变成一份汇报。」、「不仅好用，还要好管。」）。
- **标准时长**：`46–52 frames`（1.53–1.73s），避免停留过久产生拖沓感。
- **视觉规格**：
  - 纯白 `#FFFFFF` 背景，单行居中，**不要副标题或装饰线**。
  - 字号 `58px`，字重 `500`，字距 `0.02em`；前半句 `#22262E`，强调后半句 `#165DFF`。
- **动效曲线**：
  - 逐字打字机淡入：`frames 4..28`，每字伴随 `translateY(6px -> 0)` + `opacity(0 -> 1)`，末尾跟随 `3px × 52px` 蓝色光标，打完即消失。
  - 整行微呼吸缩放：`scale(0.992 -> 1.008)` 贯穿全程。

### 2.2 `StageFrame`（录屏浮动画框与运镜引擎）
- **画框尺寸**：`1620 × 911`（16:9），`marginTop: 54`（上方为 `ResultBadge` 预留干净留白），`borderRadius: 16`。
- **4 种运镜模式**：
  1. **原生无缩放（推荐用于自带录屏缩放的素材）**：`cameraStart={{ scale: 1, panX: 0, panY: 0 }}`，`cameraEnd={{ scale: 1, panX: 0, panY: 0 }}`。
  2. **单次焦点推进**：`cameraStart` → `cameraEnd`，使用干脆弹簧 `config: { damping: 22, stiffness: 185, mass: 0.78 }`，延迟 `snapDelayFrames = 4..8`。
  3. **多关键帧追踪（`cameraTrack`）**：数组 `[{ frame, scale, panX, panY }, ...]`，每到关键帧用弹簧平滑切焦点（如配置弹窗放大 `scale: 1.42`）。
  4. **尾部防静止微推（`tailZoom`）**：`{ startFrame: 66, endFrame: 142, extraScale: 0.09 }`，采用 `Easing.inOut(Easing.quad)`，解决静态成品图（如海报）尾帧僵硬问题。
- **超宽屏适配**：`objectFit="contain"` 用于宽高比 > 16:9 的录屏，防止左右文字被裁切。

### 2.3 `ResultBadge`（左上角无遮挡标题栏）
- **定位**：`position: "absolute", top: 28, left: 150, right: 150`，严格落在画框上方留白处，与 UI 零重叠。
- **结构**：`5×28px` 品牌蓝竖条 + `32px` SemiBold 模块名（如「选址工作台」）+ `1.5×22px` 细竖线 + `23px` Regular 一句话说明。
- **进出场**：弹簧入场 `damping: 20, stiffness: 170, mass: 0.7`（`translateY(-12px -> 0)`），最后 `6f` 线性淡出。

### 2.4 `TaskPromptBar`（底部毛玻璃任务输入胶囊）
- **定位**：`bottom: 48` 居中，`backgroundColor: "rgba(255, 255, 255, 0.92)"`，`backdropFilter: "blur(24px)"`。
- **动效**：约 `34 frames`（1.1s）打字机显现提示词，打完瞬间右侧蓝色发送圆钮触发 `1.0 → 1.14 → 1.0` 弹性脉冲。
- **与录屏同步技巧**：录屏若从 0 开始打字会与胶囊错拍，应将录屏起点 `startFromSec` 切在打字后半段，让画面点击发送与胶囊脉冲几乎同步。

### 2.5 `ClosingSlate`（品牌结尾页 + 交互点击动画）
- **时长**：`142 frames`（4.73s），前置 `20f` 柔和叠化转场。
- **元素编排**：
  - `frame 6`：无白边官方 Logo + 粗体 `BISHENG` + 纯蓝字 `3.0`（不用蓝底方块）弹簧缓入（`damping: 22, stiffness: 105`）。
  - `frame 14`：主标语（如「从人人创造，到可编辑组织。」）缓入。
  - `frame 24..46`：官网网址（如 `bisheng.ai`）在胶囊内逐字打字机显现 + 蓝色闪烁光标。
  - `frame 48..78`：矢量 macOS 黑色指针从右下方以 `Easing.inOut(Easing.cubic)` 平滑滑至「联系我们」按钮。
  - `frame 84`：按钮按压缩放（`1 -> 0.935 -> 1`）、底色从 `#111827` 切换为 `#0052FF`、向外扩散蓝色波纹环，并严格对齐音频中的「点击 + 确认尾音」。

---

## 3. 场景编排与信息图动效模式

### 3.1 多案例连续展示（如三大工作台）
- 三个工作台之间**不插文字卡**，直接用 `slide({ direction: "from-right" })`（`10f`）横向切入，左上角 `ResultBadge` 随新工作台同步出现，节奏明快。
- 每个工作台时长控制在 `150–165f`（5.0–5.5s）。

### 3.2 PPT 素材动画化（如私有化部署 / 原厂定制）
- **禁止直接放整页静态 PPT 截图**！
- **架构图类（如私有化部署）**：用 React/SVG 绘制简洁清晰的边界框 + 发光数据流向箭头，分步弹簧亮起，总时长控制在 `150f`（5.0s）以内。
- **多能力卡片类（如原厂定制 4 项能力）**：采用 **Zoom-to-Grid 动效**——每张卡片先在画布中央放大 `1.46x` 展示实拍/Mock 示例图（错峰 `32f`，停留 `25f`），再弹簧缩小归位到 2×2 网格；最后 `20f` 整体微缩至 `0.965` 并淡出到纯白，丝滑接入 `ClosingSlate`。
