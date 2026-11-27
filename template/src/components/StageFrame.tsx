import React from "react";
import {
  AbsoluteFill,
  Easing,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { THEME } from "../styles/theme";

export interface CameraKeyframe {
  scale: number;
  panX: number;
  panY: number;
  rotateY?: number;
  rotateX?: number;
  rotateZ?: number;
}

export interface CameraTrackPoint extends CameraKeyframe {
  /** Local frame when the camera snaps toward this focal point */
  frame: number;
}

interface StageFrameProps {
  videoSrc: string;
  startFromSec: number;
  playbackRate?: number;
  durationInFrames: number;
  cameraStart?: CameraKeyframe;
  cameraEnd?: CameraKeyframe;
  /** Optional multi-point follow-click camera track (overrides cameraStart/cameraEnd) */
  cameraTrack?: CameraTrackPoint[];
  /** Optional continuous subtle zoom-in toward the end of the shot to avoid static hold */
  tailZoom?: { startFrame: number; endFrame: number; extraScale: number };
  snapDelayFrames?: number;
  darkMode?: boolean;
  enterFrom?: "none" | "subtleZoom" | "bottom";
  objectFit?: "cover" | "contain";
}

export const StageFrame: React.FC<StageFrameProps> = ({
  videoSrc,
  startFromSec,
  playbackRate = 1,
  cameraStart = { scale: 1, panX: 0, panY: 0 },
  cameraEnd = { scale: 1, panX: 0, panY: 0 },
  cameraTrack,
  tailZoom,
  snapDelayFrames = 4,
  darkMode = false,
  enterFrom = "none",
  objectFit = "cover",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let scale = cameraStart.scale;
  let panX = cameraStart.panX;
  let panY = cameraStart.panY;
  let rotateY = cameraStart.rotateY ?? 0;
  let rotateX = cameraStart.rotateX ?? 0;
  let rotateZ = cameraStart.rotateZ ?? 0;

  if (cameraTrack && cameraTrack.length > 0) {
    // Accumulate snappy spring transitions across each focal point in the track
    scale = cameraTrack[0].scale;
    panX = cameraTrack[0].panX;
    panY = cameraTrack[0].panY;
    rotateY = cameraTrack[0].rotateY ?? 0;
    rotateX = cameraTrack[0].rotateX ?? 0;
    rotateZ = cameraTrack[0].rotateZ ?? 0;

    for (let i = 1; i < cameraTrack.length; i++) {
      const prev = cameraTrack[i - 1];
      const curr = cameraTrack[i];
      if (frame >= curr.frame) {
        const p = spring({
          frame: frame - curr.frame,
          fps,
          config: { damping: 22, stiffness: 175, mass: 0.8 },
        });
        scale += (curr.scale - prev.scale) * p;
        panX += (curr.panX - prev.panX) * p;
        panY += (curr.panY - prev.panY) * p;
        rotateY += ((curr.rotateY ?? 0) - (prev.rotateY ?? 0)) * p;
        rotateX += ((curr.rotateX ?? 0) - (prev.rotateX ?? 0)) * p;
        rotateZ += ((curr.rotateZ ?? 0) - (prev.rotateZ ?? 0)) * p;
      }
    }
  } else {
    const snapProgress = spring({
      frame: Math.max(0, frame - snapDelayFrames),
      fps,
      config: { damping: 22, stiffness: 185, mass: 0.78 },
    });
    scale = interpolate(snapProgress, [0, 1], [cameraStart.scale, cameraEnd.scale]);
    panX = interpolate(snapProgress, [0, 1], [cameraStart.panX, cameraEnd.panX]);
    panY = interpolate(snapProgress, [0, 1], [cameraStart.panY, cameraEnd.panY]);
    rotateY = interpolate(
      snapProgress,
      [0, 1],
      [cameraStart.rotateY ?? 0, cameraEnd.rotateY ?? 0]
    );
    rotateX = interpolate(
      snapProgress,
      [0, 1],
      [cameraStart.rotateX ?? 0, cameraEnd.rotateX ?? 0]
    );
    rotateZ = interpolate(
      snapProgress,
      [0, 1],
      [cameraStart.rotateZ ?? 0, cameraEnd.rotateZ ?? 0]
    );
  }

  if (tailZoom) {
    const tz = interpolate(
      frame,
      [tailZoom.startFrame, tailZoom.endFrame],
      [0, tailZoom.extraScale],
      {
        easing: Easing.inOut(Easing.quad),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
    scale += tz;
  }

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 160, mass: 0.75 },
  });

  let enterY = 0;
  let enterScale = 1;
  if (enterFrom === "bottom") {
    enterY = interpolate(enterSpring, [0, 1], [28, 0]);
    enterScale = interpolate(enterSpring, [0, 1], [0.985, 1]);
  } else if (enterFrom === "subtleZoom") {
    enterScale = interpolate(enterSpring, [0, 1], [0.985, 1]);
  }

  const startFromFrames = Math.round(startFromSec * fps);
  const has3D =
    Math.abs(rotateY) > 0.01 ||
    Math.abs(rotateX) > 0.01 ||
    Math.abs(rotateZ) > 0.01;

  return (
    <AbsoluteFill
      style={{
        background: darkMode
          ? `radial-gradient(ellipse at 50% 25%, #162447 0%, ${THEME.colors.darkBgBottom} 55%, ${THEME.colors.darkBgTop} 100%)`
          : `linear-gradient(180deg, #F8FAFC 0%, #EEF2F7 100%)`,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        fontFamily: THEME.fontFamily,
      }}
    >
      <div
        style={{
          width: 1620,
          height: 911,
          perspective: has3D ? 2200 : undefined,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 54,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: darkMode
              ? THEME.shadows.windowDark
              : "0 28px 72px -18px rgba(15, 23, 42, 0.14), 0 8px 24px -8px rgba(15, 23, 42, 0.07), 0 0 0 1px rgba(15, 23, 42, 0.06)",
            backgroundColor: darkMode ? "#0B1120" : "#FFFFFF",
            transform: has3D
              ? `translate3d(0, ${enterY}px, 0) scale(${enterScale}) rotateY(${rotateY}deg) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg)`
              : `translate3d(0, ${enterY}px, 0) scale(${enterScale})`,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              transform: `scale(${scale}) translate3d(${panX}%, ${panY}%, 0)`,
              transformOrigin: "center center",
            }}
          >
            <OffthreadVideo
              src={staticFile(videoSrc)}
              startFrom={startFromFrames}
              playbackRate={playbackRate}
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit,
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
