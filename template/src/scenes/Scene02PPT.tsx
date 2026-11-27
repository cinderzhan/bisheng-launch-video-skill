import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";
import { TaskPromptBar } from "../components/TaskPromptBar";
import { TitleCard } from "../components/TitleCard";

// Net duration: 50 + 76 + 115 - 10 - 10 = 221 frames (7.37s)
export const Scene02PPT: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={50}>
          <TitleCard
            leadText="把材料，变成"
            accentText="一份汇报。"
            durationInFrames={50}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        {/* Input box + clicking Send (cuts at 2.82s right before chat prompt bubble appears) */}
        <TransitionSeries.Sequence durationInFrames={76}>
          <StageFrame
            videoSrc="media/clip03_ppt_new.mp4"
            startFromSec={1.35}
            playbackRate={0.58}
            durationInFrames={76}
            snapDelayFrames={5}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.18, panX: 0, panY: 2 }}
          />
          <TaskPromptBar
            label="PPT 任务"
            prompt="结合 IEA 行业数据，制作「AI 数据中心电力瓶颈」10 页管理层简报"
            durationInFrames={76}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        {/* Starts 0.5s earlier (7.7s) to capture completion -> zoom into PPT area; trimmed 1.5s to 115f */}
        <TransitionSeries.Sequence durationInFrames={115}>
          <StageFrame
            videoSrc="media/clip03_ppt_new.mp4"
            startFromSec={7.7}
            playbackRate={2.45}
            durationInFrames={115}
            snapDelayFrames={8}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.06, panX: 0, panY: 0 }}
          />
          <ResultBadge
            tag="PPT 交付"
            title="10 页咨询级可编辑 PPTX · 核心观点、图表与数据溯源一步到位"
            durationInFrames={115}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
