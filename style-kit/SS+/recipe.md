# SS+ — الوصفة الكاملة (Stick Cinema · ستايل القصص العصوية)

> **ستيك فيجرز أبطال · بدون تعليق صوتي · مسرح أسود (STAGE) أو عالم ليلي مرسوم (WORLD) · ذهبي واحد + أحمر دلالي.**
> مبني على تحليل فريم-بفريم لـ V1 «الحماس × المزاج × العادة» و V2 «الشك بالنفس ضد الاستمرارية» — `analysis/13-ssplus-analysis.md`.
> كل قيمة هنا من `SS+/style.ssplus.tokens.json` — ممنوع hardcoded.

---

## 0. الهوية في سطر

**"حكاية مرسومة من غير صوت"** — الفيجورز بيحكوا بالوضعية، والأرقام بتعدّ، والنص على الشاشة هو الراوي. مفيش تعليق صوتي؛ الموسيقى المحلية والمؤثرات الخمسة هي كل الصوت.

---

## 1. لو امتى تستخدمه

| الطلب | الوضع | ليه |
|---|---|---|
| «اليوم 1 → اليوم 30 → اليوم 365» · تحدي عادة · انضباط · أرقام بتتراكم | **SS+ STAGE** | HUD اليوم N + 3 إحصائيات + كروت فصول + طقس |
| «الشك ضد الاستمرارية» · حلم ضد عائق · رحلة صعود · مقارنة قوى | **SS+ WORLD** | عالم ليلي + عدّاد «ضد» + عمالقة + شروق |
| قصة من أرقام وتحدي + خاتمة ملحمية | **مزيج**: STAGE للأيام ثم WORLD للذروة (بـ crossfade 10f أو من خلال كارت فصل) | نفس الستيك ونفس الذهبي |
| شرح تقني/سكرين شوت | ❌ مش SS+ | استخدم SA+ أو ZZZZVVVV |

**المدة المثالية:** 20–45 ثانية (الشورتس). الطول الأقصى الموصى به 45s.

---

## 2. المعادلة البصرية

### SS+ STAGE
```
خلفية سودا نقي (#050505)
  + إطار مسرح مرسوم (x33..1047 · y818..1516) + خط أرضية + شبكة أرضية
  + لمبتين أرضيتين بكوز كهرماني ناعم (x=170 · 930 · رأس y=1089)
  + ستيك فيجرز بيضا متوهّجة (Cairo؟ لأ — SVG خطوط 13px + head r24، glow طبقتين)
  + HUD: "اليوم N" (Cairo 900 124) + 3 أعمدة (اسم 40 · قيمة 60 Inter Tight 800)
  + ليبل كينيتيك بكلمة أكسنت واحدة
  + طقس اختياري: مطر (اليوم 100) · تلج + أرضية بيضا (اليوم 365)
  [كارت فصل أسود 63f بين الأيام]
```

### SS+ WORLD
```
سماء ليل (#171113 → #221716) + نجوم + قمر (303,374 r92) بفوهات وهالة 236
  + جبال بنية 3 طبقات (قمم ~y705–880)
  + منحدر من (0,1310) لـ (900,1010) + جرف + 7 علامات دائرية
  + علم ذهبي (1012, 1012) طول 150
  + بولدَر داكن (330,1082 r92) بنقش ذهبي متوهّج = "حلمك"
  + كروتريد ستيك ملوّنة بحدود داكنة (بتنضم كل 21f)
  + عدّاد علوي "N ضد N" (top 152 · حجم 76): ذهبي يمين · أحمر شمال
  + عملاق الشك (داكن/قرمزي) · عملاق الاستمرارية (ذهبي/ناري)
  + ليبلات بحد داكن 8px + دليل نقطي
  + شروق (66f) + تايتل خاتمة سطرين (أبيض + ذهبي) بحد داكن
```

---

## 3. البالِتة (Lock)

