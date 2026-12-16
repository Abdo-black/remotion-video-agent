import React from "react";
import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { AnswerBadge, CountdownRing } from "../components/CountdownRing";
import { OptionRow } from "../components/OptionRow";
import { BRAND, RTL, ar } from "../components/ui";
import type { QuizQuestion } from "../quiz-data";
import { LETTERS } from "../quiz-data";
import { EASE_OUT, drift, progress, rise } from "../style/motion";
import { theme } from "../style/theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const safe = theme.canvas.safeArea;

/**
 * مشهد السؤال — P3 · Card Reveal + P8 · List Stack + P2 · Countdown.
 * فكرة واحدة على الشاشة: سؤال واحد واختياراته.
 * الوحدات البصرية = 5: هيدر (رقم + عداد) · السؤال · قائمة الاختيارات · بادج الإجابة.
 */
export const QuestionScene: React.FC<{
  q: QuizQuestion;
  n: number;
  total: number;
  countdownAt: number;
  revealAt: number;
}> = ({ q, n, total, countdownAt, revealAt }) => {
  const frame = useCurrentFrame();

  const header = rise(frame, 0, { y: 20, blur: 6, scaleFrom: 0.98 });
  const card = rise(frame, 4, { y: 32, blur: 8, scaleFrom: 0.97 });
  const barP = progress(frame, 8, 24);

  const ringExit = interpolate(frame, [revealAt, revealAt + 14], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });

  const pad = String(n).padStart(2, "0");
  const totalPad = String(total).padStart(2, "0");

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        paddingTop: safe.top,
        paddingBottom: safe.bottom,
        paddingLeft: safe.sides,
        paddingRight: safe.sides,
      }}
    >
      {/* هيدر: رقم السؤال + شريط التقدم (يمين) · العداد (شمال) */}
      <div
        style={{
          ...header,
          display: "flex",
          flex: "0 0 auto",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontFamily: BRAND.arabic,
              fontSize: ar(26),
              fontWeight: 600,
              letterSpacing: "0.02em",
              color: "rgba(242,247,249,0.72)",
            }}
          >
            سؤال
          </div>
          <div dir="ltr" style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span
              style={{
                fontFamily: BRAND.latin,
                fontSize: 52,
                fontWeight: 800,
                color: BRAND.text,
                fontVariantNumeric: "tabular-nums",
                lineHeight: 1,
              }}
            >
              {pad}
            </span>
            <span
              style={{
                fontFamily: BRAND.latin,
                fontSize: 28,
                fontWeight: 700,
                color: "rgba(242,247,249,0.38)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              /{totalPad}
            </span>
          </div>
          <div
            style={{
              width: 200,
              height: 2,
              borderRadius: 999,
              background: "rgba(255,255,255,0.12)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: (n / total) * 200 * barP,
                height: "100%",
                background: BRAND.accent,
                boxShadow: `0 0 12px ${BRAND.accent}`,
              }}
            />
          </div>
        </div>

        <div style={{ position: "relative", width: 168, height: 168 }}>
          <div style={{ opacity: 1 - ringExit }}>
            <CountdownRing startAt={countdownAt} />
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 999,
              border: `1.5px solid rgba(73,212,209,${0.5 * ringExit})`,
              background: `rgba(73,212,209,${0.12 * ringExit})`,
              opacity: ringExit,
              scale: 0.82 + 0.18 * ringExit,
            }}
          >
            <svg width={64} height={64} viewBox="0 0 24 24" fill="none">
              <path
                d="M4 12.4 L9.4 17.6 L20 6.4"
                stroke={BRAND.accent}
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={32}
                strokeDashoffset={
                  32 *
                  (1 -
                    interpolate(frame, [revealAt + 4, revealAt + 20], [0, 1], {
                      ...clamp,
                      easing: EASE_OUT,
                    }))
                }
              />
            </svg>
          </div>
        </div>
      </div>

      {/* منطقة المحتوى — متمركزة رأسيًا */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 30,
          paddingBottom: 60,
        }}
      >
        {/* السؤال */}
        <div
          style={{
            ...card,
            translate: `0px ${drift(frame, 4, 160)}px`,
            padding: "38px 42px",
            minHeight: 236,
            display: "flex",
            alignItems: "center",
            borderRadius: 28,
            background: "rgba(255,255,255,0.075)",
            border: "1px solid rgba(255,255,255,0.16)",
            backdropFilter: "blur(18px)",
            boxShadow: "0 24px 60px -28px rgba(0,0,0,0.55)",
          }}
        >
          <Interactive.Div
            name={`السؤال ${pad}`}
            style={{
              ...RTL,
              fontFamily: BRAND.arabic,
              fontSize: ar(64) + 2,
              fontWeight: 700,
              lineHeight: 1.32,
              color: BRAND.text,
              width: "100%",
            }}
          >
            {q.question}
          </Interactive.Div>
        </div>

        {/* الاختيارات */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {q.options.map((text, i) => {
            const revealed = frame >= revealAt;
            const isCorrect = i + 1 === q.correct;
            return (
              <OptionRow
                key={`${q.id}-${i}`}
                name={`اختيار ${LETTERS[i]} — سؤال ${pad}`}
                letter={LETTERS[i]}
                text={text}
                delay={8 + i * theme.motion.stagger}
                revealAt={revealAt}
                state={revealed ? (isCorrect ? "correct" : "dim") : "idle"}
              />
            );
          })}
        </div>
      </div>

      {/* بادج الإجابة الصحيحة — في المساحة الفاضية تحت */}
      <div
        style={{
          position: "absolute",
          bottom: safe.bottom + 72,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        {frame >= revealAt ? <AnswerBadge delay={revealAt + 2} /> : null}
      </div>
    </div>
  );
};
