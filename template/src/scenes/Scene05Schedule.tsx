import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";
import { TaskPromptBar } from "../components/TaskPromptBar";
import { TitleCard } from "../components/TitleCard";

// Net duration: 50 + 81 + 134 - 10 - 10 = 245 frames (8.17s)
export const Scene05Schedule: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={50}>
          <TitleCard
            leadText="让重复的工作，"
            accentText="按时发生。"
            durationInFrames={50}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={81}>
          <StageFrame
            videoSrc="media/clip05a_cron_cfg.mp4"
            startFromSec={1.2}
            playbackRate={3.0}
            durationInFrames={81}
            snapDelayFrames={4}
            cameraStart={{ scale: 1.02, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.48, panX: -1, panY: 3 }}
          />
          <TaskPromptBar
            label="定时任务"
            prompt="每天 19:00 自动收集 10 条 AI 新动态简报并附来源"
            durationInFrames={81}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={134}>
          <StageFrame
            videoSrc="media/clip05b_cron_res.mp4"
            startFromSec={0.4}
            playbackRate={1.88}
            durationInFrames={134}
            snapDelayFrames={4}
            cameraStart={{ scale: 0.98, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.03, panX: 0.5, panY: -0.5 }}
          />
          <ResultBadge
            tag="定时任务"
            title="每天 19:00 自动送达 · 10 条精选简报附来源链接"
            durationInFrames={134}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
