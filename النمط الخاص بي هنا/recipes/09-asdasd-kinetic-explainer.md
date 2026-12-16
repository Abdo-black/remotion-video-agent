# Recipe 09 — ASDASD ⭐ (Kinetic Explainer Hybrid)

> **نسخة مطوّرة من توقيعك، مش ستايل جديد.**
> ASDASD = توقيعك `Clean Kinetic Minimal` + 3 حاجات من 3 مراجع:
> **A** = الحكاية (ستيك + مسار تقدم) · **C** = التقسيم (كارت فصل + شيب) · **B** = الدليل (سكرين شوت + هايلايت).
>
> التحليل الرقمي الكامل في `analysis/10-asdasd-trio-analysis.md` · القيم في `style.asdasd.tokens.json`
> · المراجع البصرية في `references/asdasd/`.

---

## 0. الهوية في سطر

**"شرح بصري بيتقدّم زي رحلة"** — ستيك فيجر واحد بيمشي على مسار، كابشن بكلمة واحدة ملونة،
وفصول بتقسم الحكاية، ولقطات "دليل" حقيقية لما الكلام يحتاج إثبات.

**Code name:** `asdasd-kinetic-explainer`
**Extends:** `MONTAGE AI SIGNATURE v1.0`
**Canvas:** 1080×1920 · 30fps · نفس الـ safe area ونفس الـ grid.

---

## 1. لو امتى تستخدمه

✅ شرح/تعليمي قصير (20–60s) · مراجعة أداة · "خطوات" · محتوى تقني أو تسويقي · رحلة/تجربة شخصية.
✅ لما المحتوى فيه **ترتيب** (خطوة 1، 2، 3) أو **دليل** (سكرين شوت).
✅ لما عايز شخصية تانية غير الماسكوت بتاعك — الستيك محايد وبيشتغل في أي موضوع.

❌ إعلان منتج 10s · outro · محتوى 7 دقايق أفقي (استخدم `08-longform-duotone-16x9` أو `05-playful-outro`).

---

## 2. المعادلة البصرية

| الطبقة | المصدر | النسبة |
|---|---|---|
| الشكل العام (مساحة 55%+ · أكسنت واحد · ease-out · RTL) | توقيعك | **70%** |
| الحكاية (ستيك · مسار تقدم · ribbon wipe · كارت لون) | A | **15%** |
| التقسيم (كارت فصل · chapter rail · chip caption · رقم ضخم) | C | **10%** |
| الدليل (ghost UI · سكرين كارد · marker · ken burns) | B | **5%** |

> مفيش لون جديد، مفيش خط جديد، مفيش قيمة حركة جديدة برّه الـ tokens.

---

## 3. الباليتة — وضعين بس

### 3.1 `asdasd-light` (الأساسي — 80% من الفيديو)

| الدور | Token | Hex |
|---|---|---|
| bg | `cream` | `#F2EDE4` |
| bgAlt | `paper` | `#F7F4EC` |
| surface | `white` | `#FFFFFF` |
| text | `ink` | `#12100E` |
| textMuted | `muted` | `#9A948A` |
| hairline | `rgba(18,16,14,0.10)` | — |
| **accent** | **`ember`** | **`#E8641F`** |
| accentSoft | `emberSoft` | `#F2A46B` |
| glow | `none` | — |

### 3.2 `asdasd-ink` (كروت الفصول + المشاهد الليلية)

| الدور | Token | Hex |
|---|---|---|
| bg | `graphite` | `#161A19` |
| bgAlt | `ink` | `#12100E` |
| surface | `rgba(255,255,255,0.06)` | — |
| text | `onDark` | `#F5F3EE` |
| textMuted | `rgba(245,243,238,0.55)` | — |
| border | `rgba(255,255,255,0.12)` | — |
| **accent** | **`ember`** | **`#E8641F`** |
| glow | `0 0 60px rgba(232,100,31,0.45)` | — |

### 3.3 قواعد اللون في ASDASD

