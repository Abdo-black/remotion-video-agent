import type { ReactNode } from "react";

/**
 * SA+ — توكنات الستايل (طبقة فوق توكنات التوقيع)
 *
 * "الاستوديو الداكن": سلايت مزرق + برتقالي دافي واحد + كروت إثبات كريمية
 * + كولآوت + سكة فصول + ماسكوت. مخصوص للشورتس 1080×1920.
 *
 * المصدر: SA+/style.saplus.tokens.json + style.tokens.json
 * ممنوع أي لون/رقم هنا مش جاي من التوكنات.
 *
 * الاستخدام: انسخ الملفين في مشروع Remotion:
 *   src/saplus/tokens.ts   ·   src/saplus/kit.tsx
 */

/* ------------------------------------------------------------------ */
/*  البالِتة — مقيسة من الثلاث فيديوهات                                */
/* ------------------------------------------------------------------ */

export const SA_COLORS = {
  bgDeep: "#141821",
  bg: "#1C2230",
  bgMid: "#262D3A",
  bgLift: "#2E3440",
  panel: "#262B36",
  panelAlt: "#2E3440",
  constellation: "rgba(244,242,237,0.055)",
  constellationHot: "rgba(240,122,42,0.22)",
  vignette: "rgba(8,10,14,0.38)",

  text: "#F4F2ED",
  textMuted: "rgba(244,242,237,0.58)",
  textDim: "rgba(244,242,237,0.34)",
  hairline: "rgba(244,242,237,0.10)",
  hairlineStrong: "rgba(244,242,237,0.18)",

  card: "#F7F6F0",
  cardAlt: "#EFEEE6",
  cardText: "#1B1E25",
  cardMuted: "rgba(27,30,37,0.56)",
  cardHairline: "rgba(27,30,37,0.10)",
  cardBorder: "rgba(240,122,42,0.55)",

  accent: "#F07A2A",
  accentSoft: "#FFA45E",
  accentDeep: "#C25A12",
  accentTint: "rgba(240,122,42,0.12)",
  onAccent: "#171A21",

  shadow: "0 30px 70px -20px rgba(6,8,12,0.66)",
  shadowSoft: "0 18px 44px -16px rgba(6,8,12,0.46)",
  shadowCard: "0 22px 50px -18px rgba(4,6,10,0.55)",
  glow: "0 0 80px rgba(240,122,42,0.28)",
} as const;

export const SA = {
  colors: SA_COLORS,

  gradients: {
    bg: `radial-gradient(120% 70% at 50% 8%, ${SA_COLORS.bgLift} 0%, ${SA_COLORS.bg} 42%, ${SA_COLORS.bgDeep} 100%)`,
    bgWarm: `radial-gradient(70% 45% at 72% 30%, rgba(240,122,42,0.10), transparent 70%)`,
    cardSheen: "linear-gradient(160deg, rgba(255,255,255,0.9), rgba(247,246,240,0.65))",
  },

  fonts: {
    display: '"Cairo", "IBM Plex Sans Arabic", system-ui, sans-serif',
    text: '"IBM Plex Sans Arabic", "Cairo", system-ui, sans-serif',
    latin: '"Inter Tight", "Inter", system-ui, sans-serif',
  },

  weight: {
    black: 900,
    bold: 800,
    semi: 700,
    strong: 600,
    body: 400,
    label: 500,
  },

  /** العربي ×1.08 حسب الدستور */
  size: {
    hero: 160,
    display: 121,
    title: 91,
    h2: 69,
    body: 47,
    caption: 37,
    label: 27,
    micro: 23,
    pill: 30,
    chip: 22,
    mark: 34,
  },

  layout: {
    width: 1080,
    height: 1920,
    safeTop: 220,
    safeBottom: 320,
    sides: 96,
    contentMax: 908,
    titleTop: 330,
    contentTop: 540,
    contentBottom: 1400,
    captionTop: 1476,
    railY: 236,
    pillY: 230,
    progressY: 1848,
    wordmarkY: 1812,
  },

  card: {
    width: 908,
    radius: 26,
    radiusSmall: 18,
    pad: 34,
    border: "1px solid rgba(240,122,42,0.55)",
    tilt: 1.5,
  },

  callout: {
    radius: 16,
    pad: "18px 22px",
    border: "1.5px solid #F07A2A",
    rotate: -1,
    pointer: 46,
  },

  compare: {
    gap: 20,
    panelWidth: 420,
    panelHeight: 560,
    radius: 20,
  },

  rail: {
    count: 5,
    width: 26,
    activeWidth: 54,
    height: 4,
    gap: 10,
  },

  pill: {
    height: 62,
    radius: 999,
    pad: "0px 26px",
  },

  caption: {
    maxWidth: 900,
    minHeight: 84,
    radius: 999,
    bg: "rgba(20,24,33,0.88)",
    border: "1px solid rgba(244,242,237,0.14)",
  },

  icon: { size: 76, radius: 18, glyph: 34 },

  /** كل الحركة — من التوكنات */
  motion: {
    enter: 20,
    exit: 10,
    stagger: 4,
    cardRise: 16,
    calloutPop: 10,
    underline: 14,
    proofPush: { from: 1, to: 1.03 },
    driftAmp: 6,
    driftPeriod: 150,
    floatAmp: 8,
    floatPeriod: 120,
    iconPop: 8,
    pillDrop: 10,
    chapterEcho: 24,
    crossfade: 8,
    crossfadeFrom: 0.99,
    crossfadeTo: 1.01,
    progress: "linear" as const,
  },

  grain: 0.045,
} as const;

export type PillPart = { text: string; chip?: boolean };
export type HeroLine = { text: string; accent?: boolean; latin?: boolean };
export type CompareSide = {
  label: string;
  active?: boolean;
  children: ReactNode;
};
