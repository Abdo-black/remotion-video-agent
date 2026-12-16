/**
 * SS+ — kit.world.tsx  (SS+ WORLD)
 *
 * "ستايل القصص العصوية" — الوضع العالمي: ليل دافي مرسوم (قمر + نجوم + جبال بنية)
 * + منحدر طلوع بعلامات دائرية + جرف + علم ذهبي + بولدَر الحلم بنقش متوهّج
 * + كروتريد ستيك ملوّنة + عملاق الشك (داكن/قرمزي) + عملاق الاستمرارية (ذهبي/ناري)
 * + شروق + ليبلات بدليل نقطي.
 *
 * مستقل: بيحتاج react + remotion + ./tokens + helpers من ./kit.
 * (التايتل النهائي: استخدم FinaleTitle من kit.tsx مع outline.)
 */

import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { CAST_ORDER, SS, SS_CAST, SS_COLORS, type WorldTone } from "./tokens";
import { drift, outFade, progress, seeded } from "./kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const W = SS.layout.width;
const H = SS.layout.height;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* ------------------------------------------------------------------ */
/*  WorldCamera — كاميرا تتحرك ببطء مستمر (drift + push + shake)        */
/* ------------------------------------------------------------------ */

/** اهتزاز الركلة — يرجع [dx, dy] */
export const kickShake = (frame: number, at?: number, amp: number = SS.motion.kickShakeAmp): [number, number] => {
  if (at === undefined || frame < at || frame > at + SS.motion.kickShakeDecay) return [0, 0];
  const k = frame - at;
  const env = 1 - k / SS.motion.kickShakeDecay;
  return [Math.sin(k * 2.4) * amp * env, Math.cos(k * 3.1) * amp * 0.6 * env];
};

export const WorldCamera: React.FC<{
  children: React.ReactNode;
  pushTo?: number;
  pushDuration?: number;
  driftAmp?: number;
  driftPeriod?: number;
  phase?: number;
  shakeAt?: number;
  shakeAmp?: number;
}> = ({
  children,
  pushTo = SS.motion.cameraPushTo,
  pushDuration = SS.motion.cameraPushDuration,
  driftAmp = SS.motion.cameraDriftAmp,
  driftPeriod = SS.motion.cameraDriftPeriod,
  phase = 0,
  shakeAt,
  shakeAmp = SS.motion.kickShakeAmp,
}) => {
  const frame = useCurrentFrame();
  const dx = drift(frame, driftAmp, driftPeriod, phase);
  const dy = drift(frame, driftAmp * 0.45, driftPeriod * 1.4, phase + 90);
  const scale = interpolate(frame, [0, Math.max(1, pushDuration)], [SS.motion.cameraPushFrom, pushTo], CLAMP);
  const [sx, sy] = kickShake(frame, shakeAt, shakeAmp);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ translate: `${dx + sx}px ${dy + sy}px`, scale: scale + 0.02 }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  WorldSky — سماء الليل + نجوم + قمر (مع اختيارية شروق)              */
/* ------------------------------------------------------------------ */

const skyRnd = seeded(41);
const STARS = Array.from({ length: SS.world.starCount }, () => ({
  x: 30 + skyRnd() * 1020,
  y: 60 + skyRnd() * 960,
  r: 1.4 + skyRnd() * 2.4,
  phase: skyRnd() * 240,
  speed: 0.5 + skyRnd() * 0.9,
}));

