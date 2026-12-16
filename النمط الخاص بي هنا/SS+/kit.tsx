/**
 * SS+ — kit.tsx  (SS+ STAGE)
 *
 * "ستايل القصص العصوية": مسرح أسود + ستيك فيجرز بيضا متوهّجة + إطار مسرح وشبكة أرضية
 * + كوزات كهرمانية + HUD علوي (اليوم N + 3 إحصائيات) + كروت فصول + ليبلات كينيتيك
 * + طقس (مطر/تلج) + تايتل خاتمة.
 *
 * مستقل: بيحتاج بس react + remotion + ./tokens.
 * (الصوت في ssaudio.tsx — والعالم في kit.world.tsx.)
 *
 * الاستخدام:
 *   import { SceneBG, StageFrame, SpotCone, StickActor, DayTitle, StatRow } from "./ssplus/kit";
 */

import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SS, type SSLabelPart, type SSStat, type StickPose } from "./tokens";

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
const EASE_IN = Easing.bezier(0.5, 0, 0.75, 1);
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0 → 1 خلال `duration` فريم بعد `delay` */
export const progress = (
  frame: number,
  delay = 0,
  duration: number = SS.motion.enter,
  easing: (t: number) => number = EASE_OUT,
) => interpolate(frame - delay, [0, Math.max(1, duration)], [0, 1], { ...CLAMP, easing });

/** 1 → 0 بعد `outAt` (لخروج العناصر قبل نهاية المشهد) */
export const outFade = (frame: number, outAt?: number, duration: number = SS.motion.exit) =>
  outAt === undefined ? 1 : interpolate(frame, [outAt, outAt + Math.max(1, duration)], [1, 0], { ...CLAMP, easing: EASE_IN });

/** حركة تنفّس/دايبة — عشان مفيش عنصر ساكن 100% */
export const drift = (
  frame: number,
  amp: number = SS.motion.cameraDriftAmp,
  period: number = SS.motion.cameraDriftPeriod,
  phase = 0,
) => Math.sin(((frame + phase) / period) * Math.PI * 2) * amp;

/** مولّد أرقام ثابت (deterministic) */
export const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** وميض/نبضة مقياس عند فريم معيّن */
const pulseBump = (frame: number, at: number, amp: number, decay: number) =>
  frame < at ? 1 : 1 + amp * (1 - clamp01((frame - at) / Math.max(1, decay)));

const GRAIN_URI =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/></filter><rect width='160' height='160' filter='url(%23n)' opacity='0.55'/></svg>\")";

/* ------------------------------------------------------------------ */
/*  SceneBG — خلفية المسرح الأسود                                      */
/* ------------------------------------------------------------------ */

