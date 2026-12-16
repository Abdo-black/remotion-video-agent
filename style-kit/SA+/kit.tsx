/**
 * SA+ — kit.tsx
 *
 * "الاستوديو الداكن": خلفية سلايت + كونستليشن + برتقالي واحد + كروت إثبات كريمية
 * + كولآوت + سكة فصول + ماسكوت. مخصوص للشورتس 1080×1920.
 *
 * مستقل: بيحتاج بس react + remotion + ./tokens.
 *
 * الاستخدام:
 *   import { SceneShell, KeywordTitle, ProofCard, Callout, CompareSplit } from "./saplus/kit";
 */

import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SA, type CompareSide, type HeroLine, type PillPart } from "./tokens";

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0 → 1 خلال `duration` فريم بعد `delay` */
const progress = (frame: number, delay = 0, duration: number = SA.motion.enter) =>
  interpolate(frame - delay, [0, duration], [0, 1], { ...CLAMP, easing: EASE_OUT });

/** حركة تنفّس خفيفة — عشان مفيش عنصر ساكن 100% */
const drift = (frame: number, amp: number = SA.motion.driftAmp, period: number = SA.motion.driftPeriod, phase: number = 0) =>
  Math.sin(((frame + phase) / period) * Math.PI * 2) * amp;

/* ------------------------------------------------------------------ */
/*  Constellation — عقد وخطوط ثابتة (deterministic)                    */
/* ------------------------------------------------------------------ */

const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
const rnd = seeded(19);
const NODES = Array.from({ length: 18 }, () => ({
  x: 40 + rnd() * 1000,
  y: 120 + rnd() * 1680,
  r: 1.4 + rnd() * 1.8,
  hot: rnd() > 0.78,
}));
const EDGES = NODES.map((_, i) => [i, (i * 5 + 3) % NODES.length] as const).filter(([a, b]) => a !== b);

