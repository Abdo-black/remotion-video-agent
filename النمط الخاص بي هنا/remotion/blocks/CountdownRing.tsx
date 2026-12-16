import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND, ar } from "./ui";
import { COUNTDOWN_FRAMES } from "../timing";
import { EASE_OUT, progress } from "../style/motion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * P2 · Big Counter — عداد 3 ثواني داخل حلقة.
 * بيتحرك بـ Draw (stroke-dashoffset) + Scale In لكل رقم.
 */
export const CountdownRing: React.FC<{
  size?: number;
  stroke?: number;
  startAt: number;
}> = ({ size = 168, stroke = 8, startAt }) => {
  const frame = useCurrentFrame();
  const elapsed = frame - startAt;
  const started = elapsed >= 0;

  const seconds = Math.round(COUNTDOWN_FRAMES / 30);
  const perSecond = COUNTDOWN_FRAMES / seconds;

  const filled = interpolate(elapsed, [0, COUNTDOWN_FRAMES], [0, 1], clamp);
  const digit = Math.max(1, seconds - Math.floor(Math.max(0, elapsed) / perSecond));
  const inSecond = Math.max(0, elapsed) % perSecond;

  const pop = interpolate(inSecond, [0, 9], [0.74, 1], {
    ...clamp,
    easing: EASE_OUT,
  });
  const digitOpacity = interpolate(inSecond, [0, 5], [0, 1], clamp);

  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        opacity: started ? 1 : 0.42,
      }}
    >
      <svg width={size} height={size} style={{ rotate: "-90deg" }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.10)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={BRAND.accent}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - filled)}
          style={{ filter: `drop-shadow(0 0 10px ${BRAND.accent}99)` }}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {started ? (
          <div
            dir="ltr"
            style={{
              fontFamily: BRAND.latin,
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1,
              color: BRAND.text,
              fontVariantNumeric: "tabular-nums",
              scale: pop,
              opacity: digitOpacity,
            }}
          >
            {digit}
          </div>
        ) : (
          <div
            style={{
              fontFamily: BRAND.latin,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: "rgba(242,247,249,0.40)",
            }}
          >
            <TimeIcon />
          </div>
        )}
      </div>
    </div>
  );
};

/** أيقونة ساعة صغيرة — تترسم لما العداد لسه ما بدأش */
const TimeIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const p = progress(frame, 0, 24);

  return (
    <svg width={30} height={30} viewBox="0 0 24 24" fill="none">
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke={BRAND.accent}
        strokeWidth={1.6}
        strokeDasharray={57}
        strokeDashoffset={57 * (1 - p)}
        opacity={0.7}
      />
      <path
        d="M12 7.6 V12.4 L15.4 14.2"
        stroke={BRAND.accent}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeDasharray={11}
        strokeDashoffset={11 * (1 - p)}
        opacity={0.7}
      />
    </svg>
  );
};

/** بادج «الإجابة الصحيحة» */
export const AnswerBadge: React.FC<{ delay: number; fontSize?: number }> = ({
  delay,
  fontSize = ar(34),
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, 20);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "16px 30px 16px 32px",
        borderRadius: 999,
        background: "rgba(73,212,209,0.14)",
        border: `1.5px solid ${BRAND.accent}66`,
        boxShadow: `0 0 44px rgba(73,212,209,0.22)`,
        opacity: p,
        translate: `0px ${(1 - p) * 18}px`,
        filter: p < 1 ? `blur(${(1 - p) * 6}px)` : undefined,
      }}
    >
      <CheckMark />
      <div
        style={{
          fontFamily: BRAND.arabic,
          fontSize,
          fontWeight: 700,
          color: BRAND.text,
          lineHeight: 1.2,
        }}
      >
        الإجابة الصحيحة
      </div>
    </div>
  );
};

const CheckMark: React.FC = () => (
  <svg width={30} height={30} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 12.4 L9.4 17.6 L20 6.4"
      stroke={BRAND.accent}
      strokeWidth={2.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
