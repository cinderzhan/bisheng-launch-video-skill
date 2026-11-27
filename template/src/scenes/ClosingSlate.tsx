import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrandLockup } from "../components/BrandLockup";
import { THEME } from "../styles/theme";

// 142 frames (4.73s) — Silky bloom entrance + Official Logo + bisheng.ai + Animated Cursor Clicking 「联系我们」
export const ClosingSlate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 22, stiffness: 105, mass: 0.85 },
  });
  const subEnter = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 22, stiffness: 108, mass: 0.85 },
  });
  const ctaEnter = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.82 },
  });

  // Typewriter reveal for "bisheng.ai" (frames 24..46) to highlight the URL
  const urlText = "bisheng.ai";
  const urlTypedCount = Math.floor(
    interpolate(frame, [24, 46], [0, urlText.length + 0.01], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedUrl = urlText.slice(0, urlTypedCount);
  const showCaret = frame >= 24 && frame <= 62 && (frame < 46 || Math.floor((frame - 46) / 6) % 2 === 0);

  // Cursor glides from bottom-right onto the 「联系我们」 button (frames 48..78)
  const cursorGlide = interpolate(frame, [48, 78], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorOpacity = interpolate(frame, [44, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Click happens cleanly at frame 84!
  const clickStart = 84;
  const isClicked = frame >= clickStart;
  const clickPress =
    frame >= clickStart && frame <= clickStart + 10
      ? Math.sin(((frame - clickStart) / 10) * Math.PI)
      : 0;
  const btnScale = 1 - clickPress * 0.065;

  const ripple = interpolate(frame, [clickStart, clickStart + 26], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor coordinates relative to the CTA button center
  const cursorX = interpolate(cursorGlide, [0, 1], [190, 14]);
  const cursorY = interpolate(cursorGlide, [0, 1], [135, 16]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: THEME.fontFamily,
        overflow: "hidden",
      }}
    >
      {/* Subtle studio ambient glow */}
      <div
        style={{
          position: "absolute",
          width: 960,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(0, 82, 255, 0.055) 0%, rgba(0, 82, 255, 0) 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Official BISHENG 3.0 Lockup */}
        <div
          style={{
            opacity: logoEnter,
            transform: `translateY(${interpolate(logoEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <BrandLockup scale={1.12} />
        </div>

        {/* Main Tagline */}
        <div
          style={{
            fontSize: 32,
            fontWeight: 400,
            color: "#374151",
            letterSpacing: "0.04em",
            opacity: subEnter,
            transform: `translateY(${interpolate(subEnter, [0, 1], [12, 0])}px)`,
          }}
        >
          从人人创造，到可编辑组织。
        </div>

        {/* Website Address + 「联系我们」 Interactive CTA Row */}
        <div
          style={{
            marginTop: 22,
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: ctaEnter,
            transform: `translateY(${interpolate(ctaEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          {/* Crisp bisheng.ai URL pill with typewriter reveal */}
          <div
            style={{
              height: 60,
              minWidth: 234,
              padding: "0 26px",
              borderRadius: 16,
              backgroundColor: "#F8FAFC",
              border: "1.5px solid rgba(0, 82, 255, 0.18)",
              boxShadow: "0 8px 24px -10px rgba(0, 82, 255, 0.12)",
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 25,
              fontWeight: 600,
              color: "#0F172A",
              letterSpacing: "0.02em",
              boxSizing: "border-box",
            }}
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <circle cx="12" cy="12" r="9" stroke="#0052FF" strokeWidth="2" />
              <path
                d="M3 12H21M12 3C14.5 5.5 16 8.6 16 12C16 15.4 14.5 18.5 12 21C9.5 18.5 8 15.4 8 12C8 8.6 9.5 5.5 12 3Z"
                stroke="#0052FF"
                strokeWidth="1.8"
              />
            </svg>
            <span style={{ display: "inline-flex", alignItems: "center" }}>
              {typedUrl}
              {showCaret && (
                <span
                  style={{
                    display: "inline-block",
                    width: 2.5,
                    height: 26,
                    marginLeft: 2,
                    borderRadius: 2,
                    backgroundColor: "#0052FF",
                  }}
                />
              )}
            </span>
          </div>

          {/* 「联系我们」 Button (matches bisheng.ai site style + animated click) */}
          <div style={{ position: "relative" }}>
            {/* Expanding click ripple ring */}
            {ripple > 0 && ripple < 1 && (
              <div
                style={{
                  position: "absolute",
                  inset: -interpolate(ripple, [0, 1], [0, 26]),
                  borderRadius: 24,
                  border: "2.5px solid #0052FF",
                  opacity: interpolate(ripple, [0, 1], [0.65, 0]),
                  pointerEvents: "none",
                }}
              />
            )}

            <div
              style={{
                height: 60,
                padding: "0 30px",
                borderRadius: 16,
                backgroundColor: isClicked ? "#0052FF" : "#111827",
                color: "#FFFFFF",
                fontSize: 22,
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: 10,
                boxShadow: isClicked
                  ? "0 16px 36px -6px rgba(0, 82, 255, 0.45)"
                  : "0 14px 30px -8px rgba(15, 23, 42, 0.28)",
                transform: `scale(${btnScale})`,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M14 5H19V10M19 5L10 14M19 14V18C19 18.6 18.6 19 18 19H6C5.4 19 5 18.6 5 18V6C5 5.4 5.4 5 6 5H10"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              联系我们
            </div>

            {/* Crisp macOS pointer cursor */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                opacity: cursorOpacity,
                transform: `translate(${cursorX}px, ${cursorY}px) scale(${1 - clickPress * 0.12})`,
                pointerEvents: "none",
                zIndex: 30,
                filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.24))",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 28 28" fill="none">
                <path
                  d="M6 3L22 15.2L14.5 16.4L18.2 23.6L15.1 25.1L11.4 17.9L6 22.4V3Z"
                  fill="#111827"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
