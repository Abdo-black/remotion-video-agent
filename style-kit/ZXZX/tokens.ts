/**
 * ZXZX — توكنات الستايل (طبقة فوق توكنات التوقيع)
 *
 * نسخة من ZZZZVVVV بنفس البنية بالحرف:
 *   بطاقة فاتحة عائمة · كبشن سفلي بادج · سكة خطوات · لقطات إثبات.
 * اللي اتغيّر: البالِتة بقت بالِتة براند Stickory Lab.
 *
 * المصدر: ZXZX/style.zxzx.tokens.json + style.tokens.json
 * ممنوع أي لون/رقم هنا مش جاي من التوكنات.
 *
 * الاستخدام: انسخ الملف ده في مشروع Remotion عندك:
 *   src/zxzx/tokens.ts   ·   src/zxzx/kit.tsx
 */

/* ------------------------------------------------------------------ */
/*  البالِتة — كل قيمة مقيسة من فيديوهات/لوجو البراند                  */
/* ------------------------------------------------------------------ */

export const BRAND = {
  navy: "#0C0C24", // الخلفية الرئيسية — 37% من فريمات البراند
  navyDeep: "#0C1824", // 22%
  blue: "#0C243C",
  blueMid: "#143246", // أفتح نقطة في تدرّج الخلفية
  whiteWarm: "#FCFCF0", // أبيض اللوجو/البانر
  teal: "#3CB4B4", // تيل اللوجو (متوسط)
  tealBright: "#46E6DC", // تيل اللوجو (فاتح)
} as const;

export const Z = {
  colors: {
    /* الخلفية */
    bg: BRAND.navy,
    bgDeep: BRAND.navyDeep,
    bgMid: BRAND.blueMid,
    gradient: `160deg, ${BRAND.navy} 0%, ${BRAND.navyDeep} 46%, ${BRAND.blueMid} 100%`,
    glow: "radial-gradient(60% 40% at 50% 38%, rgba(73,212,209,0.10), transparent 70%)",
    hatch: "rgba(252,252,240,0.03)",

    /* النص على الخلفية الغامقة */
    text: BRAND.whiteWarm,
    muted: "rgba(252,252,240,0.55)",
    border: "rgba(252,252,240,0.12)",
    panel: "rgba(252,252,240,0.06)",

    /* البطاقة الفاتحة */
    card: BRAND.whiteWarm,
    cardText: BRAND.navy,
    cardMuted: "rgba(12,12,36,0.55)",
    cardBorder: "rgba(12,12,36,0.10)",
    cardAlt: "rgba(12,12,36,0.05)",

    /* الأكسنت — واحد بس */
    accent: "#49D4D1",
    accentSoft: "#8FE9E4",
    onAccent: BRAND.navy,

    /* ظلال */
    shadow: "0 28px 70px -20px rgba(4,6,20,0.55)",
    shadowSoft: "0 18px 40px -12px rgba(4,6,20,0.35)",
  },

  fonts: {
    ar: '"IBM Plex Sans Arabic", "Cairo", system-ui, sans-serif',
    latin: '"Inter Tight", "Inter", system-ui, sans-serif',
  },

  /** العربي ×1.08 حسب الدستور */
  size: {
    hero: 160,
    displayL: 121,
    h1: 91,
    h2: 69,
    body: 48,
    caption: 37,
    label: 28,
    micro: 24,
    pill: 48,
    chip: 48,
    latinHero: 148,
    latinTitle: 84,
  },

  weight: {
    black: 800,
    bold: 700,
    semi: 600,
    body: 400,
    label: 500,
  },

  layout: {
    width: 1080,
    height: 1920,
    safeTop: 220,
    safeBottom: 320,
    sides: 96,
    contentMax: 880,
    contentTop: 300,
    contentBottom: 1450,
    pillTop: 1500,
    pillHeight: 96,
    railTop: 232,
    tagTop: 250,
  },

  card: {
    width: 900,
    radius: 24,
    radiusSmall: 18,
    pad: 40,
    shadow: "0 28px 70px -20px rgba(4,6,20,0.55)",
  },

  pill: {
    radius: 999,
    bg: BRAND.whiteWarm,
    shadow: "0 24px 60px -18px rgba(4,6,20,0.65)",
    pad: "10px 32px",
    minHeight: 96,
    chipPad: "2px 20px",
    maxWidth: 880,
  },

  rail: {
    size: 28,
    gap: 12,
    radius: 8,
    total: 5,
  },

  tag: {
    dot: 8,
    tracking: 0.18,
  },

  /** كل الحركة — نفس قيم ZZZZVVVV بالحرف */
  motion: {
    enter: 20,
    exit: 10,
    stagger: 4,
    morph: 8,
    driftAmp: 6,
    driftPeriod: 150,
    cardPop: 10,
    pillReveal: 8,
    stepCheck: 6,
    accentLine: 12,
    push: { from: 1, to: 1.04 },
    // ---- Motion Pack (Pack كامل) ----
    slideIn: 12,
    slideInX: 120,
    wipeReveal: 14,
    scalePop: 8,
    scalePopFrom: 0.88,
    springPop: 10,
    springPopFrom: 0.85,
    crossfade: 8,
    crossfadeScaleFrom: 0.98,
    crossfadeScaleTo: 1.02,
    staggerFast: 2,
  },

  grain: 0.05,
} as const;

export type PillPart = { text: string; chip?: boolean };
export type HeroLine = { text: string; accent?: boolean; latin?: boolean };
