<!-- مولَّد تلقائيًا من errors.json — متعدّلش الملف ده، عدّل errors.json وبعدها: node LESSONS/build.mjs -->

# LESSONS — أخطاء اتعملت واتصلحت (اقرأ ده قبل أي فيديو)

آخر تحديث: **2026-12-16** · عدد الدروس: **51**

> الهدف: كل فيديو جديد يبدأ من نقطة أعلى. أي مشكلة تحصل وتتحل → تتسجل هنا فورًا،
> عشان الـ AI اللي بعديك ميعيدهاش. النظام ده هو اللي بيخلي الإنشاء أسرع كل مرة.

## أول 5 حاجات تشيّك عليها قبل أي شغل

1. `fps` جاي من `timing.ts` بس (مش رقم ثابت) — **ERR-001**.
2. مفيش أي قص للصوت — لا في `prep-vo` ولا في التسجيل — **ERR-002 / ERR-004**.
3. التسجيلات الجديدة بتتحط في `public/voiceover/original/` — **ERR-003**.
4. `npx tsc --noEmit` قبل أي رندر أو ستِل — **ERR-013**.
5. أي طلب «شيل/غيّر» → `grep` على الكلمة في `src/` والصوت — **ERR-014**.

## الأخطاء الخطيرة (لو تجاهلتها هتكسر الفيديو)

- **ERR-001** — الصوت بيتقص وبيبان متقطع
- **ERR-002** — أول/آخر كلمة في كل ملف صوتي بتتقص
- **ERR-004** — مطلوب شيل جملة من ملف صوتي متصل
- **ERR-010** — تحويل فيديو 9:16 إلى 16:9
- **ERR-025** — Remotion وESLint وقوعين على Node 18 — محتاجين Node 20
- **ERR-030** — خطين عربيين في KeywordTitle بيركبوا فوق بعض
- **ERR-032** — عرض ستِل قديم بعد تغيير التايم لاين
- **ERR-033** — تعليق صوتي وصل ملف واحد بدل 9 ملفات مشاهد
- **ERR-035** — نص الوحدة بيتقص جوه كارت الإثبات
- **ERR-036** — ادعاء «أول موديل كودينج من أمازون» مش في الصوت
- **ERR-037** — SA_FX.fastMotion مستخدم في kit.motion وغير معرّف في التوكنات
- **ERR-041** — ووترمارك «SA+ | ستايل» في آخر الشورت — اتحذف واللوجو بقى الختام
- **ERR-042** — الرندر اتلغى بعد restart وخلّف MP4 صفر بايت
- **ERR-043** — ووترمارك «SA+ | ستايل» ظهر في الفيديو رغم إن الووترمارك السفلي كان متشال
- **ERR-044** — تراكب سطور العنوان العربي + أندرلاين بيقطع ذيول الحروف (Cairo)
- **ERR-049** — SA+/kit.motion.tsx الأصلي ناقصه fastMotion رغم درس ERR-037

## إحصائيات

- **الصوت**: 11 مشاكل
- **التوقيت والمزامنة**: 2 مشاكل
- **التخطيط والنصوص**: 12 مشاكل
- **الرندر والمعاينة**: 4 مشاكل
- **الأدوات والأوامر**: 10 مشاكل
- **المحتوى والطلب**: 5 مشاكل

---

## الصوت

### ERR-001 · الصوت بيتقص وبيبان متقطع
🔴 عالي · `audio` · 2026-11-17 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** التعليق الصوتي بيتقطع في نص الجمل، والحركة بتبان بطيئة، والمدة النهائية أطول من الصوت.

**السبب:** الكومبوزيشن في Root.tsx كان fps={60} والتوقيت كله محسوب على 30 (timing.ts). الـ Sequence بيقرأ الفريمات على 60 فالصوت بيتقطع والحركة تبطأ للنص.

**الحل:** خلّي fps جاي من timing.ts: <Composition fps={FPS} />. أي رقم ثابت في Root ممنوع.

```bash
npx remotion compositions   # اتأكد إن fps=30 في الكومبوزيشن
npx tsc --noEmit
```

**الوقاية:** fps مصدره الوحيد src/timing.ts. قبل أي رندر: remotion compositions واتأكد fps وdurationInFrames.

### ERR-002 · أول/آخر كلمة في كل ملف صوتي بتتقص
🔴 عالي · `audio` · 2026-11-17 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** الكلام بيبدأ متأخر أو آخر مقطع ضايع، وده بيبان أوضح في الفواصل بين الفصول.

**السبب:** prep-vo.mjs كان بيشيل السكوت بـ silenceremove من أول وآخر الملف — وبياكل أول وآخر جزء من الكلام نفسه.

**الحل:** مفيش أي قص: تحويل 48kHz mono + loudnorm -14 LUFS بس. السكوت في الأول/الآخر بيتملّى بـ lead/tail في timing.ts.

```bash
npm run vo:prep
npm run vo:sync
ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 public/voiceover/vo-01.wav
```

**الوقاية:** قاعدة ثابتة: طول الملف المعالَج = طول الأصل بالحرف. أي سكربت بيقص صوت = مرفوض.

### ERR-003 · تسجيل جديد اتحط ومفيش حاجة اتغيرت
🟠 متوسط · `audio` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** المستخدم بيسجل الصوت تاني ويحطه في public/voiceover، وبعد vo:all المدة بتفضل زي ما هي.

**السبب:** prep-vo.mjs بيقرأ من public/voiceover/original/<id>.wav لو موجود، ومش بيلمس النسخة الحيّة.

**الحل:** الملف الجديد لازم يتحط في public/voiceover/original/ ويستبدل القديم بـ نفس الاسم، وبعدها npm run vo:all.

