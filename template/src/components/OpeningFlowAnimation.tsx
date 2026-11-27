import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { THEME } from "../styles/theme";

interface RawContentItem {
  id: string;
  label: string;
  sub: string;
  color: string;
  bg: string;
  /** Starting scattered position on 1920x1080 canvas */
  x: number;
  y: number;
  rot: number;
  enterDelay: number;
  suckDelay: number;
  icon: "folder" | "flow" | "skill" | "channel" | "plugin" | "agent";
}

interface BloomScenario {
  id: string;
  title: string;
  tag: string;
  color: string;
  /** Final bloomed position on 1920x1080 canvas */
  x: number;
  y: number;
  delay: number;
  icon: "location" | "contract" | "report" | "rd" | "ops" | "gov";
}

const HUB_X = 960;
const HUB_Y = 565;

// Act 1: 10 scattered user-created assets across the full 360° canvas
const SCATTERED_CONTENT: RawContentItem[] = [
  {
    id: "c1",
    label: "知识空间",
    sub: "建筑规范 · 文档",
    color: "#F97316",
    bg: "#FFF3E6",
    x: 290,
    y: 265,
    rot: -4.5,
    enterDelay: 0,
    suckDelay: 22,
    icon: "folder",
  },
  {
    id: "c2",
    label: "产研知识库",
    sub: "部门共享空间",
    color: "#165DFF",
    bg: "#EAF2FF",
    x: 640,
    y: 235,
    rot: 2.8,
    enterDelay: 2,
    suckDelay: 24,
    icon: "folder",
  },
  {
    id: "c3",
    label: "工单整理工作流",
    sub: "智能应用",
    color: "#2563EB",
    bg: "#EAF2FF",
    x: 1290,
    y: 245,
    rot: -2.5,
    enterDelay: 3,
    suckDelay: 25,
    icon: "flow",
  },
  {
    id: "c4",
    label: "AI 精选频道",
    sub: "每日订阅",
    color: "#7C3AED",
    bg: "#F3EEFF",
    x: 1630,
    y: 290,
    rot: 4.2,
    enterDelay: 4,
    suckDelay: 26,
    icon: "channel",
  },
  {
    id: "c5",
    label: "PPT 制作",
    sub: "bisheng-pptx",
    color: "#10B981",
    bg: "#E8FAF0",
    x: 235,
    y: 545,
    rot: 3.0,
    enterDelay: 5,
    suckDelay: 27,
    icon: "skill",
  },
  {
    id: "c6",
    label: "会议纪要助手",
    sub: "个人智能体",
    color: "#F59E0B",
    bg: "#FEF3C7",
    x: 1675,
    y: 555,
    rot: -3.2,
    enterDelay: 6,
    suckDelay: 28,
    icon: "agent",
  },
  {
    id: "c7",
    label: "Word 公文",
    sub: "红头规范技能",
    color: "#10B981",
    bg: "#E8FAF0",
    x: 315,
    y: 820,
    rot: -3.5,
    enterDelay: 7,
    suckDelay: 29,
    icon: "skill",
  },
  {
    id: "c8",
    label: "3D 星际插件",
    sub: "桌面创造插件",
    color: "#0284C7",
    bg: "#E6F7FF",
    x: 660,
    y: 875,
    rot: 3.5,
    enterDelay: 8,
    suckDelay: 30,
    icon: "plugin",
  },
  {
    id: "c9",
    label: "Excel 表格",
    sub: "财务分析技能",
    color: "#10B981",
    bg: "#E8FAF0",
    x: 1265,
    y: 870,
    rot: -2.8,
    enterDelay: 9,
    suckDelay: 31,
    icon: "skill",
  },
  {
    id: "c10",
    label: "行业动态订阅",
    sub: "定时简报",
    color: "#7C3AED",
    bg: "#F3EEFF",
    x: 1605,
    y: 815,
    rot: 3.8,
    enterDelay: 10,
    suckDelay: 32,
    icon: "channel",
  },
];

// Act 3: 6 structured Enterprise Business Scenarios blooming organically out of the BISHENG pocket
const BLOOM_SCENARIOS: BloomScenario[] = [
  {
    id: "b1",
    title: "门店选址工作台",
    tag: "经营决策",
    color: "#0052FF",
    x: 420,
    y: 330,
    delay: 64,
    icon: "location",
  },
  {
    id: "b2",
    title: "合同审核工作台",
    tag: "法务风控",
    color: "#2563EB",
    x: 340,
    y: 565,
    delay: 68,
    icon: "contract",
  },
  {
    id: "b3",
    title: "汇报与公文交付",
    tag: "规范模板",
    color: "#0EA5E9",
    x: 420,
    y: 800,
    delay: 72,
    icon: "report",
  },
  {
    id: "b4",
    title: "产研与投标方案",
    tag: "知识复用",
    color: "#4F46E5",
    x: 1500,
    y: 330,
    delay: 66,
    icon: "rd",
  },
  {
    id: "b5",
    title: "运营与定时简报",
    tag: "自动执行",
    color: "#10B981",
    x: 1580,
    y: 565,
    delay: 70,
    icon: "ops",
  },
  {
    id: "b6",
    title: "企业知识与权限",
    tag: "统一治理",
    color: "#7C3AED",
    x: 1500,
    y: 800,
    delay: 74,
    icon: "gov",
  },
];

