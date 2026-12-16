import React from "react";
import type { CSSProperties } from "react";
import { useCurrentFrame } from "remotion";
import { rise, scaleIn, wipe } from "../motion";
import { theme, type Palette } from "../theme";

type Size = keyof typeof theme.typography.scale;

type Props = {
  text: string;
  palette: Palette;
  size?: Size;
  delay?: number;
  /** rise = طلوع · wipe = كشف أفقي · scale = تكبير */
  mode?: "rise" | "wipe" | "scale";
  /** عربي؟ يظبط الاتجاه والمقياس */
  arabic?: boolean;
  accentWord?: string;
  weight?: number;
  align?: "center" | "right" | "left";
  uppercase?: boolean;
  style?: CSSProperties;
};

/**
 * P1 · Hero Word / P6 · Quote Build
 * عنوان واحد كبير — العنصر الأساسي في أي مشهد.
 */
export const KineticTitle: React.FC<Props> = ({
  text,
  palette,
  size = "displayM",
  delay = 0,
  mode = "rise",
  arabic = true,
  accentWord,
  weight,
  align = "center",
  uppercase = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const token = theme.typography.scale[size];
  const fontSize = arabic ? token.size * theme.typography.arabicScale : token.size;

  const anim =
    mode === "wipe"
      ? wipe(frame, delay, theme.motion.enter, arabic)
      : mode === "scale"
        ? scaleIn(frame, delay, 0.9)
        : rise(frame, delay, { y: 40, blur: 10 });

  const nodes =
    accentWord && text.includes(accentWord)
      ? text.split(accentWord).flatMap((chunk, i, arr) =>
          i < arr.length - 1
            ? [
                chunk,
                <span key={`a-${i}`} style={{ color: palette.accent }}>
                  {accentWord}
                </span>,
              ]
            : [chunk],
        )
      : [text];

  return (
    <div
      dir={arabic ? "rtl" : "ltr"}
      style={{
        fontFamily: arabic
          ? theme.typography.families.arabic
          : theme.typography.families.display,
        fontSize,
        fontWeight: weight ?? token.weight,
        letterSpacing: arabic ? "0" : token.tracking,
        lineHeight: token.lineHeight,
        color: palette.text,
        textAlign: align,
        textTransform: uppercase ? "uppercase" : "none",
        maxWidth: "100%",
        ...anim,
        ...style,
      }}
    >
      {nodes}
    </div>
  );
};
