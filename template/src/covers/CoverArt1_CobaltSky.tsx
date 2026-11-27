import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const CoverArt1_CobaltSky: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0038C8",
        overflow: "hidden",
      }}
    >
      {/* Generated 35mm film-grain Cobalt Sky & Prismatic Glass Cube artwork */}
      <Img
        src={staticFile("cover/art_cobalt_sky.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Subtle left-side dark-cobalt vignette so pure white editorial typography gleams effortlessly */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(105deg, rgba(0, 22, 92, 0.42) 0%, rgba(0, 34, 128, 0.14) 48%, rgba(0, 0, 0, 0) 75%)",
        }}
      />

      {/* Ultra-delicate Swiss editorial hairline grid (inspired by Pinterest 0:16 blue-sky poster) */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <line x1="96" y1="0" x2="96" y2="1080" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <line x1="1824" y1="0" x2="1824" y2="1080" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <line x1="0" y1="120" x2="1920" y2="120" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <line x1="0" y1="960" x2="1920" y2="960" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
      </svg>

      {/* Top Bar: Minimal White Brand Lockup + Clean Editorial Index */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 128,
          right: 128,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Img
            src={staticFile("brand/bisheng-logo-white.png")}
            style={{ width: 42, height: 42, objectFit: "contain" }}
          />
          <span
            style={{
              fontFamily: '"Helvetica Neue", "Inter", sans-serif',
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            BISHENG
          </span>
          <span
            style={{
              fontFamily: '"Helvetica Neue", "Inter", sans-serif',
              fontSize: 30,
              fontWeight: 300,
              letterSpacing: "0.02em",
              color: "rgba(255, 255, 255, 0.85)",
            }}
          >
            3.0
          </span>
        </div>

        <span
          style={{
            fontFamily: '"Hiragino Sans GB", "PingFang SC", sans-serif',
            fontSize: 20,
            fontWeight: 400,
            letterSpacing: "0.18em",
            color: "rgba(255, 255, 255, 0.82)",
          }}
        >
          企业级 AI 智能体平台 · 重磅更新
        </span>
      </div>

      {/* Main Editorial Hero Typography (Radical Minimalism: ONLY 2 lines, refined Song/Grotesk contrast) */}
      <div
        style={{
          position: "absolute",
          left: 128,
          top: 235,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div
          style={{
            fontFamily: '"Songti SC", "Adobe Song Std", "STSong", serif',
            fontSize: 112,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
            lineHeight: 1.14,
            textShadow: "0 14px 42px rgba(0, 20, 88, 0.32)",
          }}
        >
          从人人创造，
        </div>
        <div
          style={{
            fontFamily: '"Songti SC", "Adobe Song Std", "STSong", serif',
            fontSize: 112,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
            lineHeight: 1.14,
            textShadow: "0 14px 42px rgba(0, 20, 88, 0.32)",
          }}
        >
          到可编辑组织。
        </div>
      </div>

      {/* Subtle Bottom-Left Minimal Editorial Footnote */}
      <div
        style={{
          position: "absolute",
          bottom: 48,
          left: 128,
          right: 128,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: '"Helvetica Neue", "Hiragino Sans GB", sans-serif',
          fontSize: 19,
          fontWeight: 400,
          letterSpacing: "0.22em",
          color: "rgba(255, 255, 255, 0.88)",
        }}
      >
        <span>BISHENG.AI</span>
        <span>EDITABLE ORGANIZATION</span>
      </div>
    </AbsoluteFill>
  );
};
