# 🎬 MONTAGE AI SIGNATURE — v1.0

> نظام نمط شخصي كامل، مستخرج من 8 فيديوهات مرجعية (7 أنماط فريدة)، جاهز تسلّمه لأي AI عشان ينتج فيديوهات بنفس الهوية.

**الاسم:** Clean Kinetic Minimal · **اللغة:** عربي أولًا · **الكانفس:** 1080×1920 · **الإيقاع:** 90–110 BPM

---

## ابدأ من هنا

| لو انت… | اقرأ |
|---|---|
| **مستخدم** عايز تعمل فيديو | `prompts/01-request-template.md` |
| **AI** هتشتغل على مونتاج | `AGENTS.md` → `STYLE.md` → `style.tokens.json` |
| **AI** هتكتب كود Remotion | `REMOTION-SKILLS.md` **قبل أي سطر كود** |
| عايز تفهم ستايل معيّن | `recipes/` |
| عايز ستايل **ASDASD** (المدمج من 3 مراجع) | `recipes/09-asdasd-kinetic-explainer.md` + `style.asdasd.tokens.json` |
| عايز ستايل **SA+** للشورتس (استوديو داكن + كولآوت) | `SA+/README.md` + `SA+/recipe.md` + `SA+/style.saplus.tokens.json` |
| عايز ستايل **SS+** للشورتس بدون تعليق صوتي (ستيك سينما: مسرح داكن / عالم ليلي) | `SS+/README.md` + `SS+/recipe.md` + `SS+/style.ssplus.tokens.json` |
| عايز تتأكد قبل التسليم | `prompts/03-qa-checklist.md` |

---

## خريطة الملفات

```txt
النمط الخاص بي هنا/
├── README.md                  ← انت هنا
├── AGENTS.md                  ← تعليمات إلزامية للـ AI (Hard Rules)
├── STYLE.md                   ← الدستور الكامل (المصدر الوحيد للحقيقة)
├── REMOTION-SKILLS.md         ← بروتوكول مهارات Remotion (إلزامي)
├── style.tokens.json          ← القيم الرقمية Machine-readable
├── style.asdasd.tokens.json   ← قيم ستايل ASDASD (طبقة فوق الـ tokens الأساسية)
│
├── recipes/                   ← 10 وصفات (واحدة لكل نمط)
│   ├── 01-neon-dark-ui.md
│   ├── 02-paper-editorial.md
│   ├── 03-warm-arabic-explainer.md   ⭐ الافتراضي
│   ├── 04-cinematic-teal.md
│   ├── 05-playful-outro.md
│   ├── 06-light-blue-quotes.md
│   ├── 07-mutqin-dark-orange.md      ⭐ دارك عربي
│   ├── 08-longform-duotone-16x9.md
│   └── 09-asdasd-kinetic-explainer.md  ⭐ ASDASD (توقيعك + 3 مراجع)
│
├── prompts/                   ← قوالب جاهزة
│   ├── 01-request-template.md
│   ├── 02-scene-plan-template.md
│   └── 03-qa-checklist.md
│
├── remotion/                  ← كود جاهز (TypeScript)
│   ├── theme.ts               ← ألوان · خطوط · أسطح · 6 باليتات
│   ├── motion.ts              ← rise · wipe · scaleIn · drift · push · count · morph
│   ├── components/            ← 12 بريميتيف (SoftCard · Badge · Grain …)
│   ├── blocks/                ← بلوكات مشهد جاهزة (Backdrop · Fade · Wordmark · CountdownRing · OptionRow)
│   ├── starter/               ← سكافولدنج مشروع كامل + setup.sh  ⭐ ابدأ من هنا
│   ├── scripts/               ← تطبيع الصوت + توليد التوقيت (ffprobe)
│   ├── templates/quiz/        ← كود فيديو الأسئلة الكامل كمرجع
│   ├── StyleShowcase.tsx      ← كومبوزيشن تجريبي 12s
│   └── README.md
│
├── assets/                    ← أصول محلية (مفيش نت وقت الرندر)
│   ├── fonts/                 ← IBM Plex Sans Arabic · Cairo · Inter Tight (woff2 + fonts.css)
│   ├── music/                 ← A-piano · B-ambient ⭐ · C-uplift
│   ├── sfx/                   ← tick · pop · whoosh · sub-hit · riser
│   └── brand/                 ← لوجو + بانر القناة
│
├── references/                ← فريمات من الفيديوهات الأصلية (للعرض على الـ AI)
│   └── asdasd/                ← 10 فريمات من المراجع الثلاثة (A1–A4 · B1–B3 · C1–C3)
├── SA+/                       ← ⭐ ستايل الشورتس (Dark Studio)
│   ├── style.saplus.tokens.json · tokens.ts · kit.tsx · kit.motion.tsx · ssaudio...
│   ├── recipe.md · README.md · motion-fx-pack.md
│   └── references/            ← 15 فريم من الثلاث فيديوهات
├── SS+/                       ← ⭐🆕 ستايل القصص العصوية (Stick Cinema — بدون تعليق صوتي)
│   ├── style.ssplus.tokens.json · tokens.ts
│   ├── kit.tsx (STAGE) · kit.world.tsx (WORLD) · ssaudio.tsx
│   ├── recipe.md · README.md
│   └── references/            ← 20 فريم (10 من V1 · 10 من V2)
└── analysis/                  ← التحليل الرقمي + سكربتات إعادة التوليد
    ├── 10-asdasd-trio-analysis.md ← تحليل الثلاث فيديوهات اللي بنى ستايل ASDASD
    ├── 12-saplus-analysis.md  ← تحليل الثلاث فيديوهات اللي بنى ستايل SA+
    └── 13-ssplus-analysis.md  ← تحليل فيديوهي V1 + V2 اللي بنى عليهم ستايل SS+
```

