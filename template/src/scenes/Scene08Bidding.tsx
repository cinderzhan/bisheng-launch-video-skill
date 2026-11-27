import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";

// 165 frames (5.5s) — Full native recording framing (preserves built-in zoom-in)
export const Scene08Bidding: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={80}>
        <StageFrame
          videoSrc="media/clip09_bidding.mp4"
          startFromSec={2.2}
          playbackRate={1.75}
          durationInFrames={80}
          cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
          cameraEnd={{ scale: 1.0, panX: 0, panY: 0 }}
        />
      </Sequence>

      <Sequence from={80} durationInFrames={85}>
        <StageFrame
          videoSrc="media/clip09_bidding.mp4"
          startFromSec={8.4}
          playbackRate={2.15}
          durationInFrames={85}
          cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
          cameraEnd={{ scale: 1.0, panX: 0, panY: 0 }}
        />
      </Sequence>

      <ResultBadge
        tag="投标工作台"
        title="招标要点溯源 · 补遗变更对比与 14 项必查风险"
        durationInFrames={165}
        startFrame={0}
      />
    </AbsoluteFill>
  );
};
