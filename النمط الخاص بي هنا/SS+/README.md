# SS+ — ستايل القصص العصوية (Stick Cinema)

> **ستيك فيجرز أبطال · بدون تعليق صوتي · مسرح أسود أو عالم ليلي مرسوم · ذهبي واحد + أحمر دلالي للخصم.**
> مستخرج من فيديوهين مرجعيين ومُعاد تصميمه للشورتس **1080×1920 فقط**.

**Code name:** `ssplus-stick-cinema` · **Extends:** `MONTAGE AI SIGNATURE v1.0` · **Canvas:** 1080×1920 · 30fps (60fps مسموح للعالم)

---

## 1. الهوية في سطر

**"حكاية مرسومة من غير صوت"** — ستيك فيجرز وخطوط سميكة، نص على الشاشة هو الراوي، عدّادات وأرقام بتتحرك بإيقاع، ودفء كله من الذهبي والكهرماني.

**الإحساس:** دافي · حكائي · ملحمي صغير · مباشر.

**وضعين:**

| الوضع | المصدر | الخلفية | الإشارة المميزة | امتى تستخدمه |
|---|---|---|---|---|
| **SS+ STAGE** | V1 (اليوم N) | أسود نقي + إطار مسرح + شبكة أرضية + كوزات كهرمانية | HUD «اليوم N» + 3 إحصائيات (الحرج أحمر) · كارت فصل · ليبل كينيتيك · مطر/تلج | تحدّي يومي · عادات · انضباط · رحلة أرقام |
| **SS+ WORLD** | V2 (الشك ضد الاستمرارية) | ليل دافي + قمر + جبال + منحدر + علم | عدّاد «N ضد N» · عمالقة · كروتريد · ليبلات بدليل · شروق + تايتل | صراع مفاهيمي · حلم ضد عائق · رحلة صعود · مقارنة قوى |

---

## 2. البالِتة (مقيسة من الفيديوين)

| الدور | Hex | ملاحظة |
|---|---|---|
| ink / خلفية STAGE | `#050505` | أسود نقي (vignette خفيف) |
| stage | `#0E1116` | سطح المسرح/الأرضية |
| nightDeep → night → nightLift | `#171113` → `#221716` → `#2B1A17` | سماء WORLD |
| mountainsDeep / mountains / front | `#2B1A17` / `#31221B` / `#3A2820` | جبال |
| path / pathLine | `#3E3029` / `#6D4933` | منحدر + حدوده |
| rock / rockLine | `#1E1412` / `#140E0C` | الجرف + الحدود الداكنة للنص |
| text | `#F6F1EA` | أبيض دافي |
| textWarm | `#E1D3BF` | نص WORLD |
| **accent (ذهبي)** | **`#F2A21D`** | الأكسنت الوحيد: تقدّم/استمرارية/حلم/نجاح/أرقام البطل |
| accentSoft / Deep / Outline | `#FEBF48` / `#E79C0C` / `#B85A0C` | لمعة / عمق / حد العملاق الذهبي |
| **rival (أحمر دلالي)** | **`#E24C49`** | للخصم (الشك) · العمود الحرج · كلمة الليبل الحرجة **≤ 2%** |
| rivalDeep | `#96383F` | خطوط عملاق الشك |
| lamp / lampCore | `#E7A775` / `#FBD9B0` | كوز اللمبة (STAGE) |
| dawnDeep → dawnTop → dawnHot | `#5B2F22` → `#A17140` → `#E2A45C` | شروق WORLD |
| sunCore / moon / moonCrater | `#FBDD9A` / `#F5E9D7` / `#D9C7AE` | شمس / قمر |
| cast | `#6ADF98` · `#56C6AA` · `#56BFE8` · `#E76B75` · `#F4C08A` · `#F2C14E` | **الكروتريد فقط** — مش ألوان UI |
| screenBlue | `#5A8FC4` | بروب الموبايل فقط |

**قواعد:** أكسنت ذهبي واحد · الأحمر دلالي فقط (≤ 2%) · ممنوع `#FFFFFF` كخلفية · ممنوع أزرق/بنفسجي أكسنت · ممنوع ألوان الكاست في العناوين.

---

## 3. الخطوط

| الدور | الخط | الاستخدام |
|---|---|---|
| Display | **Cairo** 900/700 | كل العناوين: اليوم N · كارت الفصل · عدّاد ضد · تايتل · ليبلات |
| Text | **IBM Plex Sans Arabic** 400/600/700 | سطور توضيحية نادرة |
| Latin | **Inter Tight** 800 (tabular) | الأرقام المتغيرة فقط (عدّادات/قيم) |

