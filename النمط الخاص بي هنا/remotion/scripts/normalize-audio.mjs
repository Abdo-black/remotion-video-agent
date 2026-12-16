/**
 * normalize-audio.mjs — يظبط مستويات كل الصوت مرة واحدة.
 *
 *   التعليق الصوتي → -14 LUFS (limiter عند -1.5 dBTP)
 *   الموسيقى       → -24 LUFS
 *
 * بيقرأ من:  public/voiceover/*.mp3 · public/music/B-ambient.mp3
 * بيكتب في:  public/voiceover-norm/*.wav · public/music/B-ambient-norm.wav
 *
 * شغّله بعد أي تسجيل جديد:   npm run audio
 */

import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const VO_IN = join(ROOT, "public", "voiceover");
const VO_OUT = join(ROOT, "public", "voiceover-norm");
const MUSIC_IN = join(ROOT, "public", "music", "B-ambient.mp3");
const MUSIC_OUT = join(ROOT, "public", "music", "B-ambient-norm.wav");
const MUSIC_BED = join(ROOT, "public", "music", "B-ambient-bed.wav");
const TIMING = join(ROOT, "src", "timing.ts");

mkdirSync(VO_OUT, { recursive: true });

/** LUFS المقاس لملف (Integrated) */
const lufs = (file) => {
  const { stderr } = spawnSync(
    "ffmpeg",
    ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128", "-f", "null", "-"],
  );
  const log = String(stderr ?? "");
  const matches = [...log.matchAll(/I:\s*(-?\d+\.?\d*)\s*LUFS/g)];
  if (!matches.length) throw new Error(`مقدرتش أقيس ${file}`);
  return Number.parseFloat(matches[matches.length - 1][1]);
};

const normalize = (input, output, target, { limit = 0.84, mono = true } = {}) => {
  const before = lufs(input);
  const gain = Number((target - before).toFixed(2));

  const filters = [`volume=${gain}dB`];
  if (limit < 1) {
    filters.push(`alimiter=limit=${limit}:attack=5:release=50:level=disabled`);
  }

  const args = [
    "-hide_banner", "-loglevel", "error", "-y",
    "-i", input,
    "-af", filters.join(","),
    "-ar", "48000",
  ];
  if (mono) args.push("-ac", "1");
  args.push(output);

  execFileSync("ffmpeg", args);

  return { before, gain, after: lufs(output) };
};

const files = readdirSync(VO_IN).filter((f) => /\.(mp3|wav|m4a|ogg)$/i.test(f));

let worst = 0;
for (const file of files) {
  const base = file.replace(/\.[^.]+$/, "");
  const r = normalize(join(VO_IN, file), join(VO_OUT, `${base}.wav`), -14);
  worst = Math.max(worst, Math.abs(r.after - -14));
}

const music = normalize(MUSIC_IN, MUSIC_OUT, -24, { mono: false });

/* ---------- بيد موسيقى بطول الفيديو، من غير «قطة» عند اللف ---------- */

const videoSeconds = (() => {
  if (!existsSync(TIMING)) return 134;
  const src = readFileSync(TIMING, "utf8");
  const frames = Number(src.match(/TOTAL_FRAMES = (\d+)/)?.[1] ?? 4020);
  const fps = Number(src.match(/FPS = (\d+)/)?.[1] ?? 30);
  return frames / fps;
})();

const trackSeconds = Number(
  execFileSync("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "default=nw=1:nk=1",
    MUSIC_OUT,
  ]).toString().trim(),
);

const CROSSFADE = 1.5;
const copies = Math.ceil((videoSeconds + CROSSFADE * 4) / trackSeconds);

const inputs = Array.from({ length: copies }, () => ["-i", MUSIC_OUT]).flat();

let chain = "[0]";
for (let i = 1; i < copies; i++) {
  chain += `[${i}]acrossfade=d=${CROSSFADE}:c1=tri:c2=tri[f${i}]`;
  if (i < copies - 1) chain = chain.replace(/\[f\d+\]$/, "");
}

/* بناء السلسلة بالشكل الصحيح: كل acrossfade بياخد ناتج اللي قبله */
const filters = [];
let prev = "[0]";
for (let i = 1; i < copies; i++) {
  const out = i === copies - 1 ? "[bed]" : `[m${i}]`;
  filters.push(`${prev}[${i}]acrossfade=d=${CROSSFADE}:c1=tri:c2=tri${out}`);
  prev = out;
}
filters.push(`[bed]atrim=0:${videoSeconds.toFixed(2)},asetpts=N/SR/TB[out]`);

execFileSync("ffmpeg", [
  "-hide_banner", "-loglevel", "error", "-y",
  ...inputs,
  "-filter_complex", filters.join(";"),
  "-map", "[out]",
  "-ar", "48000",
  "-ac", "2",
  MUSIC_BED,
]);

const bedSeconds = Number(
  execFileSync("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "default=nw=1:nk=1",
    MUSIC_BED,
  ]).toString().trim(),
);

console.log(`✅ ${files.length} ملف تعليق → -14 LUFS  (أقصى انحراف ${worst.toFixed(1)} dB)`);
console.log(`✅ الموسيقى → ${music.after.toFixed(1)} LUFS  (كانت ${music.before.toFixed(1)}، +${music.gain} dB)`);
console.log(
  `✅ بيد موسيقى ${bedSeconds.toFixed(1)}s (${copies} لفات + crossfade ${CROSSFADE}s) → يغطي الفيديو ${videoSeconds.toFixed(1)}s`,
);
