import React from "react";
import { Img, staticFile } from "remotion";
import { THEME } from "../styles/theme";

interface BrandLockupProps {
  scale?: number;
}

export const BrandLockup: React.FC<BrandLockupProps> = ({ scale = 1 }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        transform: `scale(${scale})`,
        fontFamily: THEME.fontFamily,
      }}
    >
      {/* Official BISHENG graphic emblem */}
      <Img
        src={staticFile("brand/bisheng-logo-color.png")}
        style={{
          width: 66,
          height: 66,
          borderRadius: 16,
          boxShadow: "0 14px 32px -6px rgba(0, 82, 255, 0.36)",
          objectFit: "contain",
        }}
      />

      {/* Wordmark + clean blue 3.0 typography (no filled blue block) */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
        <span
          style={{
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: THEME.colors.inkPrimary,
          }}
        >
          BISHENG
        </span>
        <span
          style={{
            color: "#0052FF",
            fontSize: 54,
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          3.0
        </span>
      </div>
    </div>
  );
};
