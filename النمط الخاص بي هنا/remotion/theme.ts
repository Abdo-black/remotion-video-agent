/**
 * MONTAGE AI SIGNATURE — theme.ts
 * v1.0 · Clean Kinetic Minimal · Arabic-first
 *
 * المصدر: STYLE.md + style.tokens.json
 * ممنوع تكتب ألوان أو أحجام hardcoded في الكومبوزيشن — استورد من هنا.
 */

export const theme = {
  canvas: {
    width: 1080,
    height: 1920,
    fps: 30,
    safeArea: { top: 220, bottom: 320, sides: 96 },
    grid: { columns: 12, gutter: 24, margin: 96 },
    baseline: 8,
  },

  colors: {
    neutral: {
      ink: "#12100E",
      inkSoft: "#2A2D33",
      graphite: "#161A19",
      black: "#000000",
      paper: "#F7F4EC",
      cream: "#F2EDE4",
      white: "#FFFFFF",
      mist: "#E6E2D9",
      muted: "#9A948A",
      onDark: "#F5F3EE",
    },
    accent: {
      ember: "#E8641F",
      emberSoft: "#F2A46B",
      mutqin: "#FB7804",
      mutqinSoft: "#FFA24D",
      stickory: "#49D4D1",
      stickorySoft: "#8FE9E4",
      teal: "#0E6E5E",
      tealBright: "#2DD4BF",
      lime: "#5BD41E",
      blue: "#3473E2",
      lavender: "#C9C6F2",
      peach: "#F6C9A8",
      gold: "#E8A642",
    },
    alpha: {
      hairlineLight: "rgba(18,16,14,0.10)",
      hairlineDark: "rgba(255,255,255,0.12)",
      glass: "rgba(255,255,255,0.06)",
      glassStrong: "rgba(255,255,255,0.14)",
      scrim: "rgba(0,0,0,0.45)",
    },
  },

  typography: {
    families: {
      arabic: '"IBM Plex Sans Arabic", "Cairo", "Tajawal", system-ui, sans-serif',
      latin: '"Inter Tight", "Inter", "Manrope", system-ui, sans-serif',
      display: '"Archivo Black", "Anton", "Inter Tight", sans-serif',
      mono: '"JetBrains Mono", "IBM Plex Mono", monospace',
    },
    arabicScale: 1.08,
    scale: {
      displayXL: { size: 148, weight: 800, tracking: "-0.04em", lineHeight: 0.92 },
      displayL: { size: 112, weight: 800, tracking: "-0.03em", lineHeight: 0.95 },
      displayM: { size: 84, weight: 700, tracking: "-0.02em", lineHeight: 1.0 },
      title: { size: 64, weight: 700, tracking: "-0.01em", lineHeight: 1.15 },
      body: { size: 44, weight: 400, tracking: "0em", lineHeight: 1.45 },
      caption: { size: 34, weight: 400, tracking: "0em", lineHeight: 1.4 },
      label: { size: 26, weight: 500, tracking: "0.12em", lineHeight: 1.2 },
      micro: { size: 22, weight: 500, tracking: "0.08em", lineHeight: 1.2 },
    },
  },

  motion: {
    enter: 20,
    exit: 10,
    stagger: 4,
    micro: 8,
    spring: { damping: 200, stiffness: 100, mass: 1 },
    springPop: { damping: 12, stiffness: 120, mass: 0.8 },
    drift: { amplitude: 6, period: 150 },
    push: { from: 1.0, to: 1.04 },
    morph: { frames: 8, scaleFrom: 0.98, scaleTo: 1.02 },
    beat: { min: 0.6, max: 1.0 },
    scene: { min: 2, max: 5 },
  },

  surfaces: {
    softCard: {
      radius: 28,
      shadow: "0 24px 60px -20px rgba(18,16,14,0.22)",
    },
    cardSmall: {
      radius: 20,
      shadow: "0 18px 40px -12px rgba(18,16,14,0.18)",
    },
    glass: {
      radius: 24,
      blur: 18,
      border: "1px solid rgba(255,255,255,0.14)",
    },
    glow: (color: string, opacity = 0.45) => `0 0 60px ${hexA(color, opacity)}`,
    grain: 0.04,
  },
} as const;

