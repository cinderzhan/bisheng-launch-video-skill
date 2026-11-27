import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";
import { TaskPromptBar } from "../components/TaskPromptBar";
import { TitleCard } from "../components/TitleCard";

// Net duration: 50 + 65 + 140 - 10 - 10 = 235 frames (7.83s)
export const Scene03Word: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={50}>
          <TitleCard
            leadText="不止写内容，也"
            accentText="按规范交付。"
            durationInFrames={50}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={65}>
          <StageFrame
            videoSrc="media/clip03_word.mp4"
            startFromSec={1.6}
            playbackRate={1.5}
            durationInFrames={65}
            snapDelayFrames={5}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.26, panX: -1, panY: 3 }}
          />
          <TaskPromptBar
            label="公文任务"
            prompt="按红头通知规范，起草全员信息安全培训通知"
            durationInFrames={65}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={140}>
          <StageFrame
            videoSrc="media/clip03_word.mp4"
            startFromSec={21.6}
            playbackRate={1.3}
            durationInFrames={140}
            snapDelayFrames={7}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.24, panX: 0, panY: -2 }}
          />
          <ResultBadge
            tag="Word 公文"
            title="规范红头 DOCX · 标题层级与落款可直接编辑"
            durationInFrames={140}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
