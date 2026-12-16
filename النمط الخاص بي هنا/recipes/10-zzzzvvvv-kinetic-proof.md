# Recipe 10 — ZZZZVVVV (Kinetic Proof)

> **ستايل إثباتٍ بصريّ مستمد من المرجع B (@gojo_ai2 — "أنثروبيك سكيلز")، مُلوّن بألوان التوقيع.**
> ZZZZVVVV = تركيبة "بطاقة بيضاء عائمة على خلفية فاتحة + كبشن سفلي بادج + سكة خطوات + لقطات إثبات" من المرجع B،
> مُنفّذة بألوان signing (`ember #E8641F` فقط) وبدون خطوط/ألوان جديدة.

**Code name:** `zzzzvvvv-kinetic-proof`
**Extends:** `MONTAGE AI SIGNATURE v1.0`
**Canvas:** 1080×1920 · 30fps · نفس الـ safe area ونفس الـ grid.
**القيم:** `style.zzzzvvvv.tokens.json` · **التحليل:** `analysis/11-zzzzvvvv-analysis.md` · **الفريمات:** `references/zzzzvvvv/`.

---

## 0. الهوية في سطر

**"إثبات أولًا، फिर كلام"** — بطاقة بيضاء على خلفية فاتحة تُظهر الدليل (سكرين شوت / واجهة / مخطط)، وكبشن سفلي بكلمة واحدة ملونة، وسكة خطوات تقسم الشرح، ولوجو القناة في الخاتمة.

---

## 1. لو امتى تستخدمه

✅ شرح مبني على إثبات (سكرين شوت / واجهة / مخطط) · مراجعة أداة AI/SaaS · "خطوات" مع دليل مرئي · محتوى تقني قصير (20–60s).
✅ لما عايز طابع "برهان مرئي" زيّ التيك توك التعليمي، لكن بهوية القناة (لا تيك توك watermark، لا outro أسود).
✅ RTL عربي أولًا · إنجليزي مخلوط مسموح داخل الكارت.

❌ إعلان منتج 10s · outro فقط · محتوى أفقي طويل (16:9) · فيديو مراكز على Person/talking-head بكثافة.

---

## 2. المعادلة البصرية

| الطبقة | المصدر | النسبة |
|---|---|---|
| الشكل العام (مساحة 55%+ · أكسنت واحد · ease-out · RTL · لا قطع جاف) | توقيعك | **60%** |
| التركيبة (بطاقة بيضاء عائمة · كبشن سفلي بادج · سكة خطوات · لقطات إثبات) | المرجع B | **35%** |
| التفاصيل (ken burn على الجزء المهم · ghost UI خفيف · Chapter Word للكلمة الطويلة) | المرجع B + ASDASD | **5%** |

> مفيش لون جديد، مفيش خط جديد، مفيش قيمة حركة جديدة برّه الـ tokens. الأكسنت = ember #E8641F طول الفيديو.

---

## 3. الباليتة — وضع الضوء (الأساسي)

| الدور | Token | Hex | مصدر |
|---|---|---|---|
| bg | `paper` | `#F7F4EC` | من `style.tokens.json` (مقرب لرمادي فاتح المرجع) |
| bgAlt | `cream` | `#F2EDE4` | — |
| surface | `white` | `#FFFFFF` | — |
| text | `ink` | `#12100E` | — |
| textMuted | `muted` | `#9A948A` | — |
| border | `hairlineLight` | `rgba(18,16,14,0.10)` | — |
| **accent** | **`ember`** | **`#E8641F`** | **مقفل — الوحيد في الفيديو** |
| accentSoft | `emberSoft` | `#F2A46B` | — |
| glow | `none` | — | — |

### الوضع الليلي (اختياري — مرة واحدة كأقصى)
| الدور | Token | Hex |
|---|---|---|
| bg | `graphite` | `#161A19` |
| surface | `rgba(255,255,255,0.06)` | — |
| text | `onDark` | `#F5F3EE` |
| **accent** | **`ember`** | **`#E8641F`** |
| glow | `0 0 60px rgba(232,100,31,0.45)` | — |

**قواعد اللون:**
1. الأكسنت خلال الفيديو كله = `ember` — بما في ذلك StepRail و BottomPillChip و ChapterWord.
2.cover cobertura ≤ 10% من البكسلات.
3. ممنوع أي لون من مرجع B (الأخضر الليموني `#aedfa3` / `#469965` ، البرتقالي `#ae5e3f` ، الأسود للoutro).
4. nero tiktok outro (t>56.9s) مستبعد تمامًا — النهاية حسب CTA أمر القناة.

---

## 4. التايبوغرافي