| الدور | Hex | الاستخدام |
|---|---|---|
| `ink` | `#050505` | خلفية STAGE + بطاقات الفصول |
| `stage` | `#0E1116` | سطح المسرح |
| `stageLine` | `rgba(246,241,234,0.55)` | خطوط الإطار |
| `gridLineCool` | `rgba(246,241,234,0.07)` | شبكة الأرضية |
| `nightDeep` → `night` → `nightLift` | `#171113` → `#221716` → `#2B1A17` | سماء WORLD |
| `mountainsDeep` / `mountains` / `mountainsFront` | `#2B1A17` / `#31221B` / `#3A2820` | جبال |
| `path` / `pathLine` | `#3E3029` / `#6D4933` | المنحدر |
| `rock` / `rockLine` | `#1E1412` / `#140E0C` | الجرف + حدود النص الداكنة |
| `text` | `#F6F1EA` | أبيض دافي (STAGE + تايتل) |
| `textWarm` | `#E1D3BF` | نص WORLD |
| **`accent`** | **`#F2A21D`** | الأكسنت الوحيد |
| `accentSoft` / `accentDeep` / `accentOutline` | `#FEBF48` / `#E79C0C` / `#B85A0C` | لمعة / عمق / حد ذهبي |
| **`rival`** | **`#E24C49`** | دلالي: خصم/حرج (≤ 2%) |
| `rivalDeep` | `#96383F` | خطوط عملاق الشك |
| `lamp` / `lampCore` | `#E7A775` / `#FBD9B0` | الكوز الكهرماني |
| `dawnDeep` → `dawnMid` → `dawnTop` → `dawnHot` | `#5B2F22` → `#8A5630` → `#A17140` → `#E2A45C` | شروق |
| `sunCore` / `moon` / `moonCrater` | `#FBDD9A` / `#F5E9D7` / `#D9C7AE` | شمس/قمر |
| `SS_CAST` | `#6ADF98` `#56C6AA` `#56BFE8` `#E76B75` `#F4C08A` `#F2C14E` | الكروتريد فقط |
| `screenBlue` | `#5A8FC4` | بروب الموبايل فقط |

**قواعد:**
- **أكسنت واحد** ذهبي. الأحمر **دلالي** (عملاق الشك/العدّاد الأحمر/العمود الحرج/كلمة ليبل حرجة) — مش لون تزيين.
- تغطية الذهبي ≤ 12% · الأحمر ≤ 2%.
- ممنوع `#FFFFFF` كخلفية · ممنوع ألوان الكاست في العناوين/الأرقام · ممنوع نيون.

---

## 4. التايبوغرافي

| العنصر | الخط | الوزن | الحجم @1080 | ملاحظات |
|---|---|---|---|---|
| «اليوم N» | Cairo | 900 | 124 | glow: `0 0 26px rgba(246,241,234,0.55)` + خارجي أوسع؛ يخِتّ في 12f |
| كارت الفصل | Cairo | 900 | 76 | أبيض + خط تحت 240×3 يرسم 10f |
| عدّاد «N ضد N» | Cairo «ضد» + Inter Tight أرقام | 900 / 800 | 76 | أرقام tabular · ذهبي/أحمر بوهج |
| تايتل الخاتمة | Cairo | 900 | 76 | سطرين كحد أقصى · line-height 1.24 · WORLD بحد داكن |
| ليبل STAGE | Cairo | 700 | 44 | كلمة واحدة بلون الأكسنت |
| ليبل WORLD | Cairo | 700 | 44 | حد داكن `8px #140E0C` + دليل نقطي `3 12` |
| أسماء الإحصائيات | Cairo | 700 | 40 | الحرج أحمر |
| قيم الإحصائيات | Inter Tight | 800 | 60 | tabular · `toLocaleString("en-US")` |

**قواعد:** RTL إجباري · ممنوع لاتيني في التايتل العربي (غير الأرقام) · ليبل ≤ 5 كلمات · تايتل ≤ سطرين.

---

## 5. عناصر SS+ STAGE (`kit.tsx`)

### E1 · `SceneBG`
خلفية سودا (`SS.gradients.stageBg`) + هالة دافية بتتنفس + vignette + grain 0.05.
```tsx
<SceneBG glow vignette grain />
```

### E2 · `StageFrame`
إطار المسرح (خط علوي/جانبيان/سفلي + خط أرضية + شبكة أرضية). الخط العلوي = بار العقلة لوضع `hang`.
Props: `top=818` · `bottom=1516` · `left=33` · `right=1047` · `floorY=1322` · `gridCols=6` · `delay` · `outAt`.
> الإطار نفسه مش ووترمارك — هو عنصر اللعبة البصرية.

