import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";

type Props = {
  children: ReactNode;
  /** توسيط رأسي (افتراضي) */
  center?: boolean;
  style?: CSSProperties;
};

/**
 * المنطقة الآمنة: بتمنع أي نص من الدخول في شريط الحالة أو أزرار المنصات.
 * top 220 · bottom 320 · sides 96
 */
export const SafeArea: React.FC<Props> = ({ children, center = true, style }) => {
  const { top, bottom, sides } = theme.canvas.safeArea;
  return (
    <AbsoluteFill
      style={{
        paddingTop: top,
        paddingBottom: bottom,
        paddingLeft: sides,
        paddingRight: sides,
        justifyContent: center ? "center" : "flex-start",
        alignItems: "center",
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