---

## الهوية في 10 أرقام

| # | القاعدة | القيمة |
|---|---|---|
| 1 | فكرة على الشاشة | 1 |
| 2 | لون أكسنت | 1 (≤ 10% تغطية) |
| 3 | مساحة فاضية | ≥ 55% |
| 4 | كلمات في السطر | ≤ 6 |
| 5 | عناصر على الشاشة | ≤ 5 |
| 6 | عائلات خط | ≤ 2 |
| 7 | دخول العنصر | 20f ease-out |
| 8 | خروج العنصر | 10f أسرع |
| 9 | stagger | 4f |
| 10 | Hook | أول 0.8s |

---

## الباليتة الأساسية

```txt
خلفية   #F2EDE4  كريمي
نص      #12100E  حبر
أكسنت   #E8641F  برتقالي ember   ⭐
ثانوي   #9A948A  رمادي دافي
سطح     #FFFFFF  أبيض + shadow ناعم
```

بدائل الأكسنت (اختار **واحدة** بما يناسب الوضع): `mutqin #FB7804` · `teal #0E6E5E` · `tealBright #2DD4BF` · `lime #5BD41E` · `blue #3473E2` · `lavender #C9C6F2`

---

## أسرع طريقة تبدأ

**الطريق السريع (فيديو جديد من الصفر):**

```bash
cd "النمط الخاص بي هنا"
bash remotion/starter/setup.sh "/home/abdo/Desktop/مونتاج Ai/فيديو-جديد"
```

بينسخ السكافولدنج + النمط + الخطوط + المؤثرات + الموسيقى + اللوجو + سكريبتات الصوت، ويعمل `npm install`.
بعدها: حطّ الصوت في `public/voiceover` → `npm run sync` → `npm run dev`.

**الطريق اليدوي:**

1. **انسخ نظام النمط ده** في مشروعك (أو خليه في مكانه).
2. افتح OpenCode في المشروع، واكتب:

```txt
@remotion-best-practices @remotion-markup

اقرأ AGENTS.md و STYLE.md و style.tokens.json،
وبعدين اعمل Scene Plan لفيديو 20 ثانية عن [موضوعك].
```

3. وافق على الـ Scene Plan.
4. الـ AI هيكتب الكود من `remotion/theme.ts` و `motion.ts`، ويفتح الـ Studio.
5. راجع `prompts/03-qa-checklist.md` قبل أي تصدير.

---

## ربط النظام بـ OpenCode (اختياري)

عشان النظام يتحمّل تلقائيًا في كل جلسة، ضيفه في `opencode.json`:

```jsonc
{
  "instructions": [
    "~/Desktop/مونتاج Ai/النمط الخاص بي هنا/AGENTS.md"
  ]
}
```

> ده بيحمّل القواعد بس (مش الـ STYLE الكامل) — الـ AI هيقرأ الباقي لوحده وقت الحاجة.

---

## الستايلات اللي اتبنى منها النظام

| # | الستايل | الإحساس | الاستخدام |
|---|---|---|---|
| 01 | Neon Dark UI | تقني · طاقة | إعلان تطبيق |
| 02 | Paper Editorial | مجلة · كولاج | سفر · لايف ستايل |
| 03 | **Warm Arabic** ⭐ | دافي · premium | الافتراضي لأي فيديو عربي |
| 04 | Cinematic Teal | سينمائي | ريل تعليمي بصوت |
| 05 | Playful Outro | مرِح | outro · subscribe |
| 06 | Light Blue Quotes | تحفيزي · نظيف | اقتباسات |
| 07 | **Mutqin Dark Orange** ⭐ | براند عربي · وقار | شرح منتج/SaaS/AI داكن |
| 10 | **ZZZZVVVV** ⭐ | إثبات بصري · بطاقة بيضاء · كبشن سفلي | مراجعة أداة AI/SaaS · شروحات إثبات |
| 11 | **SA+** | استوديو داكن · كارت كريمي · كولآوت | **شورتس 9:16** · شرح AI/تقنية · مقارنات |
| 12 | **SS+** 🆕 | ستيك سينما · بدون تعليق صوتي · ذهبي واحد | **شورتس 9:16** · قصص تحدي/عادات · صراعات مفاهيمية |