### E3 · `SpotCone` + `StageLamps`
لمبة أرضية: كوز كهرماني ناعم (blur 9px) + عمود + رأس لمبة + بقعة نور على الأرضية + وميض خفيف.
```tsx
<StageLamps delay={4} />   // x = 170 و 930 · رأس y = 1089
```
أو `<SpotCone x={...} headY={...} bottomY={...} bottomWidth={236} />`.

### E4 · `StickActor`
ستيك فيجر أبيض متوهّج (SVG 160×320 · خط 13px · رأس r24 · glow طبقتين). أوضاع:
`hang` (بيمسك البار) · `stand` · `sitPhone` (قاعد بالموبايل + وهج أزرق) · `walk` · `cheer` · `slump`.
```tsx
<StickActor pose="hang" barY={SS.stage.frameTop + 4} x={268} delay={12} />
<StickActor pose="sitPhone" x={540} scale={1.95} baseline={1400} delay={206} />
```
Props: `pose` · `x` (افتراضي 540) · `baseline` (1392) · `barY` (لـ hang) · `scale` (1.6) · `color` · `glow` · `delay` · `outAt` · `flip` · `bob` · `phase`.

### E5 · `DayTitle`
«اليوم N» — Cairo 900 124 · top 164 · صعود 22px + scale 1.07→1 · **وهج يتمدد في أول 12f وبعدين يهدى**.
```tsx
<DayTitle day={1} delay={4} />
<DayTitle day={365} delay={4} />
```

### E6 · `StatRow`
3 أعمدة إحصائيات عند `x = 178 / 540 / 902` · أسماء y=384 · قيم y=446 · **بفتّح العدّاد بتكات** (من 0 أو من `prevStats`) + **bump 1.12 / 6f** عند كل تغيير.
```tsx
<StatRow
  delay={10}
  prevStats={[{ label: "الحماس", value: 2 }, { label: "المزاج", value: 1 }, { label: "العادة", value: 1, critical: true }]}
  stats={[{ label: "الحماس", value: 4 }, { label: "المزاج", value: 2 }, { label: "العادة", value: 3, critical: true }]}
/>
```
`critical: true` → أحمر + وهج أحمر. `countDuration` افتراضي 24f (للعدّادات النهائية الكبيرة استخدم 40–60f).

### E7 · `ChapterCard`
كارت فصل أسود **63f** (دخول 8 · ثبات 45 · خروج 10) + خط تحت العنوان يرسم 10f + zoom 1.00→1.02.
```tsx
<ChapterCard text="بعد 30 يومًا" delay={146} duration={63} />
```
> بيغطي المشهد اللي تحته بالكامل — فاستخدمه كنقطة تبديل بين مشهدين (من غير hard cut). بنفس الإيقاع: 30 · 100 · 365.

### E8 · `KineticLabel` / `TypewriterLabel`
ليبل بكلمة أكسنت واحدة (`accent="عالي"`). `TypewriterLabel` بيكتب حرف حرف (~2.5f/حرف) من اليمين لليسار.
```tsx
<TypewriterLabel text="مزاجي اليوم عالي" accent="عالي" top={676} delay={26} outAt={88} />
<KineticLabel text="خليها عادة يومية" accent="عادة" top={676} delay={94} size={50} />
```
Props مشتركة: `text` · `accent` · `accentColor` (افتراضي ذهبي؛ استخدم `SS.colors.rival` لكلمة حرجة) · `top` · `centerX` · `delay` · `outAt` · `size` · `weight` · `color` · `maxWidth` · `glow` · `outline`.

### E9 · `VersusCounter`
عدّاد «N ضد N»: **يمين = ذهبي (الاستمرارية/البطل)** · **شمال = أحمر (الشك/الخصم)**. عدّاد متحرك + bump عند التغيير + نبضات `pulseAt`.
```tsx
<VersusCounter right={373} left={5} fromRight={23} fromLeft={5} delay={20} duration={48} pulseAt={[80, 113]} />
```
> في RTL: أول رقم (right) بيظهر على اليمين — صح. متاح في STAGE و WORLD.

### E10 · `RainLayer` / `SnowLayer`
- مطر: 90–120 خط مائل 12° بسرعة 50px/frame (1500px/s) · شفافية 0.5.
- تلج: 70–110 دايرة 3–8px بسرعة 3–6px/frame + تمايل + أرضية بيضا فوق الحد السفلي للإطار (`floor`).
```tsx
<RainLayer delay={4} />
<SnowLayer delay={4} floor />
```

