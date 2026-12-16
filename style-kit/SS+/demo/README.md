# SS+ Demo — عرض حي للوضعين (STAGE + WORLD)

كومبوزيشن تجريبي 30fps · 1080×1920 فيه:
- **`SSPlus-StageDemo`** (300f · 10s): اليوم 1 (3 فيجرز عقلة + HUD + ليبل) → كارت فصل «بعد 30 يومًا» → اليوم 30 (فيجر بالموبايل + عدّادات بتتغير).
- **`SSPlus-WorldDemo`** (420f · 14s): افتتاح العالم → كروتريد بينضم كل 0.70s → عملاق الشك → عملاق الاستمرارية + قفزة العدّاد → نبضات معركة كل 1.10s → ركلة + اهتزاز → شروق → تايتل الخاتمة.

> ⚠️ ده **ديمو للمعاينة في الـ Studio فقط** — مش فيديو نهائي ومش بيصدّر MP4.

## التشغيل

```bash
cd "النمط الخاص بي هنا/SS+/demo"
bash setup.sh          # ينسخ الأصول المحلية + كود SS+ + ملفات الخطوط جوه المشروع
npm install
npm run dev            # يفتح Remotion Studio
```

## الملفات

```txt
demo/
  setup.sh            ← يجهّز public/ و src/ssplus/ و src/style/ من الأصول المحلية
  package.json · tsconfig.json · remotion.config.ts
  src/index.ts · src/Root.tsx
```

`setup.sh` بينسخ:
- `assets/fonts · music · sfx · logo.png` → `public/`
- `SS+/tokens.ts · kit.tsx · kit.world.tsx · ssaudio.tsx` → `src/ssplus/`
- `demo/style/fonts.ts · fonts.data.ts` → `src/style/`

## ملاحظة
عشان تجرب الصوت في الـ Studio: ضيف `<MusicBed mode="stage" />` و `<SfxTrack cues={[...]} />` جوه الكومبوزيشن (الأصول موجودة في `public/music` و `public/sfx`).
