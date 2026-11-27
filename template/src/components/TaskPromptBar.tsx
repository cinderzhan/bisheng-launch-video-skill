import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { THEME } from "../styles/theme";

interface TaskPromptBarProps {
  label?: string;
  prompt: string;
  startFrame?: number;
  durationInFrames: number;
  position?: "bottom" | "top";
}

export const TaskPromptBar: React.FC<TaskPromptBarProps> = ({
  label = "任务输入",
  prompt,
  startFrame = 4,
  durationInFrames,
  position = "bottom",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.7 },
  });

  const exit = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Crisp typewriter effect over ~34 frames (~1.1s)
  const charsToShow = Math.min(
    prompt.length,
    Math.floor(
      interpolate(localFrame, [4, 38], [0, prompt.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    )
  );
  const typedText = prompt.slice(0, charsToShow);
  const isTypingDone = charsToShow >= prompt.length;
  const caretVisible = !isTypingDone || Math.floor(frame / 8) % 2 === 0;

  // Send button pulse right when typing completes
  const sendPulse = isTypingDone
    ? spring({
        frame: Math.max(0, localFrame - 38),
        fps,
        config: { damping: 12, stiffness: 220 },
      })
    : 0;
  const sendScale = 1 + Math.sin(sendPulse * Math.PI) * 0.14;

  const yOffset = interpolate(enter, [0, 1], [position === "bottom" ? 36 : -36, 0]);
  const opacity = enter * interpolate(exit, [0, 1], [1, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        ...(position === "bottom" ? { bottom: 48 } : { top: 44 }),
        display: "flex",
        justifyContent: "center",
        zIndex: 40,
        pointerEvents: "none",
        opacity,
        transform: `translateY(${yOffset}px)`,
        fontFamily: THEME.fontFamily,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "16px 22px 16px 20px",
          borderRadius: 22,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow: THEME.shadows.pillLight,
          maxWidth: 1220,
          minWidth: 740,
        }}
      >
        {/* Tag Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "7px 14px",
            borderRadius: 12,
            backgroundColor: THEME.colors.brandBlueSoft,
            color: THEME.colors.brandBlue,
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "0.04em",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: THEME.colors.brandBlue,
            }}
          />
          {label}
        </div>

        {/* Typed prompt text */}
        <div
          style={{
            flex: 1,
            fontSize: 25,
            fontWeight: 500,
            color: THEME.colors.inkPrimary,
            letterSpacing: "-0.01em",
            whiteSpace: "nowrap",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
          }}
        >
          <span>{typedText}</span>
          <span
            style={{
              display: "inline-block",
              width: 2.5,
              height: 28,
              marginLeft: 3,
              borderRadius: 2,
              backgroundColor: THEME.colors.brandBlue,
              opacity: caretVisible ? 1 : 0,
            }}
          />
        </div>

        {/* Send icon button */}
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            backgroundColor: isTypingDone
              ? THEME.colors.brandBlue
              : "rgba(22, 93, 255, 0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transform: `scale(${sendScale})`,
            boxShadow: isTypingDone
              ? "0 6px 18px rgba(22, 93, 255, 0.35)"
              : "none",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 19V5M12 5L6 11M12 5L18 11"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
