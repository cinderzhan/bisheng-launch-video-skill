import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { THEME } from "../styles/theme";

interface EditorialTile {
  label: string;
  tag: string;
  x: number;
  y: number;
  scale: number;
  rot: number;
  accent: string;
}

const HUB_X = 1385;
const HUB_Y = 540;

// Asymmetric sculptural convergence on the right half (varied depth + bold color accents)
const RIGHT_TILES: EditorialTile[] = [
  { label: "PPT 汇报", tag: "咨询级交付", x: 1095, y: 205, scale: 1.04, rot: -4, accent: "#0052FF" },
  { label: "投标工作台", tag: "风险溯源", x: 1650, y: 215, scale: 1.02, rot: 4.5, accent: "#4F46E5" },
  { label: "选址工作台", tag: "3D 商圈决策", x: 1015, y: 535, scale: 1.08, rot: 2.2, accent: "#0284C7" },
  { label: "合同审核", tag: "条款改写", x: 1745, y: 550, scale: 1.06, rot: -2.8, accent: "#0EA5E9" },
  { label: "Word 公文", tag: "红头规范", x: 1110, y: 865, scale: 1.0, rot: -3.2, accent: "#2563EB" },
  { label: "用量与审计", tag: "组织治理", x: 1655, y: 860, scale: 1.02, rot: 3.2, accent: "#10B981" },
];