1. **الأكسنت خلال الفيديو كله = `ember`** — حتى في كروت الفصول.
2. **كارت الفصل** = `graphite` كامل + الرقم `onDark` + الشيب `ember` + الـ label `ember`.
   (بديل A و C كانوا بيستخدموا أزرق/أصفر — إحنا استبدلناهم بـ graphite+ember).
3. **المشهد الليلي** = `asdasd-ink`، وباقي الفيديو `asdasd-light`. التنقل بينهم مسموح
   **مرة واحدة** كأقصى (مثلاً عند الـ payoff).
4. الأكسنت سقفه **10%** من البكسلات: الكلمة الملونة + الشيب + النقطة على المسار + شريط الـ wipe.
5. ممنوع أي درجة تانية من ember كخلفية كبيرة — الخلفية الملونة تكون **كارت فصل بس** (ومدته ≤ 1.2s).

---

## 4. التايبوغرافي

| العنصر | Token | ملاحظة |
|---|---|---|
| الكلمة/الرقم البطل | `displayXL` 148/800 | العربية ×1.08 = 160 |
| عنوان مشهد | `displayM` 84/700 | سطر واحد، ≤ 6 كلمات |
| caption (الكابشن) | `title` 64/700 للعربي · `body` 44 لو أطول | ≤ 6 كلمات |
| label فوق الرقم ("الخطوة") | `label` 26/500 · tracking 0.12em | لاتيني uppercase / عربي بدون tracking |
| شيب الكابشن | `title` 64/700 | نفس حجم الكابشن |
| أرقام | tabular-nums **إجباري** | العدّادات وكروت الفصول |
| عائلات | `IBM Plex Sans Arabic` + `Inter Tight` | **بس** |

**العربي:** `direction: rtl` + `text-align: right` جوه البلوك، والبلوك متمركز.
**ممنوع** stroke على النص إلا marker highlight (ده تعبئة، مش stroke).

---

## 5. عناصر التوقيع السبعة (كلها من الـ tokens)

### S1 · Progress Path (من A) — العنصر اللي بيعرّف الستايل

```
y = 220 (أول الـ safe area) · width 880 · مركز أفقي
├─ هيرلاين 1px · ink@0.10 (أو onDark@0.12)
├─ نقطة 14px · ember · بتتحرك من 0% لـ 100% مع تقدم الفيديو
├─ خط مكتمل 2px · ember · من البداية للنقطة
└─ علم (flag) 28px · ember · في آخر المسار
```
- بتظهر في كل المشاهد **ما عدا كارت الفصل والـ outro**.
- التقدم = `frame / totalFrames` (linear مسموح هنا فقط — قاعدة النمط بتسمح linear للحركة البطيئة).
- النقطة عندها drift ±2px + pop صغير عند كل قفزة مشهد.

### S2 · Chapter Rail (من C) — بديل S1

4–6 مربعات 28×28 · radius 8 · gap 12 · في **أعلى اليمين**.
المربع المكتمل = ember ممتلئ · الحالي = ember outline 2px · الباقي = hairline.
> اختار **واحد بس** (S1 أو S2) في الفيديو كله — مش الاتنين.

### S3 · Stick Anchor (من A)

- ستيك فيجر: رأس دايرة 34px · جسم 2.5px stroke · طول 320px.
- لونه `ink` (أو `onDark`) — **مش أكسنت**. أكسنت على الإكسسوار بس (لمبة، كتاب، سهم).
- بيدخل بـ scale 0.94→1 + y 32→0 (20f)، وبعدها drift ±6px.
- **ممنوع** أكتر من ستيك واحد في المشهد (إلا لو المشهد عن "مقارنة" — 2 كحد أقصى، واحد منهم 30% opacity).

### S4 · Caption Chip (من A + C)

```
آخر 320px آمنة · عرض تلقائي (max 880) · height 96 · radius 999
├─ background: white@0.92 + shadow cardSmall
├─ جملة: title · ink · ≤ 6 كلمات
└─ كلمة واحدة في شيب: background ember · color white · padding 8×24 · radius 999
```
- الشيب بيدخل **بعد** الجملة بـ 4f (stagger).
- الكلمة الملونة **ممنوعة** تكون أكتر من 35% من الجملة.
- على الدارك: background `rgba(255,255,255,0.08)` + border `rgba(255,255,255,0.14)`.

