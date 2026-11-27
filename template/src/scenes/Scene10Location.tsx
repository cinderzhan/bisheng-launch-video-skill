import React from "react";
import { AbsoluteFill } from "remotion";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";

// 165 frames (5.5s) — Full native recording framing (preserves built-in zoom-in)
export const Scene10Location: React.FC = () => {
  return (
    <AbsoluteFill>
      <StageFrame
        videoSrc="media/clip08_location.mp4"
        startFromSec={3.3}
        playbackRate={1.24}
        durationInFrames={165}
        cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
        cameraEnd={{ scale: 1.0, panX: 0, panY: 0 }}
      />
      <ResultBadge
        tag="选址工作台"
        title="3D 商圈地图嵌入 · 多候选点量化打分与 AI 决策建议"
        durationInFrames={165}
        startFrame={0}
      />
    </AbsoluteFill>
  );
};
