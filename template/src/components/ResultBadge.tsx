import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { THEME } from "../styles/theme";

interface ResultBadgeProps {
  /** Main prominent case/feature title shown in top-left whitespace */
  tag: string;
  /** Concise supporting description next to the title */
  title: string;
  darkMode?: boolean;
  durationInFrames: number;
  startFrame?: number;
}

/**
 * Prominent, ultra-legible top-left case & feature header sitting cleanly
 * in the upper-left studio whitespace (zero overlap with the product window).
 */
export const ResultBadge: React.FC<ResultBadgeProps> = ({
  tag,
  title,
  darkMode = false,
  durationInFrames,
  startFrame = 2,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 170, mass: 0.7 },
  });

  const exit = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const opacity = enter * interpolate(exit, [0, 1], [1, 0]);
  const translateY = interpolate(enter, [0, 1], [-12, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 28,
        left: 150,
        right: 150,
        zIndex: 45,
        opacity,
        transform: `translateY(${translateY}px)`,
        fontFamily: THEME.fontFamily,
        pointerEvents: "none",
        display: "flex",
        alignItems: "center",
        gap: 18,
      }}
    >
      {/* Crisp brand-blue indicator bar + prominent Case / Feature Title */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexShrink: 0,
        }}
      >
        <span
          style={{
            width: 5,
            height: 28,
            borderRadius: 4,
            backgroundColor: darkMode ? "#60A5FA" : "#0052FF",
          }}
        />
        <span
          style={{
            fontSize: 32,
            fontWeight: 600,
            letterSpacing: "-0.015em",
            color: darkMode ? "#F8FAFC" : "#111827",
          }}
        >
          {tag}
        </span>
      </div>

      {/* Subtle divider */}
      <span
        style={{
          width: 1.5,
          height: 22,
          backgroundColor: darkMode
            ? "rgba(255, 255, 255, 0.22)"
            : "rgba(15, 23, 42, 0.16)",
          flexShrink: 0,
        }}
      />

      {/* Supporting concise description */}
      <span
        style={{
          fontSize: 23,
          fontWeight: 400,
          color: darkMode ? "#CBD5E1" : "#475569",
          letterSpacing: "0.005em",
          whiteSpace: "nowrap",
        }}
      >
        {title}
      </span>
    </div>
  );
};
