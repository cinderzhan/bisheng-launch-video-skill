import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";
import { TaskPromptBar } from "../components/TaskPromptBar";
import { TitleCard } from "../components/TitleCard";

// Net duration: 44 + 56 + 85 - 10 - 10 = 165 frames (5.5s)
export const SceneResearch: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={44}>
          <TitleCard
            leadText="一句话，"
            accentText="推进任务。"
            durationInFrames={44}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        {/* Task: Snappy focal zoom onto 深度研究 selection & brief */}
        <TransitionSeries.Sequence durationInFrames={56}>
          <StageFrame
            videoSrc="media/clip_research.mp4"
            startFromSec={5.6}
            playbackRate={1.6}
            durationInFrames={56}
            snapDelayFrames={5}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.32, panX: -2, panY: 10 }}
          />
          <TaskPromptBar
            label="深度研究"
            prompt="调研企业智能体在供应链、人力与财务中的真实落地案例"
            durationInFrames={56}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        {/* Execution: Snappy zoom onto active autonomous research steps & live progress */}
        <TransitionSeries.Sequence durationInFrames={85}>
          <StageFrame
            videoSrc="media/clip_research.mp4"
            startFromSec={18.0}
            playbackRate={5.4}
            durationInFrames={85}
            snapDelayFrames={6}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.24, panX: 2, panY: -2 }}
          />
          <ResultBadge
            tag="自动推进"
            title="深度研究自主拆解 · 联网搜索 29 次并生成调研文件"
            durationInFrames={85}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
