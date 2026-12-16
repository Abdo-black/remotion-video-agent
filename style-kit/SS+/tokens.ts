import type { CSSProperties } from "react";

/**
 * SS+ — توكنات الستايل (طبقة فوق توكنات التوقيع)
 *
 * "ستايل القصص العصوية" — سينما ستيك بدون تعليق صوتي:
 *   • SS+ STAGE : مسرح أسود + ستيك فيجرز متوهّجة + HUD علوي (اليوم N + 3 عدّادات)
 *                 + كروت فصول على أسود + ليبلات كينيتيك + مطر/تلج.
 *   • SS+ WORLD : عالم ليلي مرسوم دافي (قمر + جبال + منحدر + علم) + كروتريد ملوّنة
 *                 + عمالقة (الشك/الاستمرارية) + عدّاد "N ضد N" + شروق + تايتل خاتمة.
 *
 * المصدر: SS+/style.ssplus.tokens.json + analysis/13-ssplus-analysis.md
 * ممنوع أي لون/رقم هنا مش جاي من القياسات.
 *
 * الاستخدام: انسخ الملفات في مشروع Remotion:
 *   src/ssplus/tokens.ts · kit.tsx · kit.world.tsx · ssaudio.tsx
 */

/* ------------------------------------------------------------------ */
/*  البالِتة — مقيسة من الفيديوين (V1 · V2)                            */
/* ------------------------------------------------------------------ */

export const SS_COLORS = {
  /* المسرح — V1 */
  ink: "#050505",
  inkSoft: "#0B0B0D",
  stage: "#0E1116",
  stageLine: "rgba(246,241,234,0.55)",
  stageLineSoft: "rgba(246,241,234,0.16)",
  stageLineStrong: "rgba(246,241,234,0.85)",
  gridLine: "rgba(231,167,117,0.10)",
  gridLineCool: "rgba(246,241,234,0.07)",

  /* العالم — V2 */
  nightDeep: "#171113",
  night: "#221716",
  nightLift: "#2B1A17",
  mountainsDeep: "#2B1A17",
  mountains: "#31221B",
  mountainsFront: "#3A2820",
  path: "#3E3029",
  pathLine: "#6D4933",
  markFill: "#4A382F",
  rock: "#1E1412",
  rockLine: "#140E0C",
  ground: "#3B241C",

  /* النص */
  text: "#F6F1EA",
  textWarm: "#E1D3BF",
  textMuted: "rgba(246,241,234,0.60)",
  textDim: "rgba(246,241,234,0.32)",
  hairline: "rgba(246,241,234,0.12)",

  /* الأكسنت الذهبي — واحد */
  accent: "#F2A21D",
  accentSoft: "#FEBF48",
  accentDeep: "#E79C0C",
  accentOutline: "#B85A0C",
  accentGlow: "rgba(242,162,29,0.38)",
  accentTint: "rgba(242,162,29,0.12)",
  onAccent: "#1B1308",

  /* الأحمر الدلالي — للخصم/العدّاد الحرج فقط (≤ 2%) */
  rival: "#E24C49",
  rivalDeep: "#96383F",
  rivalOutline: "#3A1418",
  rivalGlow: "rgba(226,76,73,0.42)",
  rivalTint: "rgba(226,76,73,0.12)",

  /* إضاءة/طبيعة */
  lamp: "#E7A775",
  lampCore: "#FBD9B0",
  lampGlow: "rgba(231,167,117,0.30)",
  lampCone: "rgba(231,167,117,0.22)",
  dawnTop: "#A17140",
  dawnDeep: "#5B2F22",
  dawnMid: "#8A5630",
  dawnHot: "#E2A45C",
  sunCore: "#FBDD9A",
  sunGlow: "rgba(251,221,154,0.50)",
  moon: "#F5E9D7",
  moonCrater: "#D9C7AE",
  moonHalo: "rgba(245,233,215,0.15)",
  star: "rgba(245,233,215,0.60)",

  /* بروبات */
  screenBlue: "#5A8FC4",
  screenGlow: "rgba(90,143,196,0.55)",
  rain: "rgba(214,228,242,0.55)",
  snow: "#F6F1EA",
  shadow: "rgba(0,0,0,0.45)",
  white: "#FFFFFF",
} as const;

/** ألوان كروتريد WORLD — من V2 */
export const SS_CAST = {
  mint: "#6ADF98",
  teal: "#56C6AA",
  sky: "#56BFE8",
  rose: "#E76B75",
  peach: "#F4C08A",
  sun: "#F2C14E",
  gray: "#8C837D",
} as const;

export type CastColor = keyof typeof SS_CAST;
export const CAST_ORDER: readonly CastColor[] = ["mint", "teal", "sky", "rose", "peach", "sun"];

