import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { scaleIn } from "../motion";
import type { Palette } from "../theme";

type Props = {
  palette: Palette;
  children: ReactNode;
  delay?: number;
  size?: number;
  style?: CSSProperties;
};

/**
 * مربع أيقونة برتقالي — 96×96 · radius 14.
 * استخدمه جوه DarkCard أو جنب النص.
 */
export const IconTile: React.FC<Props> = ({
  palette,
  children,
  delay = 0,
  size = 96,
  style,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 14,
        background: palette.accent,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.42,
        color: "#FFFFFF",
        flexShrink: 0,
        ...scaleIn(frame, delay, 0.86),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