const ContentIcon: React.FC<{ type: RawContentItem["icon"]; color: string }> = ({
  type,
  color,
}) => {
  switch (type) {
    case "folder":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 6.5C4 5.4 4.9 4.5 6 4.5H10L12 6.5H18C19.1 6.5 20 7.4 20 8.5V17.5C20 18.6 19.1 19.5 18 19.5H6C4.9 19.5 4 18.6 4 17.5V6.5Z"
            fill={color}
            fillOpacity="0.18"
            stroke={color}
            strokeWidth="2"
          />
        </svg>
      );
    case "flow":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="6" cy="12" r="2.5" stroke={color} strokeWidth="2" />
          <circle cx="18" cy="7" r="2.5" stroke={color} strokeWidth="2" />
          <circle cx="18" cy="17" r="2.5" stroke={color} strokeWidth="2" />
          <path
            d="M8.5 11.2L15.5 8M8.5 12.8L15.5 16"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "skill":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect
            x="4.5"
            y="4.5"
            width="15"
            height="15"
            rx="3.5"
            fill={color}
            fillOpacity="0.14"
            stroke={color}
            strokeWidth="2"
          />
          <path
            d="M8.5 10H15.5M8.5 14H13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "channel":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M6.5 4.5H17.5V20L12 16.2L6.5 20V4.5Z"
            fill={color}
            fillOpacity="0.18"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "plugin":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="4" width="7" height="7" rx="2" stroke={color} strokeWidth="2" />
          <rect
            x="13"
            y="4"
            width="7"
            height="7"
            rx="3.5"
            fill={color}
            fillOpacity="0.2"
            stroke={color}
            strokeWidth="2"
          />
          <rect x="4" y="13" width="7" height="7" rx="2" stroke={color} strokeWidth="2" />
          <rect x="13" y="13" width="7" height="7" rx="2" stroke={color} strokeWidth="2" />
        </svg>
      );
    case "agent":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="7.5"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2"
          />
          <circle cx="9.5" cy="11" r="1.2" fill={color} />
          <circle cx="14.5" cy="11" r="1.2" fill={color} />
          <path
            d="M9.5 14.5C10.2 15.3 11 15.6 12 15.6C13 15.6 13.8 15.3 14.5 14.5"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

