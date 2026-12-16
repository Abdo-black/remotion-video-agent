/**
 * ZXZX — kit.tsx
 *
 * نفس عناصر ZZZZVVVV (SceneBG · StepRail · BottomPill · ProofCard · Hero · TopTitle)
 * بس بألوان براند Stickory Lab. مستقل تمامًا: بيحتاج بس react + remotion + ./tokens.
 *
 * الاستخدام:
 *   import { SceneBG, StepRail, BottomPill, ProofCard, Hero } from "./zxzx/kit";
 */

import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Z, type HeroLine, type PillPart } from "./tokens";

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0 → 1 خلال `duration` فريم بعد `delay` */
const progress = (frame: number, delay = 0, duration: number = Z.motion.enter) =>
  interpolate(frame - delay, [0, duration], [0, 1], { ...clamp, easing: EASE_OUT });

/** حركة تنفّس خفيفة — عشان مفيش عنصر ساكن 100% */
const drift = (frame: number, amp = Z.motion.driftAmp, period = Z.motion.driftPeriod, phase = 0) =>
  Math.sin(((frame + phase) / period) * Math.PI * 2) * amp;

/* ------------------------------------------------------------------ */
/*  الخلفية — كحلي متدرّج + هالة تيل + هاتش قطري (زي فريمات البراند)    */
/* ------------------------------------------------------------------ */