| العنصر | Token | ملاحظة |
|---|---|---|
| الكلمة/الرقم البطل | `displayXL` 148/800 | عربية ×1.08 = 160 |
| عنوان مشهد | `displayM` 84/700 | سطر واحد، ≤ 6 كلمات |
| الكبشن | `title` 64/700 للعربي · `body` 44 لو أطول | ≤ 6 كلمات |
| chip الكلمة الملونة | `title` 64/700 | 배경 ember · نص أبيض |
| पिल (النص السفلي) | `body` 44/400 | ≤ 6 كلمات |
|	label | `label` 26/500 · tracking 0.12em | |
| أرقام | tabular-nums **إجباري** | |
| عائلات | `IBM Plex Sans Arabic` + `Inter Tight` | **بس** |
| اتجاه | `direction: rtl` + `text-align: right` جوه البلوك، البلوك متمركز | |

---

## 5. عناصر ZZZZVVVV (كلها من الـ tokens)

### Z1 · Bottom Pill Caption (من B)
```
آخر 320px آمنة · y = 1500 · عرض تلقائي (max 880) · height 96 · radius 999
├─ background: white@0.92 + shadow softCard
├─ جملة: title · ink · ≤ 6 كلمات
└─ كلمة واحدة في شيب: background ember · color white · padding 8×24 · radius 999
```
- الشيب يدخل بعد الجملة بـ 4f (stagger).
- الكلمة الملونة ≤ 35% من الجملة.

### Z2 · Step Rail (من B — يُعاد تلوينه بـ ember)
```
3–5 مربعات 28×28 · radius 8 · gap 12 · في أعلى المركز
المكتمل = ember ممتلئ + علامة 확인 · الحالي = ember outline 2px · الباقي = hairline.
```
- يتقدّم مع تقدم الفيديو (مثل Progress Path لكن مربعات).

### Z3 · Proof Card (من B)
```
سكرين شوت/موك أب/واجهة: width 900 · radius 24 · shadow softCard
· rotate ±2° · perspective 1200.
- زووم على الجزء المهم (ken burns 1.00→1.04 + pan ≤ 40px).
- ممنوع عرض سكرين كامل بحجم صغير؛ لو النص جوه السكرين < 34px بعد الزووم → ممنوع.
- Ghost UI خلفه: 3 كروت · opacity 0.06 · blur 10px · drift مختلف لكل واحد.
```

### Z4 · Chapter Word (إعادة استخدام ASDASD S7b)
لو الكلمة المفتاحية تُنطق ببطء (> 1.2s)، يُستخدم Chapter Word بدل كارت فصل مطوّل:
```
full-bleed graphite (أو paper)
├─ "الخطوة 02" · ember · 26/500 · الرقم tabular-nums
├─ الكلمة · displayXL · ink · ظل إزاحي 8px
└─ خط أكسنت ember يمين→يسار على طول المشهد
```
- المدة = مدة الصوت + lead/tail — تُحسب مشهد عادي (Story)،禁止 كارت فصل > 36f.

### Z5 · Logo Badge + CTA (المشاهد 9 و 10)
```
المشهد 9: لوجو Stickory Lab (public/logo-circle.png) + اسم القناة "Stickory Lab"
المشهد 10: تسلسل CTA بالترتيب:
  1. "لو عايز الطريقة اشترك في القناة"
  2. اللوجو (Stickory Lab)
  3. "علق ب Ai"
```
- الدخول Scale In + Pop خفيف للوجو.
- لا hard cut بين 9 و 10 — morph/crossfade 8f.

---

## 6. أنواع المشاهد (4)

| النوع | المدة | المحتوى | العناصر |
|---|---|---|---|
| **HOOK** | 0.8–2s | فكرة واحدة مفهومة بدون صوت | ≤ 3 |
| **PROOF** | 3–8s | Proof Card + Bottom Pill + Ghost UI | ≤ 5 |
| **STEP** | 2–4s | Step Rail + Bottom Pill | ≤ 4 |
| **OUTRO** | 2–3s | لوجو + اسم القناة + تسلسل CTA | ≤ 4 |

**بنية الفيديو المقترحة:**
```
0–0.8s   Hook      HOOK (فكرة واحدة مفهومة بدون صوت)
0.8–4s   Setup     PROOF
4–4.8s   ──        transition (crossfade 8f)
4.8–10s  فصل 1     STEP + PROOF
10s      ──        transition
...
آخر 3s   Outro     OUTRO (اللوجو → CTA بالترتيب)
```

---

## 7. الحركة (كله من `motion` tokens)

