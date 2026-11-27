import React from "react";
import { Composition, Still } from "remotion";
import { BishengPromoDemo, TOTAL_DURATION_FRAMES } from "./BishengPromoDemo";
import { WechatCover16x9 } from "./covers/WechatCover16x9";
import { WechatCover4x3 } from "./covers/WechatCover4x3";
import { WechatCover3x4 } from "./covers/WechatCover3x4";
import { CoverProposalA_Dark } from "./covers/CoverProposalA_Dark";
import { CoverProposalB_LightEditorial } from "./covers/CoverProposalB_LightEditorial";
import { CoverArt1_CobaltSky } from "./covers/CoverArt1_CobaltSky";
import { CoverArt2_CinematicStudio } from "./covers/CoverArt2_CinematicStudio";
import { CoverMinimal_Apple } from "./covers/CoverMinimal_Apple";
import { FPS, HEIGHT, WIDTH } from "./styles/theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BishengPromoDemo"
        component={BishengPromoDemo}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Still
        id="WechatCover16x9"
        component={WechatCover16x9}
        width={1920}
        height={1080}
      />
      <Still
        id="WechatCover4x3"
        component={WechatCover4x3}
        width={1600}
        height={1200}
      />
      <Still
        id="WechatCover3x4"
        component={WechatCover3x4}
        width={1200}
        height={1600}
      />
      <Still
        id="CoverProposalA-Dark"
        component={CoverProposalA_Dark}
        width={1920}
        height={1080}
      />
      <Still
        id="CoverProposalB-Light"
        component={CoverProposalB_LightEditorial}
        width={1920}
        height={1080}
      />
      <Still
        id="CoverArt1-CobaltSky"
        component={CoverArt1_CobaltSky}
        width={1920}
        height={1080}
      />
      <Still
        id="CoverArt2-CinematicStudio"
        component={CoverArt2_CinematicStudio}
        width={1920}
        height={1080}
      />
      <Still
        id="CoverMinimal-Apple"
        component={CoverMinimal_Apple}
        width={1920}
        height={1080}
      />
      <Still
        id="CoverMinimal-Apple-4x3"
        component={CoverMinimal_Apple}
        width={1600}
        height={1200}
      />
      <Still
        id="CoverMinimal-Apple-3x4"
        component={CoverMinimal_Apple}
        width={1200}
        height={1600}
      />
    </>
  );
};
