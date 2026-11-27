import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { THEME } from "../styles/theme";

interface TitleCardProps {
  leadText: string;
  accentText: string;
  durationInFrames: number;
}

/**
 * Minimalist pure-white single-line typing title card
 * inspired by 01_对照版_48秒_全素材.mp4:
 * - Pure #FFFFFF canvas, generous whitespace, no kicker/subtitle clutter
 * - Crisp medium-weight 56px typography, charcoal + brand blue emphasis
 * - Smooth character-by-character typing reveal with subtle per-char fade & gentle caret
 */
export const TitleCard: React.FC<TitleCardProps> = ({
  leadText,
  accentText,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fullText = leadText + accentText;
  const totalChars = fullText.length;

  // Type out all characters smoothly across frames 4..28 (~0.8s), then hold cleanly
  const typeStart = 4;
  const typeEnd = Math.min(28, Math.max(18, durationInFrames - 18));
  const typedProgress = interpolate(frame, [typeStart, typeEnd], [0, totalChars], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const visibleCount = Math.floor(typedProgress);
  const isTyping = frame >= typeStart && visibleCount < totalChars;

  // Ultra-subtle breathing scale so the frame stays alive without feeling gimmicky
  const subtleScale = interpolate(frame, [0, durationInFrames], [0.992, 1.008], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const leadChars = leadText.split("");
  const accentChars = accentText.split("");

  const renderChar = (ch: string, globalIndex: number, isAccent: boolean) => {
    const charAlpha = interpolate(
      typedProgress,
      [globalIndex, globalIndex + 0.85],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const charY = interpolate(charAlpha, [0, 1], [6, 0]);
    if (charAlpha <= 0.01) return null;

    return (
      <span
        key={globalIndex}
        style={{
          display: "inline-block",
          color: isAccent ? THEME.colors.brandBlue : "#22262E",
          opacity: charAlpha,
          transform: `translateY(${charY}px)`,
        }}
      >
        {ch}
      </span>
    );
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: THEME.fontFamily,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 58,
          fontWeight: 500,
          letterSpacing: "0.02em",
          lineHeight: 1.3,
          transform: `scale(${subtleScale})`,
          padding: "0 120px",
          whiteSpace: "nowrap",
        }}
      >
        {leadChars.map((ch, idx) => renderChar(ch, idx, false))}
        {accentChars.map((ch, idx) =>
          renderChar(ch, leadChars.length + idx, true)
        )}
        {isTyping && (
          <span
            style={{
              display: "inline-block",
              width: 3,
              height: 52,
              marginLeft: 5,
              borderRadius: 2,
              backgroundColor: THEME.colors.brandBlue,
              opacity: 0.75,
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};
