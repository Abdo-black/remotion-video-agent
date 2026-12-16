/**
 * MONTAGE AI SIGNATURE — motion.ts
 * كل الحركة في النظام بتتولد من هنا. ممنوع أرقام عشوائية في الكومبوزيشن.
 */

import type { CSSProperties } from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "./theme";

/* ---------- Easing ---------- */

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1); // expo-out — الدخول
export const EASE_IN = Easing.bezier(0.7, 0, 0.84, 0); // cubic-in — الخروج
export const EASE_SOFT = Easing.bezier(0.33, 1, 0.68, 1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------- Progress helpers ---------- */

/** 0 → 1 خلال `duration` فريم بعد `delay` */
export const progress = (
  frame: number,
  delay = 0,
  duration: number = theme.motion.enter,
): number =>
  interpolate(frame - delay, [0, duration], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });

/** 1 → 0 للخروج */
export const exitProgress = (
  frame: number,
  start: number,
  duration: number = theme.motion.exit,
): number =>
  interpolate(frame, [start, start + duration], [1, 0], {
    ...clamp,
    easing: EASE_IN,
  });

/* ---------- Motion vocabulary ---------- */

export type RiseOptions = {
  y?: number;
  blur?: number;
  scaleFrom?: number;
  duration?: number;
};

/** 1 · Rise — الدخول الافتراضي */
export const rise = (
  frame: number,
  delay = 0,
  opts: RiseOptions = {},
): CSSProperties => {
  const {
    y = 32,
    blur = 8,
    scaleFrom = 0.96,
    duration = theme.motion.enter,
  } = opts;
  const p = progress(frame, delay, duration);
  return {
    opacity: p,
    transform: `translateY(${(1 - p) * y}px) scale(${scaleFrom + (1 - scaleFrom) * p})`,
    filter: blur > 0 ? `blur(${(1 - p) * blur}px)` : undefined,
  };
};

/** 2 · Scale In */
export const scaleIn = (
  frame: number,
  delay = 0,
  from = 0.9,
  duration: number = theme.motion.enter,
): CSSProperties => {
  const p = progress(frame, delay, duration);
  return { opacity: p, transform: `scale(${from + (1 - from) * p})` };
};

/** 3 · Wipe — للنصوص الديسپلاي (RTL: من اليمين) */
export const wipe = (
  frame: number,
  delay = 0,
  duration: number = theme.motion.enter,
  rtl = true,
): CSSProperties => {
  const p = progress(frame, delay, duration);
  const hidden = (1 - p) * 100;
  return {
    clipPath: rtl ? `inset(0 ${hidden}% 0 0)` : `inset(0 0 0 ${hidden}%)`,
  };
};

/** 4 · Drift — حركة مستمرة بطيئة (ممنوع عنصر ساكن) */
export const drift = (
  frame: number,
  amplitude: number = theme.motion.drift.amplitude,
  period: number = theme.motion.drift.period,
  phase = 0,
): number => Math.sin(((frame + phase) / period) * Math.PI * 2) * amplitude;

/** 5 · Push — زووم سينمائي بطيء على طول المشهد */
export const push = (
  frame: number,
  durationInFrames: number,
  from: number = theme.motion.push.from,
  to: number = theme.motion.push.to,
): number =>
  interpolate(frame, [0, durationInFrames], [from, to], {
    ...clamp,
    easing: Easing.linear,
  });

/** 6 · Count — رقم بيعد */
export const count = (
  frame: number,
  to: number,
  delay = 0,
  duration = 40,
  from = 0,
): number =>
  interpolate(frame - delay, [0, duration], [from, to], {
    ...clamp,
    easing: EASE_OUT,
  });

/** Morph بين مشهدين */
export const morph = (
  frame: number,
  start: number,
  duration: number = theme.motion.morph.frames,
): CSSProperties => {
  const p = progress(frame, start, duration);
  return {
    opacity: 1 - p,
    transform: `scale(${theme.motion.morph.scaleFrom + 0.02 * p})`,
  };
};

/* ---------- Hooks ---------- */

/** Spring ناعم (UI) */
export const useSpringIn = (
  delay = 0,
  config: { damping: number; stiffness: number; mass: number } = theme.motion.spring,
): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: Math.max(0, frame - delay), fps, config });
};

/** Spring مرح (للـ outro فقط) */
export const useSpringPop = (delay = 0): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: theme.motion.springPop,
  });
};

/* ---------- Stagger ---------- */

/** توزيع التأخير على العناصر */
export const stagger = (
  index: number,
  step: number = theme.motion.stagger,
): number => index * step;
