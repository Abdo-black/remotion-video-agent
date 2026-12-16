# Blocks — كومبوننتس جاهزة على مستوى المشهد

مش زي `remotion/components/` (دي بريميتيفس النمط: `SoftCard` · `Badge` · `Grain` …).
دي **بلوكات جاهزة تركّبها** في أي فيديو، وكلها مبنية على نفس النظام (`theme` + `motion`).

كلها مفترضة إنها في `src/components/` والمشروع فيه `src/style/` و`src/timing.ts`.

---

## `ui.tsx` — كيت البراند

| العنصر | بياخد | بيعمل |
|---|---|---|
| `BRAND` | — | ألوان + خطوط + اسم القناة في ثابت واحد |
| `ar(size)` | حجم | يضرب في `typography.arabicScale` (1.08) — كل النصوص العربية تعدي من هنا |
| `RTL` | — | `{ direction: rtl, textAlign: right }` |
| `Backdrop` | — | خلفية بستايل البراند: هالة تتنفس + هالة تdrift + خطوط مائلة 3% + vignette + grain |
| `Fade` | children | crossfade 8f داخل + blur/scale عند الخروج (بديل الـ hard cut) |
| `Wordmark` | `size` `opacity` | نقطة أكسنت + `STOCKORY LAB` بـ letter-spacing |
| `LogoMark` | `size` | اللوجو من `staticFile("logo.png")` بظل أكسنت |
| `DrawLine` | `width` `delay` `thickness` | خط أكسنت بيترسم من اليمين |
| `CheckMark` | `size` `delay` | علامة صح بـ `stroke-dashoffset` |

## `CountdownRing.tsx`

- `CountdownRing({ startAt })` — عداد 3 ثواني: حلقة بتتعبّى + رقم بيتبدّل بـ pop + أيقونة ساعة قبل ما يبدأ.
- `AnswerBadge({ delay })` — بادج «الإجابة الصحيحة» (صح + glow).
- كل الحساب من `COUNTDOWN_FRAMES` — متوافق مع أي مدة.

## `OptionRow.tsx`

صف اختيار `state: "idle" | "correct" | "dim"`:
- `correct` → إطار + تعبئة أكسنت + علامة صح بتترسم.
- `dim` → الصفوف الغلط بتهدى (opacity ×0.55) بدل ما تختفي.
- النص جوه `<Interactive.Div>` → يتعدّل من الـ Studio.

---

## قواعد الاستخدام

1. الأكسنت من `BRAND.accent` بس (تركواز البراند `#49D4D1`).
2. أي حجم خط عربي → `ar(...)`.
3. ممنوع تكتب توقيت ثابت جوه البلوك — الاستقبال بـ `delay` / `startAt` / `revealAt`.
4. `Fade` بتتحط **جوه** `<Sequence durationInFrames={frames + FADE}>` عشان الـ morph يشتغل.