---

## ستايل ASDASD 🆕 (خاص بالقناة)

**الفكرة:** مش ستايل ثامن من المراجع — ده **توقيعك + 3 حاجات** من 3 فيديوهات محلّلة.

| المصدر | اللي أخدناه | اللي رفضناه |
|---|---|---|
| **A** — Stick Explainer | ستيك فيجر · Progress Path (نقطة + علم) · Ribbon Wipe · كارت لون | غياب الموسيقى · السكون الطويل |
| **B** — Screencast | Ghost UI · سكرين كارد بميل ±2° · Marker Highlight · Ken Burns | الضغط الصوتي · السكرين غير المقروء |
| **C** — SaaS Steps | كارت فصل برقم ضخم · Chapter Rail · Chip Caption | الأزرق والأصفر (أكسنت تاني) |

```txt
الأكسنت  ember #E8641F (ثابت — ممنوع تاني)
الوضعين  light (cream) · ink (graphite)
المشاهد  STORY 4–6s · PROOF 5–8s · CHAPTER 0.8–1.2s
الانتقال  ribbon wipe 6f · dip-to-color 20f · card swing 8f · morph 8f
الصوت    bed -24 · ducking -6dB · whoosh/sub-hit/tick/pop · ماستر -14 LUFS
```

📄 التفاصيل: `recipes/09-asdasd-kinetic-explainer.md` · القيم: `style.asdasd.tokens.json`
📊 التحليل: `analysis/10-asdasd-trio-analysis.md` · الفريمات: `references/asdasd/`

---

## ستايل ZZZZVVVV 🆕 (خاص بالقناة)

**الفكرة:** إثبات بصري مستمد من مرجع تيك توك (@gojo_ai2 — "أنثروبيك سكيلز")، مُلوّن بألوان التوقيع. بطاقة بيضاء عائمة على خلفية فاتحة + كبشن سفلي بادج + سكة خطوات + لقطات إثبات، ولوجو القناة في الخاتمة.

| المصدر | اللي أخدناه | اللي رفضناه |
|---|---|---|
| **B** — Screencast Proof | بطاقة بيضاء عائمة · كبشن سفلي · سكة خطوات · لقطات إثبات | أكسبت أخضر/ليموني · قطع جاف · Outro أسود تيك توك |

```txt
الأكسنت  ember #E8641F (ثابت — ممنوع تاني)
الوضعين light (paper) · ink (graphite)
المشاهد  HOOK 0.8–2s · PROOF 3–8s · STEP 2–4s · OUTRO 2–3s
الانتقال  crossfade/morph 6–10f فقط (ممنوع hard cut)
الصوت    bed -24 · ducking -6dB · whoosh/sub-hit/tick/pop · ماستر -14 LUFS
الخاتمة  لوجو "Stickory Lab" + CTA: "لو عايز الطريقة اشترك في القناة" → اللوجو → "علق ب Ai"
```

📄 التفاصيل: `recipes/10-zzzzvvvv-kinetic-proof.md` · القيم: `style.zzzzvvvv.tokens.json`
📊 التحليل: `analysis/11-zzzzvvvv-analysis.md` · الفريمات: `references/zzzzvvvv/`

---

## ستايل SA+ 🆕 (شورتس)

**الفكرة:** استوديو داكن للشورتس — خلفية سلايت + كونستليشن خفيف، عنوان عربي كبير بكلمة برتقالية واحدة، كارت إثبات كريمي بحد برتقالي رفيع، كولآوت يشرح الجزء المهم، سكة فصول فوق، شريط تقدم تحت، وماسكوت (كرة كريمية + حلقة برتقالية) في الـ Hook والخاتمة.

| المصدر | اللي أخدناه | اللي رفضناه |
|---|---|---|
| **S1** — ستوديو/ستيك فيجر | مشهد المكتب · كروت الملاحظات · سكة المشاهد · عنوان بكلمة برتقالية | القطع الجاف · الويب كام |
| **S2** — سكرين شوت/كولآوت | كارت السكرين شوت · الكولآوت · سكة الفصول العلوية · كروت المهارات | 576px · القطع الجاف |
| **S3** — هوية 3D/مقارنات | الكونستليشن · الماسكوت · البطاقات الدائرية · المقارنة · البيل · شريط التقدم | اللقطات الساكنة الطويلة · القطع الجاف |