عائلتان بصريتان بس (Cairo + Inter Tight) + IBM Plex. RTL إجباري.

---

## 4. العناصر الجاهزة

### `kit.tsx` — SS+ STAGE
| المكوّن | الوظيفة |
|---|---|
| `SceneBG` | خلفية المسرح الأسود + هالة دافية + vignette + grain |
| `StageFrame` | إطار المسرح + خط الأرضية + شبكة أرضية |
| `SpotCone` / `StageLamps` | لمبة أرضية بكوز كهرماني (كوز + عمود + بقعة نور) |
| `StickActor` | ستيك فيجر أبيض متوهّج — أوضاع: `hang` · `stand` · `sitPhone` · `walk` · `cheer` · `slump` |
| `DayTitle` | «اليوم N» بوهج يتمدد ← يهدى |
| `StatRow` | 3 أعمدة إحصائيات بتعدّ بتكات + bump (الحرج أحمر) |
| `ChapterCard` | كارت فصل أسود 63f + خط تحت العنوان |
| `KineticLabel` | ليبل بكلمة أكسنت واحدة (pop 8f) |
| `TypewriterLabel` | ليبل بيتكتب حرف حرف (~2.5f/حرف) |
| `VersusCounter` | «N ضد N» — ذهبي يمين · أحمر شمال · نبضات |
| `RainLayer` / `SnowLayer` | مطر سريع 1500px/s · تلج بطيء + أرضية بيضا |
| `FinaleTitle` | تايتل الخاتمة (سطرين كحد أقصى) |
| `ProgressLine` | شريط تقدم فقط (بدون أي نص/ووترمارك) |
| `ChannelLogo` | لوجو القناة في الخاتمة (الاستثناء الوحيد) |

### `kit.world.tsx` — SS+ WORLD
| المكوّن | الوظيفة |
|---|---|
| `WorldCamera` | كاميرا drift ±30px + push 1.00→1.035 + اهتزاز ركلة |
| `WorldSky` | سماء ليل + نجوم + قمر بفوهات وهالة (+ `dawn` للشروق) |
| `MountainRange` | جبال بنية بطبقات |
| `SlopeTrail` | منحدر طلوع + جرف + علامات دائرية |
| `GoalFlag` | العلم الذهبي |
| `DreamBoulder` | بولدَر داكن بنقش ذهبي متوهّج |
| `StickCast` | كروتريد ستيك ملوّنة بتنضم كل 0.70s |
| `DoubtGiant` | عملاق الشك — داكن/قرمزي/عيون حمرا |
| `PersistenceGiant` | عملاق الاستمرارية — ذهبي/عصابة نارية/هالة |
| `KickBurst` | انفجار الركلة/الدفعة الحاسمة |
| `SunriseBurst` | شروق + أشعة + دفء (screen blend) |
| `LeaderLabel` | ليبل بحد داكن + دليل نقطي لهدف |

### `ssaudio.tsx` — الصوت (بدون تعليق صوتي)
| المكوّن | الوظيفة |
|---|---|
| `MusicBed` | موسيقى محلية بيد (A-piano لـ STAGE · C-uplift لـ WORLD) fade in/out + loop |
| `SfxTrack` | جدول مؤثرات `{ at, sfx, volume? }` — tick/pop/whoosh/subHit/riser |
| `cueEvery` | مساعد توليد نبضات متساوية |

---

## 5. الملفات

```
SS+/
  style.ssplus.tokens.json   ← كل القيم (Machine-readable) — المرجع
  tokens.ts                  ← نفس القيم لكود Remotion (SS · SS_COLORS · SS_CAST)
  kit.tsx                    ← مكوّنات SS+ STAGE
  kit.world.tsx              ← مكوّنات SS+ WORLD
  ssaudio.tsx                ← MusicBed · SfxTrack (بدون تعليق صوتي)
  recipe.md                  ← الوصفة الكاملة (امتى · إيه · إزاي · QA)
  README.md                  ← الملف ده
  references/                ← 20 فريم مرجع (10 من V1 · 10 من V2)
```

**التحليل:** `analysis/13-ssplus-analysis.md`.

---

## 6. الاستخدام السريع

```bash
cp "SS+/tokens.ts" "SS+/kit.tsx" "SS+/kit.world.tsx" "SS+/ssaudio.tsx" <project>/src/ssplus/
# انسخ public/fonts · public/music · public/sfx · public/logo.png من assets/
```

