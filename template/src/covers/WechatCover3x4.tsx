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
  icon: "ppt" | "word" | "plugin" | "cron" | "bidding" | "location" | "contract" | "usage";
}

const W = 1200;
const H = 1600;
const HUB_X = 600;
const HUB_Y = 955;

// 8 balanced scenarios orbiting the central BISHENG hub on 3:4 portrait (1200x1600)
const ORBIT_3X4: OrbitScenario[] = [
  // Top row above hub
  { label: "PPT 汇报", sub: "咨询级可编辑", color: "#EF4444", bg: "#FEF2F2", x: 310, y: 565, rot: -3.5, icon: "ppt" },
  { label: "Word 公文", sub: "规范红头交付", color: "#2563EB", bg: "#EFF6FF", x: 890, y: 565, rot: 3.5, icon: "word" },
  // Upper-mid flanks
  { label: "选址工作台", sub: "3D 商圈决策", color: "#0052FF", bg: "#EAF2FF", x: 205, y: 810, rot: 2.5, icon: "location" },
  { label: "投标工作台", sub: "风险溯源对比", color: "#4F46E5", bg: "#EEF2FF", x: 995, y: 810, rot: -2.5, icon: "bidding" },
  // Lower-mid flanks
  { label: "合同审核", sub: "条款高亮改写", color: "#0EA5E9", bg: "#F0F9FF", x: 205, y: 1110, rot: -2.8, icon: "contract" },
  { label: "定时简报", sub: "每日自动送达", color: "#7C3AED", bg: "#F5F3FF", x: 995, y: 1110, rot: 2.8, icon: "cron" },
  // Bottom row (keeps generous safe margin above WeChat Channels portrait overlay)
  { label: "桌面小组件", sub: "创造模式插件", color: "#0284C7", bg: "#F0F9FF", x: 335, y: 1355, rot: 2.4, icon: "plugin" },
  { label: "用量与审计", sub: "企业统一治理", color: "#10B981", bg: "#ECFDF5", x: 865, y: 1355, rot: -2.4, icon: "usage" },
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
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 18V11M10 18V7M15 18V13M20 18V8" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
  }
};

export const WechatCover3x4: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: THEME.fontFamily,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(0, 82, 255, 0.085) 1.3px, transparent 1.3px)",
          backgroundSize: "34px 34px",
          opacity: 0.6,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: HUB_X - 440,
          top: HUB_Y - 420,
          width: 880,
          height: 840,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(0, 82, 255, 0.14) 0%, rgba(56, 189, 248, 0.05) 42%, rgba(255, 255, 255, 0) 70%)",
        }}
      />

      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 8 }}
      >
        <circle cx={HUB_X} cy={HUB_Y} r={175} fill="none" stroke="#0052FF" strokeOpacity="0.16" strokeWidth="1.8" strokeDasharray="6 8" />
        <circle cx={HUB_X} cy={HUB_Y} r={295} fill="none" stroke="#0052FF" strokeOpacity="0.09" strokeWidth="1.5" />
        <circle cx={HUB_X} cy={HUB_Y} r={425} fill="none" stroke="#0052FF" strokeOpacity="0.055" strokeWidth="1.2" strokeDasharray="4 10" />

        {ORBIT_3X4.map((sc, idx) => {
          const mx = (sc.x + HUB_X) / 2 + (sc.x < HUB_X ? -24 : 24);
          const my = (sc.y + HUB_Y) / 2;
          const d = `M ${sc.x} ${sc.y} Q ${mx} ${my}, ${HUB_X} ${HUB_Y}`;
          const t = 0.56;
          const dotX = (1 - t) * (1 - t) * sc.x + 2 * (1 - t) * t * mx + t * t * HUB_X;
          const dotY = (1 - t) * (1 - t) * sc.y + 2 * (1 - t) * t * my + t * t * HUB_Y;
          return (
            <g key={`flow-${idx}`}>
              <path d={d} fill="none" stroke="#0052FF" strokeOpacity="0.16" strokeWidth="2" strokeDasharray="6 6" />
              <circle cx={dotX} cy={dotY} r={4.5} fill={sc.color} fillOpacity="0.78" />
              <circle cx={dotX} cy={dotY} r={10} fill={sc.color} fillOpacity="0.16" />
            </g>
          );
        })}
      </svg>

      {/* Top Portrait Header (big bold 2-line title for vertical mobile feeds) */}
      <div
        style={{
          position: "absolute",
          top: 122,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          zIndex: 30,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "9px 26px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            border: "1.5px solid rgba(0, 82, 255, 0.16)",
            boxShadow: "0 10px 28px -10px rgba(0, 82, 255, 0.15)",
          }}
        >
          <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", color: "#0F172A" }}>
            BISHENG
          </span>
          <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", color: "#0052FF" }}>
            3.0
          </span>
          <span style={{ width: 1.5, height: 20, backgroundColor: "#CBD5E1" }} />
          <span style={{ fontSize: 22, fontWeight: 600, color: "#475569", letterSpacing: "0.04em" }}>
            企业级 AI 智能体平台重磅更新
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            fontSize: 94,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}
        >
          <span style={{ color: "#0F172A" }}>从人人创造，</span>
          <span style={{ color: "#0052FF" }}>到可编辑组织。</span>
        </div>
      </div>

      {/* Orbiting Scenario Cards */}
      {ORBIT_3X4.map((item) => (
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
            <span style={{ fontSize: 22, fontWeight: 700, color: "#0F172A", whiteSpace: "nowrap" }}>
              {item.label}
            </span>
            <span style={{ fontSize: 15, fontWeight: 500, color: "#64748B", whiteSpace: "nowrap" }}>
              {item.sub}
            </span>
          </div>
        </div>
      ))}

      {/* Central Official BISHENG Logo Hub */}
      <div
        style={{
          position: "absolute",
          left: HUB_X - 102,
          top: HUB_Y - 102,
          width: 204,
          height: 204,
          borderRadius: 46,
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
          style={{ width: 144, height: 144, borderRadius: 32, objectFit: "contain" }}
        />
      </div>
    </AbsoluteFill>
  );
};
