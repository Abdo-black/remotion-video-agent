# الستارتر — ابدأ فيديو جديد في دقيقتين

فولدر ده هو **نقطة البداية** لأي فيديو جديد. كله متجرّب وشغّال على Remotion `4.0.543`.

```bash
cd "النمط الخاص بي هنا"
bash remotion/starter/setup.sh "/home/abdo/Desktop/مونتاج Ai/فيديو-جديد"
```

السكريبت بينسخ: السكافولدنج + `theme.ts` + `motion.ts` + الخطوط + الكومبوننتس + المؤثرات + الموسيقى + اللوجو + سكريبتات الصوت، وبعدين بيعمل `npm install`.

بعدها:

1. حطّ ملفات التعليق الصوتي في `public/voiceover/` (أسماء ثابتة).
2. `npm run sync` → يطبّع الصوت ويولّد `src/timing.ts` من المدد الحقيقية.
3. اكتب المشاهد في `src/scenes/` + `src/Root.tsx` + `src/Video.tsx`.
4. `npm run dev` → معاينة، وبعدين `npx remotion render <id> out/<name>.mp4 --crf=18`.

---

## محتويات الفولدر

| الملف | الدور |
|---|---|
| `package.json` | Remotion 4.0.543 · React 19 · سكريبتات `dev` / `audio` / `sync` / `lint` |
| `tsconfig.json` | strict · `jsx: react-jsx` |
| `remotion.config.ts` | rspack · jpeg · overwrite · premount 2s |
| `eslint.config.mjs` · `.prettierrc` | الفورمات واللينت |
| `index.ts` | `registerRoot` |
| `fonts.ts` + `fonts.data.ts` | تحميل الخطوط المحلية بـ `delayRender` (مفيش نت وقت الرندر) |
| `setup.sh` | يبني مشروع كامل من الصفر |

> **ملاحظة:** ممنوع تعتمد على خطوط من الإنترنت — كل الخطوط في `assets/fonts` ومربوطة في `fonts.data.ts`.

---

## قواعد ثابتة في كل مشروع

| # | القاعدة |
|---|---|
| 1 | `1080×1920` · `30fps` · تسليم MP4/H.264 بـ `--crf=18` |
| 2 | أكسنت واحد من `style.tokens.json` بس |
| 3 | كل حركة من `theme.motion` / `motion.ts` — صفر أرقام عشوائية |
| 4 | ممنوع hard cut — `Fade` 8f بين كل مشهدين |
| 5 | التوقيت **مولَّد من الصوت** مش مكتوب بالإيد |
| 6 | كل نص ظاهر ملفوف في `<Interactive.Div name="…">` عشان يتعدّل من الـ Studio |
| 7 | عرض الفيديو = `TOTAL_FRAMES` من `timing.ts` — مفيش `durationInFrames` ثابت |