```bash
ls -lh public/voiceover/original/
npm run vo:all
cat src/voiceover.data.ts
```

**الوقاية:** في أي طلب تسجيل جديد: قول للمستخدم المكان الصح (original/) في نفس الرسالة.

### ERR-004 · مطلوب شيل جملة من ملف صوتي متصل
🔴 عالي · `audio` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** لازم تتشال فقرة (زي «اشتركوا في القناة») من ملف واحد فيه كل الخاتمة، والقص العشوائي بياكل كلام.

**السبب:** الملف متصل، وحدود الجمل مش معروفة.

**الحل:** 1) خد نسخة احتياطية. 2) شغّل silencedetect. 3) اقص عند بداية سكوت ≥0.35s مش أقل من 1s بعيد عن الكلام. 4) من غير fade. 5) سجّل الجملة الجديدة كملف لوحدها وفصل جديد.

```bash
cp public/voiceover/original/vo-06.wav /tmp/opencode/vo-backup/vo-06-full.wav
ffmpeg -i public/voiceover/original/vo-06.wav -af silencedetect=noise=-35dB:d=0.30 -f null -
ffmpeg -y -i vo-06-full.wav -t 16.15 -ar 48000 -ac 1 public/voiceover/original/vo-06.wav
```

**الوقاية:** النسخة الأصلية الكاملة تتخزن دايمًا. القص عند سكوت + توثيق اللي اتشال في HANDOFF.

### ERR-012 · الصوت بيتنفس/بيعلو ويهدى لوحده بعد التطبيع
🟠 متوسط · `audio` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** مستوى الصوت مش ثابت بين الفصول.

**السبب:** loudnorm بتمريرة واحدة بيغير مستوى الصوت بشكل متغير.

**الحل:** تمريرتين: الأولى بتحسب measured_I/TP/LRA/thresh، والتانية بتحطها مع linear=true.

```bash
npm run vo:prep   # السكربت بيعمل التمريرتين
```

**الوقاية:** متستخدمش loudnorm مباشرة من غير قياس. اتأكد إن كل ملف طالع -14 LUFS.

### ERR-024 · الماستر بعد المكس أعلى من -14 LUFS
🟠 متوسط · `audio` · 2026-11-26 · مشروع: `websites-zzzzvvvv`

**الأعراض:** بعد رندر MP4، قياس ebur128 طلع I=-11.9 LUFS وTP=-0.5 dBFS رغم إن الصوت المفرد كان -14.96

**السبب:** تطبيع التعليق لوحده مش كفاية: الموسيقى والمؤثرات رفعواIntegrated level للمكس النهائي

**الحل:** ثنائي-pass loudnorm على الملف الناتج: اقرأ measured_I/TP/LRA/thresh بـ print_format=json، ثم طبّق loudnorm=I=-14:TP=-1.0:LRA=7:measured_*:linear=true مع -c:v copy و AAC 192k

```bash
ffmpeg -i out/video.mp4 -af loudnorm=I=-14:TP=-1.0:LRA=7:print_format=json -f null -
ffmpeg -i out/video.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.0:LRA=7:measured_I=... -c:a aac -b:a 192k out/master.mp4
```

**الوقاية:** بعد كل رندر: ffmpeg ebur128 على MP4 النهائي وتأكد إن I≈-14 وTP≤-1.0 قبل التسليم

### ERR-026 · alimiter limit بياخد خطية مش dB
🟡 منخفض · `audio` · 2026-11-27 · مشروع: `channel-stats-zzzzvvvv`

**الأعراض:** ffmpeg رمى Value -1.000000 for parameter 'limit' out of range [0.0625 - 1]

**السبب:** خانة limit في alimiter بين 0.0625 و1 (خطية) مش ديسيبلز زي loudnorm TP

**الحل:** استخدم limit=0.891 (=-1.0dB) أو احسب 10^(dB/20)

```bash
ffmpeg -af alimiter=limit=0.891
```

**الوقاية:** أي معامل في فلاتر ffmpeg: اتأكد من وحدته (linear vs dB) قبل الكتابة

### ERR-033 · تعليق صوتي وصل ملف واحد بدل 9 ملفات مشاهد
🔴 عالي · `audio` · 2026-12-02 · مشروع: `amazon-ergo-saplus`

**الأعراض:** مجلد original فاضي، والملف الكامل في جذر المشروع باسم عربي

**السبب:** اختلاف بين خطة التسجيل (ملف لكل مشهد) وطريقة المستخدم (تسجيل متصل)

**الحل:** اقرأ أي ملف صوت موجود، حدد السكوتات بـ silencedetect، وأعد بناء حدود المشاهد على الكلام الحقيقي

```bash
ffmpeg -i vo.wav -af silencedetect=noise=-32dB:d=0.25 -f null -
```

**الوقاية:** قبل ما تحسب أي تايم لاين: ls على public/voiceover + ffprobe + silencedetect

### ERR-038 · بيد الموسيقى اتبنى 134s بالغلط لأن TOTAL_FRAMES كان معادلة مش رقم
🟠 متوسط · `audio` · 2026-12-03 · مشروع: `ai-multiplier-saplus`

**الأعراض:** normalize-audio.mjs بيقول «بيد موسيقى 134.0s» رغم إن الفيديو 48.3s، والموسيقى أطول من اللازم بكتير

**السبب:** السكربت بيقرأ TOTAL_FRAMES بـ regex رقم صريح، ولما الحساب اتحول لـ Math.max/تعبير مرتجعش match فاستخدم fallback 134s بصمت

