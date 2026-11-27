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

/**
 * Crisp high-DPI vector recreation of the 5-layer Data Governance pipeline
 * (数据获取层 -> AI 预处理 -> AI 数据要素提取 -> 数据服务 -> 数据展现)
 */
const DataGovernanceMock: React.FC = () => {
  const cols = [
    {
      title: "数据获取层",
      items: ["PDF / 图片 / Excel", "定时获取爬取", "页面数据采集", "定时数据推送"],
      accent: "#3B82F6",
    },
    {
      title: "AI 预处理",
      items: ["智能格式转换", "清洗与切分", "表格结构还原"],
      accent: "#2563EB",
    },
    {
      title: "AI 数据要素提取",
      items: ["表格要素提取", "图片要素提取", "网页要素提取", "后处理及校验 → 入库"],
      accent: "#0052FF",
      highlight: true,
    },
    {
      title: "数据服务",
      items: ["数据读取服务", "逻辑加工与校验", "数据填报与推送"],
      accent: "#0EA5E9",
    },
    {
      title: "数据展现",
      items: ["数据缓存与预热", "业务检索索引", "灵活配置展现"],
      accent: "#10B981",
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(180deg, #F8FAFF 0%, #F1F5FB 100%)",
        padding: "16px 14px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: THEME.fontFamily,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "stretch",
          gap: 8,
          flex: 1,
        }}
      >
        {cols.map((col, idx) => (
          <React.Fragment key={col.title}>
            <div
              style={{
                flex: col.highlight ? 1.28 : 1,
                borderRadius: 10,
                backgroundColor: col.highlight ? "#EFF6FF" : "#FFFFFF",
                border: col.highlight
                  ? "1.5px solid rgba(0, 82, 255, 0.35)"
                  : "1px dashed rgba(59, 130, 246, 0.32)",
                padding: "8px 7px",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div
                style={{
                  textAlign: "center",
                  padding: "4px 4px",
                  borderRadius: 6,
                  backgroundColor: `${col.accent}16`,
                  color: col.accent,
                  fontSize: 12,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                {col.title}
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 5,
                  flex: 1,
                  justifyContent: "center",
                }}
              >
                {col.items.map((it) => (
                  <div
                    key={it}
                    style={{
                      padding: "6px 6px",
                      borderRadius: 6,
                      backgroundColor: col.highlight ? "#0052FF" : "#F8FAFC",
                      color: col.highlight ? "#FFFFFF" : "#334155",
                      border: col.highlight
                        ? "none"
                        : "1px solid rgba(15, 23, 42, 0.08)",
                      fontSize: 11,
                      fontWeight: 500,
                      textAlign: "center",
                      lineHeight: 1.25,
                    }}
                  >
                    {it}
                  </div>
                ))}
              </div>
            </div>
            {idx < cols.length - 1 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  color: "#60A5FA",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                →
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Bottom feedback loop bar */}
      <div
        style={{
          marginTop: 8,
          height: 22,
          borderRadius: 6,
          backgroundColor: "rgba(0, 82, 255, 0.07)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          fontSize: 11,
          fontWeight: 600,
          color: "#1E40AF",
        }}
      >
        <span>← 定时回流推送</span>
        <span style={{ opacity: 0.4 }}>|</span>
        <span>元数据服务统一口径 · 保留原始来源与版本</span>
      </div>
    </div>
  );
};

/**
 * 100% fictionalized, desensitized Executive BI + BISHENG AI Insights Drawer mock
 * matching the visual richness of the reference layout without any real client data.
 */
const SystemIntegrationMock: React.FC = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#E8EEF5",
        display: "flex",
        fontFamily: THEME.fontFamily,
        overflow: "hidden",
      }}
    >
      {/* Left: Fictional Enterprise BI Dashboard (42%) */}
      <div
        style={{
          width: "42%",
          height: "100%",
          background: "linear-gradient(180deg, #0F4C6E 0%, #0F4C6E 24%, #EDF2F7 24%, #EDF2F7 100%)",
          padding: "12px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 9,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#FFFFFF",
          }}
        >
          <div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>经营总览 · 示例看板</div>
            <div style={{ fontSize: 9.5, opacity: 0.78 }}>华东示范区 · 实时同步</div>
          </div>
          <span
            style={{
              padding: "3px 8px",
              borderRadius: 6,
              backgroundColor: "rgba(255,255,255,0.16)",
              fontSize: 10,
            }}
          >
            全部门店 ▾
          </span>
        </div>

        {/* 2 KPI Cards */}
        <div style={{ display: "flex", gap: 8 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              borderRadius: 9,
              padding: "8px 10px",
              boxShadow: "0 4px 12px rgba(15,23,42,0.06)",
            }}
          >
            <div style={{ fontSize: 9.5, color: "#64748B" }}>周期营收（示例）</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", marginTop: 2 }}>
              ¥428.6万
            </div>
            <div style={{ fontSize: 9.5, color: "#10B981", fontWeight: 600 }}>↗ +14.2% 环比</div>
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              borderRadius: 9,
              padding: "8px 10px",
              boxShadow: "0 4px 12px rgba(15,23,42,0.06)",
            }}
          >
            <div style={{ fontSize: 9.5, color: "#64748B" }}>订单笔数（示例）</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", marginTop: 2 }}>
              64,210
            </div>
            <div style={{ fontSize: 9.5, color: "#10B981", fontWeight: 600 }}>↗ +11.8% 环比</div>
          </div>
        </div>

        {/* Clean SVG Area Trend Chart */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            borderRadius: 9,
            padding: "8px 10px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 600, color: "#334155" }}>
            分时段客流与转化趋势
          </div>
          <svg width="100%" height="92" viewBox="0 0 260 92" preserveAspectRatio="none">
            <defs>
              <linearGradient id="areaTeal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="areaGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path
              d="M0 82 Q 40 70, 80 54 T 155 34 T 215 48 T 260 22 L 260 92 L 0 92 Z"
              fill="url(#areaGold)"
            />
            <path
              d="M0 86 Q 45 78, 90 42 T 165 50 T 220 28 T 260 36 L 260 92 L 0 92 Z"
              fill="url(#areaTeal)"
              stroke="#0284C7"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>

      {/* Right: Embedded BISHENG AI Operational Insights Drawer (58%) */}
      <div
        style={{
          width: "58%",
          height: "100%",
          backgroundColor: "#FFFFFF",
          boxShadow: "-8px 0 24px rgba(15, 23, 42, 0.12)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Drawer Header */}
        <div
          style={{
            padding: "9px 14px",
            background: "linear-gradient(90deg, #0052FF 0%, #4F46E5 100%)",
            color: "#FFFFFF",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700 }}>
              ✦ BISHENG AI 经营洞察
            </div>
            <div style={{ fontSize: 9.5, opacity: 0.85 }}>
              自动汇总业务系统数据 · 识别异常并生成待办
            </div>
          </div>
          <span
            style={{
              padding: "2px 8px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.2)",
              fontSize: 9.5,
              fontWeight: 600,
            }}
          >
            已对接 ERP / BI
          </span>
        </div>

        {/* Top Row: Mini KPI Grid + 5-Axis Radar Chart */}
        <div
          style={{
            padding: "10px 14px 6px",
            display: "flex",
            gap: 12,
            alignItems: "center",
          }}
        >
          <div
            style={{
              flex: 1.15,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 6,
            }}
          >
            {[
              { k: "核心转化率", v: "56.4%", d: "+2.1%", good: true },
              { k: "客单价", v: "¥668", d: "+4.8%", good: true },
              { k: "周转天数", v: "18.2天", d: "-1.4天", good: true },
              { k: "库存预警项", v: "3 项", d: "待审批", good: false },
            ].map((m) => (
              <div
                key={m.k}
                style={{
                  padding: "6px 8px",
                  borderRadius: 8,
                  backgroundColor: "#F8FAFC",
                  border: "1px solid rgba(15, 23, 42, 0.06)",
                }}
              >
                <div style={{ fontSize: 9, color: "#64748B" }}>{m.k}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{m.v}</div>
                <div
                  style={{
                    fontSize: 9,
                    fontWeight: 600,
                    color: m.good ? "#10B981" : "#F59E0B",
                  }}
                >
                  {m.d}
                </div>
              </div>
            ))}
          </div>

          {/* Crisp SVG Performance Radar */}
          <div
            style={{
              flex: 0.85,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <svg width="116" height="106" viewBox="0 0 120 110">
              <polygon
                points="60,12 104,42 88,92 32,92 16,42"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="1"
              />
              <polygon
                points="60,28 89,48 78,80 42,80 31,48"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <polygon
                points="60,18 96,45 80,86 38,78 24,44"
                fill="rgba(0, 82, 255, 0.18)"
                stroke="#0052FF"
                strokeWidth="2"
              />
              <circle cx="60" cy="18" r="2.5" fill="#0052FF" />
              <circle cx="96" cy="45" r="2.5" fill="#0052FF" />
              <circle cx="80" cy="86" r="2.5" fill="#0052FF" />
              <circle cx="38" cy="78" r="2.5" fill="#0052FF" />
              <circle cx="24" cy="44" r="2.5" fill="#0052FF" />
            </svg>
            <div style={{ fontSize: 9.5, color: "#64748B", marginTop: -4 }}>
              经营五维健康度
            </div>
          </div>
        </div>

        {/* Bottom Row: AI Actionable Tasks */}
        <div
          style={{
            padding: "6px 14px 10px",
            display: "flex",
            flexDirection: "column",
            gap: 6,
            flex: 1,
            justifyContent: "flex-end",
          }}
        >
          <div style={{ fontSize: 10.5, fontWeight: 700, color: "#1E293B" }}>
            AI 建议执行事项（需人工复核）
          </div>
          {[
            {
              text: "华东示范仓热销品类库存低于安全线，建议生成调拨审批单",
              tag: "待审批",
              bg: "#FEF2F2",
              fg: "#DC2626",
            },
            {
              text: "周末晚高峰转化率提升明显，建议同步优化排班计划",
              tag: "已推送 OA",
              bg: "#ECFDF5",
              fg: "#059669",
            },
          ].map((task) => (
            <div
              key={task.text}
              style={{
                padding: "7px 10px",
                borderRadius: 8,
                backgroundColor: task.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 10, color: "#1E293B", fontWeight: 500 }}>
                {task.text}
              </span>
              <span
                style={{
                  padding: "2px 7px",
                  borderRadius: 6,
                  backgroundColor: "#FFFFFF",
                  color: task.fg,
                  fontSize: 9.5,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {task.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface CustomCardItem {
  num: string;
  title: string;
  sub: string;
  img?: string;
  customRender?: "governance" | "integration";
  color: string;
  targetX: number;
  targetY: number;
  enterFrame: number;
  dockFrame: number;
}

const CARD_W = 790;
const CARD_H = 385;
const CENTER_X = 960;
const CENTER_Y = 548;

// Balanced cadence: staggered every 32 frames (~1.07s), held magnified for 25 frames (~0.83s)
const CUSTOM_CARDS: CustomCardItem[] = [
  {
    num: "01",
    title: "企业专属品牌与入口",
    sub: "替换 Logo、品牌名与登录页，打造企业自有 AI 入口",
    img: "custom/custom_01_brand.png",
    color: "#0052FF",
    targetX: 545,
    targetY: 332,
    enterFrame: 2,
    dockFrame: 27,
  },
  {
    num: "02",
    title: "业务数据治理",
    sub: "多源采集、AI 要素提取与统一口径入库，赋能精准问答",
    customRender: "governance",
    color: "#2563EB",
    targetX: 1375,
    targetY: 332,
    enterFrame: 34,
    dockFrame: 59,
  },
  {
    num: "03",
    title: "定制企业知识与入口",
    sub: "融合产线专家问答与知识体系，沉淀组织经验",
    img: "custom/custom_03_kb.png",
    color: "#0EA5E9",
    targetX: 545,
    targetY: 752,
    enterFrame: 66,
    dockFrame: 91,
  },
  {
    num: "04",
    title: "业务系统深度对接",
    sub: "将 AI 经营分析与审批流嵌入现有 BI / ERP / OA 系统",
    customRender: "integration",
    color: "#10B981",
    targetX: 1375,
    targetY: 752,
    enterFrame: 98,
    dockFrame: 123,
  },
];

// 168 frames (5.6s): Snappy yet comfortable Zoom-to-Grid cadence
const CustomServiceGraphic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const footerEnter = spring({
    frame: Math.max(0, frame - 130),
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.75 },
  });

  // Silky exit dissolve into pure white before ClosingSlate blooms in
  const exitProgress = interpolate(frame, [148, 168], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const contentOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const contentScale = interpolate(exitProgress, [0, 1], [1, 0.965]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        fontFamily: THEME.fontFamily,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundColor: "#F8FAFC",
          opacity: contentOpacity,
          transform: `scale(${contentScale})`,
          transformOrigin: "center center",
        }}
      >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(0, 82, 255, 0.065) 1.2px, transparent 1.2px)",
          backgroundSize: "36px 36px",
        }}
      />

      <ResultBadge
        tag="专属定制与原厂交付"
        title="品牌入口、数据治理、知识系统与业务对接深度适配"
        durationInFrames={168}
        startFrame={0}
      />

      {CUSTOM_CARDS.map((c, idx) => {
        if (frame < c.enterFrame) return null;

        const enterSpring = spring({
          frame: frame - c.enterFrame,
          fps,
          config: { damping: 18, stiffness: 170, mass: 0.74 },
        });

        const dockSpring =
          frame >= c.dockFrame
            ? spring({
                frame: frame - c.dockFrame,
                fps,
                config: { damping: 20, stiffness: 135, mass: 0.82 },
              })
            : 0;

        const curX = interpolate(dockSpring, [0, 1], [CENTER_X, c.targetX]);
        const curY = interpolate(dockSpring, [0, 1], [CENTER_Y, c.targetY]);

        const heroScale = interpolate(enterSpring, [0, 1], [1.18, 1.46]);
        const scale = interpolate(dockSpring, [0, 1], [heroScale, 1.0]);
        const opacity = interpolate(enterSpring, [0, 0.35], [0, 1], {
          extrapolateRight: "clamp",
        });

        const isSpotlight = dockSpring < 0.85;
        const zIndex = isSpotlight ? 30 + idx : 10 + idx;

        return (
          <div
            key={c.num}
            style={{
              position: "absolute",
              left: curX - CARD_W / 2,
              top: curY - CARD_H / 2,
              width: CARD_W,
              height: CARD_H,
              borderRadius: 22,
              backgroundColor: "#FFFFFF",
              boxShadow: isSpotlight
                ? "0 44px 110px -18px rgba(15, 23, 42, 0.28), 0 0 0 1.5px rgba(0, 82, 255, 0.22)"
                : "0 16px 40px -14px rgba(15, 23, 42, 0.1), 0 0 0 1px rgba(15, 23, 42, 0.07)",
              padding: "18px 22px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              opacity,
              transform: `scale(${scale})`,
              zIndex,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    padding: "3px 10px",
                    borderRadius: 8,
                    backgroundColor: `${c.color}16`,
                    color: c.color,
                    fontSize: 15,
                    fontWeight: 700,
                  }}
                >
                  {c.num}
                </span>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    color: "#111827",
                  }}
                >
                  {c.title}
                </span>
              </div>
              <span
                style={{
                  fontSize: 14,
                  color: "#64748B",
                  whiteSpace: "nowrap",
                }}
              >
                {c.sub}
              </span>
            </div>

            <div
              style={{
                flex: 1,
                borderRadius: 14,
                overflow: "hidden",
                backgroundColor: "#F1F5F9",
                border: "1px solid rgba(15, 23, 42, 0.07)",
              }}
            >
              {c.customRender === "governance" ? (
                <DataGovernanceMock />
              ) : c.customRender === "integration" ? (
                <SystemIntegrationMock />
              ) : (
                <Img
                  src={staticFile(c.img!)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top center",
                  }}
                />
              )}
            </div>
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          bottom: 30,
          left: 150,
          right: 150,
          display: "flex",
          justifyContent: "center",
          opacity: footerEnter,
          transform: `translateY(${interpolate(footerEnter, [0, 1], [12, 0])}px)`,
          zIndex: 40,
        }}
      >
        <div
          style={{
            padding: "9px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.94)",
            boxShadow:
              "0 10px 26px -8px rgba(0, 82, 255, 0.16), 0 0 0 1px rgba(0, 82, 255, 0.16)",
            fontSize: 18,
            fontWeight: 600,
            color: "#0052FF",
            letterSpacing: "0.08em",
          }}
        >
          原厂交付 · 场景定制 · 国产化适配验收
        </div>
      </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Net duration: 46 + 168 - 10 = 204 frames (6.8s)
export const Scene14CustomService: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={46}>
          <TitleCard
            leadText="围绕你的业务，"
            accentText="专属定制。"
            durationInFrames={46}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={168}>
          <CustomServiceGraphic />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
