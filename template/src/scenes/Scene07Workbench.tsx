import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";
import { TitleCard } from "../components/TitleCard";

// Net duration: 50 + 105 - 10 = 145 frames (4.83s)
export const Scene07Workbench: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={50}>
          <TitleCard
            leadText="把企业场景，做成"
            accentText="专属工作台。"
            durationInFrames={50}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={105}>
          <StageFrame
            videoSrc="media/clip07_workbench.mp4"
            startFromSec={0.2}
            playbackRate={3.6}
            durationInFrames={105}
            snapDelayFrames={10}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.1, panX: 0, panY: -2 }}
          />
          <ResultBadge
            tag="企业工作台市场"
            title="适配各类企业业务场景，开箱即用"
            durationInFrames={105}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
