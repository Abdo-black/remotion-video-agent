import React from "react";
import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { BRAND, DrawLine, LogoMark, RTL, ar } from "../components/ui";
import { EASE_OUT, drift, rise } from "../style/motion";
import { theme } from "../style/theme";
import { OUTRO_BEATS, QUESTION_COUNT } from "../timing";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const safe = theme.canvas.safeArea;

/**
 * الأوترو — P9 · CTA.
 * الفكرة: «حليت كام سؤال صح؟» → اكتب في التعليقات → شوف الفيديو على القناة.
 */
export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();

  const labelOut = interpolate(
    frame,
    [OUTRO_BEATS.logo - 12, OUTRO_BEATS.logo + 4],
    [1, 0],
    { ...clamp, easing: EASE_OUT },
  );
  const logoIn = rise(frame, OUTRO_BEATS.logo, {
    y: 20,
    blur: 8,
    scaleFrom: 0.9,
  });
  const pulse = 1 + Math.sin((frame / 42) * Math.PI * 2) * 0.03;

  return (
    <div dir="rtl" style={{ position: "absolute", inset: 0 }}>
      {/* الترويسة: ليبل → لوجو */}
      <div
        style={{
          position: "absolute",
          top: safe.top + 30,
          left: 0,
          right: 0,
          height: 190,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            fontFamily: BRAND.arabic,
            fontSize: ar(26),
            fontWeight: 500,
            letterSpacing: "0.02em",
            color: "rgba(242,247,249,0.72)",
            opacity:
              interpolate(frame, [0, 14], [0, 1], clamp) * labelOut,
          }}
        >
          نتيجتك في الاختبار
        </div>

        <div
          style={{
            position: "absolute",
            display: "flex",
            alignItems: "center",
            gap: 18,
            ...logoIn,
          }}
        >
          <LogoMark size={124} />
          <div
            dir="ltr"
            style={{
              fontFamily: BRAND.latin,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: "rgba(242,247,249,0.72)",
            }}
          >
            STOCKORY LAB
          </div>
        </div>
      </div>

      {/* النتيجة */}
      <div
        style={{
          position: "absolute",
          top: 748,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          translate: `0px ${drift(frame, 4, 180)}px`,
        }}
      >
        <div
          dir="ltr"
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 8,
            ...rise(frame, 0, { y: 30, blur: 8, scaleFrom: 0.96 }),
          }}
        >
          <div
            style={{
              fontFamily: BRAND.latin,
              fontSize: 148,
              fontWeight: 800,
              lineHeight: 1,
              color: BRAND.accent,
              fontVariantNumeric: "tabular-nums",
              scale: pulse,
              textShadow: "0 0 60px rgba(73,212,209,0.45)",
            }}
          >
            ؟
          </div>
          <div
            style={{
              fontFamily: BRAND.latin,
              fontSize: 112,
              fontWeight: 800,
              lineHeight: 1,
              color: "rgba(242,247,249,0.45)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            /{QUESTION_COUNT}
          </div>
        </div>
      </div>

      {/* سطر توضيحي */}
      <div
        style={{
          position: "absolute",
          top: 1006,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 22,
          ...rise(frame, OUTRO_BEATS.result + 26, {
            y: 22,
            blur: 6,
            scaleFrom: 0.98,
          }),
        }}
      >
        <Interactive.Div
          name="سطر النتيجة"
          style={{
            ...RTL,
            fontFamily: BRAND.arabic,
            fontSize: ar(44),
            fontWeight: 500,
            color: "rgba(242,247,249,0.85)",
            textAlign: "center",
          }}
        >
          من {QUESTION_COUNT} أسئلة
        </Interactive.Div>
        <DrawLine width={160} delay={OUTRO_BEATS.result + 34} thickness={2} />
      </div>

      {/* CTA */}
      <div
        style={{
          position: "absolute",
          top: 1226,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          ...rise(frame, OUTRO_BEATS.comments, {
            y: 24,
            blur: 6,
            scaleFrom: 0.97,
          }),
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "22px 40px",
            borderRadius: 999,
            background: BRAND.accent,
            boxShadow: `0 0 60px rgba(73,212,209,0.40)`,
          }}
        >
          <svg width={32} height={32} viewBox="0 0 24 24" fill="none">
            <path
              d="M4 5.5h16v10H12l-4.5 3.4v-3.4H4z"
              stroke="#06202A"
              strokeWidth={1.9}
              strokeLinejoin="round"
            />
          </svg>
          <Interactive.Div
            name="نص الزر"
            style={{
              fontFamily: BRAND.arabic,
              fontSize: ar(36),
              fontWeight: 700,
              color: "#06202A",
            }}
          >
            اكتب نتيجتك في التعليقات
          </Interactive.Div>
        </div>
      </div>

      {/* سطر القناة */}
      <div
        style={{
          position: "absolute",
          top: 1352,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          ...rise(frame, OUTRO_BEATS.watch, {
            y: 20,
            blur: 6,
            scaleFrom: 0.98,
          }),
        }}
      >
        <Interactive.Div
          name="سطر القناة"
          style={{
            ...RTL,
            fontFamily: BRAND.arabic,
            fontSize: ar(34),
            fontWeight: 600,
            color: "rgba(242,247,249,0.75)",
            textAlign: "center",
          }}
        >
          شوف الفيديو كامل على قناتي
        </Interactive.Div>
      </div>
    </div>
  );
};
