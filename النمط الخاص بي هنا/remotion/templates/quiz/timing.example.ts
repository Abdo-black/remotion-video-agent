/**
 * timing.ts — مولَّد آليًا من مدد الصوت الحقيقية في public/voiceover.
 * ممنوع تعدّله يدوي. لو سجّلت الصوت تاني:  node scripts/sync-timing.mjs
 *
 * القيم من style.tokens.json → motion:
 *   enter 20f · exit 10f · stagger 4f · morph 8f · drift 6px/150f
 */

export const FPS = 30;

/** morph/crossfade بين كل مشهدين — ممنوع hard cut */
export const FADE = 8;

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

export const SCENES: SceneTiming[] = [
  {
    "id": 0,
    "kind": "intro",
    "name": "Intro",
    "frames": 375,
    "vo": {
      "file": "00-intro.mp3",
      "at": 12,
      "frames": 333
    },
    "countdownAt": null,
    "revealAt": null,
    "from": 0
  },
  {
    "id": 1,
    "kind": "question",
    "name": "Q01",
    "frames": 400,
    "vo": {
      "file": "q01.mp3",
      "at": 12,
      "frames": 107
    },
    "answer": {
      "file": "a01.mp3",
      "at": 229,
      "frames": 141
    },
    "countdownAt": 125,
    "revealAt": 215,
    "from": 375
  },
  {
    "id": 2,
    "kind": "question",
    "name": "Q02",
    "frames": 381,
    "vo": {
      "file": "q02.mp3",
      "at": 12,
      "frames": 134
    },
    "answer": {
      "file": "a02.mp3",
      "at": 256,
      "frames": 95
    },
    "countdownAt": 152,
    "revealAt": 242,
    "from": 775
  },
  {
    "id": 3,
    "kind": "question",
    "name": "Q03",
    "frames": 357,
    "vo": {
      "file": "q03.mp3",
      "at": 12,
      "frames": 129
    },
    "answer": {
      "file": "a03.mp3",
      "at": 251,
      "frames": 76
    },
    "countdownAt": 147,
    "revealAt": 237,
    "from": 1156
  },
  {
    "id": 4,
    "kind": "question",
    "name": "Q04",
    "frames": 373,
    "vo": {
      "file": "q04.mp3",
      "at": 12,
      "frames": 114
    },
    "answer": {
      "file": "a04.mp3",
      "at": 236,
      "frames": 107
    },
    "countdownAt": 132,
    "revealAt": 222,
    "from": 1513
  },
  {
    "id": 5,
    "kind": "question",
    "name": "Q05",
    "frames": 380,
    "vo": {
      "file": "q05.mp3",
      "at": 12,
      "frames": 155
    },
    "answer": {
      "file": "a05.mp3",
      "at": 277,
      "frames": 73
    },
    "countdownAt": 173,
    "revealAt": 263,
    "from": 1886
  },
  {
    "id": 6,
    "kind": "question",
    "name": "Q06",
    "frames": 434,
    "vo": {
      "file": "q06.mp3",
      "at": 12,
      "frames": 122
    },
    "answer": {
      "file": "a06.mp3",
      "at": 244,
      "frames": 160
    },
    "countdownAt": 140,
    "revealAt": 230,
    "from": 2266
  },
  {
    "id": 7,
    "kind": "question",
    "name": "Q07",
    "frames": 386,
    "vo": {
      "file": "q07.mp3",
      "at": 12,
      "frames": 114
    },
    "answer": {
      "file": "a07.mp3",
      "at": 236,
      "frames": 120
    },
    "countdownAt": 132,
    "revealAt": 222,
    "from": 2700
  },
  {
    "id": 8,
    "kind": "question",
    "name": "Q08",
    "frames": 468,
    "vo": {
      "file": "q08.mp3",
      "at": 12,
      "frames": 158
    },
    "answer": {
      "file": "a08.mp3",
      "at": 280,
      "frames": 158
    },
    "countdownAt": 176,
    "revealAt": 266,
    "from": 3086
  },
  {
    "id": 99,
    "kind": "outro",
    "name": "Outro",
    "frames": 462,
    "vo": {
      "file": "09-outro.mp3",
      "at": 12,
      "frames": 414
    },
    "countdownAt": null,
    "revealAt": null,
    "from": 3554
  }
];

/** مدة عداد الثواني — 3s */
export const COUNTDOWN_FRAMES = 90;

/** مشاهد الأسئلة بس */
export const QUESTIONS = SCENES.filter((s) => s.kind === "question");

/** عدد الأسئلة */
export const QUESTION_COUNT = QUESTIONS.length;

export const INTRO = SCENES[0];
export const OUTRO = SCENES[SCENES.length - 1];

/** نقاط الظهور داخل الإنترو — محسوبة من سكتات الصوت الحقيقية */
export const INTRO_BEATS = {
  label: 0,
  hello: 14,
  name: 25,
  sponsor: 216,
  ready: 310,
} as const;

/** نقاط الظهور داخل الأوترو */
export const OUTRO_BEATS = {
  result: 0,
  comments: 124,
  watch: 224,
  logo: 274,
} as const;

/** إجمالي الفريمات */
export const TOTAL_FRAMES = 4016;

/** إجمالي الثواني — للعرض */
export const TOTAL_SECONDS = 133.87;

/** مقاطع التعليق الصوتي — لخفض الموسيقى تحتها (ducking −6dB) */
export const VOICE_INTERVALS: Array<[number, number]> = [[12,345],[387,494],[604,745],[787,921],[1031,1126],[1168,1297],[1407,1483],[1525,1639],[1749,1856],[1898,2053],[2163,2236],[2278,2400],[2510,2670],[2712,2826],[2936,3056],[3098,3256],[3366,3524],[3566,3980]];
