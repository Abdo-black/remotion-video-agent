import React from "react";
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Badge,
  BrandFrame,
  Counter,
  DarkCard,
  GlowOrb,
  Grain,
  IconTile,
  KineticTitle,
  Label,
  ProgressRing,
  SafeArea,
  SoftCard,
} from "./components";
import { drift, progress, push, rise, stagger } from "./motion";
import { palettes, theme } from "./theme";

/**
 * StyleShowcase — عرض حي لنظام MONTAGE AI SIGNATURE
 * 5 مشاهد × 90f = 450f = 15s @ 30fps
 *
 * سجّله في Root.tsx:
 *   <Composition
 *     id="StyleShowcase"
 *     component={StyleShowcase}
 *     durationInFrames={450}
 *     fps={30}
 *     width={1080}
 *     height={1920}
 *   />
 */

const P = palettes["warm-arabic"];
const D = palettes["neon-dark-ui"];
const O = palettes["playful-outro"];
const M = palettes["mutqin-dark-orange"];

/* ---------- S1 · Hero Word ---------- */
const S1Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const line = progress(frame, 18, 24);

  return (
    <AbsoluteFill style={{ background: P.bg }}>
      <SafeArea>
        <Label palette={P} delay={0}>
          MONTAGE AI
        </Label>
        <div style={{ height: 32 }} />
        <KineticTitle
          text="مونتاج بالكود"
          palette={P}
          size="displayM"
          mode="wipe"
          delay={6}
          accentWord="بالكود"
        />
        <div style={{ height: 28 }} />
        <div
          style={{
            width: 120 * line,
            height: 4,
            borderRadius: 999,
            background: P.accent,
          }}
        />
      </SafeArea>
      <Grain opacity={0.04} blend="multiply" />
    </AbsoluteFill>
  );
};

/* ---------- S2 · Big Counter (dark) ---------- */
const S2Counter: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: D.bg,
        transform: `scale(${push(frame, durationInFrames)})`,
      }}
    >
      <GlowOrb color={D.accent} size={820} opacity={0.32} pulse={0.12} />
      <SafeArea>
        <Label palette={D} delay={0} tone="muted">
          CUTS PER MINUTE
        </Label>
        <div style={{ height: 24 }} />
        <Counter
          value={42}
          palette={D}
          delay={4}
          duration={44}
          color={D.accent}
          suffix="CUTS"
        />
        <div style={{ height: 40 }} />
        <ProgressRing value={0.72} color={D.accent} delay={10} size={220} stroke={8}>
          <div
            style={{
              fontFamily: theme.typography.families.mono,
              fontSize: 34,
              color: D.text,
              letterSpacing: "0.06em",
            }}
          >
            72%
          </div>
        </ProgressRing>
      </SafeArea>
      <Grain opacity={0.05} />
    </AbsoluteFill>
  );
};

