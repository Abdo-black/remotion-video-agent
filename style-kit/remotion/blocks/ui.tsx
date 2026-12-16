import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain } from "../style/components";
import { EASE_IN, EASE_OUT, drift } from "../style/motion";
import { palettes, theme } from "../style/theme";
import { FADE } from "../timing";

export const P = palettes["stickory-brand"];

export const BRAND = {
  bg: P.bg,
  bgAlt: P.bgAlt,
  accent: P.accent,
  accentSoft: P.accentSoft,
  text: P.text,
  muted: P.textMuted,
  name: "STOCKORY LAB",
  latin: '"Inter Tight", "Inter", system-ui, sans-serif',
  arabic: '"IBM Plex Sans Arabic", "Cairo", system-ui, sans-serif',
} as const;

/** حجم عربي: مضروب في arabicSizeScale من الـ tokens (1.08) */
export const ar = (size: number): number =>
  Math.round(size * theme.typography.arabicScale);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** اتجاه المستند — العربي أولًا */
export const RTL: CSSProperties = { direction: "rtl", textAlign: "right" };

/* ---------- الخلفية ---------- */

export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const breathe = 1 + Math.sin((frame / 120) * Math.PI * 2) * 0.05;

  return (
    <AbsoluteFill style={{ background: BRAND.bg }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "34%",
          width: 1240,
          height: 1240,
          marginLeft: -620,
          marginTop: -620,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(73,212,209,0.17) 0%, rgba(73,212,209,0.06) 40%, rgba(10,18,37,0) 72%)",
          scale: breathe,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "20%",
          top: "76%",
          width: 920,
          height: 920,
          marginLeft: -460,
          marginTop: -460,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(46,104,178,0.15) 0%, rgba(10,18,37,0) 70%)",
          translate: `0px ${drift(frame, 12, 220)}px`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.03,
          backgroundImage:
            "repeating-linear-gradient(-45deg, #FFFFFF 0px, #FFFFFF 1.5px, transparent 1.5px, transparent 24px)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(10,18,37,0) 30%, rgba(4,8,18,0.6) 100%)",
        }}
      />
      <Grain opacity={0.045} blend="soft-light" />
    </AbsoluteFill>
  );
};

/* ---------- crossfade / morph بين المشاهد ---------- */

export const Fade: React.FC<{ children: ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const inP = interpolate(frame, [0, FADE], [0, 1], { ...clamp, easing: EASE_OUT });
  const outP = interpolate(frame, [durationInFrames - FADE, durationInFrames], [1, 0], {
    ...clamp,
    easing: EASE_IN,
  });
  const leave = 1 - outP;

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(inP, outP),
        scale: 1 + leave * 0.03,
        filter: leave > 0.01 ? `blur(${leave * 6}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/* ---------- عناصر البراند ---------- */

/** وردمارك صغير: نقطة أكسنت + STOCKORY LAB */
export const Wordmark: React.FC<{ size?: number; opacity?: number }> = ({
  size = 24,
  opacity = 1,
}) => (
  <div
    dir="ltr"
    style={{
      display: "flex",
      alignItems: "center",
      gap: 14,
      opacity,
    }}
  >
    <div
      style={{
        width: 9,
        height: 9,
        borderRadius: 999,
        background: BRAND.accent,
        boxShadow: `0 0 14px ${BRAND.accent}`,
      }}
    />
    <div
      style={{
        fontFamily: BRAND.latin,
        fontSize: size,
        fontWeight: 700,
        letterSpacing: "0.28em",
        color: "rgba(242,247,249,0.86)",
      }}
    >
      {BRAND.name}
    </div>
  </div>
);

/** لوجو القناة */
export const LogoMark: React.FC<{ size: number; style?: CSSProperties }> = ({
  size,
  style,
}) => (
  <img
    src={staticFile("logo.png")}
    alt=""
    style={{
      width: size,
      height: size,
      objectFit: "contain",
      filter: `drop-shadow(0 0 40px ${BRAND.accent}3d)`,
      ...style,
    }}
  />
);

/** خط أفقي بيترسم */
export const DrawLine: React.FC<{
  width: number;
  delay?: number;
  duration?: number;
  thickness?: number;
  color?: string;
  style?: CSSProperties;
}> = ({ width, delay = 0, duration = 24, thickness = 3, color = BRAND.accent, style }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, duration], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });

  return (
    <div
      style={{
        width: width * p,
        height: thickness,
        borderRadius: 999,
        background: color,
        boxShadow: `0 0 18px ${color}66`,
        ...style,
      }}
    />
  );
};

/** علامة صح — بتترسم بـ stroke-dashoffset */
export const CheckMark: React.FC<{
  size?: number;
  delay?: number;
  duration?: number;
  color?: string;
}> = ({ size = 34, delay = 0, duration = 20, color = BRAND.accent }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, duration], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M4 12.4 L9.4 17.6 L20 6.4"
        stroke={color}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={32}
        strokeDashoffset={32 * (1 - p)}
      />
    </svg>
  );
};
