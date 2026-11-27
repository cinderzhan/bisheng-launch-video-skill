import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { THEME } from "../styles/theme";

interface OrbitScenario {
  label: string;
  sub: string;
  color: string;
  bg: string;
  x: number;
  y: number;
  rot: number;
  icon:
    | "ppt"
    | "word"
    | "poster"
    | "plugin"
    | "cron"
    | "bidding"
    | "location"
    | "contract"
    | "usage"
    | "skills";
}

const HUB_X = 960;
const HUB_Y = 635;

// 10 real BISHENG 3.0 scenarios from the film orbiting & converging into the central BISHENG hub
const ORBIT_SCENARIOS: OrbitScenario[] = [
  // Left arc (5 cards)
  {
    label: "PPT 汇报",
    sub: "咨询级可编辑",
    color: "#EF4444",
    bg: "#FEF2F2",
    x: 270,
    y: 380,
    rot: -4.2,
    icon: "ppt",
  },
  {
    label: "Word 公文",
    sub: "规范红头交付",
    color: "#2563EB",
    bg: "#EFF6FF",
    x: 560,
    y: 350,
    rot: 2.4,
    icon: "word",
  },
  {
    label: "选址工作台",
    sub: "3D 商圈决策",
    color: "#0052FF",
    bg: "#EAF2FF",
    x: 225,
    y: 630,
    rot: 2.8,
    icon: "location",
  },
  {
    label: "设计海报",
    sub: "高精 PNG 直出",
    color: "#F97316",
    bg: "#FFF7ED",
    x: 310,
    y: 875,
    rot: -3.2,
    icon: "poster",
  },
  {
    label: "桌面小组件",
    sub: "创造模式插件",
    color: "#0284C7",
    bg: "#F0F9FF",
    x: 640,
    y: 915,
    rot: 3.0,
    icon: "plugin",
  },
  // Right arc (5 cards)
  {
    label: "投标工作台",
    sub: "风险溯源对比",
    color: "#4F46E5",
    bg: "#EEF2FF",
    x: 1360,
    y: 350,
    rot: -2.4,
    icon: "bidding",
  },
  {
    label: "合同审核",
    sub: "条款高亮改写",
    color: "#0EA5E9",
    bg: "#F0F9FF",
    x: 1650,
    y: 380,
    rot: 4.0,
    icon: "contract",
  },
  {
    label: "定时简报",
    sub: "每日自动送达",
    color: "#7C3AED",
    bg: "#F5F3FF",
    x: 1695,
    y: 630,
    rot: -2.8,
    icon: "cron",
  },
  {
    label: "用量与审计",
    sub: "热力图与合规",
    color: "#10B981",
    bg: "#ECFDF5",
    x: 1610,
    y: 875,
    rot: 3.4,
    icon: "usage",
  },
  {
    label: "技能按权分发",
    sub: "企业统一治理",
    color: "#F59E0B",
    bg: "#FFFBEB",
    x: 1280,
    y: 915,
    rot: -2.8,
    icon: "skills",
  },
];