const Constellation: React.FC<{ frame: number }> = ({ frame }) => {
  const dx = drift(frame, 10, 900);
  const dy = drift(frame, 14, 1100, 120);
  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", translate: `${dx}px ${dy}px` }}
      aria-hidden
    >
      {EDGES.map(([a, b], i) => (
        <line
          key={`e${i}`}
          x1={NODES[a].x}
          y1={NODES[a].y}
          x2={NODES[b].x}
          y2={NODES[b].y}
          stroke={SA.colors.constellation}
          strokeWidth={1}
        />
      ))}
      {NODES.map((n, i) => (
        <circle
          key={`n${i}`}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill={n.hot ? SA.colors.constellationHot : SA.colors.constellation}
        />
      ))}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  SceneBG — خلفية الاستوديو                                          */
/* ------------------------------------------------------------------ */

const GRAIN_URI =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/></filter><rect width='160' height='160' filter='url(%23n)' opacity='0.55'/></svg>\")";

export const SceneBG: React.FC<{ warm?: boolean }> = ({ warm = true }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: SA.gradients.bg, overflow: "hidden" }}>
      {warm ? <AbsoluteFill style={{ background: SA.gradients.bgWarm }} /> : null}
      <Constellation frame={frame} />
      {/* Vignette — خفيف عشان السلايت يفضل باين */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(120% 90% at 50% 45%, transparent 42%, rgba(8,10,14,0.38) 100%)",
        }}
      />
      {/* Grain ثابت */}
      <AbsoluteFill
        style={{
          backgroundImage: GRAIN_URI,
          opacity: SA.grain,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  ChannelLogo — لوجو القناة في الخاتمة                                */
/*  الاستثناء الوحيد لقاعدة 13: لوجو المستخدم public/logo.png           */
/* ------------------------------------------------------------------ */

export const ChannelLogo: React.FC<{ size?: number; delay?: number; top?: number }> = ({
  size = 380,
  delay = 4,
  top = 410,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, 14);
  /* kenBurns خفيف — ممنوع لوجو ساكن 100% */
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
        {/* هالة برتقالية */}
        <div
          style={{
            position: "absolute",
            inset: -Math.round(size * 0.14),
            borderRadius: 999,
            background: "radial-gradient(50% 50% at 50% 50%, rgba(240,122,42,0.30), transparent 70%)",
          }}
        />
        {/* حلقة كريمية + حد برتقالي رفيع */}
        <div
          style={{
            position: "absolute",
            inset: -10,
            borderRadius: 999,
            border: `3px solid ${SA.colors.card}`,
            boxShadow: `0 0 0 1.5px ${SA.colors.accent}, 0 26px 60px -18px rgba(4,6,10,0.85)`,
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

/* ------------------------------------------------------------------ */
/*  ProgressLine — شريط تقدم سفلي فقط (ممنوع الووترمارك)               */
/* ------------------------------------------------------------------ */

export const ProgressLine: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = Math.min(1, frame / Math.max(1, durationInFrames - 1));

  return (
    <>
      {/* قاعدة العميل: ممنوع أي ووترمارك براندنج أسفل الفيديو — شريط التقدم فقط (AGENTS 13) */}
      <div
        style={{
          position: "absolute",
          bottom: SA.layout.height - SA.layout.progressY,
          left: 0,
          right: 0,
          height: 2,
          backgroundColor: SA.colors.hairline,
        }}
      >
        <div
          style={{
            width: `${p * 100}%`,
            height: "100%",
            backgroundColor: SA.colors.accent,
            boxShadow: `0 0 12px ${SA.colors.accent}`,
          }}
        />
      </div>
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  ChapterRail — سكة فصول علوية                                       */
/* ------------------------------------------------------------------ */

export const ChapterRail: React.FC<{ step: number; total?: number; delay?: number }> = ({
  step,
  total = SA.rail.count,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SA.motion.cardRise);

  return (
    <div
      style={{
        position: "absolute",
        top: SA.layout.railY,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "row-reverse",
        justifyContent: "center",
        alignItems: "center",
        gap: SA.rail.gap,
        opacity: p,
      }}
    >
      {Array.from({ length: total }).map((_, i) => {
        const n = i + 1;
        const done = n < step;
        const current = n === step;
        return (
          <div
            key={n}
            style={{
              width: current ? SA.rail.activeWidth : SA.rail.width,
              height: SA.rail.height,
              borderRadius: 999,
              backgroundColor: done || current ? SA.colors.accent : "rgba(244,242,237,0.18)",
              opacity: done ? 0.6 : 1,
              transition: "none",
            }}
          />
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  TopPill — بيل أبيض علوي                                            */
/* ------------------------------------------------------------------ */

export const TopPill: React.FC<{ children: ReactNode; delay?: number; accent?: boolean }> = ({
  children,
  delay = 0,
  accent = false,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SA.motion.pillDrop);

  return (
    <div
      style={{
        position: "absolute",
        top: SA.layout.pillY,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: p,
        translate: `0px ${(1 - p) * -16}px`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          height: SA.pill.height,
          padding: SA.pill.pad,
          borderRadius: SA.pill.radius,
          backgroundColor: accent ? SA.colors.accent : SA.colors.card,
          color: accent ? SA.colors.onAccent : SA.colors.cardText,
          fontFamily: SA.fonts.text,
          fontSize: SA.size.pill,
          fontWeight: SA.weight.strong,
          boxShadow: "0 10px 26px -10px rgba(4,6,10,0.55)",
          direction: "rtl",
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  KeywordTitle — عنوان بكلمة برتقالية + أندرلاين مرسوم                */
/* ------------------------------------------------------------------ */

const Underline: React.FC<{ delay: number; size: number }> = ({ delay, size }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SA.motion.underline);
  return (
    <span
      aria-hidden
      style={{
        position: "absolute",
        right: 0,
        /* ERR-044: الأندرلاين لازم ينزل تحت ذيول الحروف العربية (≈0.20em) */
        bottom: -Math.round(size * 0.2),
        width: "100%",
        height: 4,
        borderRadius: 999,
        backgroundColor: SA.colors.accent,
        boxShadow: `0 0 10px ${SA.colors.accent}`,
        scale: `${p} 1`,
        transformOrigin: "right center",
      }}
    />
  );
};

export const KeywordTitle: React.FC<{
  lines: HeroLine[];
  top?: number;
  delay?: number;
  size?: number;
  align?: "center" | "right";
  underline?: boolean;
  maxWidth?: number;
}> = ({
  lines,
  top = SA.layout.titleTop,
  delay = 0,
  size = SA.size.title,
  align = "center",
  underline = true,
  maxWidth = 900,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-end",
        paddingLeft: SA.layout.sides,
        paddingRight: SA.layout.sides,
        direction: "rtl",
      }}
    >
      {lines.map((line, i) => {
        const p = progress(frame, delay + i * SA.motion.stagger, SA.motion.enter);
        const isLatin = Boolean(line.latin);
        const lineSize = i === 0 ? size : Math.round(size * 0.72);
        return (
          <div
            key={i}
            style={{
              position: "relative",
              fontFamily: isLatin ? SA.fonts.latin : SA.fonts.display,
              fontSize: lineSize,
              fontWeight: isLatin ? SA.weight.bold : SA.weight.black,
              lineHeight: 1.1,
              color: line.accent ? SA.colors.accent : SA.colors.text,
              textAlign: align,
              maxWidth,
              /* ERR-030/044: مسافة خط الأساس = 1.52×حجم السطر التاني — كفاية لذيول Cairo */
              marginTop: i === 0 ? 0 : Math.round(lineSize * 0.42),
              opacity: p,
              translate: `0px ${(1 - p) * 26}px`,
              filter: `blur(${(1 - p) * 6}px)`,
            }}
          >
            <span style={{ position: "relative", display: "inline-block" }}>
              {line.text}
              {line.accent && underline ? (
                <Underline delay={delay + 8 + i * SA.motion.stagger} size={lineSize} />
              ) : null}
            </span>
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  ProofCard — كارت إثبات كريمي                                       */
/* ------------------------------------------------------------------ */

export const ProofCard: React.FC<{
  children: ReactNode;
  delay?: number;
  tilt?: number;
  width?: number;
  height?: number;
  top?: number;
  pad?: number;
  kenBurns?: boolean;
  style?: CSSProperties;
}> = ({
  children,
  delay = 0,
  tilt = 0,
  width = SA.card.width,
  height,
  top = SA.layout.contentTop,
  pad = SA.card.pad,
  kenBurns = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SA.motion.cardRise);
  const zoom = kenBurns
    ? interpolate(frame, [0, 240], [SA.motion.proofPush.from, SA.motion.proofPush.to], {
        ...CLAMP,
        easing: (t: number) => t,
      })
    : 1;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        perspective: 1400,
      }}
    >
      <div
        style={{
          width,
          height,
          padding: pad,
          borderRadius: SA.card.radius,
          backgroundColor: SA.colors.card,
          border: SA.card.border,
          boxShadow: SA.colors.shadowCard,
          rotate: `${tilt}deg`,
          scale: 0.96 + 0.04 * p,
          opacity: p,
          translate: `0px ${(1 - p) * 24}px`,
          overflow: "hidden",
          boxSizing: "border-box",
          ...style,
        }}
      >
        <div style={{ width: "100%", height: "100%", scale: zoom, overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Callout — كولآوت توضيحي فوق الكارت                                  */
/* ------------------------------------------------------------------ */

export const Callout: React.FC<{
  label: string;
  children: ReactNode;
  top: number;
  left?: number;
  right?: number;
  width?: number;
  delay?: number;
  pointer?: "down" | "up" | "none";
  rotate?: number;
}> = ({ label, children, top, left, right, width = 460, delay = 6, pointer = "down", rotate = SA.callout.rotate }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SA.motion.calloutPop);

  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        right,
        width,
        opacity: p,
        scale: 0.94 + 0.06 * p,
        rotate: `${rotate + (1 - p) * -2}deg`,
        translate: `0px ${(1 - p) * 14}px`,
        zIndex: 4,
      }}
    >
      <div
        style={{
          position: "relative",
          background: SA.colors.card,
          border: SA.callout.border,
          borderRadius: SA.callout.radius,
          padding: SA.callout.pad,
          boxShadow: SA.colors.shadowCard,
          direction: "rtl",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: -14,
            right: 16,
            background: SA.colors.accent,
            color: SA.colors.onAccent,
            fontFamily: SA.fonts.text,
            fontSize: SA.size.chip,
            fontWeight: SA.weight.semi,
            padding: "4px 14px",
            borderRadius: 8,
            lineHeight: 1.3,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
        <div
          style={{
            fontFamily: SA.fonts.text,
            fontSize: 30,
            fontWeight: SA.weight.body,
            lineHeight: 1.5,
            color: SA.colors.cardText,
            paddingTop: 8,
          }}
        >
          {children}
        </div>
        {pointer !== "none" ? (
          <div
            style={{
              position: "absolute",
              [pointer === "down" ? "bottom" : "top"]: -SA.callout.pointer,
              right: 44,
              width: 2,
              height: SA.callout.pointer,
              backgroundColor: "rgba(240,122,42,0.7)",
            }}
          />
        ) : null}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  CompareSplit — بانلين مقارنة                                       */
/* ------------------------------------------------------------------ */

const ComparePanel: React.FC<{ side: CompareSide; delay: number; index: number }> = ({ side, delay, index }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay + index * SA.motion.stagger, SA.motion.cardRise);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: p }}>
      <div
        style={{
          height: 48,
          padding: "0 24px",
          display: "inline-flex",
          alignItems: "center",
          borderRadius: 999,
          backgroundColor: side.active ? SA.colors.accent : "rgba(244,242,237,0.08)",
          border: side.active ? "none" : `1px solid ${SA.colors.hairline}`,
          color: side.active ? SA.colors.onAccent : SA.colors.textMuted,
          fontFamily: SA.fonts.text,
          fontSize: 26,
          fontWeight: SA.weight.semi,
          whiteSpace: "nowrap",
        }}
      >
        {side.label}
      </div>
      <div
        style={{
          width: SA.compare.panelWidth,
          height: SA.compare.panelHeight,
          borderRadius: SA.compare.radius,
          backgroundColor: side.active ? "rgba(240,122,42,0.08)" : "rgba(244,242,237,0.05)",
          border: side.active ? `2px solid ${SA.colors.accent}` : `1px solid ${SA.colors.hairline}`,
          boxShadow: side.active ? `0 0 40px rgba(240,122,42,0.16)` : "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 26,
          boxSizing: "border-box",
          overflow: "hidden",
          translate: `0px ${(1 - p) * 24}px`,
        }}
      >
        {side.children}
      </div>
    </div>
  );
};

export const CompareSplit: React.FC<{
  right: CompareSide;
  left: CompareSide;
  top?: number;
  delay?: number;
}> = ({ right, left, top = 640, delay = 0 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      right: 0,
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "flex-start",
      gap: SA.compare.gap,
      direction: "rtl",
    }}
  >
    <ComparePanel side={right} delay={delay} index={0} />
    <ComparePanel side={left} delay={delay} index={1} />
  </div>
);

/* ------------------------------------------------------------------ */
/*  IconTile / NumberChip                                              */
/* ------------------------------------------------------------------ */

export const IconTile: React.FC<{
  children: ReactNode;
  variant?: "solid" | "ghost";
  size?: number;
  delay?: number;
}> = ({ children, variant = "solid", size = SA.icon.size, delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SA.motion.iconPop);
  const solid = variant === "solid";

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: SA.icon.radius,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: solid ? SA.colors.accent : "rgba(244,242,237,0.06)",
        border: solid ? "none" : `1px solid ${SA.colors.hairline}`,
        color: solid ? SA.colors.onAccent : SA.colors.text,
        fontSize: SA.icon.glyph,
        opacity: p,
        scale: 0.86 + 0.14 * p,
        boxShadow: solid ? "0 12px 28px -12px rgba(240,122,42,0.55)" : "none",
      }}
    >
      {children}
    </div>
  );
};

export const NumberChip: React.FC<{ value: string | number; size?: number; delay?: number }> = ({
  value,
  size = 96,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SA.motion.iconPop);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 20,
        border: `2px solid ${SA.colors.accent}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: SA.colors.accent,
        fontFamily: SA.fonts.latin,
        fontSize: Math.round(size * 0.62),
        fontWeight: SA.weight.black,
        fontVariantNumeric: "tabular-nums",
        opacity: p,
        scale: 0.9 + 0.1 * p,
      }}
    >
      {value}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  MascotOrb — ماسكوت SA+                                             */
/* ------------------------------------------------------------------ */

export const MascotOrb: React.FC<{ size?: number; delay?: number; float?: boolean }> = ({
  size = 360,
  delay = 0,
  float = true,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SA.motion.cardRise);
  const fy = float ? drift(frame, SA.motion.floatAmp, SA.motion.floatPeriod) : 0;
  const body = size * 0.62;
  const ring = body * 0.42;

  return (
    <div
      style={{
        width: size,
        height: size * 1.04,
        position: "relative",
        opacity: p,
        scale: 0.94 + 0.06 * p,
        translate: `0px ${fy}px`,
      }}
    >
      {/* ظل */}
      <div
        style={{
          position: "absolute",
          bottom: 2,
          left: "18%",
          right: "18%",
          height: size * 0.06,
          borderRadius: "50%",
          background: "rgba(0,0,0,0.45)",
          filter: "blur(10px)",
        }}
      />
      {/* القاعدة */}
      <div
        style={{
          position: "absolute",
          bottom: size * 0.04,
          left: "50%",
          width: size * 0.34,
          height: size * 0.22,
          translate: "-50% 0px",
          background: "linear-gradient(180deg, #FFA45E 0%, #F07A2A 55%, #C25A12 100%)",
          clipPath: "polygon(24% 0%, 76% 0%, 100% 100%, 0% 100%)",
          borderRadius: 8,
        }}
      />
      {/* الرقبة */}
      <div
        style={{
          position: "absolute",
          bottom: size * 0.24,
          left: "50%",
          width: size * 0.2,
          height: size * 0.09,
          translate: "-50% 0px",
          background: "linear-gradient(180deg, #F1EFE7, #D8D4C8)",
          borderRadius: 6,
        }}
      />
      {/* الجسم */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          width: body,
          height: body,
          translate: "-50% 0px",
          borderRadius: "50%",
          background: "radial-gradient(circle at 34% 28%, #FFFFFF 0%, #F1EFE7 46%, #D6D2C6 100%)",
          boxShadow: "inset -18px -22px 40px rgba(0,0,0,0.16), 0 24px 50px -18px rgba(0,0,0,0.6)",
        }}
      />
      {/* الحلقة */}
      <div
        style={{
          position: "absolute",
          top: body * 0.29,
          left: "50%",
          width: ring,
          height: ring,
          translate: "-50% 0px",
          borderRadius: "50%",
          border: `${Math.max(10, size * 0.045)}px solid ${SA.colors.accent}`,
          boxShadow: "inset 0 6px 14px rgba(0,0,0,0.35), 0 0 30px rgba(240,122,42,0.35)",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  StudioDesk — مشهد المكتب                                          */
/* ------------------------------------------------------------------ */

export const StudioDesk: React.FC<{ delay?: number; width?: number; height?: number }> = ({
  delay = 0,
  width = SA.card.width,
  height = 520,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SA.motion.cardRise);
  const glow = 0.22 + 0.05 * Math.sin(frame / 40);

  return (
    <div
      style={{
        position: "absolute",
        top: SA.layout.contentTop,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: p,
        translate: `0px ${(1 - p) * 26}px`,
      }}
    >
      <div
        style={{
          width,
          height,
          borderRadius: SA.card.radius,
          border: `1px solid ${SA.colors.hairline}`,
          background: "#171C27",
          overflow: "hidden",
          boxShadow: SA.colors.shadowCard,
        }}
      >
        <svg viewBox="0 0 908 520" width="100%" height="100%" aria-hidden>
          {/* أرضية */}
          <rect x="0" y="430" width="908" height="90" fill="#12161F" />
          {/* رفوف */}
          <rect x="70" y="120" width="270" height="6" rx="3" fill="rgba(244,242,237,0.14)" />
          <rect x="600" y="170" width="240" height="6" rx="3" fill="rgba(244,242,237,0.14)" />
          {/* كتب */}
          <rect x="84" y="86" width="14" height="34" rx="2" fill="rgba(240,122,42,0.55)" />
          <rect x="102" y="94" width="12" height="26" rx="2" fill="rgba(244,242,237,0.22)" />
          <rect x="118" y="80" width="16" height="40" rx="2" fill="rgba(244,242,237,0.32)" />
          <rect x="138" y="98" width="11" height="22" rx="2" fill="rgba(240,122,42,0.35)" />
          <rect x="210" y="92" width="14" height="28" rx="2" fill="rgba(244,242,237,0.2)" />
          <rect x="228" y="84" width="12" height="36" rx="2" fill="rgba(240,122,42,0.45)" />
          <rect x="620" y="146" width="12" height="24" rx="2" fill="rgba(244,242,237,0.25)" />
          <rect x="636" y="138" width="10" height="32" rx="2" fill="rgba(240,122,42,0.4)" />
          {/* لمبة */}
          <circle cx="742" cy="196" r="92" fill="url(#lampGlow)" opacity={glow} />
          <polygon points="712,120 772,120 790,164 694,164" fill="#F6C9A8" />
          <rect x="738" y="164" width="8" height="52" fill="rgba(244,242,237,0.3)" />
          <rect x="722" y="216" width="40" height="5" rx="2" fill="rgba(244,242,237,0.25)" />
          {/* نبات */}
          <path d="M846 214 q-22 -34 4 -52 q16 26 4 52" fill="rgba(244,242,237,0.2)" />
          <path d="M852 214 q22 -26 42 -30 q-8 28 -36 38" fill="rgba(244,242,237,0.14)" />
          <path d="M836 214 q-24 -18 -30 -40 q24 6 36 34" fill="rgba(244,242,237,0.16)" />
          <rect x="832" y="214" width="34" height="30" rx="4" fill="#8A5A3A" />
          {/* مونيتور */}
          <rect x="640" y="250" width="210" height="132" rx="12" fill="#0E1219" stroke="rgba(244,242,237,0.18)" strokeWidth="2" />
          <rect x="652" y="262" width="186" height="108" rx="8" fill="#0A0D13" />
          <rect x="728" y="382" width="34" height="10" fill="rgba(244,242,237,0.16)" />
          <rect x="712" y="392" width="66" height="6" rx="3" fill="rgba(244,242,237,0.16)" />
          {/* مكتب */}
          <rect x="48" y="398" width="812" height="14" rx="6" fill="#3A2A22" />
          <rect x="80" y="412" width="14" height="80" fill="#2A1E18" />
          <rect x="820" y="412" width="14" height="80" fill="#2A1E18" />
          {/* كرسي */}
          <rect x="196" y="330" width="56" height="12" rx="6" fill="#2A2F3A" />
          <rect x="218" y="342" width="12" height="70" fill="#2A2F3A" />
          <rect x="190" y="412" width="70" height="8" rx="4" fill="#2A2F3A" />
          {/* ستيك فيجر */}
          <circle cx="300" cy="262" r="24" fill="#F1EFE7" />
          <path d="M278 250 q22 -26 46 -2 q-24 -8 -46 2" fill={SA.colors.accent} />
          <path d="M322 254 q18 2 22 8 q-14 4 -22 -2" fill={SA.colors.accent} />
          <path d="M300 286 L300 350" stroke="#F1EFE7" strokeWidth="7" strokeLinecap="round" />
          <path d="M300 300 L356 330" stroke="#F1EFE7" strokeWidth="7" strokeLinecap="round" />
          <path d="M300 300 L246 334" stroke="#F1EFE7" strokeWidth="7" strokeLinecap="round" />
          <path d="M300 350 L272 420" stroke="#F1EFE7" strokeWidth="7" strokeLinecap="round" />
          <path d="M300 350 L334 418" stroke="#F1EFE7" strokeWidth="7" strokeLinecap="round" />
          <path d="M262 356 q40 18 80 -2" stroke={SA.colors.accent} strokeWidth="6" strokeLinecap="round" fill="none" />
          {/* لابتوب */}
          <polygon points="352,322 452,308 468,368 366,382" fill="#F7F6F0" stroke="rgba(27,30,37,0.2)" strokeWidth="2" />
          <polygon points="366,382 468,368 480,382 380,396" fill="#D9D5C9" />
          {/* أيقونة تشغيل */}
          <rect x="110" y="240" width="74" height="54" rx="10" fill="none" stroke="rgba(244,242,237,0.25)" strokeWidth="2" />
          <polygon points="138,256 162,267 138,278" fill={SA.colors.accent} />
          {/* ساعة */}
          <circle cx="516" cy="210" r="18" fill="none" stroke="rgba(244,242,237,0.25)" strokeWidth="2" />
          <path d="M516 200 L516 212 L524 216" stroke="rgba(244,242,237,0.4)" strokeWidth="2" fill="none" />
          <defs>
            <radialGradient id="lampGlow">
              <stop offset="0%" stopColor="#FFA45E" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#FFA45E" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FFA45E" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  CaptionPill — كبشن سفلي (اختياري)                                  */
/* ------------------------------------------------------------------ */

export const CaptionPill: React.FC<{ parts: PillPart[]; delay?: number }> = ({ parts, delay = 8 }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SA.motion.pillDrop);

  return (
    <div
      style={{
        position: "absolute",
        top: SA.layout.captionTop,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        paddingLeft: 60,
        paddingRight: 60,
        opacity: p,
        translate: `0px ${(1 - p) * 16}px`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row-reverse",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          direction: "rtl",
          maxWidth: SA.caption.maxWidth,
          minHeight: SA.caption.minHeight,
          padding: "10px 28px",
          borderRadius: SA.caption.radius,
          background: SA.caption.bg,
          border: SA.caption.border,
          backdropFilter: "blur(8px)",
        }}
      >
        {parts.map((part, i) =>
          part.chip ? (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "4px 18px",
                borderRadius: 999,
                backgroundColor: SA.colors.accent,
                color: SA.colors.onAccent,
                fontFamily: SA.fonts.text,
                fontSize: 38,
                fontWeight: SA.weight.semi,
                lineHeight: 1.2,
                whiteSpace: "nowrap",
              }}
            >
              {part.text}
            </span>
          ) : (
            <span
              key={i}
              style={{
                fontFamily: SA.fonts.text,
                fontSize: 38,
                fontWeight: SA.weight.body,
                lineHeight: 1.3,
                color: SA.colors.text,
                textAlign: "center",
              }}
            >
              {part.text}
            </span>
          ),
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  GhostChapter — كارت فصل بصدى ضبابي                                  */
/* ------------------------------------------------------------------ */

export const GhostChapter: React.FC<{
  prefix: string;
  title: string;
  delay?: number;
  accentTitle?: boolean;
}> = ({ prefix, title, delay = 0, accentTitle = false }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SA.motion.chapterEcho);
  const echo = 1 - progress(frame, delay, SA.motion.chapterEcho);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", direction: "rtl" }}>
      <div style={{ position: "relative", textAlign: "center", paddingLeft: 80, paddingRight: 80 }}>
        {/* صدى */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            filter: "blur(12px)",
            opacity: 0.3 * echo,
            translate: `0px ${echo * -10}px`,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: SA.fonts.display,
              fontSize: SA.size.display,
              fontWeight: SA.weight.black,
              color: SA.colors.text,
              whiteSpace: "nowrap",
            }}
          >
            {title}
          </div>
        </div>
        {/* الأصل */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            gap: 16,
            opacity: p,
            translate: `0px ${(1 - p) * 18}px`,
            filter: `blur(${(1 - p) * 8}px)`,
          }}
        >
          <span
            style={{
              fontFamily: SA.fonts.text,
              fontSize: SA.size.body,
              fontWeight: SA.weight.strong,
              color: SA.colors.accent,
              whiteSpace: "nowrap",
            }}
          >
            {prefix}
          </span>
          <span
            style={{
              fontFamily: SA.fonts.display,
              fontSize: SA.size.display,
              fontWeight: SA.weight.black,
              color: accentTitle ? SA.colors.accent : SA.colors.text,
              whiteSpace: "nowrap",
            }}
          >
            {title}
          </span>
        </div>
        <div
          style={{
            marginTop: 28,
            height: 3,
            width: 160 * p,
            borderRadius: 999,
            backgroundColor: SA.colors.accent,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  SceneShell — غلاف المشهد                                           */
/* ------------------------------------------------------------------ */

export const SceneShell: React.FC<{
  children: ReactNode;
  railStep?: number;
  railTotal?: number;
  pill?: ReactNode;
  caption?: PillPart[];
  progressBar?: boolean;
}> = ({ children, railStep, railTotal = SA.rail.count, pill, caption, progressBar = true }) => (
  <AbsoluteFill style={{ background: SA.colors.bg, overflow: "hidden" }}>
    <SceneBG />
    {/* 🚫 ممنوع أي ووترمارك براندنج على الشاشة — AGENTS.md قاعدة 13 */}
    {/* TopPill وChapterRail بدائل — بنعرض واحد بس */}
    {railStep && !pill ? <ChapterRail step={railStep} total={railTotal} /> : null}
    {pill}
    {children}
    {caption ? <CaptionPill parts={caption} /> : null}
    {progressBar ? <ProgressLine /> : null}
  </AbsoluteFill>
);
