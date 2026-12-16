import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Interactive } from "remotion";
import { BRAND, ar } from "./ui";
import { EASE_OUT, rise } from "../style/motion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type OptionState = "idle" | "correct" | "dim";

/**
 * P8 · List Stack — صف اختيار.
 * قبل الكشف: كل الصفوف متساوية. بعد الكشف: الصح accent والباقي خافت.
 */
export const OptionRow: React.FC<{
  letter: string;
  text: string;
  delay: number;
  state: OptionState;
  revealAt: number;
  name: string;
}> = ({ letter, text, delay, state, revealAt, name }) => {
  const frame = useCurrentFrame();
  const anim = rise(frame, delay, { y: 24, blur: 6, scaleFrom: 0.98 });

  const revealed = state !== "idle";
  const rp = revealed
    ? interpolate(frame, [revealAt, revealAt + 14], [0, 1], {
        ...clamp,
        easing: EASE_OUT,
      })
    : 0;

  const isCorrect = state === "correct";
  const dim = state === "dim" ? rp : 0;

  return (
    <div style={{ ...anim, opacity: anim.opacity as number }}>
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: 20,
          padding: "20px 24px",
          minHeight: 108,
          borderRadius: 20,
          background: "rgba(255,255,255,0.055)",
          border: "1px solid rgba(255,255,255,0.16)",
          opacity: 1 - dim * 0.55,
          scale: 1 - dim * 0.015,
        }}
      >
        {/* طبقة الأكسنت — بتظهر بس للصف الصح */}
        {isCorrect ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 20,
              border: `1.5px solid ${BRAND.accent}`,
              background: `rgba(73,212,209,${0.13 * rp})`,
              boxShadow: `0 0 46px rgba(73,212,209,${0.22 * rp})`,
              opacity: rp,
              pointerEvents: "none",
            }}
          />
        ) : null}

        {/* حرف الاختيار */}
        <div
          style={{
            position: "relative",
            flex: "0 0 auto",
            width: 56,
            height: 56,
            borderRadius: 999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: isCorrect
              ? `rgba(73,212,209,${rp})`
              : "rgba(255,255,255,0.05)",
            border: isCorrect
              ? `1.5px solid rgba(73,212,209,${rp})`
              : "1.5px solid rgba(255,255,255,0.26)",
            color: isCorrect && rp > 0.5 ? "#06202A" : "rgba(255,255,255,0.92)",
            fontFamily: BRAND.arabic,
            fontSize: ar(30),
            fontWeight: 600,
            lineHeight: 1,
          }}
        >
          {letter}
        </div>

        {/* نص الاختيار — قابل للتعديل من Studio */}
        <Interactive.Div
          name={name}
          style={{
            position: "relative",
            fontFamily: BRAND.arabic,
            fontSize: ar(44) + 2,
            fontWeight: 600,
            lineHeight: 1.35,
            color: "#FFFFFF",
            textShadow: isCorrect
              ? `0 0 26px rgba(73,212,209,${0.35 * rp})`
              : undefined,
            direction: "rtl",
            textAlign: "right",
            flex: 1,
          }}
        >
          {text}
        </Interactive.Div>

        {/* علامة صح بتترسم */}
        {isCorrect ? (
          <svg
            width={34}
            height={34}
            viewBox="0 0 24 24"
            fill="none"
            style={{ flex: "0 0 auto" }}
          >
            <path
              d="M4 12.4 L9.4 17.6 L20 6.4"
              stroke={BRAND.accent}
              strokeWidth={2.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={32}
              strokeDashoffset={
                32 *
                (1 -
                  interpolate(frame, [revealAt + 6, revealAt + 24], [0, 1], {
                    ...clamp,
                    easing: EASE_OUT,
                  }))
              }
            />
          </svg>
        ) : null}
      </div>
    </div>
  );
};
