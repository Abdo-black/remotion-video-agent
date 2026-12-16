# سكريبتات الصوت والتوقيت

الفكرة: **الصوت هو المصدر** — التوقيت كله بيتولّد من مدد الملفات الحقيقية، مش من أرقام مكتوبة بالإيد.

## `normalize-audio.mjs` → `npm run audio`

بيقرأ الملفات الخام ويطبّعها مرة واحدة:

| الملف | المصدر | الناتج | الهدف |
|---|---|---|---|
| التعليق الصوتي | `public/voiceover/*.mp3` | `public/voiceover-norm/*.wav` | **−14 LUFS** + limiter −1.5 dBTP · مونو · 48k |
| الموسيقى | `public/music/*.mp3` | `<name>-norm.wav` | **−24 LUFS** · ستيريو |
| بيد الموسيقى | يبني من الموسيقى المطبَّعة | `<name>-bed.wav` | بطول الفيديو بالظبط + crossfade 1.5s بين اللفات |

**ليه البيد؟** الموسيقى عادة 30–35s والفيديو ممكن 2 دقيقة. لو استخدمت `loop` بتسمع «قطة» عند نقطة اللف. البيد بيبني نسخة واحدة بطول `TOTAL_FRAMES` بـ `acrossfade=d=1.5` فالموسيقى تفضل شغالة لآخر فريم من غير قطع.

**قاعدة ذهبية:** بعد التطبيع، `volume={1}` في الكود. ممنوع تضاعف الأرقام يدوي — ده اللي عمل clipping قبل كده.

## `sync-timing.mjs` → جزء من `npm run sync`

بيقرأ مدة كل ملف بـ `ffprobe` ويكتب `src/timing.ts` (ملف مولَّد، ممنوع تعديله يدوي):

- `FADE = 8f` — morph بين كل مشهدين
- `LEAD = 12f` (0.4s) قبل بداية الصوت
- `GAP_AFTER_Q = 6f` سكتة بعد آخر كلمة
- `COUNTDOWN = 90f` (3s بالحرف)
- `ANSWER_OFFSET = 14f` — صوت الإجابة بعد الكشف
- `TAIL = 30f` (1s) قراءة بعد آخر كلمة

وبيطلّع كمان: `SCENES` · `QUESTIONS` · `VOICE_INTERVALS` (لخفض الموسيقى تحت الكلام) · `TOTAL_FRAMES`.

### نسخة الأسئلة
النسخة الحالية متخصّصة في بنية «سؤال → عداد → إجابة». لأي فيديو تاني:
غيّر أسماء الملفات و`QUESTION_COUNT` ومقاطع `INTRO_BEATS` / `OUTRO_BEATS` (نقاط الظهور محسوبة من سكتات الصوت).

## Ducking (−6dB)

`VOICE_INTERVALS` بتتحوّل لدالة `musicVolume(frame)` في `Video.tsx`:

```ts
const duck = Math.max(duck, Math.min(1, rampIn, rampOut)); // ramp = 8f
return MUSIC_GAIN * (1 - duck * (1 - 0.5));                   // نص المستوى وقت الكلام
```

## التحقق قبل التسليم

```bash
# آخر فريم: لازم يكون فيه صوت
npx remotion render <id> out/qa-end.mp4 --frames=<TOTAL-15>-<TOTAL>
ffmpeg -i out/qa-end.mp4 -af volumedetect -f null - 2>&1 | grep mean_volume

# مفيش clipping: max_volume لازم يبقى أقل من −1 dB
```

النتيجة المقبولة من مشروع الاختبار: آخر 0.5s `mean −25.4 dB` · أعلى قمة `−1.3 dB`.
