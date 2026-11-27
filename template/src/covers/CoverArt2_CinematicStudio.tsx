import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const CoverArt2_CinematicStudio: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B101B",
        overflow: "hidden",
      }}
    >
      {/* Generated 35mm Kodak Portra Cinematic Studio Photography */}
      <Img
        src={staticFile("cover/art_cinematic_studio.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Cinematic top & bottom gradient scrims for effortless editorial legibility */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(6, 10, 20, 0.62) 0%, rgba(6, 10, 20, 0.14) 36%, rgba(6, 10, 20, 0.1) 66%, rgba(6, 10, 20, 0.72) 100%)",
        }}
      />

      {/* Top Center Subtle Brand Emblem (Lovart 2.0 inspired) */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 11,
        }}
      >
        <Img
          src={staticFile("brand/bisheng-logo-white.png")}
          style={{ width: 32, height: 32, objectFit: "contain" }}
        />
        <span
          style={{
            fontFamily: '"Helvetica Neue", "Inter", sans-serif',
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: "0.02em",
            color: "#FFFFFF",
          }}
        >
          BISHENG
        </span>
      </div>

      {/* Upper-Center Bold Editorial Display Headline (Ultra-clean bilingual pairing) */}
      <div
        style={{
          position: "absolute",
          top: 116,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: '"Helvetica Neue", "Inter", sans-serif',
            fontSize: 82,
            fontWeight: 700,
            letterSpacing: "-0.035em",
            color: "#FFFFFF",
            lineHeight: 1.06,
            textShadow: "0 12px 36px rgba(0, 0, 0, 0.45)",
          }}
        >
          Editable Organization
        </div>
        <div
          style={{
            fontFamily: '"Hiragino Sans GB", "Alibaba PuHuiTi", sans-serif',
            fontSize: 54,
            fontWeight: 600,
            letterSpacing: "0.04em",
            color: "rgba(255, 255, 255, 0.94)",
            textShadow: "0 8px 28px rgba(0, 0, 0, 0.45)",
          }}
        >
          从人人创造，到可编辑组织
        </div>
      </div>

      {/* Two Tasteful Floating Frosted-Glass Whispers near the workspace (zero clutter) */}
      <div
        style={{
          position: "absolute",
          left: 250,
          top: 520,
          padding: "12px 22px",
          borderRadius: 14,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          boxShadow: "0 18px 40px rgba(0, 0, 0, 0.35)",
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontFamily: '"Hiragino Sans GB", "PingFang SC", sans-serif',
          fontSize: 21,
          fontWeight: 600,
          color: "#0F172A",
        }}
      >
        <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: "#0052FF" }} />
        PPT · 公文 · 插件一键交付
      </div>

      <div
        style={{
          position: "absolute",
          right: 220,
          top: 445,
          padding: "12px 22px",
          borderRadius: 14,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          boxShadow: "0 18px 40px rgba(0, 0, 0, 0.35)",
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontFamily: '"Hiragino Sans GB", "PingFang SC", sans-serif',
          fontSize: 21,
          fontWeight: 600,
          color: "#0F172A",
        }}
      >
        <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: "#10B981" }} />
        专属工作台 · 私有化可控
      </div>

      {/* Bottom Center Clean Editorial Signature (Lovart 2.0 inspired) */}
      <div
        style={{
          position: "absolute",
          bottom: 54,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              fontFamily: '"Helvetica Neue", "Inter", sans-serif',
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            BISHENG
          </span>
          <span
            style={{
              padding: "3px 11px",
              borderRadius: 8,
              border: "1.5px solid rgba(96, 165, 250, 0.85)",
              backgroundColor: "rgba(0, 82, 255, 0.28)",
              fontFamily: '"Helvetica Neue", "Inter", sans-serif',
              fontSize: 22,
              fontWeight: 700,
              color: "#93C5FD",
            }}
          >
            3.0
          </span>
          <span
            style={{
              fontFamily: '"Hiragino Sans GB", "PingFang SC", sans-serif',
              fontSize: 22,
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.82)",
              letterSpacing: "0.08em",
            }}
          >
            重磅更新
          </span>
        </div>
        <div
          style={{
            fontFamily: '"Hiragino Sans GB", "PingFang SC", sans-serif',
            fontSize: 20,
            fontWeight: 400,
            color: "rgba(255, 255, 255, 0.68)",
            letterSpacing: "0.14em",
          }}
        >
          企业级 AI 智能体平台 · bisheng.ai
        </div>
      </div>
    </AbsoluteFill>
  );
};