/* ------------------------------------------------------------------ */
/*  الأنواع                                                            */
/* ------------------------------------------------------------------ */

export type StickPose = "hang" | "stand" | "sitPhone" | "walk" | "cheer" | "slump";
export type SSStat = { label: string; value: number; critical?: boolean };
export type SSLabelPart = { text: string; accent?: boolean };
export type SSMode = "stage" | "world";
export type SsfxName = "tick" | "pop" | "whoosh" | "subHit" | "riser";
export type WorldTone = "night" | "dawn";

/* ------------------------------------------------------------------ */
/*  التوكنات                                                           */
/* ------------------------------------------------------------------ */

export const SS = {
  colors: SS_COLORS,
  cast: SS_CAST,

  gradients: {
    stageBg: `radial-gradient(88% 58% at 50% 40%, #131110 0%, #080808 52%, ${SS_COLORS.ink} 100%)`,
    stageGlow: "radial-gradient(60% 36% at 50% 58%, rgba(231,167,117,0.10), transparent 72%)",
    worldNight: `linear-gradient(180deg, ${SS_COLORS.nightDeep} 0%, ${SS_COLORS.night} 44%, ${SS_COLORS.nightLift} 76%, ${SS_COLORS.ground} 100%)`,
    worldDawn: `linear-gradient(180deg, ${SS_COLORS.dawnDeep} 0%, ${SS_COLORS.dawnMid} 40%, ${SS_COLORS.dawnTop} 70%, ${SS_COLORS.dawnHot} 100%)`,
    goldBody: `linear-gradient(180deg, ${SS_COLORS.accentSoft} 0%, ${SS_COLORS.accent} 56%, ${SS_COLORS.accentDeep} 100%)`,
    nightWash: "linear-gradient(180deg, rgba(5,5,5,0.0) 30%, rgba(5,5,5,0.55) 100%)",
    warmVignette: "radial-gradient(110% 80% at 50% 45%, transparent 42%, rgba(0,0,0,0.55) 100%)",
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
  },

  /** مقاسات 1080×1920 (قياسات V1/V2 @720 × 1.5) */
  size: {
    heroTitle: 124,
    chapter: 76,
    versus: 76,
    finale: 76,
    dayNumber: 124,
    statLabel: 40,
    statValue: 60,
    label: 44,
    leader: 44,
    caption: 37,
    micro: 26,
  },

  layout: {
    width: 1080,
    height: 1920,
    fps: 30,
    fpsAllowed: [30, 60] as const,
    safeTop: 150,
    safeBottom: 320,
    sides: 72,
    progressY: 1878,
    logoTop: 520,
    logoSize: 360,
  },

  /** HUD المسرح — V1 (bbox العنوان y128–209@720 → 192–314@1080) */
  hud: {
    titleTop: 164,
    titleSize: 124,
    titleLineHeight: 1.18,
    statLabelTop: 384,
    statValueTop: 446,
    statCenters: [178, 540, 902] as const,
    statLabelSize: 40,
    statValueSize: 60,
    colGap: 0,
    glowBlur: 26,
  },

  /** المسرح — V1 (الإطار x22..697 · y545..1011@720 → x33..1046 · y818..1516@1080) */
  stage: {
    frameLeft: 33,
    frameRight: 1047,
    frameTop: 818,
    frameBottom: 1516,
    floorY: 1322,
    gridCols: 6,
    gridDepth: 10,
    lampXs: [170, 930] as const,
    lampHeadY: 1089,
    lampConeTop: 96,
    lampConeBottom: 236,
    lampConeOpacity: 0.85,
    actorBaseline: 1392,
    actorScale: 1.6,
    lineWidth: 3,
  },

  /** العالم — V2 */
  world: {
    moonX: 303,
    moonY: 374,
    moonR: 92,
    moonHaloR: 236,
    starCount: 46,
    horizonY: 1010,
    headerTop: 152,
    headerSize: 76,
    trailStart: { x: 0, y: 1310 },
    trailEnd: { x: 900, y: 1010 },
    plateauEnd: { x: 1080, y: 1022 },
    trailSlope: 0.333,
    markerCount: 7,
    markerR: 17,
    flagX: 1012,
    flagBaseY: 1012,
    flagHeight: 150,
    boulderX: 330,
    boulderY: 1082,
    boulderR: 92,
    crowdStartX: 64,
    crowdBaseY: 1280,
    crowdSpacing: 58,
    crowdScale: 0.9,
    crowdLean: 14,
    doubtGiant: { x: 610, baseY: 1235, scale: 1.0 },
    persistenceGiant: { x: 360, baseY: 1250, scale: 1.08 },
    kickPoint: { x: 820, y: 1090 },
    sunriseCx: 560,
    sunriseCy: 800,
    sunriseRays: 16,
    leaderSize: 44,
    finaleTop: 196,
    finaleSize: 76,
  },

  chapter: {
    bg: SS_COLORS.ink,
    underlineWidth: 240,
    underlineGap: 34,
    underlineThickness: 3,
    driftScale: 1.02,
  },

  label: {
    strokeWorld: "8px #140E0C",
    leaderDot: 4,
    leaderDash: "3 12",
    leaderColor: "rgba(246,241,234,0.78)",
    leaderGap: 30,
  },

  counter: {
    prefixSizeRatio: 0.82,
    gap: 22,
    bumpScale: 1.12,
    glowBlur: 24,
  },

  weather: {
    rainCount: 90,
    rainLength: 54,
    rainWidth: 3,
    rainOpacity: 0.5,
    rainAngleDeg: 12,
    snowCount: 70,
    snowMinR: 3,
    snowMaxR: 8,
    snowOpacity: 0.9,
  },

  /** كل الحركة — من القياسات (30fps) */
  motion: {
    enter: 10,
    exit: 8,
    fadeScene: 10,
    crossfade: 10,
    stagger: 4,
    chapter: { total: 63, in: 8, hold: 45, out: 10, underline: 10 },
    underlineDraw: 10,
    counterTick: 12,
    counterFast: 2,
    counterBump: 6,
    counterBumpScale: 1.12,
    typewriterFramesPerChar: 2.5,
    labelIn: 8,
    labelOut: 6,
    leaderIn: 10,
    dayFlip: 10,
    titleRise: 10,
    titleGlowDecay: 12,
    crowdStep: 21,
    battlePulse: 33,
    giantEnter: 16,
    giantEnterOffset: 220,
    goldEnterCount: 30,
    kickImpact: 12,
    kickShakeAmp: 8,
    kickShakeDecay: 10,
    sunrise: 66,
    sunriseHold: 30,
    finaleReveal: 24,
    finaleStagger: 16,
    cameraDriftAmp: 30,
    cameraDriftPeriod: 420,
    cameraPushFrom: 1.0,
    cameraPushTo: 1.035,
    cameraPushDuration: 900,
    rainSpeed: 1500,
    rainSpeedFrame: 50,
    snowSpeedMin: 3,
    snowSpeedMax: 6,
    stickBob: 6,
    breathPeriod: 90,
    floatAmp: 8,
    floatPeriod: 110,
    pulseScale: 1.06,
    pulseDecay: 10,
    washIn: 30,
  },

  /** شبكة الإيقاع المقيسة */
  beat: {
    fps: 30,
    crowdJoin: 21,
    battlePulse: 33,
    chapterTotal: 63,
    chapterHold: 45,
    lastDayHold: 300,
  },

  /** الصوت — بدون تعليق صوتي (الموسيقى هي البطل) */
  audio: {
    voiceover: false,
    musicBedLufs: -18,
    duckAtSubHitDb: -3,
    duckRelease: 12,
    masterLufs: -14,
    truePeakDb: -1.0,
    fadeIn: 8,
    fadeOut: 18,
    musicByMode: {
      stage: "music/A-piano.mp3",
      world: "music/C-uplift.mp3",
      neutral: "music/B-ambient.mp3",
    },
    nativeLufs: { A: -25.8, B: -26.2, C: -26.4 },
    nativeGainToBed: { A: 2.45, B: 2.57, C: 2.63 },
    sfx: {
      tick: { file: "sfx/tick.wav", volume: 0.5, note: "عدّاد/رقم" },
      pop: { file: "sfx/pop.wav", volume: 0.55, note: "ليبل/كاست ينضم" },
      whoosh: { file: "sfx/whoosh.wav", volume: 0.6, note: "انتقال فصل/زحمة" },
      subHit: { file: "sfx/sub-hit.wav", volume: 0.8, note: "يوم جديد/عملاق يدخل/ركلة/سطر الخاتمة" },
      riser: { file: "sfx/riser.wav", volume: 0.55, note: "قبل الفصل/قبل الشروق" },
    } satisfies Record<SsfxName, { file: string; volume: number; note: string }>,
  },

  grain: 0.05,
} as const;

/** ستايل نص عربي بحدّ داكن (للعالم) */
export const ssStrokeText = (size: number, color: string = SS_COLORS.textWarm): CSSProperties => ({
  color,
  WebkitTextStroke: `${Math.round(size * 0.18)}px ${SS_COLORS.rockLine}`,
  paintOrder: "stroke fill",
});
