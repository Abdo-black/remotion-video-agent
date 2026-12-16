import React from "react";
import { useCurrentFrame } from "remotion";
import { progress } from "../motion";
import { theme } from "../theme";

type Props = {
  /** 0 → 1 */
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  trackColor?: string;
  delay?: number;
  duration?: number;
  children?: React.ReactNode;
};

/**
 * حلقة تقدّم — بتترسم بـ stroke-dashoffset (Draw).
 * تُستخدم في العدّادات، الـ loaders، وأيقونات الإنجاز.
 */
export const ProgressRing: React.FC<Props> = ({
  value,
  size = 320,
  stroke = 10,
  color = theme.colors.accent.lime,
  trackColor = "rgba(255,255,255,0.10)",
  delay = 0,
  duration = 30,
  children,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, delay, duration);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const shown = Math.max(0, Math.min(1, value)) * p;

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - shown)}
          style={{ filter: `drop-shadow(0 0 12px ${color})` }}
        />
      </svg>
      {children && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
};
