import React from "react";
import { useCurrentFrame } from "remotion";
import { rise } from "../motion";
import { theme, type Palette } from "../theme";

type Props = {
  brand: string;
  tagline?: string;
  palette: Palette;
  delay?: number;
  /** ارتفاع الشريط */
  height?: number;
};

/**
 * الهيدر الثابت — لوجو + تاجلاين.
 * توقيع نمط Mutqin: بيفضل ظاهر في كل المشاهد.
 */
export const BrandFrame: React.FC<Props> = ({
  brand,
  tagline,
  palette,
  delay = 0,
  height = 90,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "absolute",
        top: theme.canvas.safeArea.top - 110,
        left: theme.canvas.safeArea.sides,
        right: theme.canvas.safeArea.sides,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        direction: "rtl",
        opacity: rise(frame, delay, { y: 10, blur: 2, scaleFrom: 1 }).opacity,
      }}
    >
      {/* اللوجو */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            background: `linear-gradient(135deg, ${palette.accent}, ${palette.accentSoft})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: theme.typography.families.latin,
            fontWeight: 900,
            fontSize: 24,
            color: "#FFFFFF",
          }}
        >
          {brand.slice(0, 1).toUpperCase()}
        </div>
        <div
          style={{
            fontFamily: theme.typography.families.latin,
            fontWeight: 800,
            fontSize: 26,
            letterSpacing: "-0.02em",
            color: palette.text,
          }}
        >
          {brand}
        </div>
      </div>

      {/* التاجلاين */}
      {tagline && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 20px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.08)",
            fontFamily: theme.typography.families.arabic,
            fontSize: 20,
            fontWeight: 500,
            color: palette.textMuted,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              background: palette.accent,
            }}
          />
          {tagline}
        </div>
      )}
    </div>
  );
};
