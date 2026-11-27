import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";
import { TitleCard } from "../components/TitleCard";

// Net duration: 50 + 78 + 112 - 10 - 10 = 220 frames (7.33s)
export const Scene11TeamReuse: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={50}>
          <TitleCard
            leadText="让个人创造，成为"
            accentText="组织能力。"
            durationInFrames={50}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={78}>
          <StageFrame
            videoSrc="media/clip11_publish.mp4"
            startFromSec={5.1}
            playbackRate={1.0}
            durationInFrames={78}
            snapDelayFrames={4}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.12, panX: 0, panY: 0 }}
          />
          <ResultBadge
            tag="应用发布"
            title="一句话部署到平台 · 自动扫描构建并提交审批"
            durationInFrames={78}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={112}>
          <StageFrame
            videoSrc="media/clip11_publish.mp4"
            startFromSec={8.2}
            playbackRate={1.08}
            durationInFrames={112}
            snapDelayFrames={5}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.08, panX: 0, panY: 0 }}
          />
          <ResultBadge
            tag="团队共享"
            title="从本地应用到团队复用 · 同事在应用中心即开即用"
            durationInFrames={112}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
