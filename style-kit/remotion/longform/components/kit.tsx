import React, { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Grain } from "../style/components";
import { DUO, FAMILY, M, SAFE } from "../style/duo";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN = Easing.bezier(0.7, 0, 0.84, 0);

/* ============ الخلفية ============ */

export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: DUO.navy }}>
      {/* توهج برتقالي — نبض بطيء 90f */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(900px 620px at 78% 82%, rgba(251,120,4,0.30) 0%, rgba(251,120,4,0.08) 45%, rgba(10,18,37,0) 72%)",
          opacity: interpolate(Math.sin((frame / 90) * Math.PI * 2), [-1, 1], [0.26, 0.4]),
        }}
      />
      {/* كحلي أفتح — منطقة ثانية */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(700px 520px at 18% 12%, rgba(46,104,178,0.18) 0%, rgba(10,18,37,0) 70%)",
        }}
      />
      {/* شرايط مائلة 3% */}
      <AbsoluteFill
        style={{
          opacity: 0.035,
          backgroundImage:
            "repeating-linear-gradient(-45deg, #FFFFFF 0px, #FFFFFF 1.5px, transparent 1.5px, transparent 26px)",
        }}
      />
      {/* فينيت */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(10,18,37,0) 32%, rgba(4,8,18,0.72) 100%)",
        }}
      />
      <Grain opacity={0.05} blend="soft-light" />
    </AbsoluteFill>
  );
};

/* ============ البراند: اللوجو + Stickory Lab ============ */

export const BrandChip: React.FC = () => (
  <div
    dir="ltr"
    style={{
      position: "absolute",
      top: 40,
      right: SAFE.sides,
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "8px 20px 8px 12px",
      borderRadius: 999,
      background: "rgba(16,27,51,0.92)",
      border: `1px solid ${DUO.hair}`,
      opacity: 0.94,
    }}
  >
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: 999,
        overflow: "hidden",
        border: "1px solid rgba(73,212,209,0.35)",
        background: DUO.navy,
        flexShrink: 0,
      }}
    >
      <Img
        src={staticFile("logo.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
    <div
      style={{
        fontFamily: FAMILY.latin,
        fontSize: 30,
        fontWeight: 600,
        letterSpacing: "0.01em",
        color: DUO.text,
        whiteSpace: "nowrap",
      }}
    >
      Stickory Lab
    </div>
  </div>
);

/* ============ شريط التقدم ============ */

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames - 1], [0, 1], clamp);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 4,
        background: "rgba(255,255,255,0.06)",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: `${p * 100}%`,
          background: DUO.orange,
          boxShadow: `0 0 14px ${DUO.orange}`,
        }}
      />
    </div>
  );
};

/* ============ fade بين المشاهد (ممنوع قطع جاف) ============ */

