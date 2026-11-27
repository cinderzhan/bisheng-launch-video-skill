import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";
import { TaskPromptBar } from "../components/TaskPromptBar";
import { TitleCard } from "../components/TitleCard";

// Net duration: 48 + 142 - 10 = 180 frames (6.0s)
export const Scene04Design: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={48}>
          <TitleCard
            leadText="把创意，变成"
            accentText="看得见的作品。"
            durationInFrames={48}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={142}>
          <StageFrame
            videoSrc="media/clip04_design.mp4"
            startFromSec={1.6}
            playbackRate={0.88}
            durationInFrames={142}
            cameraTrack={[
              { frame: 0, scale: 1.0, panX: 0, panY: 0 },
              { frame: 16, scale: 1.22, panX: 0, panY: -8 },
              { frame: 56, scale: 1.12, panX: 0, panY: -2 },
            ]}
            tailZoom={{ startFrame: 66, endFrame: 142, extraScale: 0.09 }}
          />

          <Sequence from={0} durationInFrames={56}>
            <TaskPromptBar
              label="设计任务"
              prompt="设计一张「折页 Fold 3.0 新品发布会」极简竖版海报"
              durationInFrames={56}
            />
          </Sequence>

          <Sequence from={56} durationInFrames={86}>
            <ResultBadge
              tag="设计图交付"
              title="高精 PNG 海报一键生成 · 构图、版式与活动信息准确清晰"
              durationInFrames={86}
              startFrame={0}
            />
          </Sequence>
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