```txt
الكانفس   1080×1920 · 30fps — شورتس فقط (16:9 مرفوض)
الخلفية   #1C2230 سلايت · تدرّج #2E3440 → #141821 · كونستليشن 0.055
الكارت    #F7F6F0 كريمي · حد rgba(240,122,42,0.55) · radius 26
الأكسنت   #F07A2A برتقالي مقيس (ثابت — ممنوع تاني)
الخطوط    Cairo (Display) + IBM Plex/Inter Tight (Text)
المشاهد   HOOK 0.8–2s · STUDIO 3–6s · PROOF 3–8s · COMPARE 3–6s · STEPS 2–4s · CHAPTER 0.8–1.2s · OUTRO 2–3s
الحركة    دخول 20f ease-out · كارت 16f · كولآوت 10f · أندرلاين 14f · ken burns 1.03 · crossfade 8f
الصوت     bed -24 · ducking -6dB · ماستر -14 LUFS / -1.0 dBTP
```

📄 التفاصيل: `SA+/recipe.md` · القيم: `SA+/style.saplus.tokens.json` · الكود: `SA+/kit.tsx`
📊 التحليل: `analysis/12-saplus-analysis.md` · الفريمات: `SA+/references/`

---

## ستايل SS+ 🆕 (ستايل القصص العصوية — بدون تعليق صوتي)

**الفكرة:** ستايل شورتس جديد كليًا من فيديوهين مرجعيين: **ستيك فيجرز هم الأبطال والنص على الشاشة هو الراوي** (مفيش تعليق صوتي — موسيقى محلية + 5 مؤثرات بس). بوضعين:

- **SS+ STAGE** (من V1): مسرح أسود + إطار + شبكة أرضية + لمبتين بكوز كهرماني + ستيك أبيض متوهّج + HUD «اليوم N» و3 إحصائيات (الحرج أحمر) + كروت فصول سودا 2.1s + ليبلات كينيتيك + مطر/تلج.
- **SS+ WORLD** (من V2): عالم ليلي مرسوم (قمر + جبال + منحدر + علم) + كروتريد ملوّنة بتنضم كل 0.70s + عملاق الشك وعملاق الاستمرارية + عدّاد «N ضد N» (ذهبي يمين · أحمر شمال) + ليبلات بدليل نقطي + شروق وتايتل سطرين.

```txt
الكانفس   1080×1920 · 30fps (60fps مسموح للعالم) — شورتس فقط
البالِتة   ink #050505 · ليل #171113→#221716 · ذهبي #F2A21D (أكسنت واحد) · أحمر #E24C49 (دلالي ≤2%)
الخطوط    Cairo (عناوين) · Inter Tight (أرقام tabular) · IBM Plex (نص)
الإيقاع   كارت فصل 63f (2.1s) · انضمام كروتريد 21f (0.70s) · نبضة معركة 33f (1.10s) · تكّة عدّاد 12f
الصوت     ❌ بدون تعليق صوتي · موسيقى -18 LUFS (A-piano لـ STAGE · C-uplift لـ WORLD) · ماستر -14 LUFS / -1.0 dBTP
```

| المصدر | اللي أخدناه | اللي رفضناه |
|---|---|---|
| **V1** — الحماس × المزاج × العادة | المسرح الأسود · الـ HUD الرقمي · كارت الفصل 2.1s · الليبل الكينيتيك · المطر/التلج | التعليق الصوتي · القطع الجاف · الفريمات السودا الطويلة |
| **V2** — الشك بالنفس ضد الاستمرارية | العالم المرسوم · الكروتريد · عدّاد «ضد» · العمالقة · الليبل بالدليل · الشروق والتايتل | ووترمارك «DECONSTRUCTION \| تفكيك» · الصوت الهادي جدًا |

📄 التفاصيل: `SS+/recipe.md` · القيم: `SS+/style.ssplus.tokens.json` · الكود: `SS+/kit.tsx` + `SS+/kit.world.tsx` + `SS+/ssaudio.tsx`
📊 التحليل: `analysis/13-ssplus-analysis.md` · الفريمات: `SS+/references/`

> **قاعدة:** الـ AI (وأمر `/montage`) بيسأل: «تحب نستخدم SA+ ولا SS+ ولا ASDASD ولا ZZZZVVVV؟» قبل أي Scene Plan — مش بيفترض. وSA+ و SS+ للشورتس بس. وSS+ بدون تعليق صوتي.

---

- النظام **مش قالب جاهز** — هو لغة تصميم. الـ AI بيترجم الطلب للغة دي.
- أي قيمة رقمية في النظام مش عشوائية: كلها مستخرجة من التحليل في `analysis/`.
- لو حبيت تضيف ستايل جديد: حط الفيديو في المجلد المصدر، شغّل `analysis/analyze.py`، واعمل `recipes/07-…`.
