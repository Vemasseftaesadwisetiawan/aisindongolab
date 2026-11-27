import React from "react";
import { Composition } from "remotion";
import { NgolabVideo } from "./Video";
import { NgolabVideoV2 } from "./VideoV2";
import { NgolabVideoV3 } from "./VideoV3";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="NgolabGetV3" component={NgolabVideoV3} durationInFrames={5400} fps={30} width={1920} height={1080} />
    <Composition id="NgolabGetV2" component={NgolabVideoV2} durationInFrames={5400} fps={30} width={1920} height={1080} />
    <Composition id="NgolabGet" component={NgolabVideo} durationInFrames={5400} fps={30} width={1920} height={1080} />
  </>
);