const CardIcon: React.FC<{ type: OrbitScenario["icon"]; color: string }> = ({
  type,
  color,
}) => {
  switch (type) {
    case "ppt":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="3.5" y="4.5" width="17" height="12" rx="2.5" stroke={color} strokeWidth="2" />
          <path d="M8 20H16M12 16.5V20M8 11.5V9.5M12 11.5V8M16 11.5V10" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "word":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="4.5" y="3.5" width="15" height="17" rx="3" stroke={color} strokeWidth="2" />
          <path d="M8.5 8.5H15.5M8.5 12.5H15.5M8.5 16H12.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "poster":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="4" width="16" height="16" rx="3.5" stroke={color} strokeWidth="2" />
          <circle cx="9.2" cy="9.2" r="1.6" fill={color} />
          <path d="M5.5 17L10.5 12.2L14 15.2L16.5 13L19 16" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "plugin":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2" />
          <path d="M12 7.5V12L15 13.8" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "cron":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M13 3L5.5 13.5H12L11 21L18.5 10.5H12L13 3Z" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case "bidding":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 4L20 8.5L12 13L4 8.5L12 4Z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M4 13L12 17.5L20 13" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "location":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 20.5C12 20.5 18.2 15 18.2 10.2C18.2 6.7 15.4 4 12 4C8.6 4 5.8 6.7 5.8 10.2C5.8 15 12 20.5 12 20.5Z" stroke={color} strokeWidth="2" />
          <circle cx="12" cy="10" r="2.3" fill={color} />
        </svg>
      );
    case "contract":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 3.5L19 6.5V12C19 16.2 16 19.3 12 20.8C8 19.3 5 16.2 5 12V6.5L12 3.5Z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M9 12.2L11.2 14.4L15.4 10" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "usage":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 18V11M10 18V7M15 18V13M20 18V8" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case "skills":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="4.5" y="10.5" width="15" height="9.5" rx="2.8" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="2" />
          <path d="M8.5 10.5V7.5C8.5 5.6 10.1 4 12 4C13.9 4 15.5 5.6 15.5 7.5V10.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};

export const WechatCover16x9: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: THEME.fontFamily,
        overflow: "hidden",
      }}
    >
      {/* Crisp architectural dot-grid backdrop matching OpeningFlowAnimation */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(0, 82, 255, 0.085) 1.3px, transparent 1.3px)",
          backgroundSize: "36px 36px",
          opacity: 0.6,
        }}
      />

      {/* Central luminous radial aura pulling focus into the BISHENG hub */}
      <div
        style={{
          position: "absolute",
          left: HUB_X - 460,
          top: HUB_Y - 420,
          width: 920,
          height: 840,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(0, 82, 255, 0.14) 0%, rgba(56, 189, 248, 0.05) 42%, rgba(255, 255, 255, 0) 70%)",
        }}
      />

      {/* SVG Layer: Magnetic Convergence Rings + Delicate Inward Flow Trajectories */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 8 }}
      >
        <defs>
          <radialGradient id="ringGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0052FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0052FF" stopOpacity="0.04" />
          </radialGradient>
        </defs>

        {/* Subtle concentric magnetic pull rings */}
        <circle
          cx={HUB_X}
          cy={HUB_Y}
          r={165}
          fill="none"
          stroke="#0052FF"
          strokeOpacity="0.16"
          strokeWidth="1.8"
          strokeDasharray="6 8"
        />
        <circle
          cx={HUB_X}
          cy={HUB_Y}
          r={275}
          fill="none"
          stroke="#0052FF"
          strokeOpacity="0.09"
          strokeWidth="1.5"
        />
        <circle
          cx={HUB_X}
          cy={HUB_Y}
          r={415}
          fill="none"
          stroke="#0052FF"
          strokeOpacity="0.055"
          strokeWidth="1.2"
          strokeDasharray="4 10"
        />

        {/* Smooth curved convergence trajectories from each scenario card into the central BISHENG hub */}
        {ORBIT_SCENARIOS.map((sc, idx) => {
          const dx = HUB_X - sc.x;
          const dy = HUB_Y - sc.y;
          const mx = (sc.x + HUB_X) / 2;
          const my = (sc.y + HUB_Y) / 2 + (sc.y < HUB_Y ? -34 : 34);
          const d = `M ${sc.x} ${sc.y} Q ${mx} ${my}, ${HUB_X} ${HUB_Y}`;

          // Small glowing dot mid-flight along each trajectory to convey inward pull motion
          const t = 0.56;
          const dotX = (1 - t) * (1 - t) * sc.x + 2 * (1 - t) * t * mx + t * t * HUB_X;
          const dotY = (1 - t) * (1 - t) * sc.y + 2 * (1 - t) * t * my + t * t * HUB_Y;

          return (
            <g key={`flow-${idx}`}>
              <path
                d={d}
                fill="none"
                stroke="#0052FF"
                strokeOpacity="0.16"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <circle
                cx={dotX}
                cy={dotY}
                r={4.5}
                fill={sc.color}
                fillOpacity="0.78"
              />
              <circle
                cx={dotX}
                cy={dotY}
                r={10}
                fill={sc.color}
                fillOpacity="0.16"
              />
            </g>
          );
        })}
      </svg>

      {/* TOP HEADER: BISHENG 3.0 Brand Pill + Giant 1-Line Flagship Headline */}
      <div
        style={{
          position: "absolute",
          top: 68,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          zIndex: 30,
        }}
      >
        {/* Clean Brand Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            border: "1.5px solid rgba(0, 82, 255, 0.16)",
            boxShadow: "0 10px 28px -10px rgba(0, 82, 255, 0.15)",
          }}
        >
          <span
            style={{
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#0F172A",
            }}
          >
            BISHENG
          </span>
          <span
            style={{
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#0052FF",
            }}
          >
            3.0
          </span>
          <span style={{ width: 1.5, height: 18, backgroundColor: "#CBD5E1" }} />
          <span
            style={{
              fontSize: 21,
              fontWeight: 600,
              color: "#475569",
              letterSpacing: "0.04em",
            }}
          >
            企业级 AI 智能体平台重磅更新
          </span>
        </div>

        {/* Giant High-Contrast Headline (super legible even on small mobile feed thumbnails) */}
        <div
          style={{
            fontSize: 82,
            fontWeight: 800,
            letterSpacing: "-0.015em",
            lineHeight: 1.15,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ color: "#0F172A" }}>从人人创造，</span>
          <span style={{ color: "#0052FF" }}>到可编辑组织。</span>
        </div>
      </div>

      {/* ORBITING SCENARIO CARDS (10 crisp tilted cards converging into BISHENG) */}
      {ORBIT_SCENARIOS.map((item) => (
        <div
          key={item.label}
          style={{
            position: "absolute",
            left: item.x - 135,
            top: item.y - 44,
            width: 270,
            height: 88,
            borderRadius: 20,
            backgroundColor: "#FFFFFF",
            boxShadow:
              "0 18px 40px -12px rgba(15, 23, 42, 0.13), 0 0 0 1.5px rgba(15, 23, 42, 0.07)",
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "0 18px",
            transform: `rotate(${item.rot}deg)`,
            zIndex: 20,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 13,
              backgroundColor: item.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <CardIcon type={item.icon} color={item.color} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#0F172A",
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </span>
            <span
              style={{
                fontSize: 15,
                fontWeight: 500,
                color: "#64748B",
                whiteSpace: "nowrap",
              }}
            >
              {item.sub}
            </span>
          </div>
        </div>
      ))}

      {/* CENTRAL HERO: Official BISHENG Logo Hub */}
      <div
        style={{
          position: "absolute",
          left: HUB_X - 96,
          top: HUB_Y - 96,
          width: 192,
          height: 192,
          borderRadius: 44,
          backgroundColor: "#FFFFFF",
          boxShadow:
            "0 36px 84px -14px rgba(0, 82, 255, 0.36), 0 0 0 1.5px rgba(0, 82, 255, 0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 35,
        }}
      >
        <Img
          src={staticFile("brand/bisheng-logo-color.png")}
          style={{
            width: 136,
            height: 136,
            borderRadius: 30,
            objectFit: "contain",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