### S5 · Proof Card (من B)

- سكرين شوت/موك أب: `width 900` · radius 24 · shadow `0 18px 40px -12px rgba(18,16,14,0.18)`
  · rotate ±2° · perspective 1200.
- **زوّم على الجزء المهم** (ken burns 1.00→1.04 + pan ≤ 40px) — ممنوع تعرض سكرين كامل
  بحجم صغير؛ لو النص جوه السكرين أقل من 34px على 1080 → ممنوع.
- Ghost UI خلفه: 2–3 كروت · opacity 0.06 · blur 10px · drift مختلف لكل واحد.

### S6 · Marker Highlight (من B)

شريحة خلف الكلمة: `height 42%` من ارتفاع السطر · `background ember@0.18` · `radius 6`
· بتترسم من اليمين لليسار في **8f** (Wipe) قبل ظهور الكلمة بـ 2f.

### S7 · Chapter Card (من C) — الفاصل

```
full-bleed graphite (أو ember لو عايز ضربة أقوى · مرة واحدة بس في الفيديو)
├─ label "الخطوة" · ember · 26/500
├─ رقم 02 · displayXL · onDark · tabular-nums · ظل إزاحي صلب 8px بلون عكس الخلفية@0.18
└─ شيب الكلمة المفتاحية · ember + white
```
- المدة **24–36f (0.8–1.2s)** — ممنوع أطول.
- الدخول: الرقم من اليمين + blur 6px→0 في 12f · الـ label Rise · الشيب scale 0.9→1 في 6f.
- الخروج: 10f fade + scale 1.02 (morph) — **ممنوع** يقطع.

### S7b · Chapter Word (بديل الكارت لما الكلمة نفسها طويلة)

لو التعليق الصوتي بيقول الكلمة المفتاحية ببطء (أكتر من 1.2s)، **ممنوع** تطوّل الكارت.
استخدم `ChapterWord` بدلها:

```
full-bleed graphite
├─ "الخطوة 02" · ember · 26/500 · الرقم tabular-nums
├─ الكلمة · displayXL · onDark · ظل إزاحي 8px
├─ خط أكسنت بيمشي بنفس مدة المشهد (يمين ← شمال)
└─ أيقونات المشهد اللي بعده (opacity 0.75) بتظهر عند 62% من المدة
```

- المدة = مدة الصوت + lead/tail — وبتتحسب **STORY** مش CHAPTER.
- لسه ممنوع كارت فصل > 36f: لو محتاج وقت، حوّل المشهد لـ Chapter Word.
- دخول: rise 20f + blur 8px→0 · خروج: 10f fade (مورف).

---

## 6. أنواع المشاهد (3 بس)

| النوع | المدة | المحتوى | العناصر |
|---|---|---|---|
| **STORY** | 4–6s (120–180f) | ستيك + رسمة واحدة + كابشن + Progress Path | ≤ 4 |
| **PROOF** | 5–8s (150–240f) | Proof Card + Marker + Ghost UI + كابشن | ≤ 5 |
| **CHAPTER** | 0.8–1.2s (24–36f) | كارت فصل (رقم + label + شيب) | 3 |

**بنية الفيديو المقترحة (45s = 1350f):**

```
0–2s     Hook       STORY (فكرة واحدة مفهومة بدون صوت)
2–5s     Setup      STORY
5–5.9s   ──         CHAPTER 01
5.9–13s  فصل 1      STORY + PROOF
13s      ──         CHAPTER 02
...
آخر 3s   Outro      P9 (لوجو + CTA)
```

**قواعد الانتقال (ممنوع hard cut — قاعدة 10 في الدستور):**

| من → إلى | الانتقال | المدة |
|---|---|---|
| STORY → STORY | **Ribbon Wipe**: شريط ember منحني يعبر الكادر | 6f |
| أي → CHAPTER | **Dip to Color**: fade 4f لكارت لون، 8f ثبات، 8f fade out | 20f |
| CHAPTER → أي | **Card Swing**: rotateY 0→8°→0 + fade | 8f |
| STORY → PROOF | **Morph**: opacity + scale 0.98→1.02 | 8f |
| أي → Outro | **Morph** | 8f |