export const SceneFade: React.FC<{ children: ReactNode; fade?: number; frames?: number }> = ({
  children,
  fade = M.fade,
  frames,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const total = frames ?? durationInFrames;

  const inP = interpolate(frame, [0, fade], [0, 1], { ...clamp, easing: EASE_OUT });
  const outP = interpolate(frame, [total - fade, total], [1, 0], {
    ...clamp,
    easing: EASE_IN,
  });

  return (
    <AbsoluteFill style={{ opacity: Math.min(inP, outP) }}>{children}</AbsoluteFill>
  );
};

/* ============ نص: كلمة كلمة (عربي rtl) ============ */

export const Words: React.FC<{
  text: string;
  size: number;
  weight?: number;
  color?: string;
  accent?: string;
  delay?: number;
  step?: number;
  lineHeight?: number;
  style?: CSSProperties;
}> = ({ text, size, weight = 700, color = DUO.text, accent, delay = 0, step = M.stagger, lineHeight = 1.15, style }) => {
  const frame = useCurrentFrame();
  const words = text.split(" ").filter(Boolean);

  return (
    <div
      dir="rtl"
      style={{
        fontFamily: FAMILY.arabic,
        fontSize: size,
        fontWeight: weight,
        lineHeight,
        color,
        display: "flex",
        flexWrap: "wrap",
        gap: `0 ${Math.round(size * 0.22)}px`,
        justifyContent: "center",
        ...style,
      }}
    >
      {words.map((w, i) => {
        const p = interpolate(frame - delay - i * step, [0, M.enter], [0, 1], {
          ...clamp,
          easing: EASE_OUT,
        });
        return (
          <span
            key={`${w}-${i}`}
            style={{
              display: "inline-block",
              opacity: p,
              translate: `0px ${(1 - p) * 32}px`,
              filter: p < 0.99 ? `blur(${(1 - p) * 8}px)` : undefined,
              color: w === accent ? DUO.orange : color,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/* ============ لمعة على النص (Shine sweep) ============ */

export const Shine: React.FC<{ delay?: number; width?: number }> = ({
  delay = 26,
  width = 420,
}) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame - delay, [0, 22], [1, 0], {
    ...clamp,
    easing: Easing.bezier(0.33, 1, 0.68, 1),
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-20%",
          bottom: "-20%",
          width,
          left: `${x * 100}%`,
          background:
            "linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 48%, rgba(255,255,255,0) 100%)",
          filter: "blur(8px)",
          opacity: x > 0.01 && x < 0.99 ? 1 : 0,
          mixBlendMode: "overlay",
        }}
      />
    </div>
  );
};

/* ============ أيقونات ============ */

export type GlyphName =
  | "doc"
  | "spark"
  | "clock"
  | "code"
  | "layers"
  | "check"
  | "x"
  | "bolt"
  | "grid"
  | "palette"
  | "play"
  | "mouse"
  | "text"
  | "arrow";

const PATHS: Record<GlyphName, ReactNode> = {
  doc: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M9 10h6M9 14h6M9 18h4" />
    </>
  ),
  spark: <path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l4 3" />
    </>
  ),
  code: <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />,
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  check: <path d="M4 12.4l5.4 5.2L20 6.4" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  bolt: <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />,
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </>
  ),
  palette: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="9" cy="10" r="1.4" />
      <circle cx="15" cy="10" r="1.4" />
      <circle cx="12" cy="16" r="1.4" />
    </>
  ),
  play: <path d="M8 5l11 7-11 7z" />,
  mouse: (
    <>
      <rect x="7" y="2" width="10" height="16" rx="5" />
      <path d="M12 6v4" />
    </>
  ),
  text: <path d="M5 6h14M12 6v13M8 19h8" />,
  arrow: <path d="M20 12H5M11 6l-6 6 6 6" />,
};

export const Glyph: React.FC<{
  name: GlyphName;
  size?: number;
  color?: string;
  width?: number;
}> = ({ name, size = 40, color = DUO.orange, width = 2 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {PATHS[name]}
  </svg>
);

/* ============ الموس ============ */

export const Cursor: React.FC<{ size?: number; style?: CSSProperties }> = ({
  size = 44,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{
      filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.45))",
      ...style,
    }}
  >
    <path
      d="M5 3 L18.5 11.2 L12.6 12.6 L9.7 18.4 Z"
      fill={DUO.text}
      stroke={DUO.navy}
      strokeWidth={1.4}
      strokeLinejoin="round"
    />
  </svg>
);

/* ============ القلب ============ */

export const Heart: React.FC<{ size?: number; fill: string; stroke?: string }> = ({
  size = 46,
  fill,
  stroke,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke ?? fill} strokeWidth={1.6}>
    <path d="M12 20.3l-1.3-1.2C6.3 15.2 3.4 12.5 3.4 9.2 3.4 6.6 5.4 4.6 8 4.6c1.5 0 2.9.7 3.9 1.8 1-1.1 2.4-1.8 3.9-1.8 2.6 0 4.6 2 4.6 4.6 0 3.3-2.9 6-7.3 9.9z" />
  </svg>
);

/* ============ صورة بأمان (لو مش موجودة → بلاسهولدر) ============ */

export const SafeImage: React.FC<{
  src: string;
  style?: CSSProperties;
  label?: string;
}> = ({ src, style, label }) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  return (
    <div style={{ position: "relative", overflow: "hidden", ...style }}>
      {!failed && (
        <Img
          src={staticFile(src)}
          onError={() => setFailed(true)}
          onLoad={() => setLoaded(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: loaded ? 1 : 0,
          }}
        />
      )}
      {!loaded && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            background: "rgba(16,27,51,0.7)",
            border: `1px dashed rgba(251,120,4,0.45)`,
          }}
        >
          <Glyph name="grid" size={44} color={DUO.orange} />
          <div
            dir="ltr"
            style={{
              fontFamily: FAMILY.mono,
              fontSize: 20,
              letterSpacing: "0.06em",
              color: DUO.muted,
            }}
          >
            {label ?? src}
          </div>
        </AbsoluteFill>
      )}
    </div>
  );
};