export const CoverProposalB_LightEditorial: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(125deg, #F8FAFF 0%, #EDF3FF 52%, #DCE9FF 100%)",
        fontFamily: THEME.fontFamily,
        overflow: "hidden",
      }}
    >
      {/* Large sculptural blue light sphere on right behind convergence core */}
      <div
        style={{
          position: "absolute",
          left: HUB_X - 460,
          top: HUB_Y - 460,
          width: 920,
          height: 920,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(0, 82, 255, 0.24) 0%, rgba(56, 189, 248, 0.1) 42%, rgba(255, 255, 255, 0) 70%)",
        }}
      />

      {/* Crisp geometric light ribbons pulling 6 tiles into the right-side BISHENG core */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 8 }}
      >
        <defs>
          <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0052FF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0052FF" stopOpacity="0.58" />
          </linearGradient>
        </defs>

        {/* Sculptural glass rings */}
        <circle cx={HUB_X} cy={HUB_Y} r={168} fill="rgba(255,255,255,0.42)" stroke="rgba(0, 82, 255, 0.22)" strokeWidth="2" />
        <circle cx={HUB_X} cy={HUB_Y} r={285} fill="none" stroke="rgba(0, 82, 255, 0.12)" strokeWidth="1.5" />
        <circle cx={HUB_X} cy={HUB_Y} r={405} fill="none" stroke="rgba(0, 82, 255, 0.07)" strokeWidth="1.2" />

        {RIGHT_TILES.map((t, idx) => {
          const mx = (t.x + HUB_X) / 2;
          const my = (t.y + HUB_Y) / 2 + (t.y < HUB_Y ? -28 : 28);
          const d = `M ${t.x} ${t.y} Q ${mx} ${my}, ${HUB_X} ${HUB_Y}`;
          const u = 0.56;
          const px = (1 - u) * (1 - u) * t.x + 2 * (1 - u) * u * mx + u * u * HUB_X;
          const py = (1 - u) * (1 - u) * t.y + 2 * (1 - u) * u * my + u * u * HUB_Y;
          return (
            <g key={`r-${idx}`}>
              <path d={d} fill="none" stroke="url(#ribbonGrad)" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx={px} cy={py} r={5.5} fill={t.accent} />
              <circle cx={px} cy={py} r={12} fill={t.accent} fillOpacity="0.18" />
            </g>
          );
        })}
      </svg>

      {/* LEFT SIDE: Magazine-Grade Bold Editorial Typography */}
      <div
        style={{
          position: "absolute",
          left: 104,
          top: 0,
          bottom: 0,
          width: 760,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 32,
          zIndex: 30,
        }}
      >
        {/* Brand Lockup */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Img
            src={staticFile("brand/bisheng-logo-color.png")}
            style={{
              width: 62,
              height: 62,
              borderRadius: 15,
              boxShadow: "0 14px 32px -6px rgba(0, 82, 255, 0.34)",
            }}
          />
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontSize: 48, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.03em" }}>
              BISHENG
            </span>
            <span style={{ fontSize: 46, fontWeight: 800, color: "#0052FF", letterSpacing: "-0.02em" }}>
              3.0
            </span>
          </div>
        </div>

        {/* Subtitle Badge */}
        <div
          style={{
            alignSelf: "flex-start",
            padding: "9px 22px",
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
            border: "1.5px solid rgba(0, 82, 255, 0.2)",
            boxShadow: "0 10px 24px -10px rgba(0, 82, 255, 0.18)",
            fontSize: 24,
            fontWeight: 700,
            color: "#1E40AF",
            letterSpacing: "0.04em",
          }}
        >
          企业级 AI 智能体平台重磅更新
        </div>

        {/* Giant Tight-Stacked Editorial Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            lineHeight: 1.12,
          }}
        >
          <span
            style={{
              fontSize: 104,
              fontWeight: 900,
              color: "#0F172A",
              letterSpacing: "-0.03em",
              whiteSpace: "nowrap",
            }}
          >
            从人人创造，
          </span>
          <span
            style={{
              fontSize: 104,
              fontWeight: 900,
              color: "#0052FF",
              letterSpacing: "-0.03em",
              whiteSpace: "nowrap",
            }}
          >
            到可编辑组织。
          </span>
        </div>

        {/* Clean Bottom Accent Line + Tagline */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}>
          <div
            style={{
              width: 52,
              height: 5,
              borderRadius: 999,
              backgroundColor: "#0052FF",
            }}
          />
          <span style={{ fontSize: 26, fontWeight: 600, color: "#475569", letterSpacing: "0.04em" }}>
            全场景收束 · 专属工作台 · 私有化可控
          </span>
        </div>
      </div>

      {/* RIGHT SIDE: Sculptural Converging Scenario Tiles */}
      {RIGHT_TILES.map((t) => (
        <div
          key={t.label}
          style={{
            position: "absolute",
            left: t.x - 138,
            top: t.y - 46,
            width: 276,
            height: 92,
            borderRadius: 22,
            backgroundColor: "rgba(255, 255, 255, 0.94)",
            border: "1.5px solid rgba(255, 255, 255, 0.95)",
            boxShadow:
              "0 24px 52px -14px rgba(15, 23, 42, 0.14), 0 0 0 1px rgba(0, 82, 255, 0.08)",
            display: "flex",
            alignItems: "center",
            gap: 15,
            padding: "0 20px",
            transform: `scale(${t.scale}) rotate(${t.rot}deg)`,
            zIndex: 22,
          }}
        >
          <div
            style={{
              width: 12,
              height: 44,
              borderRadius: 999,
              backgroundColor: t.accent,
              boxShadow: `0 6px 16px ${t.accent}55`,
              flexShrink: 0,
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", whiteSpace: "nowrap" }}>
              {t.label}
            </span>
            <span style={{ fontSize: 15, fontWeight: 600, color: "#64748B", whiteSpace: "nowrap" }}>
              {t.tag}
            </span>
          </div>
        </div>
      ))}

      {/* RIGHT SIDE CENTER: Hero BISHENG Hub */}
      <div
        style={{
          position: "absolute",
          left: HUB_X - 108,
          top: HUB_Y - 108,
          width: 216,
          height: 216,
          borderRadius: 50,
          backgroundColor: "#FFFFFF",
          boxShadow:
            "0 40px 92px -16px rgba(0, 82, 255, 0.4), 0 0 0 2px rgba(0, 82, 255, 0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 35,
        }}
      >
        <Img
          src={staticFile("brand/bisheng-logo-color.png")}
          style={{ width: 154, height: 154, borderRadius: 34, objectFit: "contain" }}
        />
      </div>
    </AbsoluteFill>
  );
};
