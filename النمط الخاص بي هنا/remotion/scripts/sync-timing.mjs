/**
 * sync-timing.mjs — يولّد src/timing.ts من مدد ملفات الصوت الحقيقية.
 *
 * الاستخدام:  node scripts/sync-timing.mjs
 * بيعيد الحساب أوتوماتيك لو المستخدم سجّل الصوت تاني بنفس أسماء الملفات.
 *
 * ممنوع تعدّل src/timing.ts يدوي — ده ملف مولَّد.
 */

import { execFileSync } from "node:child_process";
import { existsSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const VO = join(ROOT, "public", "voiceover");

/** إيقاع الحركة — من style.tokens.json (motion) */
const FPS = 30;
const FADE = 8; // morph بين مشهدين (6–10f)
const LEAD = 12; // 0.4s قبل ما يبدأ صوت السؤال
const GAP_AFTER_Q = 6; // 0.2s سكتة قبل العداد
const COUNTDOWN = 90; // 3 ثواني بالحرف
const ANSWER_OFFSET = 14; // الإجابة تبدأ بعد ما الكشف يستقر
const TAIL = 30; // 1s قراءة بعد آخر كلمة
const INTRO_LEAD = 12;
const INTRO_TAIL = 30;
const OUTRO_LEAD = 12;
const OUTRO_TAIL = 36;

const QUESTION_COUNT = 8;

const duration = (file) => {
  const path = join(VO, file);
  if (!existsSync(path)) {
    throw new Error(`ملف الصوت مش موجود: ${file}`);
  }
  const out = execFileSync("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "default=nw=1:nk=1",
    path,
  ]);
  return Number.parseFloat(out.toString().trim());
};

const frames = (file) => Math.ceil(duration(file) * FPS);

const scenes = [];

const introFrames = frames("00-intro.mp3");
scenes.push({
  id: 0,
  kind: "intro",
  name: "Intro",
  frames: INTRO_LEAD + introFrames + INTRO_TAIL,
  vo: { file: "00-intro.mp3", at: INTRO_LEAD, frames: introFrames },
  countdownAt: null,
  revealAt: null,
});

for (let i = 1; i <= QUESTION_COUNT; i++) {
  const n = String(i).padStart(2, "0");
  const qFrames = frames(`q${n}.mp3`);
  const aFrames = frames(`a${n}.mp3`);

  const countdownAt = LEAD + qFrames + GAP_AFTER_Q;
  const revealAt = countdownAt + COUNTDOWN;
  const answerAt = revealAt + ANSWER_OFFSET;

  scenes.push({
    id: i,
    kind: "question",
    name: `Q${n}`,
    frames: answerAt + aFrames + TAIL,
    vo: { file: `q${n}.mp3`, at: LEAD, frames: qFrames },
    answer: { file: `a${n}.mp3`, at: answerAt, frames: aFrames },
    countdownAt,
    revealAt,
  });
}

const outroFrames = frames("09-outro.mp3");
scenes.push({
  id: 99,
  kind: "outro",
  name: "Outro",
  frames: OUTRO_LEAD + outroFrames + OUTRO_TAIL,
  vo: { file: "09-outro.mp3", at: OUTRO_LEAD, frames: outroFrames },
  countdownAt: null,
  revealAt: null,
});

let cursor = 0;
const withFrom = scenes.map((s) => {
  const from = cursor;
  cursor += s.frames;
  return { ...s, from };
});

const total = cursor;

/** الوقت كنسبة من المشهد — للمشاهد اللي مش سؤال (إنترو/أوترو) */
const introScene = withFrom[0];
const outroScene = withFrom[withFrom.length - 1];

const introBeats = [0, 0.47, 0.83, 1.87, 7.2, 10.32].map((s) =>
  Math.round(s * FPS),
);
const outroBeats = [0, 1.81, 4.13, 7.45, 9.13].map((s) => Math.round(s * FPS));

const header = `/**
 * timing.ts — مولَّد آليًا من مدد الصوت الحقيقية في public/voiceover.
 * ممنوع تعدّله يدوي. لو سجّلت الصوت تاني:  node scripts/sync-timing.mjs
 *
 * القيم من style.tokens.json → motion:
 *   enter 20f · exit 10f · stagger 4f · morph 8f · drift 6px/150f
 */

export const FPS = 30;

/** morph/crossfade بين كل مشهدين — ممنوع hard cut */
export const FADE = ${FADE};

export type VoiceClip = { file: string; at: number; frames: number };

export type SceneTiming = {
  id: number;
  kind: "intro" | "question" | "outro";
  name: string;
  from: number;
  frames: number;
  vo: VoiceClip;
  answer?: VoiceClip;
  countdownAt: number | null;
  revealAt: number | null;
};

export const SCENES: SceneTiming[] = ${JSON.stringify(withFrom, null, 2)};

/** مدة عداد الثواني — 3s */
export const COUNTDOWN_FRAMES = ${COUNTDOWN};

/** مشاهد الأسئلة بس */
export const QUESTIONS = SCENES.filter((s) => s.kind === "question");

/** عدد الأسئلة */
export const QUESTION_COUNT = QUESTIONS.length;

export const INTRO = SCENES[0];
export const OUTRO = SCENES[SCENES.length - 1];

/** نقاط الظهور داخل الإنترو — محسوبة من سكتات الصوت الحقيقية */
export const INTRO_BEATS = {
  label: ${introBeats[0]},
  hello: ${introBeats[1]},
  name: ${introBeats[2]},
  sponsor: ${introBeats[4]},
  ready: ${introBeats[5]},
} as const;

/** نقاط الظهور داخل الأوترو */
export const OUTRO_BEATS = {
  result: ${outroBeats[0]},
  comments: ${outroBeats[2]},
  watch: ${outroBeats[3]},
  logo: ${outroBeats[4]},
} as const;

/** إجمالي الفريمات */
export const TOTAL_FRAMES = ${total};

/** إجمالي الثواني — للعرض */
export const TOTAL_SECONDS = ${(total / FPS).toFixed(2)};

/** مقاطع التعليق الصوتي — لخفض الموسيقى تحتها (ducking −6dB) */
export const VOICE_INTERVALS: Array<[number, number]> = ${JSON.stringify(
  withFrom.flatMap((s) => {
    const list = [[s.from + s.vo.at, s.from + s.vo.at + s.vo.frames]];
    if (s.answer) list.push([s.from + s.answer.at, s.from + s.answer.at + s.answer.frames]);
    return list;
  }),
)};
`;

mkdirSync(join(ROOT, "src"), { recursive: true });
writeFileSync(join(ROOT, "src", "timing.ts"), header, "utf8");

console.log(`✅ src/timing.ts — ${total} frames (${(total / FPS).toFixed(2)}s)`);
console.log(
  withFrom
    .map(
      (s) =>
        `   ${s.name.padEnd(6)} from=${String(s.from).padStart(4)}  frames=${String(
          s.frames,
        ).padStart(3)}  ${(s.frames / FPS).toFixed(2)}s`,
    )
    .join("\n"),
);
