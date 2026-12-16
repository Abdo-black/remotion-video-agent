import React from "react";
import type { CSSProperties } from "react";
import { useCurrentFrame } from "remotion";
import { rise } from "../motion";
import { theme, type Palette } from "../theme";

type Props = {
  children: React.ReactNode;
  palette: Palette;
  delay?: number;
  /** لون فوق الـ muted */
  tone?: "muted" | "accent" | "text";
  uppercase?: boolean;
  style?: CSSProperties;
};

/**
 * الليبل الصغير — الطبقة الثانية في الهرمية.
 * 26px · 500 · tracking 0.12em · uppercase للاتيني.
 */
export const Label: React.FC<Props> = ({
  children,
  palette,
  delay = 0,
  tone = "muted",
  uppercase = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const color =
    tone === "accent" ? palette.accent : tone === "text" ? palette.text : palette.textMuted;

  return (
    <div
      style={{
        fontFamily: theme.typography.families.latin,
        fontSize: theme.typography.scale.label.size,
        fontWeight: theme.typography.scale.label.weight,
        letterSpacing: theme.typography.scale.label.tracking,
        lineHeight: theme.typography.scale.label.lineHeight,
        textTransform: uppercase ? "uppercase" : "none",
        color,
        ...rise(frame, delay, { y: 12, blur: 4, scaleFrom: 1 }),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
