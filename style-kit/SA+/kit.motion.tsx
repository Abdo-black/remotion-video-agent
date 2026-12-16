/**
 * SA+ Motion FX Pack — kit.motion.tsx
 *
 * امتداد حركة فوق SA+ (kit.tsx الأصلي): BeatFlash · SpeedLines ·
 * Shake · KineticLine · BeatPulse · FX wrapper · TransitionMorph.
 *
 * كل القيم من style.saplus.motion.tokens.json (SA_FX).
 * ممنوع hardcoded. ممنوع كسر قواعد SA+ (أكسنت واحد / RTL / 1080x1920).
 *
 * الاستخدام:
 *   import { FX, BeatFlash, SpeedLines, Shake, KineticLine } from "./saplus/kit.motion";
 *
 * ملاحظة: الملف ده مستقل — بيحتاج react + remotion + ./tokens فقط.
 * يفضّل تشغيله مع SFX خارجي (من sfxMap في التوكنات) عند نفس الإطارات.
 */

import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SA } from "./tokens";

/* ------------------------------------------------------------------ */
/*  التوكنات (مرآة مباشرة لـ style.saplus.motion.tokens.json)          */
/* ------------------------------------------------------------------ */

export const SA_FX = {
  accents: {
    only: "#F07A2A",
    flash: "rgba(247,246,240,0.16)",
    glow: "rgba(240,122,42,0.28)",
    speedLine: "rgba(244,242,237,0.10)",
    speedLineHot: "rgba(240,122,42,0.35)",
  },
  duration: {
    flashIn: 3,
    flashHold: 4,
    flashOut: 5,
    speedLineSweep: 10,
    shakeBurst: 6,
    kineticWord: 14,
    transitionMorph: 8,
  },
  values: {
    flashPeakOpacity: 0.16,
    shakeMaxPx: 6,
    speedLineCount: 14,
    speedLineLength: 220,
    speedLineWidth: 2,
    kineticStagger: 2,
    kineticTranslateY: 18,
    kineticRotate: -1.5,
    kineticBlur: 6,
    beatHit: [1, 3] as number[],
    beatBpm: 92,
    sfxLeadFrames: 2,
    maxEventsPerScene: 2,
    flashMinGap: 30,
  },
  horizontalPan: {
    distancePx: 140,
    durationFrames: 12,
    staggerFrames: 4,
    blurPx: 3,
    wipe: { widthPx: 240, durationFrames: 9, color: "rgba(240,122,42,0.35)" },
  },
  easing: {
    snapOut: Easing.bezier(0.16, 1, 0.3, 1),
    punch: Easing.bezier(0.34, 1.56, 0.64, 1),
  },
} as const;

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** هل الإطار الحالي داخل نافذة حدث؟ */
const inWindow = (frame: number, at: number, duration: number) => frame >= at && frame < at + duration;

/** أقرب بداية حدث */
const nearestTrigger = (frame: number, triggers: number[]) =>
  triggers.reduce((best, t) => (t <= frame && frame - t < frame - best ? t : best), -9999);

/* ------------------------------------------------------------------ */
/*  FX — غلاف يمرّر الإطار والبيت للأبناء (Context-less, بسيط)       */
/* ------------------------------------------------------------------ */

export const FX: React.FC<{ children: ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>{children}</AbsoluteFill>
);

/* ------------------------------------------------------------------ */
/*  BeatFlash — وميض كشف على البيت                                    */
/* ------------------------------------------------------------------ */

export const BeatFlash: React.FC<{
  at: number[];
  opacity?: number;
  color?: string;
  duration?: number;
}> = ({
  at,
  opacity = SA_FX.values.flashPeakOpacity,
  color = SA_FX.accents.flash,
  duration = SA_FX.duration.flashIn + SA_FX.duration.flashHold + SA_FX.duration.flashOut,
}) => {
  const frame = useCurrentFrame();
  const t = nearestTrigger(frame, at);
  if (t < 0 || !inWindow(frame, t, duration)) return null;

  const { flashIn, flashHold } = SA_FX.duration;
  const a = interpolate(
    frame - t,
    [0, flashIn, flashIn + flashHold, duration],
    [0, opacity, opacity, 0],
    CLAMP,
  );
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity: a,
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
  );
};

