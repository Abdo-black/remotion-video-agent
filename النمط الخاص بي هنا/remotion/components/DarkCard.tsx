import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { drift, rise } from "../motion";
import { theme, type Palette } from "../theme";

type Props = {
  palette: Palette;
  children: ReactNode;
  delay?: number;
  width?: number;
  /** حدود برتقالية مميزة */
  highlighted?: boolean;
  radius?: number;
  style?: CSSProperties;
};

/**
 * كارت داكن — العمود الفقري لنمط Mutqin Dark Orange.
 * على الدارك بنستخدم حدود بدل الظل.
 */
export const DarkCard: React.FC<Props> = ({
  palette,
  children,
  delay = 0,
  width = 880,
  highlighted = true,
  radius = 18,
  style,
}) => {
  const frame = useCurrentFrame();
  const anim = rise(frame, delay, { y: 24, blur: 6, scaleFrom: 0.97 });
  const dy = drift(frame, 4, theme.motion.drift.period);

  return (
    <div
      dir="rtl"
      style={{
        width,
        borderRadius: radius,
        padding: "28px 32px",
        background: palette.surface,
        border: `1.5px solid ${
          highlighted ? palette.accent : "rgba(255,255,255,0.10)"
        }`,
        color: palette.text,
        boxShadow: highlighted ? `0 0 40px ${palette.accent}22` : "none",
        ...anim,
        transform: `${anim.transform ?? ""} translateY(${dy}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