**الحل:** TOTAL_FRAMES اتكتب رقم صريح 1449 (12 lead + 1401 voice + 36 tail) وأعدنا npm run audio فطلع البيد 48.3s

```bash
npm run audio
ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 public/music/B-ambient-bed.wav
```

**الوقاية:** أي سكربت بيقرأ من timing.ts بالـ regex: لازم constant رقمي صريح + تشيك على طول البيد بعد التوليد (ffprobe) إنه ≥ طول الفيديو

### ERR-039 · ملف الرندر طلع -19 LUFS رغم إن التعليق متطبّع -14
🟠 متوسط · `audio` · 2026-12-03 · مشروع: `ai-multiplier-saplus`

**الأعراض:** بعد الرندر، loudnorm على الماستر بيقيس Input Integrated -19.2 LUFS وTrue Peak -0.6 dBTP

**السبب:** التعليق لوحده -14 LUFS، لكن بعد خلط الموسيقى المخفوضة والـSFX والـducking الطاقة الكلية للبرنامج بتنزل؛ والـTP العالي بيمنع رفع الجين البسيط

**الحل:** Mastering بـ ffmpeg: loudnorm=I=-12.5:TP=-1.2:LRA=5 مع -c:v copy (قياس فعلي: -14.1 LUFS / -1.0 dBTP) وتأكيد إن الصوت لسه متزامن مع الصورة (cross-correlation: بداية الكلام 1.4s زي المتوقع)

```bash
ffmpeg -i out/final.mp4 -af ebur128=peak=true:framelog=quiet -f null -
ffprobe -v error -show_entries format=duration out/final.mp4
```

**الوقاية:** قِس الماستر النهائي دايمًا بـ ebur128 (framelog=quiet) بعد الرندر، واختبر الـsync بـ cross-correlation لو استخدمت loudnorm

### ERR-046 · loudnorm ثنائي التمرير بيوقف عند -15.25 LUFS وثنائي بيعدي True Peak
🟠 متوسط · `audio` · 2026-12-14 · مشروع: `programmer-salaries-2026-saplus`

**الأعراض:** بعد تسريع التعليق لـ60s وتطبيع loudnorm بتمرينتين طلع الصوت -15.25 LUFS (المطلوب -14) وTrue Peak -0.82 قريب من الحد

**السبب:** كسب +9dB اللازم بيخلي الذروة تتعدى -1dBTP فالlinear بيتراجع؛ والـalimiter العادي على 48kHz بيعدي الذروة بين العينات (TP +0.33 رغم sample peak -1dB)

**الحل:** ارفع للصوت volume لحد -14.1 ثم limiter upsampled: aresample=192000,alimiter=limit=0.871,aresample=48000 — النتيجة -14.08 LUFS / TP -1.19 dBTP بالظبط

```bash
ffmpeg -af loudnorm=I=-14:TP=-1.0:LRA=7:print_format=json
```

**الوقاية:** لما TP يمنع loudnorm من الوصول للهدف: gain + oversampled limiter (192k) مش alimiter عادي، وقِس بـ loudnorm print_format=json

---

## التوقيت والمزامنة

### ERR-005 · المشهد بيتغير قبل ما الجملة تخلص
🟠 متوسط · `timing` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** الصورة بتنتقل للمشهد اللي بعده والراوي لسه بيكمل الجملة القديمة.

**السبب:** المشاهد بتتقسم بنسبة طول النص (وزن الحروف) — وده تقريب مش قياس. جملة فيها وقفات كتير بتاخد وقت أطول من وزنها.

**الحل:** قِس حدود الكلام بسكوت حقيقي (silencedetect)، وحط weight صريح لكل مشهد في SCENES_DEF بدل الاعتماد على الحروف.

```bash
ffmpeg -i public/voiceover/vo-06.wav -af silencedetect=noise=-35dB:d=0.30 -f null -
node LESSONS/../../../scripts/print-timing.mjs
```

**الوقاية:** أول تسجيل جديد: اطبع حدود السكوت، وقارنها ببدايات المشاهد قبل الرندر.

### ERR-018 · فجوات سوداء بين المشاهد لما الـ Sequence مبياخدش مدة الـ gap
🟠 متوسط · `timing` · 2026-11-18 · مشروع: `ai-danger-stickory`

**الأعراض:** فريمات فاضية (خلفية سودا) بين مشهد ومشهد، وكارت الفصل مش بيظهر خالص

**السبب:** sync-timing بيحسب after (gap) جوه from بتاع المشهد اللي بعده، لكن الـ Sequence كان durationInFrames=frames بس — فالجزء الأخير من كل مشهد مبقاش متغطي؛ وكارت الفصل مكانش متسجل في Video.tsx أصلًا

**الحل:** durationInFrames = scene.frames + scene.after لكل Sequence، وإضافة after للـ SceneTiming، ورسم ChapterCard جوه سيكوينس الفصل

```bash
node scripts/sync-timing.mjs
npx remotion still AIDanger-Stickory out/x.png --frame=420
```

**الوقاية:** أي تايم لاين مولَّد بفجوات: كل سيكوينس لازم يغطي frames+after، واعمل still عند حدود كل مشهدين للتأكد إن مفيش فريم أسود

---

## التخطيط والنصوص

### ERR-009 · عنوان عربي طويل بيخرج بره الكادر
🟠 متوسط · `layout` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** سطر زي «بيحمي كل حاجة مهمة» بيتقص من الجناب أو يزحف على الكارت.

**السبب:** مقاس الخط ثابت لكل العناوين، وطول السطر العربي بيتغير جدًا.