export const WorldSky: React.FC<{
  dawn?: number;
  moon?: boolean;
  stars?: boolean;
  moonX?: number;
  moonY?: number;
  moonR?: number;
  delay?: number;
}> = ({ dawn = 0, moon = true, stars = true, moonX = SS.world.moonX, moonY = SS.world.moonY, moonR = SS.world.moonR, delay = 0 }) => {
  const frame = useCurrentFrame();
  const d = clamp01(dawn);
  const p = progress(frame, delay, SS.motion.fadeScene);
  const haloId = `ss-moon-halo-${useId().replace(/:/g, "")}`;
  const moonFloat = drift(frame, 5, 240, 30);

  return (
    <AbsoluteFill style={{ background: SS.gradients.worldNight, overflow: "hidden", opacity: p }}>
      {/* تدرّج الفجر */}
      {d > 0 ? <AbsoluteFill style={{ background: SS.gradients.worldDawn, opacity: d }} /> : null}
      {/* توهّج دافي عند الأفق */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(70% 26% at 50% 52%, rgba(231,167,117,0.14), transparent 70%)",
          opacity: 1 - d * 0.6,
        }}
      />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id={haloId}>
            <stop offset="0%" stopColor={SS.colors.moon} stopOpacity={0.34} />
            <stop offset="42%" stopColor={SS.colors.moon} stopOpacity={0.14} />
            <stop offset="100%" stopColor={SS.colors.moon} stopOpacity={0} />
          </radialGradient>
        </defs>
        {/* النجوم */}
        {stars && d < 0.95
          ? STARS.map((s, i) => (
              <circle
                key={`star-${i}`}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill={SS.colors.star}
                opacity={(0.35 + 0.5 * (0.5 + 0.5 * Math.sin((frame + s.phase) * 0.045 * s.speed))) * (1 - d * 0.85)}
              />
            ))
          : null}
        {/* القمر */}
        {moon ? (
          <g transform={`translate(${moonX} ${moonY + moonFloat})`} opacity={1 - d * 0.75}>
            <circle r={SS.world.moonHaloR} fill={`url(#${haloId})`} />
            <circle r={moonR} fill={SS.colors.moon} style={{ filter: "drop-shadow(0 0 34px rgba(245,233,215,0.38))" }} />
            <circle cx={-moonR * 0.3} cy={-moonR * 0.24} r={moonR * 0.17} fill={SS.colors.moonCrater} opacity={0.75} />
            <circle cx={moonR * 0.26} cy={moonR * 0.1} r={moonR * 0.24} fill={SS.colors.moonCrater} opacity={0.65} />
            <circle cx={-moonR * 0.1} cy={moonR * 0.38} r={moonR * 0.11} fill={SS.colors.moonCrater} opacity={0.6} />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  MountainRange — جبال بنية بطبقات                                    */
/* ------------------------------------------------------------------ */

const MOUNTAINS_NIGHT = {
  deep: SS.colors.mountainsDeep,
  mid: SS.colors.mountains,
  front: SS.colors.mountainsFront,
};
const MOUNTAINS_DAWN = {
  deep: "#4A2A1E",
  mid: "#5A3324",
  front: "#6A3E2A",
};

export const MountainRange: React.FC<{ tone?: WorldTone; delay?: number; opacity?: number }> = ({
  tone = "night",
  delay = 0,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SS.motion.fadeScene + 6);
  const c = tone === "dawn" ? MOUNTAINS_DAWN : MOUNTAINS_NIGHT;

  return (
    <AbsoluteFill style={{ opacity: Math.min(1, p) * opacity, pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <g transform={`translate(0 ${(1 - p) * 18})`}>
          <polygon
            points="0,1040 0,900 130,790 250,880 390,730 520,840 640,705 770,830 890,750 1000,855 1080,805 1080,1040"
            fill={c.deep}
          />
          <polygon
            points="0,1050 0,950 110,880 250,975 420,855 560,955 700,835 840,945 985,865 1080,915 1080,1050"
            fill={c.mid}
          />
          <polygon
            points="0,1060 0,990 200,950 420,1015 640,960 880,1005 1080,965 1080,1060"
            fill={c.front}
            opacity={0.92}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  SlopeTrail — منحدر الطلوع + الجرف + علامات الطريق                   */
/* ------------------------------------------------------------------ */

export const SlopeTrail: React.FC<{ delay?: number; markers?: number; outAt?: number }> = ({
  delay = 0,
  markers = SS.world.markerCount,
  outAt,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, "");
  const p = progress(frame, delay, 18);
  const out = outFade(frame, outAt);
  const a = SS.world.trailStart;
  const b = SS.world.trailEnd;
  const c = SS.world.plateauEnd;
  const thick = 46;
  const surface = [
    `${a.x},${a.y}`,
    `${b.x},${b.y}`,
    `${c.x},${c.y}`,
    `${c.x},${c.y + thick}`,
    `${b.x},${b.y + thick}`,
    `${a.x},${a.y + thick}`,
  ].join(" ");
  const cracks = Array.from({ length: 9 }, (_, i) => {
    const t = (i + 1) / 10;
    const x = a.x + (b.x - a.x) * t;
    const y = a.y + (b.y - a.y) * t + thick;
    return { x, y };
  });

  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <clipPath id={`ss-trail-${uid}`}>
            <rect x={-20} y={0} width={p * (W + 60)} height={H} />
          </clipPath>
        </defs>
        <g clipPath={`url(#ss-trail-${uid})`}>
          {/* وجه الجرف الصخري */}
          <polygon points={`${a.x},${a.y + thick - 10} ${b.x},${b.y + thick - 10} ${c.x},${c.y + thick - 10} ${c.x},${H} ${a.x},${H}`} fill={SS.colors.rock} />
          {/* شقوق الصخر */}
          {cracks.map((pt, i) => (
            <line
              key={i}
              x1={pt.x}
              y1={pt.y + 24}
              x2={pt.x - 22}
              y2={H}
              stroke={SS.colors.rockLine}
              strokeWidth={3}
              opacity={0.55}
            />
          ))}
          <line x1={20} y1={1620} x2={W} y2={1420} stroke={SS.colors.rockLine} strokeWidth={2} opacity={0.45} />
          <line x1={90} y1={1790} x2={W} y2={1570} stroke={SS.colors.rockLine} strokeWidth={2} opacity={0.35} />
          {/* سطح الطريق */}
          <polygon points={surface} fill={SS.colors.path} />
          {/* حواف الطريق */}
          <polyline points={`${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}`} fill="none" stroke={SS.colors.pathLine} strokeWidth={6} strokeLinejoin="round" />
          <polyline points={`${a.x},${a.y + thick} ${b.x},${b.y + thick} ${c.x},${c.y + thick}`} fill="none" stroke={SS.colors.rockLine} strokeWidth={5} opacity={0.8} />
          {/* علامات الطريق الدائرية */}
          {Array.from({ length: markers }, (_, i) => {
            const t = (i + 1) / (markers + 1);
            const mx = a.x + (b.x - a.x) * t;
            const my = a.y + (b.y - a.y) * t + thick * 0.52;
            return (
              <g key={`m-${i}`}>
                <ellipse cx={mx} cy={my + 6} rx={SS.world.markerR + 3} ry={SS.world.markerR * 0.62} fill={SS.colors.rockLine} opacity={0.5} />
                <circle cx={mx} cy={my} r={SS.world.markerR * 0.86} fill={SS.colors.markFill} stroke={SS.colors.rockLine} strokeWidth={5} />
                <circle cx={mx - 5} cy={my - 5} r={SS.world.markerR * 0.26} fill={SS.colors.pathLine} opacity={0.7} />
              </g>
            );
          })}
          {/* حصى صغير */}
          {cracks.map((pt, i) => (
            <circle key={`p-${i}`} cx={pt.x + 34} cy={pt.y - 22} r={5} fill={SS.colors.rockLine} opacity={0.55} />
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  GoalFlag — العلم الذهبي على الحافة                                  */
/* ------------------------------------------------------------------ */

export const GoalFlag: React.FC<{ x?: number; baseY?: number; height?: number; delay?: number; outAt?: number }> = ({
  x = SS.world.flagX,
  baseY = SS.world.flagBaseY,
  height = SS.world.flagHeight,
  delay = 0,
  outAt,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SS.motion.enter);
  const out = outFade(frame, outAt);
  const wave = Math.sin(frame / 11) * 7;
  const top = baseY - height;
  const flag = `M ${x + 5} ${top + 8} Q ${x + 46 + wave} ${top + 22} ${x + 88 + wave * 1.4} ${top + 38} Q ${x + 46 + wave * 0.6} ${top + 50} ${x + 5} ${top + 64} Z`;

  return (
    <AbsoluteFill style={{ opacity: Math.min(p, out), pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <g transform={`translate(0 ${(1 - p) * 26})`}>
          <line x1={x} y1={baseY + 2} x2={x} y2={top} stroke={SS.colors.textWarm} strokeWidth={8} strokeLinecap="round" />
          <circle cx={x} cy={top} r={7} fill={SS.colors.textWarm} />
          <path d={flag} fill={SS.colors.accent} stroke={SS.colors.accentOutline} strokeWidth={4} strokeLinejoin="round" />
          <path d={flag} fill="none" stroke={SS.colors.accentSoft} strokeWidth={2} opacity={0.55} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  DreamBoulder — البولدَر الداكن بنقش ذهبي متوهّج ("حلمك")             */
/* ------------------------------------------------------------------ */

export const DreamBoulder: React.FC<{
  x?: number;
  y?: number;
  r?: number;
  delay?: number;
  outAt?: number;
  rune?: boolean;
  float?: boolean;
}> = ({ x = SS.world.boulderX, y = SS.world.boulderY, r = SS.world.boulderR, delay = 0, outAt, rune = true, float = true }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SS.motion.enter + 4);
  const out = outFade(frame, outAt);
  const draw = progress(frame, delay + 6, 16, Easing.out(Easing.cubic));
  const bob = float ? drift(frame, 4, 130, 20) : 0;
  const s = 0.82 + 0.18 * p;

  return (
    <AbsoluteFill style={{ opacity: Math.min(p, out), pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
          <circle r={r} fill="#2A2321" stroke="#4A3B33" strokeWidth={6} />
          <path d={`M ${-r * 0.62} ${-r * 0.36} A ${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.2} ${-r * 0.72}`} fill="none" stroke="#5B4A40" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
          <ellipse cx={r * 0.34} cy={r * 0.44} rx={r * 0.36} ry={r * 0.2} fill="#1C1716" opacity={0.6} />
          {rune ? (
            <g
              fill="none"
              stroke={SS.colors.accentSoft}
              strokeWidth={10}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: `drop-shadow(0 0 12px ${SS.colors.accentGlow}) drop-shadow(0 0 26px rgba(242,162,29,0.45))` }}
            >
              <path d={`M ${-r * 0.06} ${-r * 0.5} L ${-r * 0.06} ${r * 0.5}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
              <path d={`M ${-r * 0.08} ${r * 0.04} L ${r * 0.36} ${-r * 0.42}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
              <path d={`M ${-r * 0.16} ${r * 0.05} L ${r * 0.34} ${r * 0.46}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
            </g>
          ) : null}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  StickCast — كروتريد ستيك ملوّنة بتطلع المنحدر                       */
/* ------------------------------------------------------------------ */

const CastFigure: React.FC<{ x: number; y: number; color: string; p: number; bob: number }> = ({ x, y, color, p, bob }) => {
  const sc = SS.world.crowdScale * (0.65 + 0.35 * p);
  const tx = x + (1 - p) * 18;
  return (
    <g transform={`translate(${tx} ${y}) rotate(${SS.world.crowdLean}) scale(${sc})`} opacity={p}>
      <g transform={`translate(0 ${bob})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* الحد الداكن */}
        <g stroke={SS.colors.rockLine} strokeWidth={30}>
          <polyline points="0,0 -8,-28 0,-58" />
          <polyline points="0,0 8,-30 0,-58" />
          <polyline points="0,-58 0,-110" />
          <polyline points="0,-102 16,-92 26,-108" />
          <polyline points="0,-102 8,-84 20,-94" />
        </g>
        {/* اللون */}
        <g stroke={color} strokeWidth={17}>
          <polyline points="0,0 -8,-28 0,-58" />
          <polyline points="0,0 8,-30 0,-58" />
          <polyline points="0,-58 0,-110" />
          <polyline points="0,-102 16,-92 26,-108" />
          <polyline points="0,-102 8,-84 20,-94" />
        </g>
        <circle cx={0} cy={-132} r={18} fill={color} stroke={SS.colors.rockLine} strokeWidth={7} />
      </g>
    </g>
  );
};

export const StickCast: React.FC<{
  count: number;
  startX?: number;
  baseY?: number;
  spacing?: number;
  slope?: number;
  delay?: number;
  joinInterval?: number;
  colors?: readonly string[];
  outAt?: number;
  opacity?: number;
}> = ({
  count,
  startX = SS.world.crowdStartX,
  baseY = SS.world.crowdBaseY,
  spacing = SS.world.crowdSpacing,
  slope = SS.world.trailSlope,
  delay = 0,
  joinInterval = SS.beat.crowdJoin,
  colors = CAST_ORDER.map((c) => SS_CAST[c]),
  outAt,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const out = outFade(frame, outAt);

  return (
    <AbsoluteFill style={{ opacity: out * opacity, pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {Array.from({ length: count }, (_, i) => {
          const at = delay + i * joinInterval;
          if (frame < at) return null;
          const p = progress(frame, at, SS.motion.enter);
          const x = startX + i * spacing;
          const y = baseY - i * spacing * slope;
          const bob = Math.sin((frame + i * 5) / 11) * 2.2 - (1 - p) * 8;
          return <CastFigure key={i} x={x} y={y} color={colors[i % colors.length]} p={p} bob={bob} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  العملاقين — الشك (داكن/قرمزي) والاستمرارية (ذهبي/ناري)              */
/* ------------------------------------------------------------------ */

type LimbProps = {
  points: string;
  outline: string;
  fill: string;
  outlineW: number;
  fillW: number;
  stripe?: string;
  stripeW?: number;
};

const Limb: React.FC<LimbProps> = ({ points, outline, fill, outlineW, fillW, stripe, stripeW }) => (
  <>
    <polyline points={points} stroke={outline} strokeWidth={outlineW} />
    <polyline points={points} stroke={fill} strokeWidth={fillW} />
    {stripe ? <polyline points={points} stroke={stripe} strokeWidth={stripeW ?? 10} strokeDasharray="24 46" opacity={0.9} /> : null}
  </>
);

/** عملاق الشك — داكن بخطوط قرمزية وعيون متوهّجة، بيزحف من اليمين */
export const DoubtGiant: React.FC<{
  x?: number;
  baseY?: number;
  scale?: number;
  delay?: number;
  outAt?: number;
  active?: boolean;
  opacity?: number;
}> = ({
  x = SS.world.doubtGiant.x,
  baseY = SS.world.doubtGiant.baseY,
  scale = SS.world.doubtGiant.scale,
  delay = 0,
  outAt,
  active = true,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  if (frame < delay) return null;
  const p = progress(frame, delay, SS.motion.giantEnter);
  const out = outFade(frame, outAt);
  const slide = (1 - p) * SS.motion.giantEnterOffset;
  const breathe = active ? Math.sin(frame / 13) * 3 : 0;
  const lunge = active ? Math.max(0, Math.sin(frame / 16.5)) * 12 : 0;
  const body = "#2C2423";
  const dark = "#0A0808";
  const stripe = SS.colors.rivalDeep;
  const armF = `-16,-372 -96,-330 ${-142 + lunge * 0.5},${-252 - lunge * 0.3}`;
  const armB = `16,-372 -42,-286 ${-102 + lunge * 0.4},${-232 - lunge * 0.2}`;

  return (
    <AbsoluteFill style={{ opacity: Math.min(1, p * 1.2) * out * opacity, pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <g
          transform={`translate(${x + slide} ${baseY + breathe}) scale(${scale})`}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: "drop-shadow(0 18px 26px rgba(0,0,0,0.45))" }}
        >
          {/* رجل خلفية */}
          <Limb points="34,-236 104,-118 96,-6" outline={dark} fill={body} outlineW={78} fillW={58} stripe={stripe} />
          {/* ذراع خلفية */}
          <Limb points={armB} outline={dark} fill={body} outlineW={72} fillW={52} stripe={stripe} />
          {/* الجسم */}
          <Limb points="-8,-392 24,-236" outline={dark} fill={body} outlineW={92} fillW={70} stripe={stripe} stripeW={12} />
          {/* رجل أمامية */}
          <Limb points="18,-236 -42,-124 -86,-6" outline={dark} fill={body} outlineW={82} fillW={62} stripe={stripe} />
          {/* ذراع أمامية */}
          <Limb points={armF} outline={dark} fill={body} outlineW={78} fillW={58} stripe={stripe} />
          {/* الرأس */}
          <circle cx={-34} cy={-452} r={62} fill={body} stroke={dark} strokeWidth={16} />
          {/* خطوط القرمزي على الرأس */}
          <path d="M -74 -486 Q -34 -506 2 -480" stroke={stripe} strokeWidth={10} opacity={0.85} />
          {/* العيون المتوهّجة */}
          <g style={{ filter: `drop-shadow(0 0 14px ${SS.colors.rivalGlow}) drop-shadow(0 0 30px rgba(226,76,73,0.6))` }}>
            <circle cx={-58} cy={-452} r={10} fill={SS.colors.rival} />
            <circle cx={-20} cy={-448} r={9} fill={SS.colors.rival} />
          </g>
          <line x1={-76} y1={-472} x2={-40} y2={-462} stroke="#120C0C" strokeWidth={8} />
          <line x1={-4} y1={-462} x2={26} y2={-474} stroke="#120C0C" strokeWidth={8} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** عملاق الاستمرارية — ذهبي بحد برتقالي + عصابة نارية + هالة، بيطلع من تحت */
export const PersistenceGiant: React.FC<{
  x?: number;
  baseY?: number;
  scale?: number;
  delay?: number;
  outAt?: number;
  active?: boolean;
  pulseAt?: number[];
  opacity?: number;
}> = ({
  x = SS.world.persistenceGiant.x,
  baseY = SS.world.persistenceGiant.baseY,
  scale = SS.world.persistenceGiant.scale,
  delay = 0,
  outAt,
  active = true,
  pulseAt = [],
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, "");
  if (frame < delay) return null;
  const p = progress(frame, delay, SS.motion.giantEnter + 4);
  const out = outFade(frame, outAt);
  const rise = (1 - p) * 260;
  const breathe = active ? Math.sin(frame / 12.5 + 1) * 4 : 0;
  let bump = 1;
  pulseAt.forEach((at) => {
    if (frame >= at && frame <= at + SS.motion.pulseDecay) {
      bump = Math.max(bump, 1 + (SS.motion.pulseScale - 1) * (1 - (frame - at) / SS.motion.pulseDecay));
    }
  });
  const flame = Math.sin(frame / 7) * 10;
  const dark = SS.colors.accentOutline;
  const gold = `url(#ss-gold-${uid})`;

  return (
    <AbsoluteFill style={{ opacity: Math.min(1, p * 1.3) * out * opacity, pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <linearGradient id={`ss-gold-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={SS.colors.accentSoft} />
            <stop offset="52%" stopColor={SS.colors.accent} />
            <stop offset="100%" stopColor={SS.colors.accentDeep} />
          </linearGradient>
        </defs>
        <g
          transform={`translate(${x} ${baseY + breathe + rise}) scale(${scale * bump})`}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: `drop-shadow(0 0 26px rgba(242,162,29,0.45)) drop-shadow(0 18px 26px rgba(0,0,0,0.4))` }}
        >
          {/* رجل خلفية */}
          <Limb points="-4,-250 56,-118 72,0" outline={dark} fill={gold} outlineW={88} fillW={68} />
          {/* ذراع خلفية */}
          <Limb points="6,-386 -58,-330 -86,-262" outline={dark} fill={gold} outlineW={76} fillW={56} />
          {/* الجسم */}
          <Limb points="18,-412 0,-250" outline={dark} fill={gold} outlineW={98} fillW={76} />
          {/* رجل أمامية */}
          <Limb points="8,-250 -36,-128 -72,0" outline={dark} fill={gold} outlineW={92} fillW={72} />
          {/* ذراع أمامية (رفع/دفع) */}
          <Limb points="26,-390 108,-372 150,-320" outline={dark} fill={gold} outlineW={84} fillW={64} />
          {/* لمعة على الجسم */}
          <line x1={2} y1={-392} x2={-12} y2={-272} stroke={SS.colors.accentSoft} strokeWidth={9} opacity={0.55} />
          {/* الرأس */}
          <circle cx={24} cy={-470} r={62} fill={gold} stroke={dark} strokeWidth={16} />
          {/* العصابة الحمراء + ذيل اللهب */}
          <path d={`M -40 -488 Q 24 -500 88 -484`} stroke={SS.colors.rival} strokeWidth={18} />
          <path
            d={`M -36 -492 C -78 ${-508 + flame * 0.4} -112 ${-482 - flame} -146 ${-494 + flame} C -112 ${-468 + flame * 0.5} -78 ${-462} -36 -476 Z`}
            fill={SS.colors.rival}
            stroke={SS.colors.rivalDeep}
            strokeWidth={4}
          />
          {/* عيون حازمة */}
          <circle cx={10} cy={-464} r={7} fill="#3A1F08" />
          <circle cx={48} cy={-462} r={7} fill="#3A1F08" />
          <line x1={-6} y1={-482} x2={22} y2={-474} stroke="#3A1F08" strokeWidth={7} />
          <line x1={62} y1={-480} x2={36} y2={-474} stroke="#3A1F08" strokeWidth={7} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  KickBurst — انفجار الركلة/الدفعة الحاسمة                            */
/* ------------------------------------------------------------------ */

export const KickBurst: React.FC<{ x?: number; y?: number; at: number; size?: number; color?: string }> = ({
  x = SS.world.kickPoint.x,
  y = SS.world.kickPoint.y,
  at,
  size = 120,
  color = SS.colors.accentSoft,
}) => {
  const frame = useCurrentFrame();
  const dur = 22;
  if (frame < at || frame > at + dur) return null;
  const t = clamp01((frame - at) / dur);
  const ease = 1 - Math.pow(1 - t, 3);
  const spikes = Array.from({ length: 12 }, (_, i) => {
    const ang = (i / 12) * Math.PI * 2 + 0.26;
    const r0 = size * (0.35 + 0.55 * ease);
    const r1 = r0 + size * (0.55 + 0.45 * ease) * (i % 2 === 0 ? 1 : 0.62);
    return { x1: x + Math.cos(ang) * r0, y1: y + Math.sin(ang) * r0, x2: x + Math.cos(ang) * r1, y2: y + Math.sin(ang) * r1 };
  });

  return (
    <AbsoluteFill style={{ opacity: 1 - t * 0.85, pointerEvents: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <circle cx={x} cy={y} r={size * (0.3 + 0.9 * ease)} fill="none" stroke={color} strokeWidth={14 * (1 - t) + 2} opacity={0.9} />
        <circle cx={x} cy={y} r={size * (1.05 * ease)} fill="none" stroke={SS.colors.accent} strokeWidth={6 * (1 - t) + 1} opacity={0.6 * (1 - t)} />
        {spikes.map((s, i) => (
          <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={i % 2 === 0 ? color : SS.colors.accent} strokeWidth={11 * (1 - t) + 3} strokeLinecap="round" />
        ))}
        <circle cx={x} cy={y} r={size * 0.5 * (1 - t)} fill={SS.colors.sunCore} opacity={0.85 * (1 - t)} />
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  SunriseBurst — شروق + أشعة + دفء (mix-blend screen)                 */
/* ------------------------------------------------------------------ */

export const SunriseBurst: React.FC<{
  cx?: number;
  cy?: number;
  delay?: number;
  duration?: number;
  rays?: number;
  intensity?: number;
  outAt?: number;
}> = ({
  cx = SS.world.sunriseCx,
  cy = SS.world.sunriseCy,
  delay = 0,
  duration = SS.motion.sunrise,
  rays = SS.world.sunriseRays,
  intensity = 1,
  outAt,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, "");
  const p = progress(frame, delay, duration, Easing.out(Easing.cubic));
  const out = outFade(frame, outAt);
  if (p <= 0) return null;
  const k = p * intensity * out;
  const rot = frame * 0.06;

  const rayShapes = Array.from({ length: rays }, (_, i) => {
    const a = (i / rays) * Math.PI * 2;
    const half = 0.035 + (i % 3) * 0.012;
    const r0 = 90 + 40 * p;
    const r1 = 1350;
    const p1 = [cx + Math.cos(a - half) * r0, cy + Math.sin(a - half) * r0];
    const p2 = [cx + Math.cos(a + half) * r0, cy + Math.sin(a + half) * r0];
    const p3 = [cx + Math.cos(a + half * 3) * r1, cy + Math.sin(a + half * 3) * r1];
    const p4 = [cx + Math.cos(a - half * 3) * r1, cy + Math.sin(a - half * 3) * r1];
    return `${p1.join(",")} ${p2.join(",")} ${p3.join(",")} ${p4.join(",")}`;
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: Math.min(1, k * 1.1) }}>
      {/* دفء عام */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(85% 58% at ${(cx / W) * 100}% ${(cy / H) * 100}%, rgba(251,221,154,0.34) 0%, rgba(226,164,92,0.18) 32%, rgba(161,113,64,0.05) 60%, transparent 80%)`,
          mixBlendMode: "screen",
        }}
      />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", mixBlendMode: "screen" }}>
        <defs>
          <radialGradient id={`ss-sun-halo-${uid}`}>
            <stop offset="0%" stopColor={SS.colors.sunCore} stopOpacity={0.62} />
            <stop offset="32%" stopColor={SS.colors.sunCore} stopOpacity={0.26} />
            <stop offset="100%" stopColor={SS.colors.dawnHot} stopOpacity={0} />
          </radialGradient>
        </defs>
        <g transform={`rotate(${rot} ${cx} ${cy})`} opacity={0.15}>
          {rayShapes.map((pts, i) => (
            <polygon key={i} points={pts} fill={i % 2 === 0 ? SS.colors.sunCore : SS.colors.dawnHot} />
          ))}
        </g>
        <circle cx={cx} cy={cy} r={430 * p} fill={`url(#ss-sun-halo-${uid})`} />
        <circle cx={cx} cy={cy} r={58 + 30 * p} fill={SS.colors.sunCore} opacity={0.8} style={{ filter: "blur(16px)" }} />
        <circle cx={cx} cy={cy} r={32 + 16 * p} fill="#FFF3D6" opacity={0.85} />
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/*  LeaderLabel — ليبل بحد داكن + دليل نقطي لهدف                       */
/* ------------------------------------------------------------------ */

export const LeaderLabel: React.FC<{
  text: string;
  x: number;
  y: number;
  toX?: number;
  toY?: number;
  delay?: number;
  outAt?: number;
  accent?: boolean;
  size?: number;
  weight?: number;
}> = ({ text, x, y, toX, toY, delay = 0, outAt, accent = false, size = SS.world.leaderSize, weight = SS.weight.semi }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, SS.motion.labelIn);
  const out = outFade(frame, outAt, SS.motion.labelOut);
  const lp = progress(frame, delay + 3, SS.motion.leaderIn);
  const opacity = Math.min(p, out);
  if (opacity <= 0) return null;

  const startX = x;
  const startY = y + size * 0.62;
  const hasLeader = toX !== undefined && toY !== undefined;
  const ex = hasLeader ? startX + (toX - startX) * lp : 0;
  const ey = hasLeader ? startY + (toY - startY) * lp : 0;

  return (
    <>
      {hasLeader ? (
        <AbsoluteFill style={{ opacity, pointerEvents: "none" }}>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            <line
              x1={startX}
              y1={startY}
              x2={ex}
              y2={ey}
              stroke={SS.label.leaderColor}
              strokeWidth={4}
              strokeDasharray={SS.label.leaderDash}
              strokeLinecap="round"
            />
            <circle cx={ex} cy={ey} r={SS.label.leaderDot + 2} fill={SS.label.leaderColor} opacity={lp} />
          </svg>
        </AbsoluteFill>
      ) : null}
      <div
        style={{
          position: "absolute",
          top: y - size * 0.62,
          left: x,
          translate: `-50% 0px`,
          direction: "rtl",
          fontFamily: SS.fonts.display,
          fontWeight: weight,
          fontSize: size,
          lineHeight: 1.2,
          color: accent ? SS.colors.accentSoft : SS.colors.textWarm,
          WebkitTextStroke: SS.label.strokeWorld,
          paintOrder: "stroke fill",
          textShadow: accent ? "0 0 22px rgba(242,162,29,0.4), 0 4px 12px rgba(0,0,0,0.65)" : "0 4px 12px rgba(0,0,0,0.65)",
          whiteSpace: "nowrap",
          opacity,
          scale: 0.92 + 0.08 * p,
        }}
      >
        {text}
      </div>
    </>
  );
};

export const WORLD_BOUNDS = { width: W, height: H } as const;
export const WORLD_INK = SS_COLORS.rockLine;