---

## 7. الحركة (كله من `motion` في الـ tokens + إضافات محدودة)

| الحركة | القيمة | المصدر |
|---|---|---|
| الدخول | 20f · ease-out(0.16,1,0.3,1) · y 32→0 · blur 8→0 | `motion.enter` |
| الخروج | 10f · ease-in(0.7,0,0.84,0) | `motion.exit` |
| stagger | 4f | `motion.stagger` |
| morph | 8f · 0.98→1.02 | `motion.morph` |
| push / ken burns | 1.00→1.04 | `motion.push` |
| drift | 6px / 150f | `motion.drift` |
| **ribbon wipe** | 6f · linear (مسموح للـ wipe) | **إضافة ASDASD** |
| **card swing** | 8f · rotateY 0→8°→0 · ease-out | **إضافة ASDASD** |
| **marker sweep** | 8f · wipe من اليمين | **إضافة ASDASD** |
| **number slide** | 12f · x 80→0 + blur 6→0 | **إضافة ASDASD** |
| **pill pop** | 6f · scale 0.9→1 · ease-out (بدون ارتداد) | **إضافة ASDASD** |
| **wobble (رسم يدوي بس)** | ±2° · 4f · مرة واحدة | **إضافة ASDASD** |

> كل الإضافات **تحت** قيم الدستور (6–12f ≤ 20f) وملهاش ارتداد، عشان تفضل "Clean".
> ممنوع: spin · glitch · whip pan · bounce قوي · zoom مفاجئ · blur motion دائم.

---

## 8. الصوت — تصميم موسيقى ASDASD

### 8.1 الـ Bed

| البند | القرار |
|---|---|
| النوع | Lo-fi/ambient دافي · piano + pad + kick ناعم + clap خفيف + shaker + sub |
| السرعة | **90–110 BPM** (نفس `motion.beat`) — مفيش نبض قوي، النبض من التقطيع |
| المستوى | **-24 LUFS** |
| Ducking | **-6dB** تحت الصوت · attack 80ms · release 250ms |
| pre-roll | الموسيقى بتبدأ قبل أول حركة بـ **2f** |
| البنية | 4 بار intro (بيتخفض) → A section تحت الكلام → lift كل 8 بار |
| كارت الفصل | **اقطع الـ drums** 6f قبله → `sub-hit` → رجّع الـ full bed 6f بعده |

### 8.2 SFX Map (صوت واحد لكل حدث)

| الحدث | الصوت | المستوى |
|---|---|---|
| دخول مشهد (ribbon wipe) | `whoosh` قوي | -18 LUFS |
| ظهور كلمة الأكسنت | `sub-hit` خفيف | -18 LUFS |
| ظهور الكابشن | `soft-tick` | -18 LUFS |
| كارت فصل | `whoosh` + `sub-hit` | -18 LUFS |
| أيقونة/شيب | `pop` | -18 LUFS |
| السكرين شوت بيدخل | `whoosh` قصير + `click` | -18 LUFS |

### 8.3 الفواصل

- **سكتة 3f** قبل الـ Payoff (آخر ضربة) — من دستورك.
- **سكتة 2f** قبل كارت الفصل → بيخلي الضربة أقوى.
- ممنوع SFX على كل فريم — **1 صوت / حدث**.

### 8.4 الماستر

`-14 LUFS` · `-1.0 dBTP` · voice mono→stereo · de-ess.
> ملاحظة: المراجع الثلاثة كانوا على `-19.8 / -13.9 / -17.9 LUFS` و True Peak `0.0/+0.1`
> → **متاخدش منهم الماستر**، خد منهم التصميم بس.

---

## 9. الليوت (1080×1920)