**الحل:** مقاس تلقائي: size = clamp(k / عدد الحروف, min, cap) — في كيت 16:9: autoSize(text, 98, 54, 1500) للعناوين و(196, 96, 2700) للهيرو.

```bash
grep -n "autoSize" src/landscape/kit16.tsx
```

**الوقاية:** أي نص عربي متغير الطول لازم يعدي على autoSize، ومن غير ما تنسى إن الـ prop لو له default بيقتل الحساب.

### ERR-010 · تحويل فيديو 9:16 إلى 16:9
🔴 عالي · `layout` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** كل المشاهد متظبطة بالبكسل على 1080×1920، وتغيير المقاس بيكسر كل حاجة.

**السبب:** التصميم العمودي مبني على مواضع مطلقة (top/height) لعنوان فوق كارت فوق كبشن.

**الحل:** اعمل كيت عريض جديد (kit16) بتخطيط عمودين: اليمين كلام واليسار كارت، بنفس التوكنات والحركة — من غير ما تلمس النسخة العمودية. الكارت بيحتفظ بمقاسه (900×h) فيبقى الفن الداخلي زي ما هو.

```bash
npx tsc --noEmit
npx remotion still ZZZZVVVV-Cybersecurity-16x9 /tmp/x.png --frame=534 --scale=0.6
```

**الوقاية:** ملفات الكيت منفصلة لكل مقاس (kit.tsx / kit16.tsx) ونفس timing.ts — عشان الصوت يفضل متزامن في النسختين.

### ERR-011 · الكارت أعرض من المتوقع وبيخبط في عمود الكلام
🟡 منخفض · `layout` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** الكارت بياخد مساحة أكبر من width اللي حددته، والمسافة بينه وبين النص بتختفي.

**السبب:** box-sizing الافتراضي content-box، فـ padding بيتضاف على العرض.

**الحل:** حط boxSizing: 'border-box' على أي عنصر بتحدد له عرض + padding في تخطيط بعمودين.

```bash
grep -n "border-box" src/landscape/kit16.tsx
```

**الوقاية:** أي تخطيط بعمودين: احسب padX + cardW + gap + textW + padX واتأكد = عرض الكادر بالظبط.

### ERR-015 · مقاس الخط التلقائي مش شغال ومحدش واخد باله
🟠 متوسط · `layout` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** غيّرت autoSize لكن حجم النص على الشاشة ما اتغيرش.

**السبب:** الـ prop ليه قيمة افتراضية (size = 150)، والكود كان بيسأل size ? size : autoSize(...) — فالشرط دايمًا true.

**الحل:** شيل الـ default من الـ prop واسأل size ?? autoSize(...).

```bash
grep -n "size = \|size ??" src/landscape/kit16.tsx
```

**الوقاية:** أي prop بيغلب حساب تلقائي: لازم يكون undefined افتراضيًا.

### ERR-020 · زر اشتراك مكرر مرتين في نفس الكادر
🟡 منخفض · `layout` · 2026-11-18 · مشروع: `ai-danger-stickory`

**الأعراض:** في مشهد الخاتمة ظهر زر «اشترك» مرتين: واحد في بيل اللايك/الاشتراك فوق وواحد في وسط الكادر — شكلهم غلطة

**السبب:** إعادة استخدام سيكوينس LikeCursor كامل في الخاتمة، مع إن الخاتمة أصلًا فيها CTA نصي بنفس الزر

**الحل:** شيل بيل LikeCursor من الخاتمة، وأضف مكوّن TapCursor صغير جوه زر «اشترك» نفسه (نفس المؤشر + نبضة ضغط) — يبقى المؤشر بيدوس الزر الحقيقي

```bash
npx remotion still AIDanger-Stickory out/x.png --frame=1265
```

**الوقاية:** أي عنصر UI متكرر (زر/بيل) لازم يظهر مرة واحدة في الكادر؛ لو محتاج مؤشر على زر موجود، حط المؤشر جوه الزر مش بيل جديد

### ERR-021 · كبشن ZZZZVVVV مقلوب والچب مقصوص
🟠 متوسط · `layout` · 2026-11-26 · مشروع: `websites-zzzzvvvv`

**الأعراض:** ترتيب كلمات الكبشن السفلي طلع معكوس (LTR بدل RTL)، والكلمة داخل الأكسنت چب اتقصّت من الجنب

**السبب:** حاوية الكبشن كانت flex-direction: row-resover مع direction: rtl، فاتقلب الترتيب مرتين؛ وحجم الخط الثابت 48px خلّى الكلمات الطويلة أكبر من maxWidth 880

**الحل:** خلي flex-direction: row جوّه direction: rtl، وقلّل حجم الخط تلقائيًا حسب عدد حروف الكابشن (أكتر من 30 حرف → 37px، أكتر من 24 → 40px)

```bash
npx remotion still ZZZZVVVV-Websites out/stills/f40.png --frame=40 --scale=0.5 --log=error
```

**الوقاية:** أي كبشن RTL: اختبر ترتيب الكلمات بستيل واحد على الأقل، واعمل auto-fit للحجم قبل الرندر

### ERR-022 · فراغ أبيض كبير جوه كروت الإثبات
🟠 متوسط · `layout` · 2026-11-26 · مشروع: `websites-zzzzvvvv`

**الأعراض:** كارت الطلبات واللاندينج فيهم مساحة بيضاء فاضية في الآخر، والكارت نفسه أطول من المحتوى

**السبب:** العناصر الداخلية كانت بارتفاعات ثابتة ومفيش flex fill، فالمحتوى اتجمع في الأعلى والباقي فضل فاضي

