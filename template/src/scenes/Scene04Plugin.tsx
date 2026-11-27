import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { ResultBadge } from "../components/ResultBadge";
import { StageFrame } from "../components/StageFrame";
import { TaskPromptBar } from "../components/TaskPromptBar";
import { TitleCard } from "../components/TitleCard";

// Net duration: 50 + 68 + 123 - 10 - 10 = 221 frames (7.37s)
export const Scene04Plugin: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={50}>
          <TitleCard
            leadText="从使用工具，到"
            accentText="创造工具。"
            durationInFrames={50}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        {/* Starts mid-typing (2.4s..4.03s) in sync with prompt bar -> straight to clock result */}
        <TransitionSeries.Sequence durationInFrames={68}>
          <StageFrame
            videoSrc="media/clip06_plugin_new.mp4"
            startFromSec={2.4}
            playbackRate={0.72}
            durationInFrames={68}
            snapDelayFrames={4}
            cameraStart={{ scale: 1.12, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.38, panX: 0, panY: 2 }}
          />
          <TaskPromptBar
            label="创造模式"
            prompt="开发一个「起身时钟」插件，每 30 分钟提醒站立并支持自定义间隔"
            durationInFrames={68}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={123}>
          <StageFrame
            videoSrc="media/clip06_plugin_new.mp4"
            startFromSec={8.2}
            playbackRate={1.45}
            durationInFrames={123}
            snapDelayFrames={6}
            cameraStart={{ scale: 1.0, panX: 0, panY: 0 }}
            cameraEnd={{ scale: 1.08, panX: -4, panY: 0 }}
          />
          <ResultBadge
            tag="起身时钟插件"
            title="顶栏原生小组件 · 支持自定义提醒间隔与实时倒计时"
            durationInFrames={123}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
