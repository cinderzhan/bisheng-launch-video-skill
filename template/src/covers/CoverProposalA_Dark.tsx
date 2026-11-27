import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { THEME } from "../styles/theme";

interface GlassCard {
  label: string;
  sub: string;
  x: number;
  y: number;
  scale: number;
  rot: number;
  accent: string;
  opacity?: number;
}

const HUB_X = 960;
const HUB_Y = 665;

// Layered spatial depth (foreground crisp + midground glowing) converging into the BISHENG core
const DARK_CARDS: GlassCard[] = [
  // Left foreground & midground
  { label: "PPT 汇报", sub: "咨询级可编辑交付", x: 300, y: 415, scale: 1.06, rot: -4, accent: "#60A5FA" },
  { label: "选址工作台", sub: "3D 商圈量化决策", x: 245, y: 690, scale: 1.12, rot: 2.5, accent: "#38BDF8" },
  { label: "Word 公文", sub: "规范红头一键直出", x: 525, y: 895, scale: 0.96, rot: -2.5, accent: "#818CF8" },
  { label: "桌面小组件", sub: "创造模式原生插件", x: 575, y: 455, scale: 0.86, rot: 3, accent: "#34D399", opacity: 0.82 },
  // Right foreground & midground
  { label: "投标工作台", sub: "风险溯源 · 补遗对比", x: 1620, y: 415, scale: 1.06, rot: 4, accent: "#818CF8" },
  { label: "合同审核", sub: "条款高亮 · 原文改写", x: 1675, y: 690, scale: 1.12, rot: -2.5, accent: "#38BDF8" },
  { label: "用量与审计", sub: "热力图 · 合规风控", x: 1395, y: 895, scale: 0.96, rot: 2.5, accent: "#34D399" },
  { label: "定时简报", sub: "每日自动送达", x: 1345, y: 455, scale: 0.86, rot: -3, accent: "#A78BFA", opacity: 0.82 },
];