/** يحوّل hex لـ rgba */
export function hexA(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** باليتات جاهزة لكل Recipe — استخدم واحدة بس */
export const palettes = {
  "warm-arabic": {
    bg: theme.colors.neutral.cream,
    bgAlt: theme.colors.neutral.paper,
    surface: theme.colors.neutral.white,
    text: theme.colors.neutral.ink,
    textMuted: theme.colors.neutral.muted,
    accent: theme.colors.accent.ember,
    accentSoft: theme.colors.accent.emberSoft,
    glow: "none",
  },
  "mutqin-dark-orange": {
    bg: "#0F1014",
    bgAlt: "#1C1819",
    surface: "#1C1B20",
    text: "#FEFDFD",
    textMuted: "rgba(254,253,253,0.55)",
    accent: theme.colors.accent.mutqin,
    accentSoft: theme.colors.accent.mutqinSoft,
    glow: theme.surfaces.glow(theme.colors.accent.mutqin, 0.35),
  },
  "stickory-brand": {
    bg: "#0A1225",
    bgAlt: "#0F1E3A",
    surface: "#101B33",
    text: "#F2F7F9",
    textMuted: "rgba(242,247,249,0.55)",
    accent: theme.colors.accent.stickory,
    accentSoft: theme.colors.accent.stickorySoft,
    glow: theme.surfaces.glow(theme.colors.accent.stickory, 0.35),
  },
  "neon-dark-ui": {
    bg: theme.colors.neutral.black,
    bgAlt: theme.colors.neutral.graphite,
    surface: theme.colors.alpha.glass,
    text: theme.colors.neutral.onDark,
    textMuted: "rgba(245,243,238,0.45)",
    accent: theme.colors.accent.lime,
    accentSoft: "#8AFF3C",
    glow: theme.surfaces.glow(theme.colors.accent.lime, 0.45),
  },
  "paper-editorial": {
    bg: "#FDFDFD",
    bgAlt: "#F0F0FB",
    surface: theme.colors.neutral.white,
    text: theme.colors.neutral.ink,
    textMuted: "#AAA1A7",
    accent: theme.colors.accent.lavender,
    accentSoft: theme.colors.accent.peach,
    glow: "none",
  },
  "cinematic-teal": {
    bg: "#0A1110",
    bgAlt: "#112521",
    surface: theme.colors.alpha.glass,
    text: theme.colors.neutral.onDark,
    textMuted: "rgba(245,243,238,0.55)",
    accent: theme.colors.accent.tealBright,
    accentSoft: theme.colors.accent.gold,
    glow: theme.surfaces.glow(theme.colors.accent.tealBright, 0.4),
  },
  "playful-outro": {
    bg: "#071119",
    bgAlt: "#0C1B26",
    surface: theme.colors.alpha.glass,
    text: "#FFFFFF",
    textMuted: "rgba(255,255,255,0.55)",
    accent: theme.colors.accent.tealBright,
    accentSoft: theme.colors.accent.gold,
    glow: theme.surfaces.glow(theme.colors.accent.tealBright, 0.5),
  },
  "light-blue-quotes": {
    bg: "#E0E6FA",
    bgAlt: "#F5F7FC",
    surface: "rgba(255,255,255,0.55)",
    text: "#040614",
    textMuted: "#44527A",
    accent: theme.colors.accent.blue,
    accentSoft: theme.colors.accent.gold,
    glow: "none",
  },
} as const;

export type PaletteName = keyof typeof palettes;
export type Palette = (typeof palettes)[PaletteName];
