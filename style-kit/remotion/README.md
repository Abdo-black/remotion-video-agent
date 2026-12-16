# remotion/ — كود جاهز

> كل حاجة هنا مبنية على `STYLE.md` و `style.tokens.json`. متعدّلش القيم يدوي في الكومبوزيشن.

## الملفات

| الملف | الدور |
|---|---|
| `theme.ts` | الألوان · التايبوغرافي · الأسطح · الكانفس · 7 باليتات |
| `motion.ts` | كل الحركة: `rise` · `wipe` · `scaleIn` · `drift` · `push` · `count` · `morph` + hooks |
| `components/` | 12 كومبوننت جاهز (بريميتيفس النمط) |
| `blocks/` | بلوكات مشهد جاهزة: `Backdrop` · `Fade` · `Wordmark` · `LogoMark` · `DrawLine` · `CountdownRing` · `OptionRow` |
| `starter/` | سكافولدنج مشروع كامل + `setup.sh` — نقطة بداية أي فيديو جديد |
| `scripts/` | تطبيع الصوت (−14/−24 LUFS) + بيد موسيقى + توليد التوقيت من ffprobe |
| `templates/quiz/` | كود فيديو الأسئلة الكامل (مرجع عملي) |
| `StyleShowcase.tsx` | كومبوزيشن تجريبي 12 ثانية (4 مشاهد) |

## الخطوط

الخطوط **محلية** في `assets/fonts` — مفيش `@remotion/google-fonts` ومفيش نت وقت الرندر.
`starter/fonts.ts` + `fonts.data.ts` بيحمّلوها بـ `FontFace` + `delayRender`.

```tsx
import "./style/fonts"; // مرة واحدة في Video.tsx
```

لو ضفت وزن جديد: حطّ الـ `woff2` في `public/fonts` وأضف سطر في `fonts.data.ts` (مولَّد، بس سهل تضيفه يدوي).

## التركيب في مشروع Remotion

```bash
# الأسرع — مشروع كامل جاهز
bash remotion/starter/setup.sh "/path/to/new-video"
```

أو يدوي:

```bash
cp -r remotion/theme.ts remotion/motion.ts remotion/components  <project>/src/style/
cp -r assets/fonts  <project>/public/fonts
cp -r assets/sfx    <project>/public/sfx
cp -r assets/music  <project>/public/music
cp remotion/blocks/ui.tsx <project>/src/components/ui.tsx
cp remotion/scripts/*.mjs <project>/scripts/
```

```tsx
// src/Root.tsx
import { Composition } from "remotion";
import { StyleShowcase, showcaseConfig } from "./style/StyleShowcase";

export const Root = () => (
  <Composition {...showcaseConfig} />
);
```

## الكومبوننتس

| Component | الاستخدام | النمط |
|---|---|---|
| `<SafeArea>` | يمنع النص من مناطق الخطر | كل حاجة |
| `<Grain>` | حبيبات فيلم | light: multiply · dark: overlay |
| `<SoftCard>` | كارت ناعم + spring + drift | P3 |
| `<KineticTitle>` | عنوان كبير (rise / wipe / scale) | P1 · P6 |
| `<Counter>` | رقم بيعد بـ tabular-nums | P2 |
| `<GlowOrb>` | هالة نور | Dark فقط |
| `<ProgressRing>` | حلقة بتترسم | P2 · loaders |
| `<Label>` | الليبل الصغير | كل حاجة |
| `<Badge>` | بادج pill (solid / outline / muted) | P11 · Mutqin |
| `<DarkCard>` | كارت داكن بحدود برتقالية | P11 · Mutqin |
| `<IconTile>` | مربع أيقونة برتقالي 96×96 | P11 · Mutqin |
| `<BrandFrame>` | هيدر ثابت: لوجو + تاجلاين | P11 · Mutqin |

## أمثلة سريعة

```tsx
// مشهد Warm Arabic
<AbsoluteFill style={{ background: palettes["warm-arabic"].bg }}>
  <SafeArea>
    <Label palette={palettes["warm-arabic"]}>MONTAGE AI</Label>
    <KineticTitle
      text="مونتاج بالكود"
      palette={palettes["warm-arabic"]}
      size="displayM"
      accentWord="بالكود"
    />
  </SafeArea>
  <Grain opacity={0.04} blend="multiply" />
</AbsoluteFill>
```

```tsx
// عدّاد على دارك
<AbsoluteFill style={{ background: palettes["neon-dark-ui"].bg }}>
  <GlowOrb color={palettes["neon-dark-ui"].accent} pulse={0.12} />
  <SafeArea>
    <Counter value={42} palette={palettes["neon-dark-ui"]} suffix="CUTS" />
  </SafeArea>
</AbsoluteFill>
```

## قواعد الكود

1. **ممنوع** `#hex` أو `px` سحري في الكومبوزيشن — كله من `theme`.
2. **ممنوع** `interpolate` بـ `linear` للدخول — استخدم `rise/wipe/scaleIn`.
3. كل `Sequence` لازم يكون جوّه `Series` أو محدد المدة.
4. ممنوع `useState` / `useEffect` — كل حاجة من `frame`.
5. الـ `random()` من `remotion` بس (deterministic)، مش `Math.random`.
6. اختبر بـ `npx remotion studio` قبل أي render.