const ScenarioIcon: React.FC<{ type: BloomScenario["icon"]; color: string }> = ({
  type,
  color,
}) => {
  switch (type) {
    case "location":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 21C12 21 18.5 15.2 18.5 10.2C18.5 6.5 15.6 3.5 12 3.5C8.4 3.5 5.5 6.5 5.5 10.2C5.5 15.2 12 21 12 21Z"
            stroke={color}
            strokeWidth="2"
          />
          <circle cx="12" cy="10" r="2.3" fill={color} />
        </svg>
      );
    case "contract":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3.5L19 6.5V12C19 16.2 16 19.3 12 20.8C8 19.3 5 16.2 5 12V6.5L12 3.5Z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M9 12.2L11.2 14.4L15.4 10"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "report":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 18V10M10 18V6M15 18V12M20 18V8"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "rd":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 4L20 8.5L12 13L4 8.5L12 4Z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M4 13L12 17.5L20 13"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ops":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M13 3L5.5 13.5H12L11 21L18.5 10.5H12L13 3Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "gov":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect
            x="4"
            y="10.5"
            width="16"
            height="10"
            rx="3"
            fill={color}
            fillOpacity="0.14"
            stroke={color}
            strokeWidth="2"
          />
          <path
            d="M8 10.5V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V10.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

// 135 frames = 4.5s: Gather into BISHENG Pocket -> Charge -> Sprout into Scenarios
export const OpeningFlowAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Headline: "从人人创造，" (frames 2..20) -> "到可编辑组织。" (frames 62..86)
  const leadStr = "从人人创造，";
  const accentStr = "到可编辑组织。";
  const leadProg = interpolate(frame, [2, 20], [0, leadStr.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const accentProg = interpolate(frame, [62, 86], [0, accentStr.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Central Official BISHENG Logo ("The Pocket")
  const logoEnter = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 16, stiffness: 150, mass: 0.75 },
  });

  // Elastic "absorb / gulp" swell when all 10 cards tuck into the pocket (~frame 44)
  const absorbPulse = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 9, stiffness: 210, mass: 0.65 },
  });
  // Second energetic "bloom / sprout" pulse when scenarios grow out (~frame 63)
  const bloomPulse = spring({
    frame: Math.max(0, frame - 63),
    fps,
    config: { damping: 11, stiffness: 180, mass: 0.7 },
  });

  const absorbKick =
    frame >= 42 && frame <= 62 ? Math.sin(Math.min(1, absorbPulse) * Math.PI) * 0.16 : 0;
  const bloomKick =
    frame >= 63 && frame <= 85 ? Math.sin(Math.min(1, bloomPulse) * Math.PI) * 0.11 : 0;
  const logoScale = interpolate(logoEnter, [0, 1], [0.5, 1]) + absorbKick + bloomKick;

  // Expanding concentric ripples on absorb (frame 44) and bloom (frame 64)
  const absorbRipple = interpolate(frame, [44, 72], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bloomRipple = interpolate(frame, [64, 98], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: THEME.fontFamily,
        overflow: "hidden",
      }}
    >
      {/* Ultra-clean subtle dot-grid backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(0, 82, 255, 0.08) 1.2px, transparent 1.2px)",
          backgroundSize: "38px 38px",
          opacity: 0.55,
        }}
      />

      {/* Luminous radial aura behind the BISHENG pocket */}
      <div
        style={{
          position: "absolute",
          left: HUB_X - 380,
          top: HUB_Y - 380,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(0, 82, 255, 0.11) 0%, rgba(0, 82, 255, 0.03) 45%, rgba(0, 82, 255, 0) 70%)",
          transform: `scale(${0.85 + absorbKick * 1.4 + bloomKick * 1.2})`,
        }}
      />

      {/* Top Headline */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: 56,
          fontWeight: 500,
          letterSpacing: "0.02em",
          zIndex: 40,
        }}
      >
        {leadStr.split("").map((ch, idx) => {
          const a = interpolate(leadProg, [idx, idx + 0.85], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return a > 0.01 ? (
            <span
              key={`l-${idx}`}
              style={{
                color: "#1F2937",
                opacity: a,
                transform: `translateY(${interpolate(a, [0, 1], [6, 0])}px)`,
                display: "inline-block",
              }}
            >
              {ch}
            </span>
          ) : null;
        })}
        {accentStr.split("").map((ch, idx) => {
          const a = interpolate(accentProg, [idx, idx + 0.85], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return a > 0.01 ? (
            <span
              key={`a-${idx}`}
              style={{
                color: "#0052FF",
                opacity: a,
                transform: `translateY(${interpolate(a, [0, 1], [6, 0])}px)`,
                display: "inline-block",
              }}
            >
              {ch}
            </span>
          ) : null;
        })}
      </div>

      {/* SVG Layer: Ripples + Organic Sprouting Stems (Act 3) */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}
      >
        <defs>
          <linearGradient id="stemGradL" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#0052FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="stemGradR" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0052FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Absorb ripple ring */}
        {absorbRipple > 0 && absorbRipple < 1 && (
          <circle
            cx={HUB_X}
            cy={HUB_Y}
            r={interpolate(absorbRipple, [0, 1], [78, 240])}
            fill="none"
            stroke="#0052FF"
            strokeWidth="2.5"
            strokeOpacity={interpolate(absorbRipple, [0, 1], [0.48, 0])}
          />
        )}

        {/* Bloom ripple ring */}
        {bloomRipple > 0 && bloomRipple < 1 && (
          <circle
            cx={HUB_X}
            cy={HUB_Y}
            r={interpolate(bloomRipple, [0, 1], [85, 360])}
            fill="none"
            stroke="#0052FF"
            strokeWidth="2"
            strokeOpacity={interpolate(bloomRipple, [0, 1], [0.35, 0])}
          />
        )}

        {/* Organic stems sprouting from BISHENG pocket out to each bloomed scenario */}
        {BLOOM_SCENARIOS.map((sc) => {
          const isLeft = sc.x < HUB_X;
          const endX = isLeft ? sc.x + 150 : sc.x - 150;
          const ctrlX1 = isLeft ? HUB_X - 160 : HUB_X + 160;
          const ctrlX2 = isLeft ? endX + 120 : endX - 120;
          const d = `M ${HUB_X} ${HUB_Y} C ${ctrlX1} ${HUB_Y}, ${ctrlX2} ${sc.y}, ${endX} ${sc.y}`;

          const grow = spring({
            frame: Math.max(0, frame - sc.delay + 4),
            fps,
            config: { damping: 18, stiffness: 130, mass: 0.8 },
          });

          if (grow <= 0.01) return null;

          return (
            <path
              key={`stem-${sc.id}`}
              d={d}
              fill="none"
              stroke={isLeft ? "url(#stemGradL)" : "url(#stemGradR)"}
              strokeWidth="2.4"
              strokeDasharray="650"
              strokeDashoffset={interpolate(grow, [0, 1], [650, 0])}
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* ACT 1: Scattered User-Created Content Cards -> Swooping INTO the BISHENG Pocket */}
      {SCATTERED_CONTENT.map((item) => {
        const enter = spring({
          frame: Math.max(0, frame - item.enterDelay),
          fps,
          config: { damping: 17, stiffness: 190, mass: 0.65 },
        });

        // Magnetic pull into the center pocket over 16 frames with accelerating Ease.in(cubic)
        const suck = interpolate(
          frame,
          [item.suckDelay, item.suckDelay + 16],
          [0, 1],
          {
            easing: Easing.in(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );

        // Once completely tucked inside the pocket, unmount cleanly
        if (suck >= 0.995) return null;

        // Subtle curved arc while swooping inward
        const dx = HUB_X - item.x;
        const dy = HUB_Y - item.y;
        const arcOffset = Math.sin(suck * Math.PI) * (item.y < HUB_Y ? -38 : 38);
        const curX = item.x + dx * suck;
        const curY = item.y + dy * suck + arcOffset;

        const scale =
          interpolate(enter, [0, 1], [0.7, 1]) *
          interpolate(suck, [0, 0.75, 1], [1, 0.48, 0.08]);
        const opacity =
          enter * interpolate(suck, [0, 0.78, 1], [1, 0.88, 0]);
        const rot = item.rot + suck * (item.x < HUB_X ? 14 : -14);

        return (
          <div
            key={item.id}
            style={{
              position: "absolute",
              left: curX - 115,
              top: curY - 38,
              width: 230,
              height: 76,
              borderRadius: 16,
              backgroundColor: "#FFFFFF",
              boxShadow:
                "0 12px 28px -8px rgba(15, 23, 42, 0.11), 0 0 0 1px rgba(15, 23, 42, 0.07)",
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "0 14px",
              opacity,
              transform: `scale(${scale}) rotate(${rot}deg)`,
              zIndex: 15,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 11,
                backgroundColor: item.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <ContentIcon type={item.icon} color={item.color} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: "#111827",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  fontSize: 13,
                  color: "#64748B",
                  whiteSpace: "nowrap",
                }}
              >
                {item.sub}
              </span>
            </div>
          </div>
        );
      })}

      {/* ACT 3: Enterprise Business Scenarios Blooming Outward From the Pocket */}
      {BLOOM_SCENARIOS.map((sc) => {
        const bloom = spring({
          frame: Math.max(0, frame - sc.delay),
          fps,
          config: { damping: 15, stiffness: 140, mass: 0.78 },
        });

        if (bloom <= 0.01) return null;

        const curX = interpolate(bloom, [0, 1], [HUB_X, sc.x]);
        const curY = interpolate(bloom, [0, 1], [HUB_Y, sc.y]);
        const scale = interpolate(bloom, [0, 1], [0.16, 1]);
        const opacity = interpolate(bloom, [0, 0.35, 1], [0, 1, 1]);

        return (
          <div
            key={sc.id}
            style={{
              position: "absolute",
              left: curX - 155,
              top: curY - 46,
              width: 310,
              height: 92,
              borderRadius: 20,
              backgroundColor: "#FFFFFF",
              boxShadow:
                "0 18px 42px -12px rgba(0, 82, 255, 0.14), 0 0 0 1px rgba(0, 82, 255, 0.14)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 20px",
              opacity,
              transform: `scale(${scale})`,
              zIndex: 25,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 13,
                  backgroundColor: "rgba(0, 82, 255, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <ScenarioIcon type={sc.icon} color={sc.color} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span
                  style={{
                    fontSize: 21,
                    fontWeight: 600,
                    color: "#111827",
                    whiteSpace: "nowrap",
                  }}
                >
                  {sc.title}
                </span>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#0052FF",
                    opacity: 0.85,
                  }}
                >
                  {sc.tag}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      {/* CENTER HERO: Official BISHENG Graphic Pocket Core */}
      <div
        style={{
          position: "absolute",
          left: HUB_X - 88,
          top: HUB_Y - 88,
          width: 176,
          height: 176,
          borderRadius: 42,
          backgroundColor: "#FFFFFF",
          boxShadow:
            "0 30px 76px -14px rgba(0, 82, 255, 0.28), 0 0 0 1.5px rgba(0, 82, 255, 0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: logoEnter,
          transform: `scale(${logoScale})`,
          zIndex: 30,
        }}
      >
        <Img
          src={staticFile("brand/bisheng-logo-color.png")}
          style={{
            width: 132,
            height: 132,
            borderRadius: 30,
            objectFit: "contain",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
