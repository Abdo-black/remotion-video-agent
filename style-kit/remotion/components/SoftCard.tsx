import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { drift, useSpringIn } from "../motion";
import { theme, type Palette } from "../theme";

type Props = {
  palette: Palette;
  children: ReactNode;
  delay?: number;
  width?: number;
  radius?: number;
  glass?: boolean;
  /** إيقاع الطفو (فريمات) — 0 يوقف الـ drift */
  driftPeriod?: number;
  style?: CSSProperties;
};

/**
 * P3 · Card Reveal
 * كارت ناعم بيطلع من تحت بـ spring + طفو بطيء مستمر.
 */
export const SoftCard: React.FC<Props> = ({
  palette,
  children,
  delay = 0,
  width = 880,
  radius = theme.surfaces.softCard.radius,
  glass = false,
  driftPeriod = theme.motion.drift.period,
  style,
}) => {
  const frame = useCurrentFrame();
  const s = useSpringIn(delay);
  const dy = driftPeriod > 0 ? drift(frame, theme.motion.drift.amplitude, driftPeriod) : 0;

  return (
    <div
      style={{
        width,
        borderRadius: radius,
        padding: "56px 52px",
        background: glass ? theme.colors.alpha.glass : palette.surface,
        border: glass ? theme.surfaces.glass.border : "none",
        backdropFilter: glass ? `blur(${theme.surfaces.glass.blur}px)` : undefined,
        boxShadow: glass ? "none" : theme.surfaces.softCard.shadow,
        color: palette.text,
        opacity: s,
        transform: `translateY(${(1 - s) * 60 + dy}px) scale(${0.96 + 0.04 * s})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