### E11 · `FinaleTitle`
تايتل سطرين (أبيض + ذهبي) — دخول 24f + stagger 16f + blur→clear. في WORLD استخدم `outline`.
```tsx
<FinaleTitle top={160} delay={30} lines={[{ text: "من أنت في اليوم 365؟" }]} />
<FinaleTitle outline top={SS.world.finaleTop} size={SS.world.finaleSize} delay={262}
  lines={[{ text: "الشك بالنفس كبير..." }, { text: "لكن الاستمرارية أكبر", accent: true }]} />
```

### E12 · `ProgressLine` + `ChannelLogo`
- `ProgressLine`: شريط 3px عند y=1878 — **بدون أي نص**.
- `ChannelLogo`: لوجو القناة (`public/logo.png`) في الخاتمة فقط — الاستثناء الوحيد لقاعدة الووترمارك.

---

## 6. عناصر SS+ WORLD (`kit.world.tsx`)

### W1 · `WorldCamera`
يلف المشهد كله: drift ±30px / 420f + push 1.00→1.035 / 900f + اهتزاز ركلة.
```tsx
<WorldCamera pushTo={1.04} pushDuration={420} shakeAt={202}> ...العالم... </WorldCamera>
```
`kickShake(frame, at, amp)` متاح لاستخدام خارجي.

### W2 · `WorldSky`
سماء ليل + 46 نجمة بتلمع + قمر بفوهات وهالة. `dawn` (0→1) بيخلط تدرّج الشروق ويطفّي النجوم/القمر تدريجيًا.
```tsx
<WorldSky dawn={dawn} />   // dawn = interpolate(frame, [232, 298], [0, 1], CLAMP)
```

### W3 · `MountainRange`
3 طبقات جبال بنية (`tone="night" | "dawn"`).

### W4 · `SlopeTrail`
منحدر الطلوع من (0,1310) لـ (900,1010) + جرف صخري بشقوق + 7 علامات دائرية. بينكشف من الشمال لليمين (clip reveal 18f).

### W5 · `GoalFlag`
عمود كريمي + علم ذهبي متموّج عند (1012, 1012) طول 150.

### W6 · `DreamBoulder`
بولدَر داكن r92 عند (330, 1082) + نقش ذهبي متوهّج بيرسم (stroke draw 16f) + طفو خفيف.
> حطه جنب الكروتريد وسيب ليبل «حلمك» يشاور عليه.

### W7 · `StickCast`
كروتريد ستيك ملوّنة (خط 17px + حد داكن 30px + رأس r18) بتطلع المنحدر وتنضم **كل 21f (0.70s)**.
```tsx
<StickCast count={7} delay={16} />
```
كل فيجر: `x = 64 + i*58` · `y = 1280 - i*58*0.333` · lean 14° · scale 0.9 · ألوان `CAST_ORDER` بالترتيب.

### W8 · `DoubtGiant`
عملاق الشك: جسم داكن `#2C2423` + حد `#0A0808` + خطوط قرمزية `#96383F` (dash) + عيون حمرا متوهّجة + حاجبين. بيزحف من اليمين (إزاحة 220px) في 16f.
```tsx
<DoubtGiant delay={84} />
```

### W9 · `PersistenceGiant`
عملاق الاستمرارية: تدرّج ذهبي `goldBody` + حد برتقالي `#B85A0C` + **عصابة حمرا بذيل لهب** + هالة ذهبية. بيطلع من تحت (260px) في 20f.
```tsx
<PersistenceGiant delay={120} pulseAt={[160, 193]} />
```
`pulseAt` = فريمات النبضات اللي بترجّعه (scale 1.06 → 1 خلال 10f).

### W10 · `KickBurst`
انفجار الركلة: حلقة + 12 شعاع + فلاش — 22f. مع `WorldCamera shakeAt` في نفس الفريم.
```tsx
<KickBurst at={202} size={110} />
```

### W11 · `SunriseBurst`
شروق: wash دافي + 16 شعاع دوّار + هالة + قلب شمس (blur) — 66f بـ mix-blend screen. ابدأه بعد الركلة (~1.5s) والـ تايتل يظهر في نص الشروق.
```tsx
<SunriseBurst delay={232} duration={66} />
```

