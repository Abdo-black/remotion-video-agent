import React from "react";
import { Composition, registerRoot } from "remotion";
import { Scene } from "./Scene";

export const RemotionRoot: React.FC = () => {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Composition, {
      id: "MainVideo",
      component: Scene,
      durationInFrames: 900,
      fps: 30,
      width: 1080,
      height: 1920,
    })
  );
};

registerRoot(RemotionRoot);