**الحل:** حوّل الحاوية لـ flex column، خلي البطاقة الوسطى flex:1، وثبّت الزر في الآخر؛ وقلّل ارتفاع ProofCard للمشاهد s05/s08/s09

```bash
npx remotion still ZZZZVVVV-Websites out/stills/f240.png --frame=240 --scale=0.5 --log=error
```

**الوقاية:** أي ProofCard: تأكد إن المحتوى بيملا الكارت أو قلّل الارتفاع — افحص STILL في آخر المشهد قبل التسليم

### ERR-023 · بارات الإثبات غير مرئية على الخلفية cream
🟡 منخفض · `layout` · 2026-11-26 · مشروع: `websites-zzzzvvvv`

**الأعراض:** بارات مراحل القمع كانت Z.colors.mist على bgAlt فبقت مختفية، والأسهم/الأرقام ما كانتش مقروءة

**السبب:** الـ mist قريب جدًا من الـ cream في الإضاءة، وعدد البارات الأكسنت كان أكتر من الـ 10% المسموح

**الحل:** استخدم rgba(18,16,14,0.16) للبارات العادية وrgba(18,16,14,0.08) للمسار، وخلي الأكسنت لقيمة واحدة بس؛ أضف toLocaleString للأرقام

```bash
npx remotion still ZZZZVVVV-Websites out/stills/f860.png --frame=860 --scale=0.5 --log=error
```

**الوقاية:** قبل أي بار على خلفية فاتحة: اعمل فرق إضاءة كافي (>=20%) وافحص الستيل بصريًا

### ERR-030 · خطين عربيين في KeywordTitle بيركبوا فوق بعض
🔴 عالي · `layout` · 2026-12-02 · مشروع: `amazon-ergo-saplus`

**الأعراض:** السطر التاني في العنوان بيغطي نزلة السطر الأول (الحجم / اللي جواه)

**السبب:** lineHeight 1.12 من غير مسافة بين السطور، والخط العربي نزوله أعمق من اللاتيني

**الحل:** أضف marginTop للأسطر بعد الأول = 0.14 × حجم العنوان في kit.tsx

```bash
npx remotion still AmazonErgo-SAplus out/t.png --frame=400
```

**الوقاية:** أي عنوان عربي من سطرين: اختبر ستِل قبل ما تكمل

### ERR-035 · نص الوحدة بيتقص جوه كارت الإثبات
🔴 عالي · `layout` · 2026-12-02 · مشروع: `amazon-ergo-saplus`

**الأعراض:** «شغّالين وقت الرد» كانت بتظهر «شغّالين وقت ال» — آخر كلمة مقطوعة

**السبب:** عمود الرقم عرضه محدود بعرض «55B»، والنص العربي الزايد بيرمي برّه ويتقص عند حد الكارت الداخلي (overflow:hidden)

**الحل:** flex: 0 0 320px + minWidth 320 لعمود الرقم، وwhiteSpace nowrap للوحدة

```bash
npx remotion still AmazonErgo-SAplus out/t.png --frame=320
```

**الوقاية:** أي صف فيه رقم + وحدة: اختبر أطول وحدة نصية على حدة قبل الرندر

### ERR-048 · نص CompareSplit النشط غير مقروء + كولآوت بيغطي تسميات المخطط
🟠 متوسط · `layout` · 2026-12-14 · مشروع: `programmer-salaries-2026-saplus`

**الأعراض:** في ستيل المقارنة نص بانل مصر كان غامق (cardText) على بانل نشط غامق فمش مقروء، وكولآوت السينيور كان مغطي تسميات أعمدة المخطط الدرجي

**السبب:** بانل CompareSplit النشط في SA+ خلفيته غامقة rgba(240,122,42,0.08) على السلايت مش كريمي — نص cardText الغامق لا ينفع عليه؛ والكولآوت عند top=1150 بيتداخل مع أسفل كارت الإثبات (ينتهي 1216)

**الحل:** نص البانل النشط بقى SA.colors.text الكريمي، والكولآوت اتنقل تحت الكارت top=1245 مع pointer=up

**الوقاية:** أي محتوى جوه ComparePanel النشط: نص كريمي فاتح دايمًا؛ والكولآوت يتحط بعد نهاية الكارت بمسافة ولا يغطي تسميات المخططات

### ERR-051 · تبديل وضعية الستيك بكروس فيد متداخل بيطلع فيجر مزدوج
🟠 متوسط · `layout` · 2026-12-16 · مشروع: `small-steps-ssplus`

**الأعراض:** في ستيل منتصف التبديل بين الوقوف والجلوس للقراءة ظهر راسان وجسمان شفافان متداخلان (توأم)

**السبب:** دخول وضعية الجلوس اتداخل مع خروج وضعية الوقوف لنفس الشخصية في نفس المكان، فالشفافيتان اتجمعوا في فريمات التبديل

**الحل:** تسليم متتابع بلا تداخل: الوقوف يخرج كاملًا (outAt 176 + exit 8) وبعدين الجلوس يدخل من 184

```bash
npx remotion still SmallSteps-SSPlus out/check/f180.png --frame=180 --scale=0.5
```

**الوقاية:** أي تبديل وضعية لنفس الفيجر: شيّك بستيل عند منتصف التبديل بالذات، وفضّل التسليم المتتابع على الكروس فيد المتداخل

---

## الرندر والمعاينة

### ERR-006 · remotion still بيفشل على فريم 1
🟡 منخفض · `render` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** RangeError: Cannot use frame 1: Duration of composition is 1, therefore the highest frame that can be rendered is 0

**السبب:** <Still> مدته فريم واحد بطبيعته، فمفيش فريم 1.