### W12 · `LeaderLabel`
ليبل بحد داكن (`8px #140E0C`) + **دليل نقطي** من أسفل الليبل لهدف.
```tsx
<LeaderLabel text="حلمك" x={330} y={906} toX={330} toY={988} delay={54} />
<LeaderLabel text="الشك" x={748} y={640} toX={640} toY={742} delay={92} accent />
```
`accent` = ذهبي فاتح. `x,y` مركز النص · `toX,toY` نقطة الهدف (طرف العنصر). بدون `toX/toY` = ليبل عادي.

---

## 7. أنواع المشاهد (Scene Types)

| النوع | الوضع | المدة | الإيقاع/الأحداث |
|---|---|---|---|
| **DAY** (يوم في تحدي) | STAGE | 5–10s | DayTitle (4f) → StatRow يعدّ (10f+) → StickActor/طقس → ليبل واحد أو اتنين (كل ≤ 2.5s) |
| **CHAPTER** (كارت فصل) | STAGE | **63f (2.1s)** بالظبط | دخول 8 · ثبات 45 · خروج 10 · خط 10f · sub-hit عند الدخول |
| **STATS FINALE** (اليوم الأخير) | STAGE | 6–9s | أرقام كبيرة بتعدّ (countDuration 40–60f) + طقس + سؤال + جملة وداع |
| **OPENING** (افتتاح العالم) | WORLD | 1.5–2s | القمر/الجبال/المنحدر/العلم/البولدَر + البطل «1 ضد 1» |
| **CROWD JOIN** (انضمام) | WORLD | 5–8s | `StickCast` ينضم كل 21f + pop لكل فيجر + عدّاد يتغيّر |
| **GIANT ENTER** (دخول عملاق) | WORLD | 0.5–1s | دخول 16f + sub-hit + قفزة عدّاد (count-up 30–48f) |
| **BATTLE** (نبضات معركة) | WORLD | 5–7s | نبضة كل **33f (1.10s)**: pulseAt + تغيير رقم الخصم + tick/sub-hit خفيف |
| **KICK** (الضربة الحاسمة) | WORLD | 0.5s | KickBurst + shakeAt + sub-hit |
| **SUNRISE + FINALE** | WORLD | 3–4s | sunrise 66f + تايتل سطرين (يبقى لآخر فريم) + sub-hit على السطر التاني |

> مدة الشورتس: 4–6 أيام STAGE (كل يوم 5–8s + كارت 2.1s) أو WORLD 25–35s — أو مزيج.

---

## 8. الحركة (من `SS.motion`)

| القيمة | الفريمات @30fps | استخدام |
|---|---|---|
| `enter` / `fadeScene` / `crossfade` | 10 | دخول العناصر والانتقالات (ممنوع hard cut) |
| `exit` | 8 | خروج العنصر |
| `stagger` | 4 | تأخير بين العناصر |
| `chapter` | 8 + 45 + 10 = **63** | كارت الفصل |
| `underlineDraw` | 10 | خط تحت العنوان |
| `counterTick` / `counterFast` | 12 / 2 | تكّة العدّاد العادي/السريع |
| `counterBump` | 6f · scale 1.12 | نبضة عند تغيير الرقم |
| `typewriterFramesPerChar` | 2.5 | ليبل بيتكتب (~0.5s للجملة) |
| `labelIn` / `labelOut` | 8 / 6 | ظهور/اختفاء ليبل |
| `leaderIn` | 10 | رسم الدليل النقطي |
| `crowdStep` | **21** (0.70s) | انضمام فيجر كروتريد |
| `battlePulse` | **33** (1.10s) | نبضات المعركة |
| `giantEnter` (+ offset 220) | 16 | دخول العمالقة |
| `kickImpact` / `kickShakeDecay` / amp | 22 / 10 / ≤ 8px | الركلة |
| `sunrise` | 66 | الشروق |
| `finaleReveal` / `finaleStagger` | 24 / 16 | ظهور التايتل |
| `cameraDriftAmp` / period | 30px / 420f | دايبة الكاميرا |
| `cameraPush` | 1.00 → 1.035 / 900f | زوم بطيء |
| `rainSpeed` | 50px/frame = 1500px/s | مطر |
| `snowSpeed` | 3–6px/frame = 90–180px/s | تلج |
| `floatAmp` / period | 8px / 110f | طفو اللمبة/البولدَر |

**قواعد:** مفيش عنصر ساكن 100% (bob/dawn glow/drift). كل دخول ease-out (16,1,0.3,1). الخروج أسرع من الدخول.

---