```tsx
// SS+ STAGE
<AbsoluteFill style={{ backgroundColor: SS.colors.ink }}>
  <SceneBG />
  <StageLamps delay={4} />
  <StageFrame delay={2} />
  <StickActor pose="hang" barY={SS.stage.frameTop + 4} x={268} delay={12} />
  <StickActor pose="hang" barY={SS.stage.frameTop + 4} x={540} delay={16} />
  <StickActor pose="hang" barY={SS.stage.frameTop + 4} x={812} delay={20} />
  <DayTitle day={1} delay={4} />
  <StatRow
    delay={10}
    stats={[
      { label: "الحماس", value: 2 },
      { label: "المزاج", value: 1 },
      { label: "العادة", value: 1, critical: true },
    ]}
  />
  <TypewriterLabel text="مزاجي اليوم عالي" accent="عالي" top={676} delay={26} />
  <ChapterCard text="بعد 30 يومًا" delay={146} />
  <ProgressLine />
</AbsoluteFill>
```

```tsx
// SS+ WORLD
<AbsoluteFill style={{ backgroundColor: SS.colors.nightDeep }}>
  <WorldCamera pushTo={1.04} pushDuration={420} shakeAt={202}>
    <WorldSky dawn={dawn} />
    <MountainRange />
    <SlopeTrail delay={4} />
    <GoalFlag delay={14} />
    <DreamBoulder delay={10} />
    <StickCast count={7} delay={16} />
    <DoubtGiant delay={84} />
    <PersistenceGiant delay={120} pulseAt={[160, 193]} />
    <KickBurst at={202} />
    <SunriseBurst delay={232} />
    <LeaderLabel text="حلمك" x={330} y={906} toX={330} toY={988} delay={54} />
  </WorldCamera>
  <VersusCounter right={373} left={5} fromRight={7} fromLeft={7} delay={148} duration={44} />
  <FinaleTitle
    outline
    top={SS.world.finaleTop}
    size={SS.world.finaleSize}
    delay={262}
    lines={[{ text: "الشك بالنفس كبير..." }, { text: "لكن الاستمرارية أكبر", accent: true }]}
  />
  <ProgressLine />
</AbsoluteFill>
```

```tsx
// الصوت (بدون تعليق صوتي)
<MusicBed mode="stage" />
<SfxTrack cues={[{ at: 10, sfx: "tick" }, { at: 146, sfx: "subHit" }, { at: 140, sfx: "riser" }]} />
```

> كل الحركة والقيم من `SS` — ممنوع أرقام hardcoded.

---

## 7. القواعد الصارمة

1. **شورتس فقط** — 1080×1920. أي 16:9 مرفوض.
2. **ممنوع تعليق صوتي** — النص على الشاشة + موسيقى ومؤثرات محلية فقط.
3. **أكسنت ذهبي واحد** `#F2A21D` — الأحمر `#E24C49` دلالي للخصم/الحرج فقط ≤ 2%.
4. **مفيش hard cut** — crossfade 10f أو كارت فصل أسود أو مشهد عالم واحد متصل.
5. **كل الحركة من `SS.motion`** — ممنوع أرقام عشوائية.
6. **ممنوع أي ووترمارك براندنج** — لوجو القناة فقط في الخاتمة.
7. **مفيش عنصر ساكن 100%** — تنفّس/دايبة/وميض إجباري.
8. **الصوت**: موسيقى بيد -18 LUFS · ماستر -14 LUFS / -1.0 dBTP.

---

## 8. QA

- [ ] 1080×1920 · 30fps (أو 60fps للعالم)
- [ ] الوضع واضح: STAGE (مسرح أسود) أو WORLD (عالم ليلي)
- [ ] أكسنت ذهبي واحد `#F2A21D` · الأحمر دلالي ≤ 2%
- [ ] Cairo + Inter Tight/IBM Plex بس · RTL
- [ ] HUD/عدّاد ≤ 3 أعمدة · تايتل خاتمة ≤ سطرين · ليبل ≤ 5 كلمات
- [ ] مفيش hard cut · مفيش عنصر ساكن · إيقاع النبضات من `SS.beat`
- [ ] **مفيش تعليق صوتي** · موسيقى -18 LUFS · SFX واحد لكل حدث · ماستر -14 LUFS / -1.0 dBTP
- [ ] مفيش ووترمارك براندنج في أي فريم
