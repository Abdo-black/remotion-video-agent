import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Backdrop, Fade } from "./components/ui";
import { IntroScene } from "./scenes/Intro";
import { OutroScene } from "./scenes/Outro";
import { QuestionScene } from "./scenes/Question";
import { QUIZ } from "./quiz-data";
import { theme } from "./style/theme";
import {
  COUNTDOWN_FRAMES,
  FADE,
  INTRO_BEATS,
  OUTRO_BEATS,
  OUTRO,
  QUESTIONS,
  SCENES,
  VOICE_INTERVALS,
} from "./timing";
import "./style/fonts";

/**
 * الملفات هنا هي النسخة المطبَّعة من scripts/normalize-audio.mjs:
 *   التعليق  → −14 LUFS (TP −1.5)   → مفيش gain زيادة
 *   الموسيقى → −24 LUFS            → مفيش gain زيادة
 * القاعدة: ممنوع مضاعفة الأرقام يدوي، عشان مفيش clipping.
 */
const VOICE_GAIN = 1;
const MUSIC_GAIN = 1;
/** ducking −6dB تحت الصوت */
const DUCK = 0.5;
/** نعومة دخول/خروج الـ ducking */
const RAMP = 8;

/** خفض الموسيقى أوتوماتيك وقت الكلام */
const musicVolume = (frame: number): number => {
  let duck = 0;
  for (const [start, end] of VOICE_INTERVALS) {
    if (frame >= start - RAMP && frame <= end + RAMP) {
      const rampIn = (frame - (start - RAMP)) / RAMP;
      const rampOut = (end + RAMP - frame) / RAMP;
      duck = Math.max(duck, Math.min(1, rampIn, rampOut));
    }
  }
  return MUSIC_GAIN * (1 - duck * (1 - DUCK));
};

type Sfx = { at: number; file: string; volume: number; name: string };

/** مؤثرات — واحد لكل حدث، ومفيش SFX على كل فريم */
const SFX: Sfx[] = [];

for (const s of QUESTIONS) {
  SFX.push({ at: s.from + 2, file: "whoosh", volume: 0.20, name: "whoosh" });
  for (let i = 0; i < COUNTDOWN_FRAMES / 30; i++) {
    SFX.push({
      at: s.from + (s.countdownAt ?? 0) + i * 30,
      file: "tick",
      volume: 0.30,
      name: "tick",
    });
  }
  SFX.push({
    at: s.from + (s.revealAt ?? 0),
    file: "sub-hit",
    volume: 0.40,
    name: "sub-hit",
  });
}

SFX.push(
  { at: INTRO_BEATS.sponsor, file: "pop", volume: 0.24, name: "logo" },
  { at: INTRO_BEATS.ready, file: "pop", volume: 0.20, name: "chip" },
  { at: OUTRO.from, file: "riser", volume: 0.16, name: "riser" },
  { at: OUTRO.from + OUTRO_BEATS.comments, file: "pop", volume: 0.24, name: "cta" },
  { at: OUTRO.from + OUTRO_BEATS.logo, file: "pop", volume: 0.20, name: "logo" },
);

export const QuizVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.neutral.black }}>
      <Backdrop />

      {SCENES.map((s) => {
        if (s.kind === "question") {
          const index = QUESTIONS.indexOf(s);
          const q = QUIZ[index];

          return (
            <Sequence
              key={s.id}
              from={s.from}
              durationInFrames={s.frames + FADE}
              name={`سؤال ${q.id}`}
              layout="none"
            >
              <Fade>
                <QuestionScene
                  q={q}
                  n={q.id}
                  total={QUESTIONS.length}
                  countdownAt={s.countdownAt ?? 0}
                  revealAt={s.revealAt ?? 0}
                />
              </Fade>
            </Sequence>
          );
        }

        if (s.kind === "intro") {
          return (
            <Sequence
              key={s.id}
              from={s.from}
              durationInFrames={s.frames + FADE}
              name="إنترو"
              layout="none"
            >
              <Fade>
                <IntroScene />
              </Fade>
            </Sequence>
          );
        }

        return (
          <Sequence
            key={s.id}
            from={s.from}
            durationInFrames={s.frames + FADE}
            name="أوترو"
            layout="none"
          >
            <Fade>
              <OutroScene />
            </Fade>
          </Sequence>
        );
      })}

      {/* التعليق الصوتي — ملفات المستخدم، في مكانها بالظبط */}
      {SCENES.map((s) => (
        <Sequence
          key={`vo-${s.id}`}
          from={s.from + s.vo.at}
          durationInFrames={s.vo.frames + 4}
          name={`VO ${s.name}`}
          layout="none"
        >
          <Audio
            src={staticFile(`voiceover-norm/${s.vo.file.replace(/\.[^.]+$/, ".wav")}`)}
            volume={VOICE_GAIN}
          />
        </Sequence>
      ))}

      {/* الإجابات — بعد العداد مباشرة */}
      {SCENES.filter((s) => s.answer).map((s) => (
        <Sequence
          key={`ans-${s.id}`}
          from={s.from + (s.answer?.at ?? 0)}
          durationInFrames={(s.answer?.frames ?? 0) + 4}
          name={`Answer ${s.name}`}
          layout="none"
        >
          <Audio
            src={staticFile(`voiceover-norm/${(s.answer?.file ?? "").replace(/\.[^.]+$/, ".wav")}`)}
            volume={VOICE_GAIN}
          />
        </Sequence>
      ))}

      {/* موسيقى خلفية — B-ambient · بيد بطول الفيديو بالظبط (crossfade 1.5s بين اللفات) */}
      <Audio
        src={staticFile("music/B-ambient-bed.wav")}
        volume={musicVolume}
      />

      {/* مؤثرات */}
      {SFX.map((s, i) => (
        <Sequence
          key={`sfx-${i}`}
          from={s.at}
          durationInFrames={40}
          name={`sfx ${s.name}`}
          layout="none"
        >
          <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
