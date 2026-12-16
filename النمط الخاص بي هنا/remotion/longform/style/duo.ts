/**
 * duo.ts — نظام اللونين (كحلي × برتقالي) + مقاسات 16:9 الطويلة
 *
 * الكحلي = سطح. البرتقالي = أكسنت واحد.
 * مش باليتة تانية — دي استراتيجية على نفس قاعدة "أكسنت واحد".
 */

export const DUO = {
  navy: "#0A1225",
  surface: "#101B33",
  panel: "#0E1630",
  orange: "#FB7804",
  orangeSoft: "#FFA24D",
  text: "#FEFDFD",
  muted: "rgba(254,253,253,0.55)",
  hair: "rgba(255,255,255,0.10)",
  hairStrong: "rgba(255,255,255,0.18)",
  teal: "#49D4D1",
} as const;

/** 16:9 طولي — safe area */
export const SAFE = { top: 96, bottom: 120, sides: 120 } as const;

/** سلم الخطوط للنسخة الأفقية */
export const TYPE = {
  displayXL: 168,
  displayL: 132,
  displayM: 104,
  title: 76,
  body: 44,
  caption: 34,
  label: 26,
  micro: 22,
} as const;

/** العربي بيتضرب في 1.08 */
export const ar = (size: number): number => Math.round(size * 1.08);

export const FAMILY = {
  arabic: '"IBM Plex Sans Arabic", "Cairo", system-ui, sans-serif',
  latin: '"Inter Tight", "Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", "IBM Plex Mono", monospace',
} as const;

/** قيم الحركة من style.tokens.json — ممنوع أرقام عشوائية */
export const M = {
  enter: 20,
  exit: 10,
  stagger: 4,
  micro: 8,
  fade: 8,
  drift: 6,
} as const;
