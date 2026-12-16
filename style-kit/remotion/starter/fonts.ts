/**
 * تحميل الخطوط — Cairo · IBM Plex Sans Arabic · Inter Tight
 * الملفات محلية في public/fonts (مفيش اعتماد على نت وقت الرندر).
 */
import { continueRender, delayRender, staticFile } from "remotion";
import { FONT_RULES } from "./fonts.data";

const handle = delayRender("Loading brand fonts");

if (typeof document !== "undefined") {
  const faces = FONT_RULES.map((rule) => {
    const face = new FontFace(
      rule.family,
      `url("${staticFile(`fonts/${rule.file}`)}")`,
      { weight: rule.weight, unicodeRange: rule.unicodeRange, display: "block" },
    );
    return face.load().then((loaded) => {
      document.fonts.add(loaded);
    });
  });

  Promise.all(faces)
    .then(() => continueRender(handle))
    .catch(() => continueRender(handle));
}
