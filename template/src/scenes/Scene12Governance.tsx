import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";
import { TitleCard } from "../components/TitleCard";

// Net duration: 52 + 76 + 140 + 120 + 108 + 108 - (10 + 4*8) = 604 - 42 = 562 frames (~18.73s)
export const Scene12Governance: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* Transition Title Card: 不仅好用，还要好管。 */}
        <TransitionSeries.Sequence durationInFrames={52}>
          <TitleCard
            leadText="不仅好用，还要"
            accentText="好管。"
            durationInFrames={52}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        {/* 12.1A: 模型权限与额度 (~2.53s) — Zooms into pricing modal, cuts right before modal closes */}
        <TransitionSeries.Sequence durationInFrames={76}>
          <StageFrame
            videoSrc="media/clip12_1_admin.mp4"
            startFromSec={1.3}
            playbackRate={0.92}
            durationInFrames={76}
            cameraTrack={[
              { frame: 0, scale: 1.0, panX: 0, panY: 0 },
              { frame: 18, scale: 1.42, panX: 1, panY: 0 },
            ]}
          />
          <ResultBadge
            tag="模型权限与额度"
            title="统一后台集中配置模型可见范围与积分倍率"
            durationInFrames={76}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        {/* 12.1C: 全局用量统计 (~4.0s) — Placed before Audit per user preference */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <StageFrame
            videoSrc="media/clip12_1_usage_new.mp4"
            startFromSec={0.2}
            playbackRate={2.4}
            durationInFrames={120}
            objectFit="contain"
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.0, panX: 0, panY: 0 }}
          />
          <ResultBadge
            tag="全局用量统计"
            title="部门与全员 Token 消耗、活跃热力图与趋势一目了然"
            durationInFrames={120}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        {/* 12.1B: 会话审计与合规检查 (~4.67s) — Placed after Usage */}
        <TransitionSeries.Sequence durationInFrames={140}>
          <StageFrame
            videoSrc="media/clip12_1_admin.mp4"
            startFromSec={7.4}
            playbackRate={0.98}
            durationInFrames={140}
            snapDelayFrames={4}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.1, panX: 0, panY: 1 }}
          />
          <ResultBadge
            tag="会话审计与合规检查"
            title="完整记录模型调用日志与敏感词风控详情"
            durationInFrames={140}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        {/* 12.2: 技能与工具授权 (~3.6s) — New 12.2 工具技能_1 clip (spinner cleanly skipped) */}
        <TransitionSeries.Sequence durationInFrames={108}>
          <Sequence from={0} durationInFrames={34}>
            <StageFrame
              videoSrc="media/clip12_2_skills_new.mp4"
              startFromSec={0.2}
              playbackRate={1.2}
              durationInFrames={34}
              cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
              cameraEnd={{ scale: 1.04, panX: 0, panY: 0 }}
            />
          </Sequence>
          <Sequence from={34} durationInFrames={74}>
            <StageFrame
              videoSrc="media/clip12_2_skills_new.mp4"
              startFromSec={3.2}
              playbackRate={1.48}
              durationInFrames={74}
              snapDelayFrames={4}
              cameraStart={{ scale: 1.04, panX: 0, panY: 0 }}
              cameraEnd={{ scale: 1.18, panX: 0, panY: 0 }}
            />
          </Sequence>
          <ResultBadge
            tag="技能与工具按权分发"
            title="按部门与成员精准授权可用技能与角色权限"
            durationInFrames={108}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 8 })}
        />

        {/* 12.4: 发现广场 — 智能体 ONLY (~3.6s, cursor cleanly removed) */}
        <TransitionSeries.Sequence durationInFrames={108}>
          <StageFrame
            videoSrc="media/clip12_4_discover_nocursor.mp4"
            startFromSec={2.9}
            playbackRate={1.25}
            durationInFrames={108}
            snapDelayFrames={4}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.1, panX: 0, panY: 0 }}
          />
          <ResultBadge
            tag="智能体发现广场"
            title="沉淀企业级智能体与应用，全员一站式发现复用"
            durationInFrames={108}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
