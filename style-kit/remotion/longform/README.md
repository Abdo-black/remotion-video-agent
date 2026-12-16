# remotion/longform — كود مرجعي للنسخة الأفقية 16:9

> **حالة: مرجع تجريبي.** اتبنى واتشغّل، فيه مشكلة خط معروفة (شوف `analysis/09-longform-7min-report.md §4.1`).
> **متستخدمهوش كإنتاج** قبل ما تحل مشكلة الحروف المتضاعفة.

## إيه اللي هنا

| الملف | إيه ده |
|---|---|
| `style/duo.ts` | باليتة كحلي × برتقالي · safe area · سلم خطوط 16:9 · قيم الحركة |
| `components/kit.tsx` | `Backdrop` · `BrandChip` · `ProgressBar` · `SceneFade` · `Words` · `Shine` · `Glyph` · `Cursor` · `Heart` · `SafeImage` |
| `components/blocks.tsx` | 13 بلوك: `Hero` · `Chapter` · `Counter` · `Cards` · `Compare` · `Quote` · `Grid` · `List` · `ImageFull` · `WindowMock` · `Steps` · `CTA` · `Outro` |
| `timeline.example.ts` | خريطة 75 مشهد / 420 ثانية — **مثال** للبنية، مش محتوى نهائي |

## إزاي تستخدمه في مشروع جديد

```bash
bash remotion/starter/setup.sh "/path/to/video"
# بعدين:
cp remotion/longform/style/duo.ts              /path/to/video/src/style/duo.ts
cp remotion/longform/components/kit.tsx        /path/to/video/src/components/
cp remotion/longform/components/blocks.tsx     /path/to/video/src/components/
```

**مهم:** الملفات دي معتمدة على `../style/components` (يعني `Grain`) و`../style/duo` —
في مشروع الستارتر المسار ده موجود جاهز، فانسخهم زي ما هم من غير تعديل.

## اللي لازم يتعدّل قبل الاستخدام

1. `font-synthesis: none` على كل النص + تأكيد إن 700 الحقيقي هو اللي بيتحمّل.
2. البلور في `Words` يبقى `min(5, size/30)` بدل 8 ثابت.
3. اللوجو في `BrandChip` يتكبّر لـ 64px بحلقة `rgba(73,212,209,0.55)`.
4. `SceneFade` بياخد `frames` prop — متنساهوش، لأنه مش بياخد مدة الـ Sequence أوتوماتيك.

## الريسيبي المرتبط

`recipes/08-longform-duotone-16x9.md`
