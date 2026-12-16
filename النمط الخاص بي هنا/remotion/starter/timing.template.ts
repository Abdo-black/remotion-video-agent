/**
 * timing.ts — نسخة مبدئية. هتتولّد آليًا من ملفات الصوت:
 *   node scripts/sync-timing.mjs
 *
 * ممنوع تعدّله يدوي بعد التوليد.
 */

export const FPS = 30;

/** morph/crossfade بين كل مشهدين — ممنوع hard cut */
export const FADE = 8;

export const TOTAL_FRAMES = 300;

export const TOTAL_SECONDS = TOTAL_FRAMES / FPS;
