import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { OpeningFlowAnimation } from "../components/OpeningFlowAnimation";
import { StageFrame } from "../components/StageFrame";

// Net duration: 135 + 87 - 10 = 212 frames (7.07s)
export const Scene01Opening: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* 01A: Flagship Asset -> BISHENG 3.0 -> Enterprise Business flow animation */}
        <TransitionSeries.Sequence durationInFrames={135}>
          <OpeningFlowAnimation />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        {/* 01B: Real product home switching 聊天 -> 工作 */}
        <TransitionSeries.Sequence durationInFrames={87}>
          <StageFrame
            videoSrc="media/clip01_open.mp4"
            startFromSec={0.15}
            playbackRate={1.0}
            durationInFrames={87}
            snapDelayFrames={16}
            enterFrom="bottom"
            cameraStart={{
              scale: 1.0,
              panX: 0,
              panY: 0,
              rotateY: -2.0,
              rotateX: 1.0,
            }}
            cameraEnd={{
              scale: 1.24,
              panX: 0,
              panY: 1,
              rotateY: 0,
              rotateX: 0,
            }}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
