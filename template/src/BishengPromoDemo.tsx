import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { OpeningFlowAnimation } from "./components/OpeningFlowAnimation";
import { ClosingSlate } from "./scenes/ClosingSlate";
import { Scene02PPT } from "./scenes/Scene02PPT";
import { Scene03Word } from "./scenes/Scene03Word";
import { Scene04Design } from "./scenes/Scene04Design";
import { Scene04Plugin } from "./scenes/Scene04Plugin";
import { Scene05Schedule } from "./scenes/Scene05Schedule";
import { Scene07Workbench } from "./scenes/Scene07Workbench";
import { Scene08Bidding } from "./scenes/Scene08Bidding";
import { Scene09Contract } from "./scenes/Scene09Contract";
import { Scene10Location } from "./scenes/Scene10Location";
import { Scene11TeamReuse } from "./scenes/Scene11TeamReuse";
import { Scene12Governance } from "./scenes/Scene12Governance";
import { Scene13PrivateDeploy } from "./scenes/Scene13PrivateDeploy";
import { Scene14CustomService } from "./scenes/Scene14CustomService";

// Full Flagship Launch Film (v20 — 99.73s = 2992 frames @ 30fps):
// 01 Pocket-to-Bloom Opener:   122f
// 02 PPT (no prompt bubble):   221f
// 03 Word:                     235f
// 04 Design Poster:            180f
// 05 Plugin (mid-type->result):221f
// 06 Schedule (+0.5s input):   245f
// 07 Workbench Market:         145f
// 08 Bidding Workbench:        165f
// 09 Location Workbench:       165f
// 10 Contract (dense diff):    165f
// 11 Team Reuse:               220f
// 12 Governance (Usage->Audit):562f
// 13 Private Deployment:       150f
// 14 Custom Service:           204f
// 15 Closing Click-CTA:        142f
// Sum = 3142f, minus (13*10f + 20f = 150f) transitions = 2992 frames = 99.73s!
export const TOTAL_DURATION_FRAMES = 2992;

export const BishengPromoDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      <Audio src={staticFile("audio/bgm_v20_opt1_progressive_tech.wav")} volume={0.88} />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={122}>
          <OpeningFlowAnimation />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={221}>
          <Scene02PPT />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={235}>
          <Scene03Word />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={180}>
          <Scene04Design />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={221}>
          <Scene04Plugin />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={245}>
          <Scene05Schedule />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={145}>
          <Scene07Workbench />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        {/* 3 Workbenches: Bidding -> Location -> Contract with horizontal slide transitions */}
        <TransitionSeries.Sequence durationInFrames={165}>
          <Scene08Bidding />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={165}>
          <Scene10Location />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={165}>
          <Scene09Contract />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={220}>
          <Scene11TeamReuse />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={562}>
          <Scene12Governance />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={150}>
          <Scene13PrivateDeploy />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 10 })}
        />

        <TransitionSeries.Sequence durationInFrames={204}>
          <Scene14CustomService />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence durationInFrames={142}>
          <ClosingSlate />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