/* ------------------------------------------------------------------ */
/*  SpeedLines — خطوط سرعة من المركز للخارج                          */
/* ------------------------------------------------------------------ */

const LINES = Array.from({ length: SA_FX.values.speedLineCount }, (_, i) => ({
  angle: (i * 360) / SA_FX.values.speedLineCount + (i % 2 ? 7 : 0),
  hot: i % SA_FX.values.speedLineCount === 0,
}));

export const SpeedLines: React.FC<{ trigger: number[]; width?: number; height?: number }> = ({
  trigger,
  width = SA.layout.width,
  height = SA.layout.height,
}) => {
  const frame = useCurrentFrame();
  const t = nearestTrigger(frame, trigger);
  if (t < 0 || !inWindow(frame, t, SA_FX.duration.speedLineSweep)) return null;

  const p = interpolate(frame - t, [0, SA_FX.duration.speedLineSweep], [0, 1], {
    ...CLAMP,
    easing: SA_FX.easing.snapOut,
  });
  const cx = width / 2;
  const cy = height * 0.46;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 1 - p, pointerEvents: "none" }}
      aria-hidden
    >
      {LINES.map((l, i) => {
        const rad = (l.angle * Math.PI) / 180;
        const inner = p * 120;
        const outer = inner + SA_FX.values.speedLineLength * (1 - p * 0.3);
        return (
          <line
            key={i}
            x1={cx + Math.cos(rad) * inner}
            y1={cy + Math.sin(rad) * inner}
            x2={cx + Math.cos(rad) * outer}
            y2={cy + Math.sin(rad) * outer}
            stroke={l.hot ? SA_FX.accents.speedLineHot : SA_FX.accents.speedLine}
            strokeWidth={SA_FX.values.speedLineWidth}
          />
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  Shake — اهتزاز ميكروسكوبى عند impact                              */
/* ------------------------------------------------------------------ */

export const Shake: React.FC<{
  trigger: number[];
  amp?: number;
  duration?: number;
  children: ReactNode;
}> = ({ trigger, amp = SA_FX.values.shakeMaxPx, duration = SA_FX.duration.shakeBurst, children }) => {
  const frame = useCurrentFrame();
  const t = nearestTrigger(frame, trigger);
  let dx = 0;
  let dy = 0;
  if (t >= 0 && inWindow(frame, t, duration)) {
    const decay = 1 - (frame - t) / duration;
    dx = Math.sin((frame - t) * 2.7) * amp * decay;
    dy = Math.cos((frame - t) * 3.1) * amp * decay * 0.6;
  }
  return <div style={{ translate: `${dx}px ${dy}px`, width: "100%", height: "100%" }}>{children}</div>;
};

/* ------------------------------------------------------------------ */
/*  KineticLine — كلمة/سطر بيدخل على البيت                            */
/* ------------------------------------------------------------------ */

export const KineticLine: React.FC<{
  children: ReactNode;
  delay?: number;
  accent?: boolean;
  style?: CSSProperties;
}> = ({ children, delay = 0, accent = false, style }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, SA_FX.duration.kineticWord], [0, 1], {
    ...CLAMP,
    easing: SA_FX.easing.punch,
  });
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: SA.fonts.display,
        fontWeight: SA.weight.black,
        fontSize: SA.size.title,
        color: accent ? SA.colors.accent : SA.colors.text,
        opacity: p,
        translate: `0px ${(1 - p) * SA_FX.values.kineticTranslateY}px`,
        rotate: `${(1 - p) * SA_FX.values.kineticRotate}deg`,
        scale: 0.94 + 0.06 * p,
        filter: `blur(${(1 - p) * SA_FX.values.kineticBlur}px)`,
        direction: "rtl",
        ...style,
      }}
    >
      {children}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/*  BeatPulse — نبضة خفيفة على البيت (للعنوان/الكرت)                  */
/* ------------------------------------------------------------------ */

export const BeatPulse: React.FC<{ children: ReactNode; bpm?: number; strength?: number }> = ({
  children,
  bpm = SA_FX.values.beatBpm,
  strength = 0.012,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beatFrames = (60 / bpm) * fps;
  const phase = (frame % beatFrames) / beatFrames;
  const hit = SA_FX.values.beatHit.some((b) => Math.abs(phase - b / 4) < 0.06);
  const s = hit ? 1 + strength * (1 - phase * 4) : 1;
  return <div style={{ scale: s, width: "100%", height: "100%" }}>{children}</div>;
};

/* ------------------------------------------------------------------ */
/*  TransitionMorph — ترانزيشن نظيف بدل القطع الجاف                   */
/* ------------------------------------------------------------------ */

export const TransitionMorph: React.FC<{ at: number; children: ReactNode }> = ({ at, children }) => {
  const frame = useCurrentFrame();
  const d = SA_FX.duration.transitionMorph;
  if (frame < at || frame > at + d) return null;
  const p = interpolate(frame - at, [0, d], [0, 1], { ...CLAMP, easing: SA_FX.easing.snapOut });
  return (
    <AbsoluteFill style={{ opacity: p, scale: 0.99 + 0.02 * p, pointerEvents: "none" }}>
      {children}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  SpeedRamp — حركة سريعة ببداية/nهاية واضحة                        */
/* ------------------------------------------------------------------ */

/** تحريك سريع: ease-in 4f → cruise 8f → ease-out 6f. يرجع value 0→distance→0 للـ translate. */
export const speedRamp = (
  frame: number,
  at: number,
  distance: number = SA.card.width,
  dir: "ltr" | "rtl" = "ltr",
) => {
  const { easeInFrames, cruiseFrames, easeOutFrames, peakScale } = SA_FX.fastMotion.ramp;
  const total = easeInFrames + cruiseFrames + easeOutFrames;
  if (frame < at || frame > at + total) return { x: 0, scale: 1, blur: 0, active: false };

  const t = frame - at;
  let p: number;
  if (t < easeInFrames) p = (t / easeInFrames) * 0.25;
  else if (t < easeInFrames + cruiseFrames) p = 0.25 + ((t - easeInFrames) / cruiseFrames) * 0.5;
  else p = 0.75 + ((t - easeInFrames - cruiseFrames) / easeOutFrames) * 0.25;

  const eased = SA_FX.easing.snapOut(p);
  const blur = Math.sin(p * Math.PI) * SA_FX.fastMotion.ramp.blurAtPeakPx;
  const scale = 1 + Math.sin(p * Math.PI) * (peakScale - 1);
  const x = (dir === "rtl" ? -1 : 1) * eased * distance;
  return { x, scale, blur, active: true };
};

export const SpeedRamp: React.FC<{
  at: number;
  dir?: "ltr" | "rtl";
  distance?: number;
  children: ReactNode;
}> = ({ at, dir = "ltr", distance = SA_FX.fastMotion.slide.distancePx, children }) => {
  const frame = useCurrentFrame();
  const r = speedRamp(frame, at, distance, dir);
  return (
    <div
      style={{
        translate: `${r.x}px 0px`,
        scale: r.scale,
        filter: r.blur ? `blur(${r.blur}px)` : undefined,
        width: "100%",
        height: "100%",
      }}
    >
      {children}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  HorizontalSlide — تحريك يمين/شمال باتجاه ذو معنى                  */
/* ------------------------------------------------------------------ */

/** اتجاه الحركة: ltr = نمو/زيادة · rtl = رجوع/تصحيح. */
export const HorizontalSlide: React.FC<{
  dir: "ltr" | "rtl";
  delay?: number;
  index?: number;
  children: ReactNode;
  style?: CSSProperties;
}> = ({ dir, delay = 0, index = 0, children, style }) => {
  const frame = useCurrentFrame();
  const v = SA_FX.horizontalPan;
  const start = delay + index * v.staggerFrames;
  const p = interpolate(frame - start, [0, v.durationFrames], [0, 1], {
    ...CLAMP,
    easing: SA_FX.easing.snapOut,
  });
  const from = (dir === "rtl" ? 1 : -1) * v.distancePx;
  return (
    <div
      style={{
        opacity: p,
        translate: `${from * (1 - p)}px 0px`,
        scale: 0.97 + 0.03 * p,
        filter: `blur(${(1 - p) * v.blurPx}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Wipe أفقي برتقالي يسبق الحركة — 240px / 9f */
export const HorizontalWipe: React.FC<{ at: number; dir?: "ltr" | "rtl" }> = ({ at, dir = "ltr" }) => {
  const frame = useCurrentFrame();
  const d = SA_FX.horizontalPan.wipe;
  if (frame < at || frame > at + d.durationFrames) return null;
  const p = interpolate(frame - at, [0, d.durationFrames], [0, 1], { ...CLAMP, easing: SA_FX.easing.snapOut });
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background: `linear-gradient(${dir === "ltr" ? "90deg" : "270deg"}, transparent, ${d.color}, transparent)`,
        translate: `${(dir === "ltr" ? 1 : -1) * (1 - p) * SA.layout.width}px 0px`,
        width: d.widthPx,
        opacity: 1 - p * 0.4,
      }}
    />
  );
};

/* ------------------------------------------------------------------ */
/*  ScreenCapture — شاشة مسجّلة جوه ProofCard                         */
/* ------------------------------------------------------------------ */

/**
 * يعرض مقطع شاشة مسجّل (staticFile) جوه ProofCard بحد برتقالي.
 * يضيف pan أفقي بطيء + wipe كشف + soft-click في نفس الإطار.
 */
export const ScreenCapture: React.FC<{
  src: string;
  top?: number;
  width?: number;
  height?: number;
  delay?: number;
  revealAt?: number;
  panDir?: "ltr" | "rtl";
  label?: string;
}> = ({
  src,
  top = SA.layout.contentTop,
  width = SA.card.width,
  height = 560,
  delay = 0,
  revealAt = 12,
  panDir = "ltr",
  label,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, SA_FX.duration.kineticWord + 2], [0, 1], {
    ...CLAMP,
    easing: SA_FX.easing.snapOut,
  });
  const pan = interpolate(frame - revealAt, [0, 120], [0, 120], CLAMP);
  const revealed = frame >= revealAt;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: p,
      }}
    >
      <div
        style={{
          width,
          height,
          borderRadius: SA.card.radius,
          background: SA.colors.card,
          border: SA.card.border,
          boxShadow: SA.colors.shadowCard,
          overflow: "hidden",
          position: "relative",
          scale: 0.96 + 0.04 * p,
          translate: `0px ${(1 - p) * 24}px`,
        }}
      >
        <div style={{ width: "100%", height: "100%", scale: 1 + pan * 0.0003 }}>
          <OffthreadVideo src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        {label ? (
          <div
            style={{
              position: "absolute",
              top: 18,
              right: 18,
              background: SA.colors.accent,
              color: SA.colors.onAccent,
              fontFamily: SA.fonts.text,
              fontSize: SA.size.chip,
              fontWeight: SA.weight.semi,
              padding: "4px 14px",
              borderRadius: 8,
              direction: "rtl",
            }}
          >
            {label}
          </div>
        ) : null}
        {revealed ? <HorizontalWipe at={revealAt} dir={panDir} /> : null}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  SFX hook — مكان واحد لربط ملفات الصوت بالأحداث                    */
/* ------------------------------------------------------------------ */

export const sfxCue = {
  flash: "sub-hit + soft-riser(6f)",
  kineticWord: "soft-tick",
  speedLine: "short-whoosh",
  cardSnap: "click + whoosh-short",
  calloutSnap: "tick",
  chapter: "sub-hit + riser(8f)",
  transition: "whoosh",
} as const;