| الحركة | القيمة | المصدر |
|---|---|---|
| الدخول | 20f · ease-out(0.16,1,0.3,1) · y 32→0 · blur 8→0 | `motion.enter` (`rise`) |
| الخروج | 10f · ease-in(0.7,0,0.84,0) | `motion.exit` |
| stagger | 4f | `motion.stagger` |
| morph/crossfade | 8f · 0.98→1.02 | `motion.morph` |
| push / ken burns | 1.00→1.04 | `motion.push` |
| drift | 6px / 150f | `motion.drift` |
| **cardPop** | 10f · scale 0.92→1 · ease-out | **إضافة ZZZZVVVV** |
| **pillReveal** | 8f · ease-out | **إضافة ZZZZVVVV** |
| **stepCheck** | 6f · scale 0.8→1 · ease-out | **إضافة ZZZZVVVV** |

> ممنوع: spin · glitch · whip pan · bounce قوي · snap zoom · hard cut · motion blur دائم.

---

## 8. الصوت

| البند | القرار |
|---|---|
| النوع | Lo-fi/ambient دافي · piano + pad + kick ناعم + clap خفيف + shaker + sub |
| السرعة | 90–110 BPM (نفس `motion.beat`) |
| المستوى | **-24 LUFS** |
| Ducking | **-6dB** تحت الصوت · attack 80ms · release 250ms |
| pre-roll | الموسيقى بتبدأ قبل أول حركة بـ 2f |
| SFX | whoosh للانتقال · sub-hit للأكسنت · soft-tick للنص · pop للأيقونة/الخطوة · صوت واحد لكل حدث |
| الماستر | **-14 LUFS / -1.0 dBTP** · voice mono→stereo · de-ess |
| ملاحظة | المرجع B على -13.9 LUFS / True Peak 0.0 → مرفوض؛ الماستر للتوقيع فقط |

---

## 9. الليوت (1080×1920)

```
┌──────────────────────────────────┐  y=0
│  (منطقة خطر — شريط الحالة)      │  0–220
├──────────────────────────────────┤  y=220
│  Step Rail (top-center)          │  220–260
│                                  │
│      [ Proof Card ]              │  منطقة المحتوى
│   (بطاقة بيضاء عائمة + ظل)       │  300–1450
│                                  │
├──────────────────────────────────┤  y=1500
│   [ Bottom Pill Caption ]        │  1500–1620
│  (منطقة خطر — أزرار المنصة)      │  1620–1920
└──────────────────────────────────┘
```
- النص ≤ 880px عرض (يفضل 760px).
- كومة العناصر مركزية أفقيًا · العربي RTL جوه البلوك.

---

## 10. QA خاص بـ ZZZZVVVV (زوّد على `prompts/03-qa-checklist.md`)

- [ ] الأكسنت `ember #E8641F` فقط — مفيش أخضر/ليموني/برتقالي/أسود من المرجع B
- [ ] تغطية الأكسنت ≤ 10%
- [ ] لا hard cut — كل انتقال crossfade/morph 6–10f
- [ ] خلفية `paper` · بطاقات `white` · نص `ink` (من التوكنات — لا ألوان جديدة)
- [ ] خطين فقط: `IBM Plex Sans Arabic` + `Inter Tight`
- [ ] الكبشن السفلي ≤ 6 كلمات + شيب ember بكلمة واحدة ≤ 35% من الجملة
- [ ] سكة خطوات ≤ 5 مربعات · الألوان ember فقط
- [ ] Proof Card: النص جوه السكرين ≥ 34px بعد الزووم · ken burns 1.00→1.04
- [ ] لا كارت فصل > 36f — لو الكلمة طويلة → Chapter Word (Z4)
- [ ] اللوجو + اسم القناة "Stickory Lab" في المشاهد 9 و 10 فقط
- [ ] ترتيب CTA في المشهد 10: "لو عايز الطريقة اشترك في القناة" → اللوجو → "علق ب Ai"
- [ ] الموسيقى -24 LUFS + دوخت -6dB تحت الصوت · الماستر -14 LUFS / -1.0 dBTP
- [ ] لا إلى TikTok watermark / شريط بحث / outro أسود

---

## 11. ممنوعات ZZZZVVVV

❌ أكسنت غير ember · ❌ خط غير IBM Plex Sans Arabic / Inter Tight · ❌ لون جديد خارج `style.tokens.json`
❌ hard cut بين مشهدين · ❌more من 5 عناصر/شاشة · ❌ أكثر من 6 كلمات/سطر
❌ TikTok watermark أو شريط بحث "@gojo_ai2" أو outro أسود · ❌ Proof Card نص < 34px
❌ كارت فصل > 1.2s · ❌ Master True Peak أعلى من -1.0 dBTP