/* ---------- S3 · Card Reveal + Icon Tiles ---------- */
const S3Card: React.FC = () => {
  const frame = useCurrentFrame();
  const icons = ["◐", "◇", "▤", "◎"];

  return (
    <AbsoluteFill style={{ background: P.bgAlt }}>
      <SafeArea>
        <SoftCard palette={P} delay={0} width={860}>
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }} dir="rtl">
            <div
              style={{
                fontFamily: theme.typography.families.arabic,
                fontSize: 58,
                fontWeight: 700,
                color: P.text,
                lineHeight: 1.2,
                ...rise(frame, 4, { y: 20, blur: 6 }),
              }}
            >
              نظام واحد، كل الفيديوهات
            </div>
            <div
              style={{
                fontFamily: theme.typography.families.arabic,
                fontSize: 40,
                fontWeight: 300,
                color: P.textMuted,
                lineHeight: 1.5,
                ...rise(frame, 8, { y: 16, blur: 4 }),
              }}
            >
              ألوان، حركة، إيقاع — كله محكوم بالتوكنز
            </div>

            <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
              {icons.map((icon, i) => (
                <div
                  key={icon}
                  style={{
                    width: 108,
                    height: 108,
                    borderRadius: 22,
                    background: "#FFFFFF",
                    boxShadow: theme.surfaces.cardSmall.shadow,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 44,
                    color: P.accent,
                    ...rise(frame, 14 + stagger(i), { y: 18, blur: 6 }),
                  }}
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>
        </SoftCard>
      </SafeArea>
      <Grain opacity={0.035} blend="multiply" />
    </AbsoluteFill>
  );
};

/* ---------- S4 · Outro ---------- */
const S4Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const s = progress(frame, 4, 22);
  const words = ["LIKE", "SUBSCRIBE", "KEEP EXPLORING"];

  return (
    <AbsoluteFill style={{ background: O.bg }}>
      <GlowOrb color={O.accent} size={760} opacity={0.4} pulse={0.1} />
      <SafeArea>
        <div
          style={{
            width: 320,
            height: 320,
            borderRadius: "50%",
            border: `2px solid ${O.accent}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${0.6 + 0.4 * s})`,
            opacity: s,
            boxShadow: `0 0 80px ${O.accent}66`,
          }}
        >
          <div
            style={{
              fontFamily: theme.typography.families.display,
              fontSize: 96,
              color: "#FFFFFF",
            }}
          >
            M
          </div>
        </div>

        <div style={{ height: 48 }} />

        <div
          style={{
            display: "flex",
            gap: 22,
            transform: `translateY(${drift(frame, 4, 120)}px)`,
          }}
        >
          {words.map((w, i) => (
            <div
              key={w}
              style={{
                fontFamily: theme.typography.families.latin,
                fontSize: 24,
                letterSpacing: "0.18em",
                color: i === 0 ? O.accent : O.textMuted,
                ...rise(frame, 16 + stagger(i, 5), { y: 14, blur: 4 }),
              }}
            >
              {w}
            </div>
          ))}
        </div>
      </SafeArea>
      <Grain opacity={0.05} />
    </AbsoluteFill>
  );
};

/* ---------- S5 · Mutqin Dark Orange ---------- */
const S5Mutqin: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: M.bg }}>
      <GlowOrb color={M.accent} size={880} opacity={0.3} pulse={0.08} y="36%" />
      <BrandFrame
        brand="Mutqin"
        tagline="أتقن الذكاء الاصطناعي في شغلك"
        palette={M}
        delay={2}
      />
      <SafeArea>
        <Badge palette={M} variant="solid" delay={6}>
          الريل ده ↓
        </Badge>
        <div style={{ height: 36 }} />
        <KineticTitle
          text="مونتاج بالكود"
          palette={M}
          size="displayM"
          delay={10}
          accentWord="بالكود"
        />
        <div style={{ height: 44 }} />
        <DarkCard palette={M} delay={16} width={820}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <IconTile palette={M} delay={20}>
              ✎
            </IconTile>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  fontFamily: theme.typography.families.arabic,
                  fontSize: 40,
                  fontWeight: 700,
                  color: M.text,
                }}
              >
                كتب السكريبت
              </div>
              <div
                style={{
                  width: 320,
                  height: 8,
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.18)",
                }}
              />
              <div
                style={{
                  width: 200,
                  height: 8,
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.10)",
                }}
              />
            </div>
          </div>
        </DarkCard>
        <div
          style={{
            width: 2,
            height: 120 * progress(frame, 24, 20),
            background: M.accent,
            marginTop: 8,
            opacity: 0.7,
          }}
        />
      </SafeArea>
      <Grain opacity={0.05} />
    </AbsoluteFill>
  );
};

/* ---------- Composition ---------- */
export const StyleShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: P.bg }}>
      <Series>
        <Series.Sequence durationInFrames={90}>
          <S1Hero />
        </Series.Sequence>
        <Series.Sequence durationInFrames={90}>
          <S2Counter />
        </Series.Sequence>
        <Series.Sequence durationInFrames={90}>
          <S3Card />
        </Series.Sequence>
        <Series.Sequence durationInFrames={90}>
          <S4Outro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={90}>
          <S5Mutqin />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};

export const showcaseConfig = {
  id: "StyleShowcase",
  component: StyleShowcase,
  durationInFrames: 450,
  fps: 30,
  width: 1080,
  height: 1920,
} as const;
