import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { rise } from "../motion";
import { theme, type Palette } from "../theme";

type Props = {
  children: ReactNode;
  palette: Palette;
  variant?: "solid" | "outline" | "muted";
  delay?: number;
  style?: CSSProperties;
};

/**
 * بادج صغير — عنصر توقيع في نمط Mutqin Dark Orange.
 * solid: برتقالي كامل · outline: حدود برتقالية · muted: رمادي شفاف
 */
export const Badge: React.FC<Props> = ({
  children,
  palette,
  variant = "solid",
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();

  const look: CSSProperties =
    variant === "solid"
      ? { background: palette.accent, color: "#FFFFFF", border: "none" }
      : variant === "outline"
        ? {
            background: "transparent",
            color: palette.accent,
            border: `1.5px solid ${palette.accent}`,
          }
        : {
            background: "rgba(255,255,255,0.08)",
            color: palette.textMuted,
            border: "1px solid rgba(255,255,255,0.10)",
          };

  return (
    <div
      dir="rtl"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 28px",
        borderRadius: 999,
        fontFamily: theme.typography.families.arabic,
        fontSize: 26,
        fontWeight: 700,
        lineHeight: 1.2,
        ...look,
        ...rise(frame, delay, { y: 12, blur: 4, scaleFrom: 1 }),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