export const CoverProposalA_Dark: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse 90% 80% at 50% 62%, #0D2458 0%, #061029 48%, #030712 100%)",
        fontFamily: THEME.fontFamily,
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural perspective grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 80% 75% at 50% 60%, black 20%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 50% 60%, black 20%, transparent 85%)",
        }}
      />

      {/* Intense volumetric electric-blue core bloom */}
      <div
        style={{
          position: "absolute",
          left: HUB_X - 420,
          top: HUB_Y - 380,
          width: 840,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(0, 102, 255, 0.55) 0%, rgba(56, 189, 248, 0.18) 38%, rgba(0, 82, 255, 0) 72%)",
          filter: "blur(18px)",
        }}
      />

      {/* Luminous fiber-optic convergence ribbons + orbital glow rings */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 8 }}
      >
        <defs>
          <linearGradient id="beamL" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.06" />
            <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="beamR" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0.06" />
            <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
          </linearGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Orbital energy rings */}
        <circle cx={HUB_X} cy={HUB_Y} r={168} fill="none" stroke="rgba(96, 165, 250, 0.35)" strokeWidth="1.5" />
        <circle cx={HUB_X} cy={HUB_Y} r={255} fill="none" stroke="rgba(56, 189, 248, 0.16)" strokeWidth="1.2" />
        <circle cx={HUB_X} cy={HUB_Y} r={375} fill="none" stroke="rgba(56, 189, 248, 0.08)" strokeWidth="1" />

        {/* Glowing curved light streams pulling every card into the center */}
        {DARK_CARDS.map((c, idx) => {
          const isLeft = c.x < HUB_X;
          const mx = (c.x + HUB_X) / 2;
          const my = (c.y + HUB_Y) / 2 + (c.y < HUB_Y ? -42 : 42);
          const d = `M ${c.x} ${c.y} Q ${mx} ${my}, ${HUB_X} ${HUB_Y}`;
          const t = 0.62;
          const px = (1 - t) * (1 - t) * c.x + 2 * (1 - t) * t * mx + t * t * HUB_X;
          const py = (1 - t) * (1 - t) * c.y + 2 * (1 - t) * t * my + t * t * HUB_Y;
          return (
            <g key={`beam-${idx}`}>
              <path
                d={d}
                fill="none"
                stroke={isLeft ? "url(#beamL)" : "url(#beamR)"}
                strokeWidth="2.8"
                strokeLinecap="round"
                opacity="0.72"
              />
              <circle cx={px} cy={py} r={5} fill="#FFFFFF" filter="url(#softGlow)" />
              <circle cx={px} cy={py} r={11} fill={c.accent} fillOpacity="0.28" />
            </g>
          );
        })}
      </svg>

      {/* TOP FLAGSHIP HEADER */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          zIndex: 30,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 26px",
            borderRadius: 999,
            backgroundColor: "rgba(15, 23, 42, 0.65)",
            border: "1.5px solid rgba(96, 165, 250, 0.32)",
            boxShadow: "0 0 32px rgba(0, 82, 255, 0.28)",
          }}
        >
          <span style={{ fontSize: 26, fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em" }}>
            BISHENG
          </span>
          <span style={{ fontSize: 26, fontWeight: 800, color: "#60A5FA", letterSpacing: "-0.02em" }}>
            3.0
          </span>
          <span style={{ width: 1.5, height: 18, backgroundColor: "rgba(148, 163, 184, 0.4)" }} />
          <span style={{ fontSize: 21, fontWeight: 600, color: "#CBD5E1", letterSpacing: "0.05em" }}>
            企业级 AI 智能体平台重磅更新
          </span>
        </div>

        <div
          style={{
            fontSize: 90,
            fontWeight: 800,
            letterSpacing: "-0.015em",
            lineHeight: 1.12,
            display: "flex",
            alignItems: "center",
          }}
        >
          <span style={{ color: "#FFFFFF" }}>从人人创造，</span>
          <span
            style={{
              background: "linear-gradient(90deg, #60A5FA 0%, #38BDF8 55%, #93C5FD 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            到可编辑组织。
          </span>
        </div>
      </div>

      {/* LAYERED FROSTED GLASS SCENARIO CARDS */}
      {DARK_CARDS.map((c) => (
        <div
          key={c.label}
          style={{
            position: "absolute",
            left: c.x - 148,
            top: c.y - 48,
            width: 296,
            height: 96,
            borderRadius: 22,
            background:
              "linear-gradient(135deg, rgba(30, 41, 59, 0.82) 0%, rgba(15, 23, 42, 0.72) 100%)",
            border: `1.5px solid rgba(148, 163, 184, 0.24)`,
            boxShadow:
              "0 24px 60px -12px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.16)",
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "0 22px",
            transform: `scale(${c.scale}) rotate(${c.rot}deg)`,
            opacity: c.opacity ?? 1,
            zIndex: c.scale >= 1 ? 25 : 15,
          }}
        >
          <div
            style={{
              width: 14,
              height: 46,
              borderRadius: 999,
              background: `linear-gradient(180deg, ${c.accent} 0%, ${c.accent}55 100%)`,
              boxShadow: `0 0 18px ${c.accent}88`,
              flexShrink: 0,
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: 25, fontWeight: 700, color: "#F8FAFC", whiteSpace: "nowrap" }}>
              {c.label}
            </span>
            <span style={{ fontSize: 15.5, fontWeight: 500, color: "#94A3B8", whiteSpace: "nowrap" }}>
              {c.sub}
            </span>
          </div>
        </div>
      ))}

      {/* CENTRAL LUMINOUS BISHENG HERO CORE */}
      <div
        style={{
          position: "absolute",
          left: HUB_X - 110,
          top: HUB_Y - 110,
          width: 220,
          height: 220,
          borderRadius: 52,
          background:
            "linear-gradient(145deg, rgba(255, 255, 255, 0.18) 0%, rgba(0, 82, 255, 0.22) 100%)",
          border: "2px solid rgba(147, 197, 253, 0.48)",
          boxShadow:
            "0 0 110px 18px rgba(0, 102, 255, 0.55), inset 0 2px 2px rgba(255, 255, 255, 0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 35,
        }}
      >
        <Img
          src={staticFile("brand/bisheng-logo-color.png")}
          style={{
            width: 154,
            height: 154,
            borderRadius: 34,
            boxShadow: "0 18px 44px rgba(0, 0, 0, 0.35)",
            objectFit: "contain",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
