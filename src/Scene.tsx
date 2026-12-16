import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const PAPER_BG = "#F7F4EC";
const ACCENT = "#E8641F";
const INK = "#18181B";
const MUTED = "#52525B";

const StickFigure: React.FC<{
  x: number;
  y: number;
  scale?: number;
  armAngle?: number;
  legSwing?: number;
  color?: string;
}> = ({
  x,
  y,
  scale = 1,
  armAngle = -35,
  legSwing = 0,
  color = INK,
}) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* الرأس */}
      <circle cx={0} cy={-95} r={22} fill="none" stroke={color} strokeWidth={6} />
      {/* الجذع */}
      <line x1={0} y1={-73} x2={0} y2={-15} stroke={color} strokeWidth={6} strokeLinecap="round" />
      {/* الذراعان */}
      <line
        x1={0}
        y1={-58}
        x2={-38}
        y2={-58 + armAngle}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <line
        x1={0}
        y1={-58}
        x2={38}
        y2={-58 + armAngle * 0.7}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
      />
      {/* الرجلان */}
      <line
        x1={0}
        y1={-15}
        x2={-24 - legSwing}
        y2={42}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <line
        x1={0}
        y1={-15}
        x2={24 + legSwing}
        y2={42}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
      />
    </g>
  );
};

const SceneBadge: React.FC<{ sceneNum: number; timeLabel: string }> = ({
  sceneNum,
  timeLabel,
}) => (
  <div
    style={{
      position: "absolute",
      top: 70,
      left: 60,
      right: 60,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontFamily: "sans-serif",
    }}
  >
    <span
      style={{
        backgroundColor: ACCENT,
        color: "#FFFFFF",
        padding: "10px 24px",
        borderRadius: 999,
        fontSize: 28,
        fontWeight: 700,
      }}
    >
      مشهد {sceneNum} / 6
    </span>
    <span
      style={{
        backgroundColor: "#FFFFFF",
        color: INK,
        border: `2px solid ${INK}`,
        padding: "10px 22px",
        borderRadius: 999,
        fontSize: 26,
        fontWeight: 700,
      }}
    >
      {timeLabel}
    </span>
  </div>
);

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // التوقيتات بالفريمات (30fps -> إجمالي 900 فريم = 30 ثانية)
  // مشهد 1: 0s - 4s (0 - 120)
  // مشهد 2: 4s - 8s (120 - 240)
  // مشهد 3: 8s - 14s (240 - 420)
  // مشهد 4: 14s - 21s (420 - 630)
  // مشهد 5: 21s - 27s (630 - 810)
  // مشهد 6: 27s - 30s (810 - 900)

  let sceneIndex = 1;
  let localFrame = frame;
  let timeLabel = "00:00 - 00:04";

  if (frame >= 120 && frame < 240) {
    sceneIndex = 2;
    localFrame = frame - 120;
    timeLabel = "00:04 - 00:08";
  } else if (frame >= 240 && frame < 420) {
    sceneIndex = 3;
    localFrame = frame - 240;
    timeLabel = "00:08 - 00:14";
  } else if (frame >= 420 && frame < 630) {
    sceneIndex = 4;
    localFrame = frame - 420;
    timeLabel = "00:14 - 00:21";
  } else if (frame >= 630 && frame < 810) {
    sceneIndex = 5;
    localFrame = frame - 630;
    timeLabel = "00:21 - 00:27";
  } else if (frame >= 810) {
    sceneIndex = 6;
    localFrame = frame - 810;
    timeLabel = "00:27 - 00:30";
  }

  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const progressRatio = Math.min(1, Math.max(0, frame / 900));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAPER_BG,
        color: INK,
        fontFamily: "sans-serif",
        direction: "rtl",
      }}
    >
      <SceneBadge sceneNum={sceneIndex} timeLabel={timeLabel} />

      {/* المحتوى الرئيسي حسب المشهد */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "160px 60px 200px 60px",
          textAlign: "center",
        }}
      >
        {sceneIndex === 1 && (
          <div style={{ transform: `scale(${0.9 + 0.1 * pop})` }}>
            <svg width={760} height={460} viewBox="-380 -220 760 440">
              {/* جبل من الكتب */}
              {[0, 1, 2, 3, 4].map((row) => (
                <rect
                  key={row}
                  x={-170 + row * 12}
                  y={90 - row * 34}
                  width={340 - row * 24}
                  height={28}
                  rx={6}
                  fill={row % 2 === 0 ? ACCENT : "#FFFFFF"}
                  stroke={INK}
                  strokeWidth={4}
                />
              ))}
              <StickFigure
                x={230}
                y={100}
                scale={1.3}
                armAngle={interpolate(localFrame % 30, [0, 15, 30], [-20, -65, -20])}
              />
            </svg>
            <h1 style={{ fontSize: 64, margin: "24px 0 12px", fontWeight: 800 }}>
              المهمة تبدو مستحيلة؟
            </h1>
            <p style={{ fontSize: 38, color: MUTED, margin: 0 }}>
              جبل من الكتب والقرارات المؤجلة
            </p>
          </div>
        )}

        {sceneIndex === 2 && (
          <div style={{ transform: `scale(${0.9 + 0.1 * pop})` }}>
            <svg width={760} height={460} viewBox="-380 -220 760 440">
              {/* مؤقت زمني */}
              <circle cx={-120} cy={-10} r={110} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
              <circle cx={-120} cy={-10} r={12} fill={ACCENT} />
              <line
                x1={-120}
                y1={-10}
                x2={-120}
                y2={-85}
                stroke={ACCENT}
                strokeWidth={7}
                strokeLinecap="round"
                transform={`rotate(${localFrame * 6} -120 -10)`}
              />
              <StickFigure
                x={170}
                y={95}
                scale={1.35}
                armAngle={-45}
                legSwing={Math.sin(localFrame * 0.25) * 10}
              />
            </svg>
            <h1 style={{ fontSize: 64, margin: "24px 0 12px", fontWeight: 800 }}>
              ابدأ بخطوة صغيرة اليوم
            </h1>
            <p style={{ fontSize: 38, color: ACCENT, fontWeight: 700, margin: 0 }}>
              دقائق قليلة مركزة أفضل من التسويف
            </p>
          </div>
        )}

        {sceneIndex === 3 && (
          <div style={{ transform: `scale(${0.9 + 0.1 * pop})` }}>
            <div
              style={{
                fontSize: 130,
                fontWeight: 900,
                color: ACCENT,
                lineHeight: 1.1,
              }}
            >
              اليوم {Math.min(30, Math.max(1, Math.round(interpolate(localFrame, [0, 180], [1, 30]))))}
            </div>
            <svg width={760} height={320} viewBox="-380 -160 760 320">
              <line x1={-320} y1={110} x2={320} y2={110} stroke={INK} strokeWidth={5} />
              <StickFigure
                x={interpolate(localFrame, [0, 180], [-250, 220])}
                y={105}
                scale={1.25}
                armAngle={-50}
                legSwing={Math.sin(localFrame * 0.5) * 18}
              />
            </svg>
            <h2 style={{ fontSize: 56, margin: "16px 0 10px", fontWeight: 800 }}>
              أول 30 يوماً: كسر حاجز البداية
            </h2>
            <p style={{ fontSize: 36, color: MUTED, margin: 0 }}>
              السرعة ليست في القفزات، بل في الاستمرار
            </p>
          </div>
        )}

        {sceneIndex === 4 && (
          <div style={{ transform: `scale(${0.9 + 0.1 * pop})` }}>
            <div
              style={{
                fontSize: 120,
                fontWeight: 900,
                color: INK,
                lineHeight: 1.1,
              }}
            >
              اليوم{" "}
              <span style={{ color: ACCENT }}>
                {Math.min(180, Math.max(30, Math.round(interpolate(localFrame, [0, 210], [30, 180]))))}
              </span>
            </div>
            <svg width={760} height={320} viewBox="-380 -160 760 320">
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const active = localFrame > i * 32;
                return (
                  <rect
                    key={i}
                    x={-280 + i * 100}
                    y={90 - i * 22}
                    width={72}
                    height={24 + i * 22}
                    rx={8}
                    fill={active ? ACCENT : "#E4E4E7"}
                    stroke={INK}
                    strokeWidth={4}
                  />
                );
              })}
            </svg>
            <h2 style={{ fontSize: 56, margin: "16px 0 10px", fontWeight: 800 }}>
              من 30 إلى 180 يوماً: التراكم يصنع الفارق
            </h2>
            <p style={{ fontSize: 36, color: MUTED, margin: 0 }}>
              تأثير الفائدة المركبة على العادات والمهارات
            </p>
          </div>
        )}

        {sceneIndex === 5 && (
          <div style={{ transform: `scale(${0.9 + 0.1 * pop})` }}>
            <svg width={780} height={420} viewBox="-390 -210 780 420">
              {/* رفوف مكتبة متكاملة */}
              {[0, 1, 2].map((shelf) => (
                <g key={shelf} transform={`translate(0, ${-90 + shelf * 95})`}>
                  <line x1={-320} y1={35} x2={320} y2={35} stroke={INK} strokeWidth={7} />
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((b) => (
                    <rect
                      key={b}
                      x={-290 + b * 76}
                      y={-15}
                      width={56}
                      height={48}
                      rx={4}
                      fill={(b + shelf) % 3 === 0 ? ACCENT : "#FFFFFF"}
                      stroke={INK}
                      strokeWidth={3.5}
                    />
                  ))}
                </g>
              ))}
            </svg>
            <h1 style={{ fontSize: 62, margin: "18px 0 12px", fontWeight: 800 }}>
              مكتبة كاملة بُنيت خطوة بخطوة
            </h1>
            <p style={{ fontSize: 38, color: ACCENT, fontWeight: 700, margin: 0 }}>
              ما كان ثقيلاً بالأمس أصبح طبيعياً اليوم
            </p>
          </div>
        )}

        {sceneIndex === 6 && (
          <div style={{ transform: `scale(${0.92 + 0.08 * pop})` }}>
            <div
              style={{
                width: 260,
                height: 340,
                margin: "0 auto 28px",
                backgroundColor: ACCENT,
                border: `6px solid ${INK}`,
                borderRadius: 18,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                color: "#FFFFFF",
                boxShadow: `14px 14px 0px ${INK}`,
              }}
            >
              <span style={{ fontSize: 64, fontWeight: 900 }}>1%</span>
              <span style={{ fontSize: 28, marginTop: 10, fontWeight: 700 }}>
                كل يوم أفضل
              </span>
            </div>
            <h1 style={{ fontSize: 64, margin: "10px 0 12px", fontWeight: 900 }}>
              الاستمرارية تهزم الكثافة اللحظية
            </h1>
            <p style={{ fontSize: 38, color: MUTED, margin: 0 }}>
              ابدأ الآن.. والنتيجة ستدهشك
            </p>
          </div>
        )}
      </AbsoluteFill>

      {/* شريط التقدم السفلي (30 ثانية) */}
      <div
        style={{
          position: "absolute",
          bottom: 70,
          left: 60,
          right: 60,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            fontWeight: 700,
            color: MUTED,
            marginBottom: 12,
          }}
        >
          <span>00:00</span>
          <span>المدة الكلية: 00:30</span>
        </div>
        <div
          style={{
            width: "100%",
            height: 16,
            backgroundColor: "#E4E4E7",
            borderRadius: 999,
            overflow: "hidden",
            border: `2px solid ${INK}`,
          }}
        >
          <div
            style={{
              width: `${progressRatio * 100}%`,
              height: "100%",
              backgroundColor: ACCENT,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