**الحل:** استخدم --frame=0 مع أي <Still> (مصغرة/بوستر).

```bash
npx remotion still Thumbnail-Cybersecurity out/thumbnail.png --frame=0
```

**الوقاية:** Still = فريم 0 دايمًا. الـ Composition العادي هو اللي بيتنقل فيه.

### ERR-013 · الرندر الكامل بياكل وقت/كردتس على الفاضي
🟠 متوسط · `render` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** كل تعديل صغير بيتبعه رندر 8–12 دقيقة، أو مراجعة عشرات الصور.

**السبب:** مفيش تحقق رخيص قبل الرندر الكامل.

**الحل:** راجع 4–6 ستِلات عند منتصف المشاهد الحرجة (hero · كارت · عنوان + سكة · خاتمة)، بمقاس --scale=0.6. لو تمام → رندر كامل.

```bash
node -e "require('esbuild').buildSync({entryPoints:['src/timing.ts'],bundle:true,outfile:'/tmp/t.cjs',platform:'node',format:'cjs'});console.log(require('/tmp/t.cjs').SCENES.map(s=>s.id+' '+s.start))"
npx remotion still ZZZZVVVV-Cybersecurity-16x9 /tmp/s1.png --frame=534 --scale=0.6
```

**الوقاية:** 3–4 ستِلات حرجة كفاية — ممنوع مراجعة 24 مشهد صورة صورة.

### ERR-032 · عرض ستِل قديم بعد تغيير التايم لاين
🔴 عالي · `render` · 2026-12-02 · مشروع: `amazon-ergo-saplus`

**الأعراض:** المستخدم شاف فريم فيه الهوك القديم واللوجو، وظن إن الكود الحالي غلط

**السبب:** الستِل اتولد قبل إعادة بناء التايم لاين وفضل في out/ بنفس الاسم

**الحل:** امسح stills القديمة وأعد الرندر بعد أي تغيير في timing أو المشاهد

```bash
rm -f out/*.png
```