export const SceneBG: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(${Z.colors.gradient})`,
      overflow: "hidden",
    }}
  >
    {/* هاتش قطري خفيف جدًا */}
    <AbsoluteFill
      style={{
        backgroundImage: `repeating-linear-gradient(115deg, ${Z.colors.hatch} 0px, ${Z.colors.hatch} 1px, transparent 1px, transparent 26px)`,
      }}
    />
    {/* هالة تيل */}
    <AbsoluteFill style={{ background: Z.colors.glow }} />
  </AbsoluteFill>
);

/* ------------------------------------------------------------------ */
/*  تاج البراند — ● STICKORY LAB                                      */
/* ------------------------------------------------------------------ */

export const BrandTag: React.FC<{ label?: string; delay?: number }> = ({
  label = "STICKORY LAB",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, Z.motion.cardPop);

  return (
    <div
      style={{
        position: "absolute",
        top: Z.layout.tagTop,
        left: 0,
        right: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        opacity: p * 0.9,
      }}
    >
      <div
        style={{
          width: Z.tag.dot,
          height: Z.tag.dot,
          borderRadius: 999,
          backgroundColor: Z.colors.accent,
        }}
      />
      <span
        style={{
          fontFamily: Z.fonts.latin,
          fontSize: Z.size.label,
          fontWeight: Z.weight.label,
          letterSpacing: `${Z.tag.tracking}em`,
          color: Z.colors.muted,
          direction: "ltr",
        }}
      >
        {label}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  سكة الخطوات — تيل                                                 */
/* ------------------------------------------------------------------ */

export const StepRail: React.FC<{ step: number; delay?: number }> = ({ step, delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, Z.motion.cardPop);

  return (
    <div
      style={{
        position: "absolute",
        top: Z.layout.railTop,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "row-reverse",
        justifyContent: "center",
        alignItems: "center",
        gap: Z.rail.gap,
        opacity: p,
        translate: `0px ${(1 - p) * -10}px`,
      }}
    >
      {Array.from({ length: Z.rail.total }).map((_, i) => {
        const n = i + 1;
        const done = n < step;
        const current = n === step;
        const check = progress(frame, delay + i * Z.motion.stagger, Z.motion.stepCheck);

        return (
          <div
            key={n}
            style={{
              width: Z.rail.size,
              height: Z.rail.size,
              borderRadius: Z.rail.radius,
              backgroundColor: done ? Z.colors.accent : "transparent",
              border: done
                ? `2px solid ${Z.colors.accent}`
                : current
                  ? `2px solid ${Z.colors.accent}`
                  : `1px solid ${Z.colors.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              scale: current ? 1.04 : 1,
            }}
          >
            {done ? (
              <svg width={16} height={16} viewBox="0 0 16 16" style={{ opacity: check }}>
                <path
                  d="M3 8.5 L6.4 12 L13 4.5"
                  fill="none"
                  stroke={Z.colors.onAccent}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  الكبشن السفلي — بادج أبيض دافي + شيب تيل                           */
/* ------------------------------------------------------------------ */

export const BottomPill: React.FC<{ parts: PillPart[]; delay?: number }> = ({
  parts,
  delay = 6,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, Z.motion.pillReveal);

  return (
    <div
      style={{
        position: "absolute",
        top: Z.layout.pillTop,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        paddingLeft: Z.layout.sides,
        paddingRight: Z.layout.sides,
        opacity: p,
        translate: `0px ${(1 - p) * 18}px`,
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
          maxWidth: Z.pill.maxWidth,
          minHeight: Z.pill.minHeight,
          padding: Z.pill.pad,
          borderRadius: Z.pill.radius,
          backgroundColor: Z.pill.bg,
          boxShadow: Z.pill.shadow,
        }}
      >
        {parts.map((part, i) =>
          part.chip ? (
            <span
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: Z.pill.chipPad,
                borderRadius: Z.pill.radius,
                backgroundColor: Z.colors.accent,
                color: Z.colors.onAccent,
                fontFamily: Z.fonts.ar,
                fontSize: Z.size.chip,
                fontWeight: Z.weight.bold,
                lineHeight: 1.15,
                whiteSpace: "nowrap",
              }}
            >
              {part.text}
            </span>
          ) : (
            <span
              key={i}
              style={{
                fontFamily: Z.fonts.ar,
                fontSize: Z.size.pill,
                fontWeight: Z.weight.semi,
                lineHeight: 1.25,
                color: Z.colors.cardText,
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
/*  بطاقة الإثبات — أبيض دافي على كحلي                                */
/* ------------------------------------------------------------------ */

export const ProofCard: React.FC<{
  children: ReactNode;
  delay?: number;
  tilt?: number;
  width?: number;
  height?: number;
  top?: number;
  pad?: number;
  style?: CSSProperties;
}> = ({ children, delay = 0, tilt = 0, width = Z.card.width, height, top = 300, pad = Z.card.pad, style }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, Z.motion.cardPop);
  const zoom = interpolate(frame, [0, 240], [Z.motion.push.from, Z.motion.push.to], {
    ...clamp,
    easing: (t: number) => t,
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        perspective: 1200,
      }}
    >
      <div
        style={{
          width,
          height,
          padding: pad,
          borderRadius: Z.card.radius,
          backgroundColor: Z.colors.card,
          boxShadow: Z.card.shadow,
          rotate: `${tilt}deg`,
          scale: 0.92 + 0.08 * p,
          opacity: p,
          translate: `0px ${(1 - p) * 36}px`,
          overflow: "hidden",
          ...style,
        }}
      >
        <div style={{ width: "100%", height: "100%", scale: zoom }}>{children}</div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  كروت شبحية خلف المحتوى                                            */
/* ------------------------------------------------------------------ */

export const GhostUI: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, Z.motion.cardPop);
  const cards = [
    { top: 360, left: 60, width: 460, height: 320, phase: 0 },
    { top: 760, right: 40, width: 520, height: 300, phase: 60 },
    { top: 1160, left: 130, width: 380, height: 240, phase: 110 },
  ] as const;

  return (
    <AbsoluteFill style={{ opacity: p * 0.4 }}>
      {cards.map((c) => (
        <div
          key={c.phase}
          style={{
            position: "absolute",
            ...("top" in c ? { top: c.top } : {}),
            ...("left" in c ? { left: c.left } : {}),
            ...("right" in c ? { right: c.right } : {}),
            width: c.width,
            height: c.height,
            borderRadius: Z.card.radius,
            border: `1px solid ${Z.colors.border}`,
            backgroundColor: Z.colors.panel,
            translate: `0px ${drift(frame, 6, Z.motion.driftPeriod, c.phase)}px`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  نصوص أساسية                                                       */
/* ------------------------------------------------------------------ */

export const Label: React.FC<{ children: ReactNode; delay?: number; color?: string }> = ({
  children,
  delay = 0,
  color = Z.colors.accent,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: Z.fonts.ar,
        fontSize: Z.size.label,
        fontWeight: Z.weight.label,
        letterSpacing: "0.08em",
        color,
        opacity: progress(frame, delay, Z.motion.cardPop),
        marginBottom: 24,
      }}
    >
      {children}
    </div>
  );
};

/** خط تيل بينمو من اليمين للشمال — من فريمات البراند */
export const AccentLine: React.FC<{ delay?: number; width?: number }> = ({ delay = 0, width = 140 }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, Z.motion.accentLine);
  return (
    <div
      style={{
        width: width * p,
        height: 4,
        borderRadius: 999,
        backgroundColor: Z.colors.accent,
        marginTop: 36,
      }}
    />
  );
};

export const TopTitle: React.FC<{
  lines: HeroLine[];
  top?: number;
  delay?: number;
  size?: number;
}> = ({ lines, top = 320, delay = 0, size = Z.size.h1 }) => {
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
        alignItems: "center",
        paddingLeft: Z.layout.sides,
        paddingRight: Z.layout.sides,
        direction: "rtl",
      }}
    >
      {lines.map((line, i) => {
        const p = progress(frame, delay + i * Z.motion.stagger, Z.motion.enter);
        return (
          <div
            key={i}
            style={{
              fontFamily: line.latin ? Z.fonts.latin : Z.fonts.ar,
              fontSize: line.latin ? Z.size.latinTitle : size,
              fontWeight: Z.weight.black,
              lineHeight: 1.2,
              color: line.accent ? Z.colors.accent : Z.colors.text,
              textAlign: "center",
              maxWidth: Z.layout.contentMax,
              opacity: p,
              translate: `0px ${(1 - p) * 24}px`,
            }}
          >
            {line.text}
          </div>
        );
      })}
    </div>
  );
};

export const Hero: React.FC<{
  label?: string;
  lines: HeroLine[];
  note?: string;
  delay?: number;
  size?: number;
}> = ({ label, lines, note, delay = 0, size = Z.size.displayL }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        bottom: 380,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingLeft: Z.layout.sides,
        paddingRight: Z.layout.sides,
        direction: "rtl",
      }}
    >
      {label ? <Label delay={delay}>{label}</Label> : null}

      {lines.map((line, i) => {
        const p = progress(frame, delay + i * 6, Z.motion.enter);
        return (
          <div
            key={i}
            style={{
              fontFamily: line.latin ? Z.fonts.latin : Z.fonts.ar,
              fontSize: line.latin ? Z.size.latinTitle : size,
              fontWeight: Z.weight.black,
              lineHeight: 1.2,
              color: line.accent ? Z.colors.accent : Z.colors.text,
              textAlign: "center",
              maxWidth: Z.layout.contentMax,
              opacity: p,
              translate: `0px ${(1 - p) * 32}px`,
            }}
          >
            {line.text}
          </div>
        );
      })}

      {note ? (
        <div
          style={{
            marginTop: 36,
            fontFamily: Z.fonts.ar,
            fontSize: Z.size.body,
            fontWeight: Z.weight.body,
            color: Z.colors.muted,
            textAlign: "center",
            opacity: progress(frame, delay + 18, Z.motion.enter),
          }}
        >
          {note}
        </div>
      ) : null}

      <AccentLine delay={delay + 20} />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Motion Pack (Pack كامل) — تأثيرات من تحليل الفيديو المرجع            */
/*  الألوان بدون تغيير: كلها تستخدم Z.colors.*                         */
/* ------------------------------------------------------------------ */

/** SlideIn — انزلاق تدريجي من اليمين (transition ramp ~0.4s) */
export const SlideIn: React.FC<{
  children: ReactNode;
  delay?: number;
  fromX?: number;
}> = ({ children, delay = 0, fromX = Z.motion.slideInX }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, Z.motion.slideIn);
  return (
    <div
      style={{
        opacity: p,
        translate: `${(1 - p) * fromX}px 0px`,
      }}
    >
      {children}
    </div>
  );
};

/** WipeReveal — مسح clip-path من 0% إلى 100% */
export const WipeReveal: React.FC<{
  children: ReactNode;
  delay?: number;
  direction?: "right" | "left";
}> = ({ children, delay = 0, direction = "right" }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, Z.motion.wipeReveal);
  const inset =
    direction === "right"
      ? `inset(0 ${ (1 - p) * 100 }% 0 0)`
      : `inset(0 0 0 ${ (1 - p) * 100 }%)`;
  return (
    <div style={{ clipPath: inset, WebkitClipPath: inset }}>{children}</div>
  );
};

/** ScalePop — pop خفيف بدون ارتداد قوي */
export const ScalePop: React.FC<{
  children: ReactNode;
  delay?: number;
}> = ({ children, delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, Z.motion.scalePop);
  const scale = Z.motion.scalePopFrom + (1 - Z.motion.scalePopFrom) * p;
  return (
    <div style={{ opacity: p, scale }}>
      {children}
    </div>
  );
};

/** SpringPop — ارتداد خفيف (playful) للوجو/الأيقونات فقط */
export const SpringPop: React.FC<{
  children: ReactNode;
  delay?: number;
}> = ({ children, delay = 0 }) => {
  const frame = useCurrentFrame();
  // spring-like: ease-out with slight overshoot via two-stage
  const p = progress(frame, delay, Z.motion.springPop);
  const overshoot = p < 1 ? 1 + 0.06 * Math.sin(p * Math.PI) : 1;
  const scale = (Z.motion.springPopFrom + (1 - Z.motion.springPopFrom) * p) * overshoot;
  return (
    <div style={{ opacity: Math.min(1, p * 1.2), scale }}>
      {children}
    </div>
  );
};

/** Crossfade — تبديل سريع (cut-like): opacity + scale morph */
export const Crossfade: React.FC<{
  children: ReactNode;
  delay?: number;
}> = ({ children, delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, Z.motion.crossfade);
  const scale =
    Z.motion.crossfadeScaleFrom +
    (Z.motion.crossfadeScaleTo - Z.motion.crossfadeScaleFrom) * p;
  return (
    <div style={{ opacity: p, scale }}>{children}</div>
  );
};

/** StaggerFast — stagger مضغوط (2f) للقوائم في transition ramp */
export const StaggerFast: React.FC<{
  children: ReactNode;
  delay?: number;
  index?: number;
}> = ({ children, delay = 0, index = 0 }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay + index * Z.motion.staggerFast, Z.motion.enter);
  return (
    <div style={{ opacity: p, translate: `0px ${(1 - p) * 16}px` }}>
      {children}
    </div>
  );
};
