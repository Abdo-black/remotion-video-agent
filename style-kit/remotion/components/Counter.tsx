import React from "react";
import type { CSSProperties } from "react";
import { useCurrentFrame } from "remotion";
import { count, rise } from "../motion";
import { theme, type Palette } from "../theme";

type Props = {
  value: number;
  palette: Palette;
  delay?: number;
  duration?: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  size?: number;
  color?: string;
  style?: CSSProperties;
};

/**
 * P2 · Big Counter
 * رقم بيعد من 0 للقيمة — tabular-nums إلزامي عشان الأرقام متتحركش.
 */
export const Counter: React.FC<Props> = ({
  value,
  palette,
  delay = 0,
  duration = 40,
  from = 0,
  prefix = "",
  suffix = "",
  size = theme.typography.scale.displayXL.size,
  color,
  style,
}) => {
  const frame = useCurrentFrame();
  const n = Math.round(count(frame, value, delay, duration, from));
  const anim = rise(frame, delay, { y: 24, blur: 6, scaleFrom: 0.98 });

  return (
    <div
      style={{
        fontFamily: theme.typography.families.latin,
        fontSize: size,
        fontWeight: 800,
        letterSpacing: "-0.04em",
        lineHeight: 0.92,
        color: color ?? palette.text,
        fontVariantNumeric: "tabular-nums",
        display: "flex",
        alignItems: "baseline",
        gap: 8,
        ...anim,
        ...style,
      }}
    >
      {prefix && <span style={{ fontSize: size * 0.4, opacity: 0.7 }}>{prefix}</span>}
      <span>{n.toLocaleString("en-US")}</span>
      {suffix && (
        <span
          style={{
            fontSize: size * 0.28,
            fontWeight: 500,
            color: palette.textMuted,
            letterSpacing: "0.08em",
          }}
        >
          {suffix}
        </span>
      )}
    </div>
  );
};
