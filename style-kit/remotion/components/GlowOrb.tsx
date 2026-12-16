import React from "react";
import type { CSSProperties } from "react";
import { useCurrentFrame } from "remotion";
import { drift } from "../motion";
import { hexA } from "../theme";

type Props = {
  color: string;
  size?: number;
  x?: string;
  y?: string;
  opacity?: number;
  /** نبض تلقائي: 0 = ثابت */
  pulse?: number;
  driftPeriod?: number;
  style?: CSSProperties;
};

/**
 * هالة/نور خلف العنصر — للـ Dark Mode فقط.
 * القاعدة: blur 60–120px · opacity 0.35–0.55.
 */
export const GlowOrb: React.FC<Props> = ({
  color,
  size = 720,
  x = "50%",
  y = "50%",
  opacity = 0.45,
  pulse = 0,
  driftPeriod = 180,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = pulse > 0 ? opacity + Math.sin((frame / 60) * Math.PI * 2) * pulse : opacity;
  const dy = drift(frame, 10, driftPeriod);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${hexA(color, Math.min(1, p))} 0%, ${hexA(
          color,
          Math.min(1, p) * 0.35,
        )} 38%, ${hexA(color, 0)} 70%)`,
        filter: "blur(40px)",
        transform: `translateY(${dy}px)`,
        pointerEvents: "none",
        ...style,
      }}
    />
  );
};
