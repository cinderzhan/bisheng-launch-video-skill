import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";

// 165 frames (5.5s) — Full native recording framing; Shot B stays on dense full-page red/green diff (no blank tail)
export const Scene09Contract: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={105}>
        <StageFrame
          videoSrc="media/clip10_contract.mp4"
          startFromSec={6.0}
          playbackRate={1.45}
          durationInFrames={105}
          cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
          cameraEnd={{ scale: 1.0, panX: 0, panY: 0 }}
        />
      </Sequence>

      <Sequence from={105} durationInFrames={60}>
        <StageFrame
          videoSrc="media/clip10_contract.mp4"
          startFromSec={11.8}
          playbackRate={0.62}
          durationInFrames={60}
          cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
          cameraEnd={{ scale: 1.0, panX: 0, panY: 0 }}
        />
      </Sequence>

      <ResultBadge
        tag="合同审核工作台"
        title="风险条款高亮与一键改写 · Word 原文对照修订"
        durationInFrames={165}
        startFrame={0}
      />
    </AbsoluteFill>
  );
};
