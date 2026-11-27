import React from "react";
import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";

export const CoverMinimal_Apple: React.FC = () => {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const is4x3 = !isPortrait && width / height < 1.5;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(155deg, #F9FBFF 0%, #EFF4FD 52%, #E4EEFF 100%)",
        overflow: "hidden",
      }}
    >
      {/* Soft diffused studio aurora blobs */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "48%",
          width: isPortrait ? 960 : 1280,
          height: isPortrait ? 860 : 680,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(0, 82, 255, 0.14) 0%, rgba(96, 165, 250, 0.08) 44%, rgba(255, 255, 255, 0) 74%)",
          filter: "blur(36px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -120,
          top: -150,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(56, 189, 248, 0.16) 0%, rgba(0, 82, 255, 0.04) 48%, rgba(255, 255, 255, 0) 74%)",
          filter: "blur(42px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -140,
          bottom: -160,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at center, rgba(99, 102, 241, 0.12) 0%, rgba(0, 82, 255, 0.03) 48%, rgba(255, 255, 255, 0) 74%)",
          filter: "blur(44px)",
        }}
      />

      {/* Graceful whisper-soft flowing blue ribbon wave behind the center copy (DeepSeek Harness inspired) */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id="waveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0052FF" stopOpacity="0" />
            <stop offset="28%" stopColor="#3B82F6" stopOpacity="0.34" />
            <stop offset="52%" stopColor="#0052FF" stopOpacity="0.46" />
            <stop offset="76%" stopColor="#38BDF8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <filter id="waveBlur">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>
        <path
          d={
            isPortrait
              ? `M -60 ${height * 0.56} C ${width * 0.28} ${height * 0.44}, ${width * 0.45} ${height * 0.62}, ${width * 0.68} ${height * 0.48} S ${width * 0.96} ${height * 0.52}, ${width + 60} ${height * 0.44}`
              : `M -80 ${height * 0.60} C ${width * 0.24} ${height * 0.40}, ${width * 0.40} ${height * 0.66}, ${width * 0.62} ${height * 0.46} S ${width * 0.88} ${height * 0.54}, ${width + 80} ${height * 0.38}`
          }
          fill="none"
          stroke="url(#waveStroke)"
          strokeWidth={isPortrait ? 5 : 4.5}
          strokeLinecap="round"
          filter="url(#waveBlur)"
        />
      </svg>

      {/* Subtle fine tactile paper grain */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0, opacity: 0.03, pointerEvents: "none" }}
      >
        <filter id="paperNoise2">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width={width} height={height} filter="url(#paperNoise2)" />
      </svg>

      {/* Center Minimalist Editorial Stack */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: isPortrait ? 44 : 34,
          padding: isPortrait ? "0 76px" : "0 96px",
        }}
      >
        {/* 1. Compact, understated borderless BISHENG Logo + wordmark at top */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: isPortrait ? 14 : 13,
          }}
        >
          <Img
            src={staticFile("brand/bisheng-logo-color.png")}
            style={{
              width: isPortrait ? 52 : 44,
              height: isPortrait ? 52 : 44,
              borderRadius: isPortrait ? 13 : 11,
              boxShadow: "0 10px 24px -6px rgba(0, 82, 255, 0.34)",
              objectFit: "contain",
            }}
          />
          <span
            style={{
              fontFamily: '"Helvetica Neue", "Inter", sans-serif',
              fontSize: isPortrait ? 34 : 30,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#1E293B",
            }}
          >
            BISHENG
          </span>
        </div>

        {/* 2. Large, Ultra-Crisp 2-Line Main Copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: isPortrait ? 24 : 18,
            textAlign: "center",
          }}
        >
          {/* Line 1: BISHENG 3.0 重磅更新 */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "center",
              gap: isPortrait ? 14 : 16,
              lineHeight: 1.12,
            }}
          >
            <span
              style={{
                fontFamily: '"Helvetica Neue", "Inter", sans-serif',
                fontSize: isPortrait ? 78 : is4x3 ? 84 : 96,
                fontWeight: 800,
                letterSpacing: "-0.035em",
                color: "#0F172A",
              }}
            >
              BISHENG
            </span>
            <span
              style={{
                fontFamily: '"Helvetica Neue", "Inter", sans-serif',
                fontSize: isPortrait ? 78 : is4x3 ? 84 : 96,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                background: "linear-gradient(135deg, #0052FF 0%, #3B82F6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              3.0
            </span>
            <span
              style={{
                fontFamily: '"PingFang SC", "Hiragino Sans GB", sans-serif',
                fontSize: isPortrait ? 70 : is4x3 ? 76 : 86,
                fontWeight: 600,
                letterSpacing: "0.02em",
                color: "#0F172A",
                marginLeft: 4,
              }}
            >
              重磅更新
            </span>
          </div>

          {/* Line 2: 从人人创造，到可编辑组织 */}
          <div
            style={{
              fontFamily: '"PingFang SC", "Hiragino Sans GB", sans-serif',
              fontSize: isPortrait ? 74 : is4x3 ? 68 : 78,
              fontWeight: 500,
              letterSpacing: "0.03em",
              lineHeight: 1.26,
              display: "flex",
              flexDirection: isPortrait ? "column" : "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "#1E293B" }}>从人人创造，</span>
            <span style={{ color: "#0052FF", fontWeight: 600 }}>到可编辑组织</span>
          </div>
        </div>

        {/* 3. Crisp Frosted Capsule Small Subtext: 企业级 AI 智能体平台 */}
        <div
          style={{
            marginTop: isPortrait ? 14 : 12,
            padding: isPortrait ? "16px 42px" : "14px 38px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.78)",
            border: "1.5px solid rgba(0, 82, 255, 0.16)",
            boxShadow: "0 14px 36px -12px rgba(0, 82, 255, 0.16)",
            fontFamily: '"PingFang SC", "Hiragino Sans GB", sans-serif',
            fontSize: isPortrait ? 32 : 28,
            fontWeight: 500,
            letterSpacing: "0.18em",
            color: "#334155",
          }}
        >
          企业级 AI 智能体平台
        </div>
      </div>
    </AbsoluteFill>
  );
};