## 9. الصوت (بدون تعليق صوتي)

### 9.1 الخطة
| العنصر | القيمة |
|---|---|
| تعليق صوتي | ❌ **ممنوع** |
| موسيقى بيد | **-18 LUFS** (أعلى من SA+ لأن مفيش صوت) |
| الموسيقى حسب الوضع | STAGE → `music/A-piano.mp3` · WORLD → `music/C-uplift.mp3` · محايد → `music/B-ambient.mp3` |
| Ducking | بدون (أو -3dB خفيف عند `sub-hit` · release 12f) |
| الماستر | **-14 LUFS / -1.0 dBTP** |

> الأصول الأصلية أهدى من الهدف: A-piano -25.8 · B-ambient -26.2 · C-uplift -26.4 LUFS. لو مش هتطبّع بملف بيد جاهز، ارفع الجين تقريبًا: A ×2.45 · B ×2.57 · C ×2.63 (موجودة في `SS.audio.nativeGainToBed`) — أو استخدم `remotion/scripts/normalize-audio.mjs` لتوليد بيد -18 LUFS.

### 9.2 خريطة المؤثرات (5 أصوات محلية فقط)
| الحدث | SFX | ملاحظة |
|---|---|---|
| تكّة عدّاد (StatRow/VersusCounter) | `tick` | خفيف · مش على كل رقم |
| ظهور ليبل / انضمام فيجر | `pop` | واحد لكل حدث |
| كارت فصل داخل / انطلاق كروتريد | `whoosh` | + `sub-hit` على دخول الكارت |
| يوم جديد / دخول عملاق / الركلة / سطر الخاتمة | `subHit` | أقوى مؤثر |
| قبل كارت الفصل بـ 0.5s / قبل الشروق | `riser` | تصعيد |

### 9.3 الاستخدام
```tsx
import { MusicBed, SfxTrack, cueEvery, type SfxCue } from "./ssplus/ssaudio";

const cues: SfxCue[] = [
  ...cueEvery(0, 12, 3, "tick", 0.4),                 // تكات أول العدّاد
  { at: 146, sfx: "subHit" }, { at: 146, sfx: "whoosh" },
  { at: 140, sfx: "riser", volume: 0.45 },             // قبل الفصل
  { at: 16 + i * 21, sfx: "pop" },                     // انضمام كروتريد
];

<MusicBed mode="stage" />
<SfxTrack cues={cues} />
```
**قواعد:** واحد لكل حدث · ممنوع مؤثر على كل فريم · مفيش أي صوت بشري.

---

## 10. الليوت (1080×1920)

### STAGE
| العنصر | القيمة |
|---|---|
| عنوان اليوم | top 164 · مركز · Cairo 900 124 |
| أسماء الإحصائيات | y 384 · مراكز x = 178 / 540 / 902 |
| قيم الإحصائيات | y 446 |
| الإطار | x 33..1047 · y 818..1516 |
| الأرضية | y 1322 |
| اللمبات | x 170 و 930 · رأس y 1089 · قاعدة y 1510 |
| خط قدم الفيجور | y 1392 (scale 1.6) · معلّق: `barY = 822` |
| الليبل الافتراضي | top 676 · مركز |
| شريط التقدم | y 1878 |

### WORLD
| العنصر | القيمة |
|---|---|
| القمر | (303, 374) · r 92 · هالة 236 |
| العدّاد «ضد» | top 152 · حجم 76 |
| الجبال | قمم ~y 705–880 |
| المنحدر | (0,1310) → (900,1010) → هضبة (1080,1022) · ميل 0.333 |
| العلم | (1012, 1012) · طول 150 |
| البولدَر | (330, 1082) · r 92 |
| الكروتريد | يبدأ (64, 1280) · مسافة 58 · slope 0.333 · scale 0.9 |
| عملاق الشك | (610, 1235) · scale 1.0 |
| عملاق الاستمرارية | (360, 1250) · scale 1.08 |
| نقطة الركلة | (820, 1090) |
| الشروق | (560, 800) |
| تايتل الخاتمة | top 196 · حجم 76 |
| شريط التقدم | y 1878 |

---

## 11. QA خاص بـ SS+