```
┌──────────────────────────────────┐  y=0
│  (منطقة خطر — شريط الحالة)      │  0–220
├──────────────────────────────────┤  y=220
│  S1 Progress Path (880px)        │  220–260
│                                  │
│          [ S3 ستيك ]             │
│       [ رسمة/سكرين كارد ]        │  منطقة المحتوى
│                                  │  300–1500
│                                  │
├──────────────────────────────────┤  y=1500
│   [ S4 Caption Chip ]            │  1500–1620
│  (منطقة خطر — أزرار المنصة)      │  1620–1920
└──────────────────────────────────┘
```
- النص **ممنوع** يعدّي 880px عرض (يفضل 760px).
- كومة العناصر مركزية أفقيًا · العربي RTL جوه البلوك.

---

## 10. التوقيع التقني (Delta عن `style.tokens.json`)

| القيمة | النمط الأصلي | ASDASD | السبب |
|---|---|---|---|
| `sceneDuration` | 2–5s | **4–6s (STORY) · 0.8–1.2s (CHAPTER)** | الحكاية محتاجة وقت أكبر |
| `maxElementsOnScreen` | 5 | **5** (بدون تغيير) | — |
| `maxStaticHold` | 1.5s | **1.5s** (بدون تغيير) | المراجع كانت 39–62% سكون — إحنا مش هنقلدها |
| `minNegativeSpace` | 0.55 | **0.55** | — |
| `maxAccentsPerVideo` | 1 | **1** | — |
| انتقالات | morph/crossfade | **+ ribbon wipe · dip-to-color · card swing** | من A و C و B |
| مشهد فصلي | — | **24–36f** | من C |
| صوت | bed ثابت | **bed + ducking + drums cut عند الفصول** | من A و C |
| ألوان | 8 باليتات | **2 وضعين** (`light` / `ink`) | تبسيط |

> **مفيش قيمة اتغيّرت في `STYLE.md` أو `style.tokens.json`.** ASDASD طبقة فوقهم.

---

## 11. المكونات المطلوبة في Remotion

كلها بتستخدم `theme.ts` + `motion.ts` الموجودين — مفيش أرقام جديدة:

| المكوّن | بيبني على |
|---|---|
| `ProgressPath` | `motion.drift` + linear progress |
| `ChapterRail` | `stagger` + `scaleIn` |
| `StickAnchor` | `rise` + `drift` |
| `CaptionChip` | `rise` + `stagger` |
| `ProofCard` | `scaleIn` + `push` + `drift` |
| `MarkerHighlight` | `wipe` |
| `ChapterCard` | `rise` + `progress` + `count` |
| `RibbonWipe` | `progress` + clip-path |
| `ColorDip` | `morph` |

```
import { theme } from "../theme";
import { rise, drift, wipe, push, stagger } from "../motion";
// ممنوع hardcoded colors — استخدم theme.colors.*
```

---

## 12. QA خاص بـ ASDASD (زوّد على `prompts/03-qa-checklist.md`)

- [ ] Progress Path **أو** Chapter Rail — واحد بس في الفيديو
- [ ] الأكسنت `ember` من أول كلمة ملونة لآخر واحدة (مفيش أزرق/أصفر من المراجع)
- [ ] كل مشهد STORY ≤ 6 كلمات على الشاشة
- [ ] كارت الفصل ≤ 36f
- [ ] لو الكلمة أطول من 1.2s → Chapter Word (S7b) مش كارت مطوّل
- [ ] مفيش hard cut — كل انتقال من الجدول (6/8/20f)
- [ ] الستيك موجود في 60%+ من مشاهد STORY
- [ ] النص جوه السكرين شوت ≥ 34px بعد الزووم
- [ ] الموسيقى -24 و دوخت تحت الصوت -6dB
- [ ] سكتة 3f قبل الـ Payoff و 2f قبل كارت الفصل
- [ ] الماستر -14 LUFS / -1.0 dBTP

---

## 13. ممنوعات ASDASD

❌ ستيك + ماسكوت مختلف في نفس الفيديو · ❌ رقمين ضخمين في مشهد واحد
❌ كارت فصل أطول من 1.2s · ❌ سكرين شوت مش مقروء
❌ أكتر من وضع لون واحد لكل 20s · ❌ Chapter Rail + Progress Path مع بعض
❌ نقل ماستر المراجع (True Peak 0.0) · ❌ تقليد الأزرق والأصفر بتوع C
