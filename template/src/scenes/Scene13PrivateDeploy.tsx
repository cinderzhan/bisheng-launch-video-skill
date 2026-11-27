import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { ResultBadge } from "../components/ResultBadge";
import { TitleCard } from "../components/TitleCard";
import { THEME } from "../styles/theme";

const PrivateDeployGraphic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const boundaryEnter = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 20, stiffness: 145, mass: 0.78 },
  });
  const clientEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 18, stiffness: 165, mass: 0.72 },
  });
  const coreEnter = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 18, stiffness: 165, mass: 0.72 },
  });
  const flowDraw = interpolate(frame, [14, 38], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cloudEnter = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 18, stiffness: 155, mass: 0.75 },
  });

  const rightNodes = [
    {
      title: "内网业务系统",
      sub: "ERP · OA · CRM · 财务系统直连，无需开放公网",
      y: 330,
      delay: 18,
      color: "#0052FF",
    },
    {
      title: "企业知识与敏感文档",
      sub: "合同、财报与代码留在许可区内检索",
      y: 515,
      delay: 24,
      color: "#2563EB",
    },
    {
      title: "本地模型推理",
      sub: "敏感任务全程区内推理，控制数据出域边界",
      y: 700,
      delay: 30,
      color: "#0EA5E9",
    },
  ];

  const chips = ["开源自主可控", "沿用内部身份与权限", "支持全本地或混合部署"];

  const pulse1 = ((frame - 16) % 30) / 30;
  const pulse2 = ((frame - 24) % 30) / 30;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F8FAFC",
        fontFamily: THEME.fontFamily,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(0, 82, 255, 0.07) 1.2px, transparent 1.2px)",
          backgroundSize: "36px 36px",
        }}
      />

      <ResultBadge
        tag="私有化部署"
        title="控制数据出域 · 直连企业内网 · 按需部署模型"
        durationInFrames={114}
        startFrame={0}
      />

      {/* Enterprise Intranet Boundary Box */}
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 138,
          width: 1620,
          height: 690,
          borderRadius: 28,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          border: "2px dashed rgba(0, 82, 255, 0.34)",
          boxShadow: "0 24px 64px -20px rgba(0, 82, 255, 0.1)",
          opacity: boundaryEnter,
          transform: `scale(${interpolate(boundaryEnter, [0, 1], [0.97, 1])})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 32,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(0, 82, 255, 0.08)",
            color: "#0052FF",
            fontSize: 18,
            fontWeight: 600,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3L19 6V12C19 16.5 16 19.6 12 21C8 19.6 5 16.5 5 12V6L12 3Z"
              fill="#0052FF"
              fillOpacity="0.18"
              stroke="#0052FF"
              strokeWidth="2"
            />
            <path
              d="M9 12L11 14L15.5 9.5"
              stroke="#0052FF"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          企业内网许可区 · 部署示意
        </div>
      </div>

      {/* SVG Connection Lines */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <line
          x1="490"
          y1="515"
          x2="740"
          y2="515"
          stroke="#0052FF"
          strokeOpacity="0.35"
          strokeWidth="3"
          strokeDasharray="300"
          strokeDashoffset={interpolate(flowDraw, [0, 0.5], [300, 0], {
            extrapolateRight: "clamp",
          })}
        />
        {frame >= 16 && pulse1 >= 0 && (
          <circle cx={490 + pulse1 * 250} cy={515} r="5" fill="#0052FF" />
        )}

        {rightNodes.map((node, i) => {
          const d = `M 1010 515 C 1120 515, 1130 ${node.y}, 1220 ${node.y}`;
          return (
            <g key={i}>
              <path
                d={d}
                fill="none"
                stroke="#0052FF"
                strokeOpacity="0.35"
                strokeWidth="2.8"
                strokeDasharray="450"
                strokeDashoffset={interpolate(flowDraw, [0.35, 1], [450, 0], {
                  extrapolateLeft: "clamp",
                })}
              />
              {frame >= 24 && pulse2 >= 0 && (
                <circle
                  cx={1010 + pulse2 * 210}
                  cy={515 + (node.y - 515) * (pulse2 * pulse2 * (3 - 2 * pulse2))}
                  r="4.5"
                  fill={node.color}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Left Node: Employee Desktop Client */}
      <div
        style={{
          position: "absolute",
          left: 215,
          top: 430,
          width: 275,
          height: 170,
          borderRadius: 22,
          backgroundColor: "#FFFFFF",
          boxShadow:
            "0 18px 40px -12px rgba(15, 23, 42, 0.12), 0 0 0 1px rgba(15, 23, 42, 0.08)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          opacity: clientEnter,
          transform: `translateY(${interpolate(clientEnter, [0, 1], [18, 0])}px)`,
        }}
      >
        <Img
          src={staticFile("brand/bisheng-logo-color.png")}
          style={{ width: 54, height: 54, borderRadius: 14 }}
        />
        <div style={{ fontSize: 23, fontWeight: 600, color: "#111827" }}>
          BISHENG 桌面端
        </div>
        <div style={{ fontSize: 15, color: "#64748B" }}>员工日常办公入口</div>
      </div>

      {/* Center Node: Private Platform Core */}
      <div
        style={{
          position: "absolute",
          left: 740,
          top: 405,
          width: 270,
          height: 220,
          borderRadius: 26,
          background:
            "linear-gradient(155deg, #0052FF 0%, #165DFF 60%, #1D4ED8 100%)",
          boxShadow: "0 26px 60px -14px rgba(0, 82, 255, 0.42)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          padding: "0 20px",
          textAlign: "center",
          opacity: coreEnter,
          transform: `scale(${interpolate(coreEnter, [0, 1], [0.88, 1])})`,
        }}
      >
        <div
          style={{
            padding: "5px 14px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.18)",
            color: "#FFFFFF",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          私有化平台核心
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, color: "#FFFFFF" }}>
          BISHENG 3.0
        </div>
        <div
          style={{
            fontSize: 15,
            color: "rgba(255, 255, 255, 0.86)",
            lineHeight: 1.45,
          }}
        >
          内部 DNS · 身份认证
          <br />
          权限边界与统一审计
        </div>
      </div>

      {/* Right Column: 3 Intranet Capabilities */}
      {rightNodes.map((node, idx) => {
        const s = spring({
          frame: Math.max(0, frame - node.delay),
          fps,
          config: { damping: 18, stiffness: 165, mass: 0.72 },
        });
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: 1220,
              top: node.y - 60,
              width: 485,
              height: 120,
              borderRadius: 20,
              backgroundColor: "#FFFFFF",
              boxShadow:
                "0 14px 34px -10px rgba(15, 23, 42, 0.09), 0 0 0 1px rgba(0, 82, 255, 0.12)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 8,
              padding: "0 26px",
              opacity: s,
              transform: `translateX(${interpolate(s, [0, 1], [28, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: node.color,
                }}
              />
              <span style={{ fontSize: 23, fontWeight: 600, color: "#111827" }}>
                {node.title}
              </span>
            </div>
            <div style={{ fontSize: 16, color: "#475569" }}>{node.sub}</div>
          </div>
        );
      })}

      {/* Bottom Summary Strip */}
      <div
        style={{
          position: "absolute",
          bottom: 58,
          left: 150,
          right: 150,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: cloudEnter,
          transform: `translateY(${interpolate(cloudEnter, [0, 1], [14, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", gap: 16 }}>
          {chips.map((c) => (
            <div
              key={c}
              style={{
                padding: "11px 22px",
                borderRadius: 14,
                backgroundColor: "#FFFFFF",
                boxShadow:
                  "0 8px 22px -6px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(15, 23, 42, 0.07)",
                fontSize: 19,
                fontWeight: 600,
                color: "#1E293B",
              }}
            >
              ✓ {c}
            </div>
          ))}
        </div>

        <div
          style={{
            padding: "11px 22px",
            borderRadius: 14,
            backgroundColor: "rgba(0, 82, 255, 0.07)",
            border: "1px solid rgba(0, 82, 255, 0.16)",
            fontSize: 17,
            fontWeight: 500,
            color: "#0052FF",
          }}
        >
          获准非敏感任务亦可按需调用云端模型
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Tightened net duration: 46 + 114 - 10 = 150 frames (5.0s)
export const Scene13PrivateDeploy: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={46}>
          <TitleCard
            leadText="不止好管，更"
            accentText="自主可控。"
            durationInFrames={46}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={114}>
          <PrivateDeployGraphic />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
