import React, { useId } from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";

type Props = {
  opacity?: number;
  blend?: "overlay" | "multiply" | "soft-light";
  frequency?: number;
};

/**
 * حبيبات فيلم ثابتة — بتدي إحساس ورقي/سينمائي.
 * القاعدة: 0.035–0.06 opacity، ثابتة (مش متحركة).
 */
export const Grain: React.FC<Props> = ({
  opacity = theme.surfaces.grain,
  blend = "overlay",
  frequency = 0.8,
}) => {
  const id = useId().replace(/:/g, "");
  return (
    <AbsoluteFill
      style={{ pointerEvents: "none", mixBlendMode: blend, opacity }}
    >
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="none">
        <filter id={`grain-${id}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency={frequency}
            numOctaves={3}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${id})`} />
      </svg>
    </AbsoluteFill>
  );
};
