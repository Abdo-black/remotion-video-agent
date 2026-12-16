import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import type { CSSProperties } from "react";
import { DUO, FAMILY, M, ar } from "../style/duo";
import { Cursor, EASE_OUT, Glyph, Heart, SafeImage, Shine, Words } from "./kit";
import type { GlyphName } from "./kit";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Shell: React.FC<{ children: React.ReactNode; style?: CSSProperties }> = ({
  children,
  style,
}) => (
  <AbsoluteFill
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "140px 160px 150px",
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

const Label: React.FC<{ children: React.ReactNode; color?: string; style?: CSSProperties }> = ({
  children,
  color = DUO.muted,
  style,
}) => (
  <div
    dir="rtl"
    style={{
      fontFamily: FAMILY.arabic,
      fontSize: ar(26),
      fontWeight: 500,
      letterSpacing: "0.1em",
      color,
      ...style,
    }}
  >
    {children}
  </div>
);

/* ======================= HERO ======================= */

export const Hero: React.FC<{ label?: string; title: string; accent?: string; shine?: boolean }> = ({
  label,
  title,
  accent,
  shine = true,
}) => {
  const frame = useCurrentFrame();
  const u = interpolate(frame, [M.enter + 6, M.enter + 26], [0, 1], {
    ...clamp,
    easing: EASE_OUT,
  });

  return (
    <Shell>
      {label ? <Label style={{ marginBottom: 28 }}>{label}</Label> : null}
      <div style={{ position: "relative", padding: "0 20px" }}>
        <Words
          text={title}
          accent={accent}
          size={ar(title.length > 26 ? 96 : 132)}
          weight={700}
        />
        {shine ? <Shine delay={M.enter + 10} /> : null}
      </div>
      <div
        style={{
          marginTop: 44,
          width: 180 * u,
          height: 4,
          borderRadius: 999,
          background: DUO.orange,
          boxShadow: `0 0 22px ${DUO.orange}`,
        }}
      />
    </Shell>
  );
};

/* ======================= CHAPTER ======================= */

export const Chapter: React.FC<{ num: string; title: string; sub?: string }> = ({
  num,
  title,
  sub,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [4, 24], [0, 1], { ...clamp, easing: EASE_OUT });

  return (
    <Shell>
      <div
        dir="ltr"
        style={{
          fontFamily: FAMILY.latin,
          fontSize: 300,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.05em",
          color: DUO.orange,
          opacity: p,
          translate: `0px ${(1 - p) * 40}px`,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {num}
      </div>
      <div
        style={{
          marginTop: 8,
          width: 120 * p,
          height: 3,
          background: DUO.hairStrong,
        }}
      />
      <div style={{ marginTop: 36 }}>
        <Words text={title} size={ar(104)} weight={700} delay={12} />
      </div>
      {sub ? (
        <div style={{ marginTop: 18 }}>
          <Label>{sub}</Label>
        </div>
      ) : null}
    </Shell>
  );
};

/* ======================= COUNTER ======================= */

export const Counter: React.FC<{ label?: string; to: number; unit: string; caption?: string }> = ({
  label,
  to,
  unit,
  caption,
}) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [8, 52], [0, to], { ...clamp, easing: EASE_OUT });
  const p = interpolate(frame, [6, 26], [0, 1], { ...clamp, easing: EASE_OUT });

  return (
    <Shell>
      {label ? <Label style={{ marginBottom: 20 }}>{label}</Label> : null}
      <div dir="ltr" style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
        <div
          style={{
            fontFamily: FAMILY.latin,
            fontSize: 340,
            fontWeight: 800,
            lineHeight: 0.86,
            letterSpacing: "-0.045em",
            color: DUO.text,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {Math.round(v)}
        </div>
        <div
          style={{
            fontFamily: FAMILY.arabic,
            fontSize: ar(56),
            fontWeight: 600,
            color: DUO.orange,
            opacity: p,
            translate: `0px ${(1 - p) * 18}px`,
          }}
        >
          {unit}
        </div>
      </div>
      {caption ? (
        <div style={{ marginTop: 26 }}>
          <Label>{caption}</Label>
        </div>
      ) : null}
    </Shell>
  );
};

/* ======================= CARDS ======================= */

export type CardItem = { icon: GlyphName; text: string; sub?: string; active?: boolean };

export const Cards: React.FC<{ title?: string; items: CardItem[] }> = ({ title, items }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, M.enter], [0, 1], { ...clamp, easing: EASE_OUT });

  return (
    <Shell>
      {title ? (
        <div style={{ opacity: t, marginBottom: 48 }}>
          <Words text={title} size={ar(64)} weight={600} />
        </div>
      ) : null}
      <div style={{ display: "flex", gap: 32, justifyContent: "center", direction: "rtl" }}>
        {items.map((c, i) => {
          const d = 6 + i * 6;
          const p = interpolate(frame - d, [0, 22], [0, 1], { ...clamp, easing: EASE_OUT });
          return (
            <div
              key={c.text}
              dir="rtl"
              style={{
                width: 400,
                minHeight: 300,
                padding: 36,
                borderRadius: 24,
                background: c.active ? DUO.orange : DUO.surface,
                border: `1px solid ${c.active ? DUO.orange : DUO.hair}`,
                boxShadow: c.active ? `0 0 70px rgba(251,120,4,0.32)` : "none",
                opacity: p,
                translate: `0px ${(1 - p) * 28}px`,
                display: "flex",
                flexDirection: "column",
                gap: 20,
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: c.active ? DUO.navy : "rgba(251,120,4,0.12)",
                }}
              >
                <Glyph
                  name={c.icon}
                  size={36}
                  color={c.active ? DUO.orange : DUO.orange}
                />
              </div>
              <div
                style={{
                  fontFamily: FAMILY.arabic,
                  fontSize: ar(44),
                  fontWeight: 700,
                  color: c.active ? DUO.navy : DUO.text,
                }}
              >
                {c.text}
              </div>
              {c.sub ? (
                <div
                  style={{
                    fontFamily: FAMILY.arabic,
                    fontSize: ar(30),
                    color: c.active ? "rgba(10,18,37,0.7)" : DUO.muted,
                    lineHeight: 1.4,
                  }}
                >
                  {c.sub}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* ======================= COMPARE ======================= */

export const Compare: React.FC<{ a: string; b: string; labelA?: string; labelB?: string }> = ({
  a,
  b,
  labelA = "قبل",
  labelB = "بعد",
}) => {
  const frame = useCurrentFrame();
  const div = interpolate(frame, [8, 30], [0, 1], { ...clamp, easing: EASE_OUT });

  const panel = (side: "a" | "b") => {
    const isB = side === "b";
    const p = interpolate(frame - (isB ? 14 : 0), [0, 24], [0, 1], { ...clamp, easing: EASE_OUT });
    return (
      <div
        dir="rtl"
        style={{
          flex: 1,
          minHeight: 360,
          padding: 48,
          borderRadius: 26,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 20,
          alignItems: "center",
          background: isB ? "rgba(251,120,4,0.10)" : DUO.surface,
          border: `1px solid ${isB ? "rgba(251,120,4,0.55)" : DUO.hair}`,
          opacity: p,
          translate: `${(1 - p) * (isB ? -40 : 40)}px 0px`,
        }}
      >
        <Glyph name={isB ? "check" : "x"} size={46} color={isB ? DUO.orange : "rgba(255,255,255,0.35)"} />
        <div style={{ fontSize: ar(26), color: DUO.muted, fontFamily: FAMILY.arabic }}>{isB ? labelB : labelA}</div>
        <div
          style={{
            fontFamily: FAMILY.arabic,
            fontSize: ar(64),
            fontWeight: 700,
            color: isB ? DUO.orange : "rgba(255,255,255,0.6)",
            textAlign: "center",
          }}
        >
          {isB ? b : a}
        </div>
      </div>
    );
  };

  return (
    <Shell style={{ padding: "150px 140px 160px" }}>
      <div style={{ display: "flex", gap: 56, width: "100%", direction: "rtl" }}>
        {panel("a")}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 2,
              height: 300 * div,
              background: DUO.orange,
              opacity: 0.6,
            }}
          />
        </div>
        {panel("b")}
      </div>
    </Shell>
  );
};

/* ======================= QUOTE ======================= */

export const Quote: React.FC<{ text: string; accent?: string }> = ({ text, accent }) => {
  const frame = useCurrentFrame();
  const bar = interpolate(frame, [2, 22], [0, 1], { ...clamp, easing: EASE_OUT });

  return (
    <Shell style={{ padding: "160px 220px 170px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 48, direction: "rtl" }}>
        <div
          style={{
            width: 5,
            height: 200 * bar,
            borderRadius: 999,
            background: DUO.orange,
            boxShadow: `0 0 26px ${DUO.orange}`,
            flexShrink: 0,
          }}
        />
        <Words text={text} accent={accent} size={ar(76)} weight={700} step={5} lineHeight={1.35} />
      </div>
    </Shell>
  );
};

/* ======================= GRID ======================= */

export const Grid: React.FC<{ items: { icon: GlyphName; text: string }[] }> = ({ items }) => {
  const frame = useCurrentFrame();

  return (
    <Shell>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 400px)",
          gap: 28,
          direction: "rtl",
        }}
      >
        {items.map((it, i) => {
          const p = interpolate(frame - i * 4, [0, 20], [0, 1], { ...clamp, easing: EASE_OUT });
          return (
            <div
              key={it.text}
              dir="rtl"
              style={{
                height: 220,
                borderRadius: 22,
                background: DUO.surface,
                border: `1px solid ${DUO.hair}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                opacity: p,
                scale: 0.94 + p * 0.06,
              }}
            >
              <Glyph name={it.icon} size={44} color={DUO.orange} />
              <div style={{ fontFamily: FAMILY.arabic, fontSize: ar(32), fontWeight: 600, color: DUO.text }}>
                {it.text}
              </div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* ======================= LIST ======================= */

export const List: React.FC<{ title?: string; items: string[]; bad?: boolean }> = ({
  title,
  items,
  bad = false,
}) => {
  const frame = useCurrentFrame();

  return (
    <Shell style={{ alignItems: "flex-start", padding: "150px 260px 160px" }}>
      {title ? (
        <div style={{ marginBottom: 44, alignSelf: "center" }}>
          <Words text={title} size={ar(64)} weight={700} />
        </div>
      ) : null}
      <div style={{ display: "flex", flexDirection: "column", gap: 22, width: "100%", direction: "rtl" }}>
        {items.map((it, i) => {
          const p = interpolate(frame - 4 - i * 5, [0, 20], [0, 1], { ...clamp, easing: EASE_OUT });
          return (
            <div
              key={it}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 26,
                padding: "24px 32px",
                borderRadius: 18,
                background: "rgba(16,27,51,0.75)",
                border: `1px solid ${DUO.hair}`,
                opacity: p,
                translate: `${(1 - p) * 60}px 0px`,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 999,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: bad ? "rgba(255,255,255,0.06)" : "rgba(251,120,4,0.14)",
                  flexShrink: 0,
                }}
              >
                <Glyph
                  name={bad ? "x" : "check"}
                  size={24}
                  color={bad ? "rgba(255,255,255,0.45)" : DUO.orange}
                  width={2.4}
                />
              </div>
              <div
                style={{
                  fontFamily: FAMILY.arabic,
                  fontSize: ar(44),
                  fontWeight: 600,
                  color: DUO.text,
                }}
              >
                {it}
              </div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* ======================= IMAGE ======================= */

export const ImageFull: React.FC<{ src: string; label?: string }> = ({ src, label }) => {
  const frame = useCurrentFrame();
  const push = interpolate(frame, [0, 180], [1, 1.04], { ...clamp, easing: Easing.linear });
  const drift = Math.sin((frame / 150) * Math.PI * 2) * 6;
  const p = interpolate(frame, [0, 20], [0, 1], { ...clamp, easing: EASE_OUT });
  const chip = interpolate(frame, [18, 38], [0, 1], { ...clamp, easing: EASE_OUT });

  return (
    <AbsoluteFill style={{ padding: "128px 120px 140px" }}>
      <div
        style={{
          position: "relative",
          flex: 1,
          borderRadius: 28,
          overflow: "hidden",
          border: `1px solid ${DUO.hair}`,
          opacity: p,
        }}
      >
        <SafeImage
          src={src}
          label={src}
          style={{
            width: "100%",
            height: "100%",
            scale: push,
            translate: `0px ${drift}px`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(10,18,37,0.85) 0%, rgba(10,18,37,0) 42%)",
          }}
        />
        {label ? (
          <div
            dir="rtl"
            style={{
              position: "absolute",
              bottom: 44,
              right: 48,
              padding: "14px 30px",
              borderRadius: 999,
              background: "rgba(10,18,37,0.8)",
              border: `1px solid ${DUO.hair}`,
              fontFamily: FAMILY.arabic,
              fontSize: ar(30),
              fontWeight: 600,
              color: DUO.text,
              opacity: chip,
              translate: `0px ${(1 - chip) * 12}px`,
            }}
          >
            {label}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* ======================= WINDOW MOCK ======================= */

export const WindowMock: React.FC<{ text: string; label?: string }> = ({ text, label = "أنت" }) => {
  const frame = useCurrentFrame();
  const outer = interpolate(frame, [0, 20], [0, 1], { ...clamp, easing: EASE_OUT });
  const fill = interpolate(frame, [10, 50], [0, 1], { ...clamp, easing: EASE_OUT });
  const reveal = interpolate(frame, [46, 66], [0, 1], { ...clamp, easing: EASE_OUT });

  return (
    <Shell>
      <div
        dir="ltr"
        style={{
          width: 1180,
          borderRadius: 24,
          background: DUO.panel,
          border: `1px solid ${DUO.hair}`,
          boxShadow: "0 40px 120px -40px rgba(0,0,0,0.7)",
          overflow: "hidden",
          opacity: outer,
          translate: `0px ${(1 - outer) * 24}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "18px 22px",
            borderBottom: `1px solid ${DUO.hair}`,
            background: "rgba(255,255,255,0.02)",
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{ width: 12, height: 12, borderRadius: 999, background: "rgba(255,255,255,0.16)" }}
            />
          ))}
          <div
            style={{
              marginLeft: 18,
              fontFamily: FAMILY.mono,
              fontSize: 18,
              color: DUO.muted,
              letterSpacing: "0.08em",
            }}
          >
            stickory / scene-01
          </div>
        </div>

        <div style={{ padding: "54px 56px 46px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[440, 620, 520].map((w, i) => (
              <div
                key={i}
                style={{
                  width: w * fill,
                  height: 18,
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.10)",
                }}
              />
            ))}
          </div>

          <div
            style={{
              marginTop: 34,
              height: 6,
              borderRadius: 999,
              background: "rgba(255,255,255,0.08)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${fill * 100}%`,
                height: "100%",
                background: DUO.orange,
                boxShadow: `0 0 16px ${DUO.orange}`,
              }}
            />
          </div>

          <div
            dir="rtl"
            style={{
              marginTop: 40,
              fontFamily: FAMILY.arabic,
              fontSize: ar(52),
              fontWeight: 700,
              color: DUO.text,
              opacity: reveal,
              translate: `0px ${(1 - reveal) * 16}px`,
            }}
          >
            {text}
          </div>
        </div>
      </div>
      <div style={{ marginTop: 26 }}>
        <Label color="rgba(255,255,255,0.35)">
          <span dir="rtl">{label}</span>
        </Label>
      </div>
    </Shell>
  );
};

/* ======================= STEPS ======================= */

export const Steps: React.FC<{ items: string[] }> = ({ items }) => {
  const frame = useCurrentFrame();
  const line = interpolate(frame, [4, 34], [0, 1], { ...clamp, easing: EASE_OUT });

  return (
    <Shell>
      <div style={{ position: "relative", display: "flex", gap: 34, direction: "rtl" }}>
        <div
          style={{
            position: "absolute",
            top: 46,
            right: 40,
            left: 40,
            height: 2,
            background: DUO.hairStrong,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 46,
            right: 40,
            width: `calc(${line * 100}% - 80px)`,
            height: 2,
            background: DUO.orange,
          }}
        />
        {items.map((it, i) => {
          const p = interpolate(frame - 6 - i * 5, [0, 18], [0, 1], { ...clamp, easing: EASE_OUT });
          return (
            <div
              key={it}
              style={{
                width: 260,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 22,
                opacity: p,
                translate: `0px ${(1 - p) * 18}px`,
              }}
            >
              <div
                style={{
                  width: 92,
                  height: 92,
                  borderRadius: 999,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: DUO.navy,
                  border: `1px solid ${DUO.orange}`,
                  fontFamily: FAMILY.latin,
                  fontSize: 34,
                  fontWeight: 800,
                  color: DUO.orange,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {i + 1}
              </div>
              <div
                dir="rtl"
                style={{
                  fontFamily: FAMILY.arabic,
                  fontSize: ar(34),
                  fontWeight: 600,
                  color: DUO.text,
                  textAlign: "center",
                }}
              >
                {it}
              </div>
            </div>
          );
        })}
      </div>
    </Shell>
  );
};

/* ======================= CTA (موس بيضغط) ======================= */

export const CTA: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const frame = useCurrentFrame();
  const k = compact ? 1 / 3 : 1;
  const f = (n: number) => n * k;

  const title = interpolate(frame, [0, f(24)], [0, 1], { ...clamp, easing: EASE_OUT });
  const card = interpolate(frame - f(24), [0, f(30)], [0, 1], { ...clamp, easing: EASE_OUT });
  const subIn = interpolate(frame - f(54), [0, f(12)], [0, 1], { ...clamp, easing: EASE_OUT });
  const likeIn = interpolate(frame - f(66), [0, f(18)], [0, 1], { ...clamp, easing: EASE_OUT });

  // الموس: مسار قوسي ease-out
  const cursorIn = interpolate(frame, [f(84), f(110)], [0, 1], { ...clamp, easing: EASE_OUT });
  const hover = interpolate(frame, [f(110), f(126)], [0, 1], { ...clamp, easing: EASE_OUT });
  const press1 = interpolate(frame, [f(126), f(130), f(134)], [1, 0.96, 1], clamp);
  const filled = interpolate(frame, [f(134), f(150)], [0, 1], { ...clamp, easing: EASE_OUT });
  const ripple = interpolate(frame, [f(134), f(172)], [0, 1], clamp);

  const moveToLike = interpolate(frame, [f(172), f(196)], [0, 1], { ...clamp, easing: EASE_OUT });
  const press2 = interpolate(frame, [f(196), f(200), f(204)], [1, 0.9, 1], clamp);
  const likeOn = interpolate(frame, [f(200), f(214)], [0, 1], { ...clamp, easing: EASE_OUT });
  const lineIn = interpolate(frame - f(222), [0, f(20)], [0, 1], { ...clamp, easing: EASE_OUT });

  // مسار الموس: من تحت يمين → لزر الاشتراك → لزر اللايك
  const cx = interpolate(cursorIn, [0, 1], [1420, 1130], clamp) + moveToLike * -330;
  const cy =
    interpolate(cursorIn, [0, 1], [980, 660], clamp) -
    Math.sin(cursorIn * Math.PI) * 60 +
    moveToLike * 20;
  const cursorScale = (1 - hover * 0.04) * press1 * press2;

  return (
    <Shell>
      <div dir="rtl" style={{ textAlign: "center", opacity: title }}>
        <div
          style={{
            fontFamily: FAMILY.arabic,
            fontSize: ar(72),
            fontWeight: 700,
            color: DUO.text,
            lineHeight: 1.2,
          }}
        >
          لو وصلت لهنا…
        </div>
        <div
          style={{
            fontFamily: FAMILY.arabic,
            fontSize: ar(72),
            fontWeight: 700,
            color: DUO.orange,
            lineHeight: 1.2,
            marginTop: 6,
          }}
        >
          يبقى انت جادي
        </div>
      </div>

      {/* الكارت */}
      <div
        dir="rtl"
        style={{
          marginTop: 56,
          width: 900,
          padding: "46px 54px",
          borderRadius: 28,
          background: "rgba(16,27,51,0.9)",
          border: `1px solid ${DUO.hair}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32,
          opacity: card,
          translate: `0px ${(1 - card) * 26}px`,
          boxShadow: "0 50px 120px -50px rgba(0,0,0,0.8)",
        }}
      >
        {/* لايك */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            padding: "18px 30px",
            borderRadius: 999,
            border: `1px solid ${likeOn > 0.5 ? "rgba(251,120,4,0.55)" : DUO.hair}`,
            background: likeOn > 0.5 ? "rgba(251,120,4,0.14)" : "transparent",
            opacity: likeIn,
            scale: press2,
          }}
        >
          <Heart size={44} fill={likeOn > 0.5 ? DUO.orange : "transparent"} stroke={DUO.text} />
          <div style={{ fontFamily: FAMILY.arabic, fontSize: ar(36), fontWeight: 600, color: DUO.text }}>
            لايك
          </div>
        </div>

        {/* اشتراك */}
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              position: "relative",
              padding: "20px 52px",
              borderRadius: 999,
              overflow: "hidden",
              border: `2px solid ${DUO.orange}`,
              background: `rgba(251,120,4,${filled})`,
              scale: (1 + hover * 0.04) * press1,
              boxShadow: hover > 0.5 ? `0 0 ${60 * hover}px rgba(251,120,4,0.45)` : "none",
              opacity: subIn,
            }}
          >
            <div
              style={{
                fontFamily: FAMILY.arabic,
                fontSize: ar(40),
                fontWeight: 700,
                color: filled > 0.5 ? DUO.navy : DUO.orange,
              }}
            >
              اشترك
            </div>
            {/* ripple */}
            <div
              style={{
                position: "absolute",
                inset: -2,
                borderRadius: 999,
                border: `2px solid ${DUO.orange}`,
                opacity: ripple > 0.02 && ripple < 1 ? (1 - ripple) * 0.9 : 0,
                scale: 1 + ripple * 0.55,
              }}
            />
          </div>
          {filled > 0.4 ? (
            <div style={{ opacity: filled > 0.8 ? 1 : 0 }}>
              <Glyph name="check" size={44} color={DUO.orange} width={2.6} />
            </div>
          ) : null}
        </div>
      </div>

      <div
        style={{
          marginTop: 40,
          opacity: lineIn,
          translate: `0px ${(1 - lineIn) * 14}px`,
        }}
      >
        <Label color="rgba(255,255,255,0.45)">وفيه فيديو تاني تحت… شوفه بعد ده</Label>
      </div>

      {/* الموس */}
      <div
        style={{
          position: "absolute",
          left: cx,
          top: cy,
          opacity: cursorIn > 0 ? 1 : 0,
          scale: cursorScale,
        }}
      >
        <Cursor size={44} />
      </div>
    </Shell>
  );
};

/* ======================= OUTRO ======================= */

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 24], [0, 1], { ...clamp, easing: EASE_OUT });
  const line = interpolate(frame, [18, 44], [0, 1], { ...clamp, easing: EASE_OUT });

  return (
    <Shell>
      <div style={{ scale: 0.9 + p * 0.1, opacity: p }}>
        <Img
          src={staticFile("logo.png")}
          style={{
            width: 190,
            height: 190,
            borderRadius: 999,
            border: `1px solid rgba(73,212,209,0.35)`,
          }}
        />
      </div>
      <div
        dir="ltr"
        style={{
          marginTop: 30,
          fontFamily: FAMILY.latin,
          fontSize: 46,
          fontWeight: 700,
          letterSpacing: "0.02em",
          color: DUO.text,
          opacity: p,
        }}
      >
        Stickory Lab
      </div>
      <div
        style={{
          marginTop: 26,
          width: 200 * line,
          height: 4,
          borderRadius: 999,
          background: DUO.orange,
          boxShadow: `0 0 22px ${DUO.orange}`,
        }}
      />
      <div style={{ marginTop: 34, opacity: line }}>
        <Label>الفيديو الجاي… هيكون أحسن</Label>
      </div>
    </Shell>
  );
};