**الوقاية:** كل تغيير تايم لاين = rm out/*.png ثم رندر فريمات التأكيد

### ERR-042 · الرندر اتلغى بعد restart وخلّف MP4 صفر بايت
🔴 عالي · `render` · 2026-12-12 · مشروع: `3-dev-sites-saplus`

**الأعراض:** بعد restart للسيرفر أثناء التصدير، أمر الرندر رجع cancelled وملف out/3-dev-sites-saplus.mp4 كان 0 بايت، وffprobe طلع moov atom not found.

**السبب:** الرندر كان شغال في الخلفية واتقطع مع restart السيرفر قبل ما يكمل الفريمات ويكتب الـmoov atom؛ وجود اسم الملف مش دليل إن الملف سليم.

**الحل:** امسح الملف الفاضي، أعد الرندر كامل في الخلفية، وبعدها تحقق بـ ffprobe من المدة والتراكات وحجم الملف قبل تطبيع الصوت.

```bash
ffprobe -v error -show_entries format=duration,size -of default=nw=1 out/final.mp4
npx remotion render DevSites3-SAplus out/final.mp4 --overwrite
```

**الوقاية:** أي تصدير: تأكد إن الحالة completed + حجم الملف أكبر من صفر + ffprobe شغال قبل التسليم؛ ما تعتبرش وجود الملف كفاية.

---

## الأدوات والأوامر

### ERR-007 · الستوديو بيقع/بيتقفل مع الجلسة
🟠 متوسط · `tooling` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** أمر `npx remotion studio` بيشتغل ثم بيموت أول ما الجلسة تخلص.

**السبب:** أمر طويل في الـ foreground بيتربط بالجلسة.

**الحل:** افتحه تلقائيًا بـ setsid nohup ... & مع لوج في /tmp/opencode/studio.log، وبعدين تحقق من HTTP 200. القاعدة الجديدة (بطلب من المستخدم 2026-11-26): الـ AI هو اللي بيفتح الاستوديو بعد التنفيذ.

```bash
setsid nohup npx remotion studio --port=3333 --no-open > /tmp/opencode/studio.log 2>&1 < /dev/null &
curl -s -o /dev/null -w '%{http_code}' http://localhost:3333/
```

**الوقاية:** قاعدة AGENTS.md #11 (المحدَّثة): افتح الاستوديو تلقائيًا بعد التنفيذ وخليه شغّال؛ ماتقفلوش إلا لو المستخدم طلب ده.

### ERR-008 · ffmpeg concat بيدور على الملفات في مكان غلط
🟡 منخفض · `tooling` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** Impossible to open '/tmp/opencode/public/voiceover/vo-01.wav'

**السبب:** المسارات النسبية في ملف concat بتتحسب نسبة لمكان ملف اللستة نفسه مش لمكان التنفيذ.

**الحل:** اكتب مسارات مطلقة في ملف اللستة.

```bash
printf "file '%s/public/voiceover/vo-01.wav'\n" "$PWD" > /tmp/opencode/vo-list.txt
ffmpeg -f concat -safe 0 -i /tmp/opencode/vo-list.txt -c:a libmp3lame -q:a 4 out/check-voiceover.mp3
```

**الوقاية:** concat = مسارات مطلقة دايمًا.

### ERR-016 · تسجيل المستخدم بصيغة/معدل مختلف
🟡 منخفض · `tooling` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** ملف التسجيل 24kHz أو ستيريو أو mp3، والـ sync بيقيس غلط.

**السبب:** المعدل/القنوات مختلفة عن باقي الملفات.

**الحل:** prep-vo بيحوّل أي صيغة لـ 48kHz mono. متعملش تحويل يدوي — سيب السكربت.

```bash
ffprobe -v error -show_entries stream=sample_rate,channels -of default=nw=1 <file>
```

**الوقاية:** كل التسجيلات بتتحط زي ما هي في original/ والسكربت بيتصرف.

### ERR-017 · faster-whisper بيفشل في قراءة WAV بسبب PyAV
🟡 منخفض · `tooling` · 2026-11-18 · مشروع: `ai-danger-stickory`

**الأعراض:** TypeError: open() got an unexpected keyword argument 'metadata_errors' عند تفريغ الصوت

**السبب:** نسخة PyAV القديمة مش متوافقة مع faster-whisper الجديد في decode_audio

**الحل:** فك الصوت بـ ffmpeg pipe إلى s16le 16k mono، ومرّر numpy array لـ model.transcribe بدل المسار

```bash
ffmpeg -v error -i in.wav -f s16le -ac 1 -ar 16000 -
python3 -c "import numpy as np"
```

**الوقاية:** أي تفريغ محلي: ffmpeg -f s16le -ar 16000 -ac 1 - | np.frombuffer(...) بدل ما تسلّم المسار للمكتبة

### ERR-019 · eslint بيوقف على <img> جوه Remotion
🟡 منخفض · `tooling` · 2026-11-18 · مشروع: `ai-danger-stickory`

**الأعراض:** خطأ @remotion/warn-native-media-tag: Prefer the <Img /> tag

**السبب:** استخدام <img> العادي بدل <Img> من remotion — الصورة مش بتستنى التحميل وقت الرندر

**الحل:** استبدل <img> بـ <Img> من remotion (نفس props) — التحميل بيبقى مضمون قبل الفريم

```bash
npx eslint src
```

**الوقاية:** أي صورة/لوجو في الكومبوزيشن: <Img> من remotion من أول مرة

### ERR-025 · Remotion وESLint وقوعين على Node 18 — محتاجين Node 20
🔴 عالي · `tooling` · 2026-11-27 · مشروع: `channel-stats-zzzzvvvv`

**الأعراض:** remotion studio بيقع بـ Rspack requires Node.js 20.19، وeslint بيفشل بـ util.styleText is not a function

**السبب:** النظام شغّال على Node v18.19.1 وRemotion 4.0.543 + ESLint 10 محتاجين Node >=20

**الحل:** شغّل الأوامر بنسخة nvm الأحدث: export PATH=/home/abdo/.nvm/versions/node/v20.20.2/bin:/home/abdo/.local/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin:/home/abdo/.local/bin قبل npx remotion studio / still / eslint

```bash
export PATH=$HOME/.nvm/versions/node/v20.20.2/bin:$PATH
npx remotion studio --port=3333 --no-open
```

**الوقاية:** أول أمر في أي مشروع Remotion جديد: node -v — لو أقدم من 20 ا prepend مسار nvm في كل shell

### ERR-027 · استخراج فريمات من فيديو طويل بطيء جدًا
🟡 منخفض · `tooling` · 2026-11-29 · مشروع: `saplus-style`

**الأعراض:** ffmpeg -vf fps=1/25 على فيديو 457s/1080p قعد دقايق وطلع فريمين بس، والتحليل اتأخر

**السبب:** فلاتر fps/select بتفك كل فريمات الفيديو الأول قبل الفلترة، فبتستهلك CPU ووقت على الفيديو الطويل

**الحل:** استخدم fast seek: -ss <time> قبل -i مع -frames:v 1 لكل نقطة زمنية، واجمعهم في contact sheet بعد كده

```bash
ffmpeg -ss 120 -i in.mp4 -frames:v 1 -vf scale=960:-1 out.jpg
```

**الوقاية:** أي تحليل بصري سريع: فريمات محددة بـ fast seek أولًا؛ سيب الفلترة الكاملة للسكربت الرقمي اللي بيحتاج كل الفريمات

### ERR-037 · SA_FX.fastMotion مستخدم في kit.motion وغير معرّف في التوكنات
🔴 عالي · `tooling` · 2026-12-03 · مشروع: `ai-multiplier-saplus`

**الأعراض:** tsc/bundler بيرمي خطأ إن fastMotion مش موجود على SA_FX، أو الحركة بتبقى undefined وقت الـ render

**السبب:** ملف SA+ Motion FX Pack بينادي SA_FX.fastMotion.durationFrames/distancePx لكن بلوك fastMotion نفسه مش متضاف في نسخة التوكنات المنسوخة للمشروع

**الحل:** اتضاف بلوك fastMotion كامل (ramp/slide/whip/maxPerScene/gapFrames) في src/saplus/kit.motion.tsx مطابق لـ style.saplus.motion.tokens.json

**الوقاية:** قبل نسخ kit.motion لأي مشروع: قارن كل SA_FX.<key> المستخدمة مع المفاتيح المعرّفة (grep -o) وصلّح الفرق فورًا، وبعدها npx tsc --noEmit

### ERR-047 · faster-whisper-base بيوقف التفريغ عند 30s على ملف 60s
🟠 متوسط · `tooling` · 2026-12-14 · مشروع: `programmer-salaries-2026-saplus`

**الأعراض:** تفريغ ملف التعليق المسرّع (60s) بـ faster-whisper base وقف عند سيجمنت 30.12s ورجع 12 سيجمنت بس رغم إن الصوت 960000 عينة (60s)

**السبب:** الموديل الصغير على صوت مسرّع 1.35x بيخلص توليد مبكر (EOT) في نص الملف من غير خطأ

**الحل:** قسّم الصوت نصين: ffmpeg -ss 28 قبل -i للنص التاني، وفرّغ كل نص لوحده مع إضافة offset للطوابع — اكتمل التفريغ بحدود دقيقة لكل رقم

```bash
ffmpeg -ss 28 -i vo.wav -f s16le -ac 1 -ar 16000 -
```

**الوقاية:** لو التفريغ وقف قبل نهاية الملف: قسّم الملف أجزاء 30s وفرّغ كل جزء لوحده، وقارن مجموع السيجمنتات بمدة الملف

### ERR-049 · SA+/kit.motion.tsx الأصلي ناقصه fastMotion رغم درس ERR-037
🔴 عالي · `tooling` · 2026-12-14 · مشروع: `programmer-salaries-2026-saplus`

**الأعراض:** بعد نسخ SA+/kit.motion.tsx الرسمي من ملفات الستايل؛ SA_FX.fastMotion المستخدم في SpeedRamp/speedRamp غير معرّف (نفس ERR-037)

**السبب:** البلوك اتضاف قبل كده في نسخة مشروع ai-multiplier بس الملف المصدر SA+/kit.motion.tsx في النمط نفسه تفضل ناقص

**الحل:** اتضاف بلوك fastMotion كامل (ramp/slide/whip/maxPerScene/gapFrames) مطابق لـ style.saplus.motion.tokens.json في نسخة المشروع

**الوقاية:** أصلح المصدر SA+/kit.motion.tsx نفسه في النمط الأساسي، وقارن كل SA_FX.* مستخدمة مع المعرّفة قبل أي نسخ

---

## المحتوى والطلب

### ERR-014 · طلب «شيل الاشتراك» ناقص
🟠 متوسط · `content` · 2026-11-18 · مشروع: `cybersecurity-zzzzvvvv`

**الأعراض:** الزرار اتشال من مشهد واحد، وفضل في مشهد تاني، أو الصوت لسه بيقول «متنسوش الاشتراك».

**السبب:** الـ CTA موجود في أكتر من مكان: عنصر مرئي + نص صوتي + خلفية/مصغرة.

**الحل:** grep على الكلمة في src كله، وشيل كل تكرار، وظبط الصوت (قص عند سكوت) أو سجّل بديل.

```bash
grep -rn "اشترك\|SubscribeButton" src/
grep -rn "اشترك" public/ 2>/dev/null
```

**الوقاية:** أي طلب «شيل/غيّر» → دور في الكود والصوت والمصغرة والوصف قبل ما تقول خلصت.

### ERR-031 · لوجو القناة ظهر في الهوك قبل مشهد الاشتراك
🟠 متوسط · `content` · 2026-12-02 · مشروع: `amazon-ergo-saplus`

**الأعراض:** المستخدم شاف اللوجو في أول ثانية وقال إنه مكانه غلط قبل ما نقول اشتركوا

**السبب:** خطة قديمة كانت بتحط اللوجو في 3 مواضع؛ المستخدم عايزه مع الاشتراك والخاتمة بس

**الحل:** شيل اللوجو من الهوك — أول ظهور ليه في مشهد CTA

**الوقاية:** أي لوجو/CTA: اتأكد من المواضع مع المستخدم قبل الرندر

### ERR-034 · صياغة عربية مكسّرة في عنوان إحصائية
🟠 متوسط · `content` · 2026-12-02 · مشروع: `amazon-ergo-saplus`

**الأعراض:** عنوان «أول مفتوح أمريكيًا» مش عربي سليم والمستخدم رفضه

**السبب:** ترجمة حرفية للادعاء (first US open-weights) بدل صياغة مصرية طبيعية

**الحل:** «الأول في أمريكا / بين المفتوحة» + الرقم في الكارت

**الوقاية:** أي ادعاء ترتيب: اكتبه بجملة مصرية كاملة واقرأها بصوت عالي قبل الرندر

### ERR-036 · ادعاء «أول موديل كودينج من أمازون» مش في الصوت
🔴 عالي · `content` · 2026-12-02 · مشروع: `amazon-ergo-saplus`

**الأعراض:** الكارت كتب «أول موديل كودينج من أمازون» بينما التعليق بيقول «موديل جديد اسمه Ergo» بس

**السبب:** إضافة تفسير من عندي على الكلام بدل الالتزام بالنص المسجّل

**الحل:** اتشال «أول» — بقى «موديل كودينج من أمازون»

**الوقاية:** أي كلمة زيادة على التعليق: لازم تكون حقيقة مؤكدة وموجودة في السكربت

### ERR-040 · توليد الصوت من Google AI Studio مش ChatGPT
🟠 متوسط · `content` · 2026-12-04 · مشروع: `stickman-tutorial-16x9`

**الأعراض:** التعليق الصوتي في السكربت كان بيقول إن ChatGPT هو اللي بيقرأ الصوت

**السبب:** ChatGPT بيكتب السكربت فقط، وتوليد الصوت بيتم من Google AI Studio Text-to-Speech — أدوات مختلفة

**الحل:** تصحيح المشهد 6 لأربع أدوات، والمشهد 23 لنسب التوليد الصوتي لـGoogle AI Studio TTS

**الوقاية:** أي أداة مذكورة في السكربت: اتأكد من دورها بالظبط مع المستخدم قبل كتابة التعليق

## إزاي تضيف درس جديد

```bash
node LESSONS/add.mjs \
  --title "المشكلة في سطر" \
  --area audio \
  --severity medium \
  --symptom "إيه اللي بيبان" \
  --cause "ليه بيحصل" \
  --fix "الحل بالظبط" \
  --prevention "إزاي نتجنبها بعد كده" \
  --project "اسم-المشروع" \
  --tags "fps,audio"

node LESSONS/build.mjs
```
