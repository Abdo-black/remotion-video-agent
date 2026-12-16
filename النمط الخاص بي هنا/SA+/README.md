# SA+ — ستايل الشورتس (Dark Studio)

> **استوديو داكن · برتقالي واحد · كارت إثبات كريمي · كولآوت · سكة فصول · ماسكوت.**
> مستخرج من تلات فيديوهات مرجعية ومُعاد تصميمه للشورتس **1080×1920 فقط**.

**Code name:** `saplus-dark-studio` · **Extends:** `MONTAGE AI SIGNATURE v1.0` · **Canvas:** 1080×1920 · 30fps

---

## 1. الهوية في سطر

**"إثبات على مكتب مضاء"** — عنوان عربي كبير بكلمة برتقالية واحدة، كارت إثبات كريمي بحد برتقالي رفيع، كولآوت يشرح الجزء المهم، سكة فصول فوق، وشريط تقدم تحت. الماسكوت (كرة كريمية + حلقة برتقالية) بيظهر في الـ Hook والخاتمة.

**الإحساس:** دافي · ذكي · واثق · مش نيون ومش بارد.

---

## 2. البالِتة (مقيسة من الثلاث فيديوهات)

| الدور | Hex | ملاحظة |
|---|---|---|
| bg | `#1C2230` | سلايت مزرق |
| bgDeep → bgLift | `#141821` → `#2E3440` | تدرّج الخلفية |
| card | `#F7F6F0` | كريمي — **مش أبيض** |
| text | `#F4F2ED` | كريمي فاتح |
| **accent** | **`#F07A2A`** | برتقالي دافي (median المقيس #DC751C) |
| accentSoft | `#FFA45E` | لمعة |
| onAccent | `#171A21` | نص فوق البرتقالي |

**قواعد:** أكسنت واحد · تغطية ≤ 10% · ممنوع أبيض ناصع للكارت · ممنوع ألوان الديكور من المراجع كألوان UI.

---

## 3. الخطوط

| الدور | الخط | الاستخدام |
|---|---|---|
| Display | **Cairo** 900/800 | العنوان البطل وعنوان المشهد |
| Text | **IBM Plex Sans Arabic** 400/600 | الشرح والكارت والكبشن |
| Latin | **Inter Tight** 700 | أرقام/كود/labels |

عائلتان بصريتان بس. RTL إجباري.

---

## 4. العناصر الجاهزة (`kit.tsx`)

| المكوّن | الوظيفة |
|---|---|
| `SceneShell` | غلاف المشهد: خلفية + براند + سكة + كبشن + شريط تقدم |
| `SceneBG` | تدرّج + كونستليشن + هالة + vignette + grain |
| `BrandTag` | `● SA+ | ستايل` |
| `ChapterRail` | سكة فصول 3–5 |
| `TopPill` | بيل أبيض علوي |
| `KeywordTitle` | عنوان + كلمة برتقالية + أندرلاين مرسوم |
| `ProofCard` | كارت إثبات كريمي + ken burns |
| `Callout` | كولآوت بحد برتقالي + label chip + pointer |
| `CompareSplit` | بانلين مقارنة + إطار للبانل النشط |
| `IconTile` / `NumberChip` | أيقونات وأرقام |
| `MascotOrb` | ماسكوت SA+ |
| `StudioDesk` | مشهد المكتب (ستيك فيجر + لمبة + مونيتور) |
| `GhostChapter` | كارت فصل بصدى ضبابي |
| `CaptionPill` | كبشن سفلي اختياري |
| `ProgressLine` | شريط تقدم + ووترمارك |

---

## 5. الملفات

```
SA+/
  style.saplus.tokens.json   ← كل القيم (Machine-readable) — المرجع
  tokens.ts                  ← نفس القيم لكود Remotion
  kit.tsx                    ← المكوّنات الجاهزة
  recipe.md                  ← الوصفة الكاملة (امتى · ليه · إزاي · QA)
  references/                ← 15 فريم من الثلاث فيديوهات
  README.md                  ← الملف ده
  motion-fx-pack.md          ← 🆕 تحليل فريم-بفريم + قواعد kinetic boost
  style.saplus.motion.tokens.json ← 🆕 توكنات الحركة/FX/الصوت الجديدة
  kit.motion.tsx             ← 🆕 Flash · SpeedLines · Shake · KineticLine · BeatPulse
```

**التحليل:** `analysis/12-saplus-analysis.md`.

---

## 6. الاستخدام السريع

```bash
cp "SA+/tokens.ts" "SA+/kit.tsx" <project>/src/saplus/
```

```tsx
import { SceneShell, KeywordTitle, ProofCard, Callout, TopPill, MascotOrb } from "./saplus/kit";

<SceneShell brand railStep={1} pill={<TopPill>أول مهارة</TopPill>}>
  <KeywordTitle lines={[{ text: "المشكلة مش في" }, { text: "الكود", accent: true }]} />
  <ProofCard top={620} height={560}>{/* screenshot */}</ProofCard>
  <Callout label="لاحظ" top={1000} right={70}>التصميم الافتراضي بيكسر الهوية</Callout>
</SceneShell>
```

> كل الحركة والقيم من `SA` — ممنوع أرقام hardcoded.

---

## 7. القواعد الصارمة

1. **شورتس فقط** — 1080×1920. أي 16:9 مرفوض.
2. **أكسنت واحد** `#F07A2A` — حتى في السكة والأندرلاين والكولآوت.
3. **الكارت `#F7F6F0`** — ممنوع `#FFFFFF`.
4. **كولآوت واحد** لكل كارت إثبات.
5. **مفيش hard cut** — crossfade/morph 8f.
6. **كل الحركة من `SA.motion`** — ممنوع أرقام عشوائية.
7. **الماسكوت** في الـ Hook والخاتمة فقط.
8. **ممنوع قص الصوت** — الماستر -14 LUFS / -1.0 dBTP.

---

## 8. QA

- [ ] 1080×1920 · 30fps
- [ ] خلفية سلايت + كونستليشن · كارت `#F7F6F0`
- [ ] أكسنت واحد `#F07A2A` ≤ 10%
- [ ] Cairo + IBM Plex/Inter Tight بس
- [ ] كلمة برتقالية واحدة + أندرلاين
- [ ] كولآوت ≤ 12 كلمة · ≤ 40% من الكارت
- [ ] سكة 3–5 · شريط تقدم شغال
- [ ] مفيش hard cut · مفيش عنصر ساكن 100%
- [ ] كبشن ≤ 6 كلمات · RTL
- [ ] صوت -14 LUFS / -1.0 dBTP · مفيش قص