export const SceneBG: React.FC<{ glow?: boolean; vignette?: boolean; grain?: boolean }> = ({
  glow = true,
  vignette = true,
  grain = true,
}) => {
  const frame = useCurrentFrame();
  const breathe = 0.85 + 0.15 * Math.sin((frame / SS.motion.breathPeriod) * Math.PI * 2);

  return (
    <AbsoluteFill style={{ background: SS.gradients.stageBg, overflow: "hidden" }}>
      {glow ? <AbsoluteFill style={{ background: SS.gradients.stageGlow, opacity: breathe }} /> : null}
      {vignette ? <AbsoluteFill style={{ background: SS.gradients.warmVignette }} /> : null}
      {grain ? (
        <AbsoluteFill
          style={{ backgroundImage: GRAIN_URI, opacity: SS.grain, mixBlendMode: "overlay", pointerEvents: "none" }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  StageFrame — إطار المسرح + شبكة الأرضية                            */
/* ------------------------------------------------------------------ */

export const StageFrame: React.FC<{
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  floorY?: number;
  gridCols?: number;
  delay?: number;
  outAt?: number;
  draw?: boolean;
}> = ({
  top = SS.stage.frameTop,
  bottom = SS.stage.frameBottom,
  left = SS.stage.frameLeft,
  right = SS.stage.frameRight,
  floorY = SS.stage.floorY,
  gridCols = SS.stage.gridCols,
  delay = 0,
  outAt,
  draw = true,
}) => {
  const frame = useCurrentFrame();
  const p = draw ? progress(frame, delay, SS.motion.fadeScene) : 1;
  const out = outFade(frame, outAt, SS.motion.fadeScene);
  const X = (t: number) => left + (right - left) * t;
  const cols = Array.from({ length: gridCols - 1 }, (_, i) => X((i + 1) / gridCols));
  const depthLines = [0.34, 0.62, 0.82];

  return (
    <AbsoluteFill style={{ opacity: Math.min(p, out), pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${SS.layout.width} ${SS.layout.height}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {/* شبكة الأرضية — خطوط رأسية + عمق */}
        {cols.map((x, i) => (
          <line key={`c${i}`} x1={x} y1={floorY} x2={x} y2={bottom} stroke={SS.colors.gridLineCool} strokeWidth={2} />
        ))}
        {depthLines.map((t, i) => {
          const y = floorY + (bottom - floorY) * t;
          return <line key={`d${i}`} x1={left} y1={y} x2={right} y2={y} stroke={SS.colors.gridLineCool} strokeWidth={1.5} />;
        })}
        {/* خط الأرضية (الأفق) */}
        <line x1={left} y1={floorY} x2={right} y2={floorY} stroke={SS.colors.gridLine} strokeWidth={2} />
        {/* الإطار — خط علوي + جانبيان + سفلي */}
        <line x1={left} y1={top} x2={right} y2={top} stroke={SS.colors.stageLine} strokeWidth={SS.stage.lineWidth} strokeLinecap="round" />
        <line x1={left} y1={top} x2={left} y2={bottom} stroke={SS.colors.stageLine} strokeWidth={SS.stage.lineWidth} strokeLinecap="round" />
        <line x1={right} y1={top} x2={right} y2={bottom} stroke={SS.colors.stageLine} strokeWidth={SS.stage.lineWidth} strokeLinecap="round" />
        <line x1={left} y1={bottom} x2={right} y2={bottom} stroke={SS.colors.stageLineSoft} strokeWidth={2} />
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  SpotCone — لمبة أرضية بكوز كهرماني                                 */
/* ------------------------------------------------------------------ */

export const SpotCone: React.FC<{
  x: number;
  headY?: number;
  bottomY?: number;
  topWidth?: number;
  bottomWidth?: number;
  delay?: number;
  outAt?: number;
  opacity?: number;
}> = ({
  x,
  headY = SS.stage.lampHeadY,
  bottomY = SS.stage.frameBottom - 6,
  topWidth = SS.stage.lampConeTop,
  bottomWidth = SS.stage.lampConeBottom,
  delay = 0,
  outAt,
  opacity = SS.stage.lampConeOpacity,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SS.motion.enter);
  const out = outFade(frame, outAt);
  const flicker = 0.9 + 0.1 * Math.sin((frame + x * 0.37) / 19);
  const gid = `ss-cone-${Math.round(x)}-${Math.round(headY)}`;
  const y0 = headY + 10;
  const poly = [
    [x - topWidth / 2, y0],
    [x + topWidth / 2, y0],
    [x + bottomWidth / 2, bottomY],
    [x - bottomWidth / 2, bottomY],
  ]
    .map((pt) => pt.join(","))
    .join(" ");

  return (
    <AbsoluteFill style={{ opacity: Math.min(p, out) * opacity, pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${SS.layout.width} ${SS.layout.height}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={SS.colors.lamp} stopOpacity={0.34 * flicker} />
            <stop offset="55%" stopColor={SS.colors.lamp} stopOpacity={0.14 * flicker} />
            <stop offset="100%" stopColor={SS.colors.lamp} stopOpacity={0.03} />
          </linearGradient>
          <radialGradient id={`${gid}-glow`}>
            <stop offset="0%" stopColor={SS.colors.lampCore} stopOpacity={0.55 * flicker} />
            <stop offset="100%" stopColor={SS.colors.lamp} stopOpacity={0} />
          </radialGradient>
        </defs>
        {/* الكوز — حواف ناعمة */}
        <polygon points={poly} fill={`url(#${gid})`} style={{ filter: "blur(9px)" }} />
        {/* بقعة نور على الأرضية */}
        <ellipse cx={x} cy={bottomY - 14} rx={bottomWidth * 0.5} ry={24} fill={SS.colors.lampGlow} opacity={0.55 * flicker} style={{ filter: "blur(10px)" }} />
        {/* العمود */}
        <line x1={x} y1={headY + 8} x2={x} y2={bottomY - 46} stroke="#2A211B" strokeWidth={5} strokeLinecap="round" />
        {/* اللمبة */}
        <circle cx={x} cy={headY} r={46} fill={`url(#${gid}-glow)`} />
        <rect x={x - 28} y={headY - 6} width={56} height={12} rx={6} fill={SS.colors.lamp} />
        <rect x={x - 18} y={headY - 4} width={36} height={5} rx={3} fill={SS.colors.lampCore} opacity={0.9} />
      </svg>
    </AbsoluteFill>
  );
};

/** اللمبتين الافتراضيتين للمسرح (يمين + شمال) */
export const StageLamps: React.FC<{ delay?: number; outAt?: number }> = ({ delay = 4, outAt }) => (
  <>
    <SpotCone x={SS.stage.lampXs[0]} delay={delay} outAt={outAt} />
    <SpotCone x={SS.stage.lampXs[1]} delay={delay + 4} outAt={outAt} />
  </>
);

/* ------------------------------------------------------------------ */
/*  StickActor — ستيك فيجر أبيض متوهّج                                 */
/* ------------------------------------------------------------------ */

type PoseRig = {
  head: [number, number];
  neck: [number, number];
  hip: [number, number];
  armL: [number, number, number, number];
  armR: [number, number, number, number];
  legL: [number, number, number, number];
  legR: [number, number, number, number];
  shoulderY?: number;
  phone?: boolean;
};

/** إحداثيات محلية 160×320 — القدم عند y≈298 */
const POSES: Record<StickPose, PoseRig> = {
  stand: {
    head: [80, 46],
    neck: [80, 74],
    hip: [80, 188],
    armL: [50, 132, 44, 176],
    armR: [110, 132, 116, 176],
    legL: [66, 242, 62, 298],
    legR: [94, 242, 98, 298],
  },
  hang: {
    head: [80, 60],
    neck: [80, 86],
    hip: [80, 190],
    shoulderY: 100,
    armL: [36, 84, 42, 18],
    armR: [124, 84, 118, 18],
    legL: [68, 244, 56, 290],
    legR: [92, 244, 104, 290],
  },
  sitPhone: {
    head: [72, 152],
    neck: [76, 178],
    hip: [88, 262],
    shoulderY: 194,
    armL: [110, 214, 132, 224],
    armR: [100, 228, 136, 232],
    legL: [126, 258, 132, 296],
    legR: [118, 246, 144, 288],
    phone: true,
  },
  walk: {
    head: [78, 46],
    neck: [80, 74],
    hip: [80, 186],
    armL: [48, 124, 34, 162],
    armR: [112, 132, 126, 168],
    legL: [58, 238, 42, 296],
    legR: [102, 244, 116, 298],
  },
  cheer: {
    head: [80, 46],
    neck: [80, 74],
    hip: [80, 188],
    armL: [42, 70, 26, 22],
    armR: [118, 70, 134, 22],
    legL: [62, 244, 58, 298],
    legR: [98, 244, 102, 298],
  },
  slump: {
    head: [86, 58],
    neck: [82, 84],
    hip: [80, 190],
    armL: [52, 142, 50, 190],
    armR: [112, 142, 116, 190],
    legL: [68, 246, 60, 298],
    legR: [94, 246, 102, 298],
  },
};

const pts = (...p: Array<[number, number]>) => p.map((q) => q.join(",")).join(" ");

export type StickActorProps = {
  pose?: StickPose;
  x?: number;
  /** خط القدم (للوضع واقف) */
  baseline?: number;
  /** للوضع hang: خط البار اللي الإيدين بتتمسك بيه */
  barY?: number;
  scale?: number;
  color?: string;
  glow?: number;
  delay?: number;
  outAt?: number;
  flip?: boolean;
  bob?: boolean;
  phase?: number;
  opacity?: number;
};

export const StickActor: React.FC<StickActorProps> = ({
  pose = "stand",
  x = SS.layout.width / 2,
  baseline = SS.stage.actorBaseline,
  barY,
  scale = SS.stage.actorScale,
  color = SS.colors.text,
  glow = 1,
  delay = 0,
  outAt,
  flip = false,
  bob = true,
  phase = 0,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SS.motion.enter);
  const out = outFade(frame, outAt);
  const rig = POSES[pose];
  const shoulderY = rig.shoulderY ?? rig.neck[1] + 18;
  const shoulderL: [number, number] = [rig.neck[0] - 15, shoulderY];
  const shoulderR: [number, number] = [rig.neck[0] + 15, shoulderY];
  const bobY = bob ? Math.sin(((frame + phase) / SS.motion.breathPeriod) * Math.PI * 2) * 2.5 : 0;
  const top = barY !== undefined ? barY - 18 * scale : baseline - 300 * scale;
  const left = x - 80 * scale;
  const glowFilter =
    glow > 0
      ? `drop-shadow(0 0 ${12 * glow}px rgba(246,241,234,0.72)) drop-shadow(0 0 ${30 * glow}px rgba(246,241,234,0.34))`
      : undefined;

  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: 160 * scale,
        height: 320 * scale,
        opacity: Math.min(p, out) * opacity,
        translate: `0px ${(1 - p) * 18}px`,
        scale: `${flip ? -1 : 1} 1`,
      }}
    >
      <svg width={160 * scale} height={320 * scale} viewBox="0 0 160 320" style={{ overflow: "visible" }}>
        <g
          transform={`translate(0 ${bobY})`}
          style={{ filter: glowFilter }}
          fill="none"
          stroke={color}
          strokeWidth={13}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx={rig.head[0]} cy={rig.head[1]} r={24} fill={color} stroke="none" />
          <line x1={rig.neck[0]} y1={rig.neck[1]} x2={rig.hip[0]} y2={rig.hip[1]} />
          <polyline points={pts(shoulderL, [rig.armL[0], rig.armL[1]], [rig.armL[2], rig.armL[3]])} />
          <polyline points={pts(shoulderR, [rig.armR[0], rig.armR[1]], [rig.armR[2], rig.armR[3]])} />
          <polyline points={pts([rig.hip[0] - 8, rig.hip[1]], [rig.legL[0], rig.legL[1]], [rig.legL[2], rig.legL[3]])} />
          <polyline points={pts([rig.hip[0] + 8, rig.hip[1]], [rig.legR[0], rig.legR[1]], [rig.legR[2], rig.legR[3]])} />
        </g>
        {rig.phone ? (
          <g style={{ filter: `drop-shadow(0 0 10px ${SS.colors.screenGlow}) drop-shadow(0 0 24px ${SS.colors.screenGlow})` }}>
            <rect x={126} y={194} width={20} height={38} rx={4} fill={SS.colors.screenBlue} stroke="#0B1A2A" strokeWidth={2} />
            <rect x={129} y={199} width={14} height={26} rx={2} fill="#BFE0FF" opacity={0.55} />
          </g>
        ) : null}
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  DayTitle — "اليوم N" مع وهج يتمدد ← يهدى                               */
/* ------------------------------------------------------------------ */

export const DayTitle: React.FC<{
  day: number | string;
  top?: number;
  size?: number;
  delay?: number;
  outAt?: number;
  label?: string;
  glow?: boolean;
}> = ({ day, top = SS.hud.titleTop, size = SS.hud.titleSize, delay = 0, outAt, label = "اليوم", glow = true }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SS.motion.enter);
  const out = outFade(frame, outAt);
  const settle = progress(frame, delay + 2, SS.motion.titleGlowDecay);
  const glowBlur = SS.hud.glowBlur * (1.9 - 0.9 * settle);

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        direction: "rtl",
        opacity: Math.min(p, out),
        translate: `0px ${(1 - p) * 22 - p * 0}px`,
        scale: 1.07 - 0.07 * p,
      }}
    >
      <div
        style={{
          fontFamily: SS.fonts.display,
          fontWeight: SS.weight.black,
          fontSize: size,
          lineHeight: SS.hud.titleLineHeight,
          color: SS.colors.text,
          whiteSpace: "nowrap",
          display: "flex",
          alignItems: "baseline",
          gap: Math.round(size * 0.16),
          textShadow: glow
            ? `0 0 ${glowBlur}px rgba(246,241,234,0.55), 0 0 ${glowBlur * 2.1}px rgba(246,241,234,0.26), 0 6px 22px rgba(0,0,0,0.7)`
            : "0 6px 22px rgba(0,0,0,0.7)",
        }}
      >
        <span>{label}</span>
        <span style={{ fontVariantNumeric: "tabular-nums" }}>{day}</span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  StatRow — 3 أعمدة إحصائيات (العمود الحرج أحمر)                     */
/* ------------------------------------------------------------------ */

const statCentersFor = (n: number): number[] => {
  const all = SS.hud.statCenters;
  if (n >= 3) return all.slice(0, 3);
  if (n === 2) return [270, 810];
  return [540];
};

export const StatRow: React.FC<{
  stats: SSStat[];
  prevStats?: SSStat[];
  delay?: number;
  outAt?: number;
  topLabel?: number;
  topValue?: number;
  countDuration?: number;
}> = ({
  stats,
  prevStats,
  delay = 6,
  outAt,
  topLabel = SS.hud.statLabelTop,
  topValue = SS.hud.statValueTop,
  countDuration = 24,
}) => {
  const frame = useCurrentFrame();
  const centers = statCentersFor(stats.length);
  const rowOut = outFade(frame, outAt);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {stats.slice(0, 3).map((stat, i) => {
        const start = delay + i * 3;
        const from = prevStats?.[i]?.value ?? 0;
        const valueAt = (f: number) =>
          Math.round(interpolate(f - start, [0, Math.max(1, countDuration)], [from, stat.value], { ...CLAMP, easing: EASE_OUT }));
        let sinceChange = 99;
        for (let k = 0; k < SS.motion.counterBump; k += 1) {
          if (valueAt(frame - k) !== valueAt(frame - k - 1)) {
            sinceChange = k;
            break;
          }
        }
        const bump = sinceChange < SS.motion.counterBump ? 1 + (SS.motion.counterBumpScale - 1) * (1 - sinceChange / SS.motion.counterBump) : 1;
        const p = progress(frame, start, SS.motion.enter);
        const shown = valueAt(frame);
        const tone = stat.critical ? SS.colors.rival : SS.colors.text;
        const glowColor = stat.critical ? "rgba(226,76,73,0.55)" : "rgba(246,241,234,0.38)";
        const cx = centers[i];

        return (
          <React.Fragment key={`${stat.label}-${i}`}>
            <div
              style={{
                position: "absolute",
                top: topLabel,
                left: cx,
                width: 340,
                marginLeft: -170,
                textAlign: "center",
                direction: "rtl",
                fontFamily: SS.fonts.display,
                fontWeight: SS.weight.semi,
                fontSize: SS.hud.statLabelSize,
                lineHeight: 1.2,
                color: tone,
                opacity: Math.min(p, rowOut),
                translate: `0px ${(1 - p) * 14}px`,
                textShadow: `0 0 18px ${glowColor}`,
              }}
            >
              {stat.label}
            </div>
            <div
              style={{
                position: "absolute",
                top: topValue,
                left: cx,
                width: 340,
                marginLeft: -170,
                textAlign: "center",
                fontFamily: SS.fonts.latin,
                fontWeight: SS.weight.bold,
                fontSize: SS.hud.statValueSize,
                lineHeight: 1.15,
                fontVariantNumeric: "tabular-nums",
                color: tone,
                opacity: Math.min(p, rowOut),
                scale: bump,
                textShadow: `0 0 ${stat.critical ? 20 : 16}px ${glowColor}, 0 4px 14px rgba(0,0,0,0.7)`,
              }}
            >
              {shown.toLocaleString("en-US")}
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  ChapterCard — كارت فصل أسود (2.1s = 63f)                           */
/* ------------------------------------------------------------------ */

export const ChapterCard: React.FC<{
  text: string;
  sub?: string;
  delay?: number;
  duration?: number;
  underline?: boolean;
}> = ({ text, sub, delay = 0, duration = SS.motion.chapter.total, underline = true }) => {
  const frame = useCurrentFrame();
  const { in: inF, out: outF, underline: ulF, hold } = SS.motion.chapter;
  const end = delay + Math.max(duration, inF + outF + hold);
  const pIn = progress(frame, delay, inF);
  const pOut = interpolate(frame, [end - outF, end], [1, 0], { ...CLAMP, easing: EASE_IN });
  const visible = frame >= delay && frame <= end ? Math.min(pIn, pOut) : 0;
  const ul = progress(frame, delay + inF + 2, ulF);
  const zoom = interpolate(frame - delay, [0, Math.max(1, duration)], [1, SS.chapter.driftScale], CLAMP);

  if (visible <= 0) return null;

  return (
    <AbsoluteFill style={{ backgroundColor: SS.chapter.bg, opacity: Math.min(1, visible * 1.15), zIndex: 60 }}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", scale: zoom }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", direction: "rtl", padding: "0 72px" }}>
          <div
            style={{
              fontFamily: SS.fonts.display,
              fontWeight: SS.weight.black,
              fontSize: SS.size.chapter,
              lineHeight: 1.25,
              color: SS.colors.text,
              textAlign: "center",
              opacity: pIn,
              translate: `0px ${(1 - pIn) * 26}px`,
              letterSpacing: "0.01em",
              textShadow: "0 0 30px rgba(246,241,234,0.22), 0 8px 28px rgba(0,0,0,0.8)",
            }}
          >
            {text}
          </div>
          {underline ? (
            <div
              style={{
                marginTop: SS.chapter.underlineGap,
                width: SS.chapter.underlineWidth,
                height: SS.chapter.underlineThickness,
                borderRadius: 999,
                backgroundColor: SS.colors.text,
                opacity: 0.85,
                scale: `${ul} 1`,
                transformOrigin: "center",
                boxShadow: "0 0 12px rgba(246,241,234,0.35)",
              }}
            />
          ) : null}
          {sub ? (
            <div
              style={{
                marginTop: 30,
                fontFamily: SS.fonts.text,
                fontWeight: SS.weight.strong,
                fontSize: SS.size.caption,
                color: SS.colors.textMuted,
                opacity: progress(frame, delay + inF + 8, 10),
              }}
            >
              {sub}
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  KineticLabel + TypewriterLabel — ليبل بكلمة أكسنت واحدة             */
/* ------------------------------------------------------------------ */

export type KineticLabelProps = {
  text: string;
  /** الكلمة/الجزء اللي يتلوّن بالأكسنت */
  accent?: string;
  accentColor?: string;
  top?: number;
  centerX?: number;
  delay?: number;
  outAt?: number;
  size?: number;
  weight?: number;
  color?: string;
  maxWidth?: number;
  glow?: boolean;
  outline?: boolean;
};

const splitLabel = (text: string, accent?: string): SSLabelPart[] => {
  if (!accent) return [{ text }];
  const idx = text.indexOf(accent);
  if (idx < 0) return [{ text }];
  const parts: SSLabelPart[] = [];
  if (idx > 0) parts.push({ text: text.slice(0, idx) });
  parts.push({ text: accent, accent: true });
  if (idx + accent.length < text.length) parts.push({ text: text.slice(idx + accent.length) });
  return parts;
};

const labelBase = ({
  top,
  centerX,
  size,
  weight,
  color,
  maxWidth,
  glow,
  outline,
  opacity,
  offsetY,
  scale,
}: Required<Pick<KineticLabelProps, "top" | "centerX" | "size" | "color" | "maxWidth">> & {
  weight: number;
  glow: boolean;
  outline: boolean;
  opacity: number;
  offsetY: number;
  scale: number;
}): CSSProperties => ({
  position: "absolute",
  top,
  left: centerX,
  width: maxWidth,
  marginLeft: -maxWidth / 2,
  textAlign: "center",
  direction: "rtl",
  fontFamily: SS.fonts.display,
  fontWeight: weight,
  fontSize: size,
  lineHeight: 1.35,
  color,
  whiteSpace: "pre-wrap",
  opacity,
  translate: `0px ${offsetY}px`,
  scale,
  ...(outline
    ? { WebkitTextStroke: SS.label.strokeWorld, paintOrder: "stroke fill" as const }
    : glow
      ? { textShadow: "0 0 20px rgba(246,241,234,0.38), 0 4px 14px rgba(0,0,0,0.85)" }
      : {}),
});

export const KineticLabel: React.FC<KineticLabelProps> = ({
  text,
  accent,
  accentColor = SS.colors.accent,
  top = 640,
  centerX = 540,
  delay = 0,
  outAt,
  size = SS.size.label,
  weight = SS.weight.semi,
  color = SS.colors.text,
  maxWidth = 900,
  glow = true,
  outline = false,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SS.motion.labelIn);
  const out = outFade(frame, outAt, SS.motion.labelOut);
  const parts = splitLabel(text, accent);

  return (
    <div style={labelBase({ top, centerX, size, weight, color, maxWidth, glow, outline, opacity: Math.min(p, out), offsetY: (1 - p) * 14, scale: 0.94 + 0.06 * p })}>
      {parts.map((part, i) => (
        <span key={i} style={part.accent ? { color: accentColor } : undefined}>
          {part.text}
        </span>
      ))}
    </div>
  );
};

export const TypewriterLabel: React.FC<KineticLabelProps & { charFrames?: number; cursor?: boolean }> = ({
  text,
  accent,
  accentColor = SS.colors.accent,
  top = 640,
  centerX = 540,
  delay = 0,
  outAt,
  size = SS.size.label,
  weight = SS.weight.semi,
  color = SS.colors.text,
  maxWidth = 900,
  glow = true,
  outline = false,
  charFrames = SS.motion.typewriterFramesPerChar,
  cursor = false,
}) => {
  const frame = useCurrentFrame();
  const out = outFade(frame, outAt, SS.motion.labelOut);
  const parts = splitLabel(text, accent);
  const totalChars = Array.from(text).length;
  const elapsed = frame - delay;
  const revealed = elapsed < 0 ? 0 : Math.min(totalChars, Math.floor(elapsed / Math.max(0.1, charFrames)) + 1);
  const typing = revealed > 0 && revealed < totalChars;
  const p = progress(frame, delay, SS.motion.labelIn);
  let used = 0;

  return (
    <div style={labelBase({ top, centerX, size, weight, color, maxWidth, glow, outline, opacity: Math.min(elapsed < 0 ? 0 : 1, out), offsetY: (1 - p) * 10, scale: 1 })}>
      {parts.map((part, i) => {
        const chars = Array.from(part.text);
        const remaining = Math.max(0, revealed - used);
        used += chars.length;
        if (remaining <= 0) return null;
        return (
          <span key={i} style={part.accent ? { color: accentColor } : undefined}>
            {chars.slice(0, Math.min(chars.length, remaining)).join("")}
          </span>
        );
      })}
      {cursor && typing ? <span style={{ color: accentColor, opacity: 0.85 }}>▍</span> : null}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  VersusCounter — "N ضد N" (ذهبي يمين · أحمر شمال)                    */
/* ------------------------------------------------------------------ */

export const VersusCounter: React.FC<{
  /** رقم الاستمرارية/البطل — ذهبي على اليمين */
  right: number;
  /** رقم الشك/الخصم — أحمر على الشمال */
  left: number;
  fromRight?: number;
  fromLeft?: number;
  delay?: number;
  duration?: number;
  top?: number;
  size?: number;
  pulseAt?: number[];
  outAt?: number;
  word?: string;
}> = ({
  right,
  left,
  fromRight,
  fromLeft,
  delay = 0,
  duration = 0,
  top = SS.world.headerTop,
  size = SS.size.versus,
  pulseAt = [],
  outAt,
  word = "ضد",
}) => {
  const frame = useCurrentFrame();
  const out = outFade(frame, outAt);
  const p = progress(frame, delay, SS.motion.enter);
  const startR = fromRight ?? right;
  const startL = fromLeft ?? left;
  const valueAt = (f: number, from: number, to: number) =>
    Math.round(duration > 0 ? interpolate(f - delay, [0, duration], [from, to], { ...CLAMP, easing: EASE_OUT }) : to);
  const shownR = valueAt(frame, startR, right);
  const shownL = valueAt(frame, startL, left);

  const recencyBump = (getVal: (f: number) => number) => {
    let b = 1;
    for (let k = 0; k < SS.motion.counterBump; k += 1) {
      if (getVal(frame - k) !== getVal(frame - k - 1)) {
        b = Math.max(b, 1 + (SS.motion.counterBumpScale - 1) * (1 - k / SS.motion.counterBump));
        break;
      }
    }
    return b;
  };

  let bumpR = recencyBump((f) => valueAt(f, startR, right));
  let bumpL = recencyBump((f) => valueAt(f, startL, left));
  // نبضات المعركة (كل 1.1s) + نبضة عند اكتمال العدّ
  pulseAt.forEach((at) => {
    const b = pulseBump(frame, at, SS.motion.pulseScale - 1, SS.motion.pulseDecay);
    bumpR = Math.max(bumpR, b);
    bumpL = Math.max(bumpL, b);
  });
  if (duration > 0) {
    const doneAt = delay + duration;
    const b = pulseBump(frame, doneAt, SS.motion.counterBumpScale - 1, SS.motion.counterBump);
    bumpL = Math.max(bumpL, b);
    bumpR = Math.max(bumpR, b);
  }

  const digitStyle: CSSProperties = {
    fontFamily: SS.fonts.latin,
    fontWeight: SS.weight.bold,
    fontSize: size,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    display: "inline-block",
  };

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: Math.min(p, out),
        translate: `0px ${(1 - p) * -14}px`,
        direction: "rtl",
      }}
    >
      <div style={{ display: "flex", flexDirection: "row", alignItems: "baseline", gap: SS.counter.gap }}>
        <span
          style={{
            ...digitStyle,
            color: SS.colors.accent,
            scale: bumpR,
            textShadow: `0 0 ${SS.counter.glowBlur}px ${SS.colors.accentGlow}, 0 4px 14px rgba(0,0,0,0.75)`,
          }}
        >
          {shownR.toLocaleString("en-US")}
        </span>
        <span
          style={{
            fontFamily: SS.fonts.display,
            fontWeight: SS.weight.bold,
            fontSize: Math.round(size * 0.56),
            color: SS.colors.text,
            lineHeight: 1,
            textShadow: "0 4px 14px rgba(0,0,0,0.8)",
            translate: "0px -6px",
          }}
        >
          {word}
        </span>
        <span
          style={{
            ...digitStyle,
            color: SS.colors.rival,
            scale: bumpL,
            textShadow: `0 0 ${SS.counter.glowBlur}px ${SS.colors.rivalGlow}, 0 4px 14px rgba(0,0,0,0.75)`,
          }}
        >
          {shownL.toLocaleString("en-US")}
        </span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  RainLayer + SnowLayer — الطقس                                      */
/* ------------------------------------------------------------------ */

const rnd = seeded(7);
const RAIN_DROPS = Array.from({ length: 120 }, () => ({
  x: rnd() * 1300 - 80,
  y: rnd() * 2160,
  len: 34 + rnd() * 44,
  speed: 0.82 + rnd() * 0.45,
  w: 2 + rnd() * 2.2,
  o: 0.3 + rnd() * 0.55,
}));

/** مطر مائل سريع (~1500px/s = 50px/frame عند 30fps) */
export const RainLayer: React.FC<{ count?: number; opacity?: number; speed?: number; delay?: number; outAt?: number }> = ({
  count = SS.weather.rainCount,
  opacity = SS.weather.rainOpacity,
  speed = SS.motion.rainSpeedFrame,
  delay = 0,
  outAt,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SS.motion.fadeScene);
  const out = outFade(frame, outAt);
  const W = SS.layout.width;
  const H = SS.layout.height;
  const tan = Math.tan((SS.weather.rainAngleDeg * Math.PI) / 180);
  const f = Math.max(0, frame - delay);

  return (
    <AbsoluteFill style={{ opacity: Math.min(p, out) * opacity, pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {RAIN_DROPS.slice(0, count).map((d, i) => {
          const y = ((d.y + f * speed * d.speed) % (H + 240)) - 120;
          const x = (((d.x + y * tan) % (W + 200)) + W + 200) % (W + 200) - 100;
          return (
            <line
              key={i}
              x1={x}
              y1={y}
              x2={x - d.len * Math.sin((SS.weather.rainAngleDeg * Math.PI) / 180)}
              y2={y + d.len}
              stroke={SS.colors.rain}
              strokeWidth={d.w}
              strokeLinecap="round"
              opacity={d.o}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

const rndSnow = seeded(31);
const SNOW_FLAKES = Array.from({ length: 110 }, () => ({
  x: rndSnow() * 1080,
  y: rndSnow() * 1980,
  r: SS.weather.snowMinR + rndSnow() * (SS.weather.snowMaxR - SS.weather.snowMinR),
  speed: 0.75 + rndSnow() * 0.6,
  sway: 10 + rndSnow() * 22,
  period: 50 + rndSnow() * 70,
  phase: rndSnow() * 200,
  o: 0.55 + rndSnow() * 0.45,
}));

/** تلج ناعم بطيء (90–180px/s = 3–6px/frame) */
export const SnowLayer: React.FC<{ count?: number; opacity?: number; speed?: number; delay?: number; outAt?: number; floor?: boolean }> = ({
  count = SS.weather.snowCount,
  opacity = SS.weather.snowOpacity,
  speed = (SS.motion.snowSpeedMin + SS.motion.snowSpeedMax) / 2,
  delay = 0,
  outAt,
  floor = true,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SS.motion.fadeScene);
  const out = outFade(frame, outAt);
  const W = SS.layout.width;
  const H = SS.layout.height;
  const f = Math.max(0, frame - delay);

  return (
    <AbsoluteFill style={{ opacity: Math.min(p, out) * opacity, pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {floor ? (
          <>
            <rect x={0} y={SS.stage.frameBottom - 34} width={W} height={34} rx={10} fill={SS.colors.snow} opacity={0.9} />
            <ellipse cx={W / 2} cy={SS.stage.frameBottom - 36} rx={W * 0.56} ry={26} fill={SS.colors.snow} opacity={0.22} />
          </>
        ) : null}
        {SNOW_FLAKES.slice(0, count).map((s, i) => {
          const rawY = (s.y + f * speed * s.speed) % (H + 40);
          const x = s.x + Math.sin((frame + s.phase) / s.period) * s.sway;
          return <circle key={i} cx={x} cy={rawY - 20} r={s.r} fill={SS.colors.snow} opacity={s.o} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  FinaleTitle — تايتل الخاتمة (سطرين كحد أقصى)                        */
/* ------------------------------------------------------------------ */

export const FinaleTitle: React.FC<{
  lines: Array<{ text: string; accent?: boolean }>;
  top?: number;
  delay?: number;
  size?: number;
  outline?: boolean;
  stagger?: number;
  outAt?: number;
  glow?: boolean;
  maxWidth?: number;
}> = ({
  lines,
  top = 160,
  delay = 0,
  size = SS.size.finale,
  outline = false,
  stagger = SS.motion.finaleStagger,
  outAt,
  glow = true,
  maxWidth = 940,
}) => {
  const frame = useCurrentFrame();
  const out = outFade(frame, outAt);

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        direction: "rtl",
        padding: "0 40px",
        opacity: out,
      }}
    >
      {lines.slice(0, 2).map((line, i) => {
        const p = progress(frame, delay + i * stagger, SS.motion.finaleReveal);
        return (
          <div
            key={i}
            style={{
              fontFamily: SS.fonts.display,
              fontWeight: SS.weight.black,
              fontSize: size,
              lineHeight: 1.24,
              textAlign: "center",
              maxWidth,
              color: line.accent ? SS.colors.accent : SS.colors.text,
              opacity: p,
              translate: `0px ${(1 - p) * 34}px`,
              scale: 0.95 + 0.05 * p,
              filter: `blur(${(1 - p) * 6}px)`,
              ...(outline
                ? {
                    WebkitTextStroke: `${Math.round(size * 0.14)}px ${SS.colors.rockLine}`,
                    paintOrder: "stroke fill" as const,
                    textShadow: line.accent
                      ? `0 0 34px ${SS.colors.accentGlow}, 0 8px 22px rgba(0,0,0,0.65)`
                      : "0 8px 22px rgba(0,0,0,0.65)",
                  }
                : glow
                  ? {
                      textShadow: line.accent
                        ? `0 0 34px ${SS.colors.accentGlow}, 0 0 70px rgba(242,162,29,0.22), 0 8px 26px rgba(0,0,0,0.8)`
                        : "0 0 30px rgba(246,241,234,0.4), 0 0 64px rgba(246,241,234,0.18), 0 8px 26px rgba(0,0,0,0.8)",
                    }
                  : {}),
            }}
          >
            {line.text}
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  ProgressLine — شريط تقدم فقط (ممنوع أي ووترمارك)                   */
/* ------------------------------------------------------------------ */

export const ProgressLine: React.FC<{ color?: string }> = ({ color = SS.colors.accent }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = Math.min(1, frame / Math.max(1, durationInFrames - 1));

  return (
    <div
      style={{
        position: "absolute",
        top: SS.layout.progressY,
        left: 0,
        right: 0,
        height: 3,
        backgroundColor: SS.colors.hairline,
      }}
    >
      <div
        style={{
          width: `${p * 100}%`,
          height: "100%",
          backgroundColor: color,
          boxShadow: `0 0 12px ${color}`,
        }}
      />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  ChannelLogo — لوجو القناة في الخاتمة (الاستثناء الوحيد)             */
/* ------------------------------------------------------------------ */

export const ChannelLogo: React.FC<{ size?: number; delay?: number; top?: number; tagline?: ReactNode }> = ({
  size = SS.layout.logoSize,
  delay = 4,
  top = SS.layout.logoTop,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, 14);
  const settle = interpolate(frame, [delay, delay + 150], [1, 1.035], CLAMP);

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: Math.min(1, p * 1.5),
        scale: (0.82 + 0.18 * p) * settle,
        filter: `blur(${(1 - p) * 10}px)`,
      }}
    >
      <div style={{ position: "relative", width: size, height: size }}>
        <div
          style={{
            position: "absolute",
            inset: -Math.round(size * 0.16),
            borderRadius: 999,
            background: "radial-gradient(50% 50% at 50% 50%, rgba(242,162,29,0.30), transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: -10,
            borderRadius: 999,
            border: `3px solid ${SS.colors.text}`,
            boxShadow: `0 0 0 1.5px ${SS.colors.accent}, 0 26px 60px -18px rgba(0,0,0,0.85)`,
          }}
        />
        <Img
          src={staticFile("logo.png")}
          style={{ width: size, height: size, borderRadius: 999, objectFit: "cover", display: "block" }}
        />
      </div>
    </div>
  );
};