- [ ] **الكانفس:** 1080×1920 · 30fps (أو 60fps للعالم) — مش 16:9
- [ ] **الوضع:** STAGE = مسرح أسود + إطار + لمبتين؛ WORLD = قمر + جبال + منحدر + علم
- [ ] **الألوان:** ذهبي `#F2A21D` أكسنت واحد · أحمر `#E24C49` دلالي ≤ 2% · مفيش أبيض خلفية
- [ ] **الخطوط:** Cairo + Inter Tight (أرقام) + IBM Plex · RTL · مفيش خط تاني
- [ ] **HUD:** ≤ 3 أعمدة · العمود الحرج أحمر · الأرقام tabular
- [ ] **كارت الفصل:** 63f (2.1s) + خط تحت العنوان
- [ ] **الليبلات:** ≤ 5 كلمات · كلمة أكسنت واحدة · WORLD بحد داكن + دليل نقطي
- [ ] **WORLD:** الكروتريد بتنضم كل 21f · العمالقة بيدخلوا بـ 16f+ · نبضات كل 33f · ركلة + اهتزاز · شروق 66f
- [ ] **التايتل:** ≤ سطرين · أبيض + ذهبي · WORLD بحد داكن · ثابت لآخر فريم
- [ ] **الانتقالات:** مفيش hard cut (crossfade 10f / كارت فصل / مشهد واحد)
- [ ] **الصوت:** مفيش تعليق صوتي · موسيقى -18 LUFS · SFX واحد لكل حدث · ماستر -14 LUFS / -1.0 dBTP
- [ ] **ممنوع ووترمارك براندنج** في أي فريم — لوجو القناة فقط في الخاتمة
- [ ] **مفيش عنصر ساكن 100%** — تنفّس/دايبة/وميض ظاهر

---

## 12. ممنوعات SS+

❌ تعليق صوتي أو أي صوت بشري
❌ أكسنت تاني غير الذهبي (الأحمر دلالي فقط، والكاست للكروتريد فقط)
❌ قطع جاف بين مشاهد/أيام
❌ ووترمارك براندنج أو «DECONSTRUCTION | تفكيك»
❌ أكثر من 3 أعمدة HUD أو أكثر من 8 كروتريد على الشاشة
❌ تايتل خاتمة أكثر من سطرين
❌ مشهد أطول من 1.5s من غير حدث بصري أو نص
❌ خطوط من برّه `assets/fonts`

---

## 13. الاستخدام في Remotion

```
project/
  public/fonts · public/music · public/sfx · public/logo.png
  src/ssplus/tokens.ts · kit.tsx · kit.world.tsx · ssaudio.tsx
  src/style/fonts.ts · fonts.data.ts   (من المشروع أو remotion/starter)
```

```tsx
import "./style/fonts";
import { AbsoluteFill, Composition, interpolate, useCurrentFrame } from "remotion";
import { SS } from "./ssplus/tokens";
import { SceneBG, StageFrame, StageLamps, StickActor, DayTitle, StatRow, ChapterCard, TypewriterLabel, ProgressLine } from "./ssplus/kit";
import { MusicBed, SfxTrack } from "./ssplus/ssaudio";

const StageDay: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: SS.colors.ink }}>
    <SceneBG />
    <StageLamps delay={4} />
    <StageFrame delay={2} />
    <StickActor pose="hang" barY={SS.stage.frameTop + 4} x={268} delay={12} />
    <StickActor pose="hang" barY={SS.stage.frameTop + 4} x={540} delay={16} />
    <StickActor pose="hang" barY={SS.stage.frameTop + 4} x={812} delay={20} />
    <DayTitle day={1} delay={4} />
    <StatRow delay={10} stats={[{ label: "الحماس", value: 2 }, { label: "المزاج", value: 1 }, { label: "العادة", value: 1, critical: true }]} />
    <TypewriterLabel text="مزاجي اليوم عالي" accent="عالي" top={676} delay={26} />
    <ChapterCard text="بعد 30 يومًا" delay={146} />
    <ProgressLine />
    <MusicBed mode="stage" />
    <SfxTrack cues={[{ at: 10, sfx: "tick" }, { at: 140, sfx: "riser" }, { at: 146, sfx: "subHit" }]} />
  </AbsoluteFill>
);
```

**ملاحظة على الووترمارك:** قبل التسليم شغّل `grep -rn "SA+\|ستايل\|BrandTag" src/` → لازم يطلع صفر نتيجة (غير التعليقات التوثيقية). وممنوع `<ChannelLogo>` إلا في الخاتمة لو المشروع فيه `public/logo.png`.
