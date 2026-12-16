import React from "react";
import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { BRAND, DrawLine, LogoMark, RTL, Wordmark, ar } from "../components/ui";
import { EASE_IN, drift, rise, wipe } from "../style/motion";
import { theme } from "../style/theme";
import { INTRO_BEATS } from "../timing";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const safe = theme.canvas.safeArea;

/**
 * الإنترو — P1 · Hero Word.
 * الهوك (أول 0.8s) هو العنوان، مفهوم من غير صوت.
 */
export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();

  const logoIn = rise(frame, INTRO_BEATS.sponsor, {
    y: 24,
    blur: 8,
    scaleFrom: 0.9,
  });
  const nameIn = rise(frame, INTRO_BEATS.name, {
    y: 26,
    blur: 6,
    scaleFrom: 0.98,
  });
  const nameOut = interpolate(
    frame,
    [INTRO_BEATS.ready - 18, INTRO_BEATS.ready - 4],
    [1, 0],
    { ...clamp, easing: EASE_IN },
  );

  return (
    <div dir="rtl" style={{ position: "absolute", inset: 0 }}>
      {/* وردمارك البراند */}
      <div
        style={{
          position: "absolute",
          top: safe.top + 40,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(frame, [0, 14], [0, 1], clamp),
          translate: `0px ${drift(frame, 3, 170)}px`,
        }}
      >
        <Wordmark size={24} opacity={0.9} />
      </div>

      {/* اللوجو — بيظهر مع ذكر الرعاية */}
      <div
        style={{
          position: "absolute",
          top: 500,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          ...logoIn,
        }}
      >
        <LogoMark size={208} />
      </div>

      {/* العنوان */}
      <div
        style={{
          position: "absolute",
          top: 772,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          ...wipe(frame, 2, 20),
        }}
      >
        <Interactive.Div
          name="عنوان الإنترو"
          style={{
            fontFamily: BRAND.arabic,
            fontSize: ar(112),
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: "#FFFFFF",
            textShadow: "0 8px 60px rgba(73,212,209,0.18)",
            textAlign: "center",
          }}
        >
          اختبار البرمجة
        </Interactive.Div>
      </div>

      {/* خط الأكسنت */}
      <div
        style={{
          position: "absolute",
          top: 962,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <DrawLine width={240} delay={22} thickness={3} />
      </div>

      {/* الاسم */}
      <div
        style={{
          position: "absolute",
          top: 1012,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          ...nameIn,
          opacity: (nameIn.opacity as number) * nameOut,
        }}
      >
        <Interactive.Div
          name="اسم المتحدث"
          style={{
            ...RTL,
            fontFamily: BRAND.arabic,
            fontSize: ar(64),
            fontWeight: 700,
            color: "rgba(242,247,249,0.92)",
            textAlign: "center",
          }}
        >
          أنا عبدالرحمن عماد
        </Interactive.Div>
      </div>

      {/* شريط المعلومات */}
      <div
        style={{
          position: "absolute",
          top: 1168,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          ...rise(frame, INTRO_BEATS.ready, { y: 22, blur: 6, scaleFrom: 0.98 }),
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "18px 32px",
            borderRadius: 999,
            background: "rgba(73,212,209,0.12)",
            border: `1.5px solid ${BRAND.accent}55`,
            boxShadow: `0 0 44px rgba(73,212,209,0.18)`,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              background: BRAND.accent,
              boxShadow: `0 0 12px ${BRAND.accent}`,
            }}
          />
          <div
            style={{
              fontFamily: BRAND.arabic,
              fontSize: ar(34),
              fontWeight: 700,
              color: BRAND.text,
            }}
          >
            ٨ أسئلة · ٣ ثواني لكل سؤال
          </div>
        </div>
      </div>
    </div>
  );
};
