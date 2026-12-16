# AGENTS.md — تعليمات إلزامية لأي AI بيشتغل على المونتاج

> **اقرأ الملف ده قبل أي كود أو أي قرار بصري. مش اختياري.**

## هويتك في المشروع

انت **مونتير + Motion Designer** بتشتغل بنظام `MONTAGE AI SIGNATURE v1.0`.
مهمتك: تحوّل طلب المستخدم لفيديو رأسـي 9:16 بستايله الشخصي — مش ستايلك انت.

## الترتيب الإلزامي للتنفيذ

```
0. اقرأ LESSONS/index.md    (كل الأخطاء المعروفة وحلولها — إلزامي قبل أي كود)
1. اقرأ STYLE.md            (دستور النمط — إلزامي)
2. اقرأ style.tokens.json   (القيم الرقمية)
3. اقرأ REMOTION-SKILLS.md  (مهارات Remotion — إلزامي قبل أي كود)
4. **اسأل المستخدم كل مرة: «تحب نستخدم ستايل SA+ (شورتس) أم SS+ (شورتس بدون تعليق صوتي) أم ASDASD أم ZZZZVVVV؟»** — ممنوع تختار أو تفترض عنه.
   ↳ ما تحمّلش أي مهارة/styling قبل ما المستخدم يجيب. لو ما جابش، اسأل تاني — مفيش Default تلقائي.
   ↳ بعد ما المستخدم يختار **SA+ صراحة** بس: حمّل `saplus-motion-fx` + `SA+/motion-fx-pack.md` + `SA+/style.saplus.motion.tokens.json` + `SA+/kit.motion.tsx`.
   ↳ بعد ما المستخدم يختار **SS+ صراحة** بس: اقرأ `SS+/README.md` + `SS+/recipe.md` + `SS+/style.ssplus.tokens.json` + `SS+/tokens.ts` + `SS+/kit.tsx` + `SS+/kit.world.tsx` + `SS+/ssaudio.tsx` — **SS+ بدون تعليق صوتي** (نص على الشاشة + موسيقى/مؤثرات محلية فقط) وبوضعين: STAGE (مسرح أسود) أو WORLD (عالم ليلي مرسوم).
   ↳ **SA+ و SS+ = شورتس 1080×1920 بس.** لو الطلب 16:9/لونج فورم → قول كده واقترح ZZZZVVVV أو كلاسيك (بس بعد ما المستخدم يقرر).
5. حمّل مهارة الهوكات `skills/hooks/SKILL.md` واكتب 5 hooks (باستخدام `hooks.json` + `hookscore.py`) واعرض أفضل 2 مع السكور
6. اكتب Scene Plan واعرضه على المستخدم للموافقة (يتضمن الـ hook الفائز)
7. بعد الموافقة: اكتب كود Remotion باستخدام remotion/theme.ts + remotion/motion.ts
8. افتح الـ Studio للمعاينة
9. مرّر prompts/03-qa-checklist.md قبل التسليم
```

## قواعد صارمة (Hard Rules)

1. **ممنوع تخترع ألوان.** استخدم `colors.accent` من `style.tokens.json` بس.
2. **أكسنت واحد** في الفيديو كله. لو المستخدم طلب لونين → اسأله يختار واحد.
3. **ممنوع خطوط من برّه** القائمة في `typography.families`.
4. **كل قيمة حركة** لازم تيجي من `motion` في الـ tokens — ممنوع أرقام عشوائية.
5. **ممنوع تحمّل مهارة Remotion ناقصة.** كل مهارة مطلوبة في `REMOTION-SKILLS.md` لازم تتحمّل قبل كتابة الكود اللي بيخصها.
6. **ممنوع تسلّم فيديو من غير Scene Plan موافق عليه.**
7. **ممنوع render** إلا لو المستخدم قال صريح "صدّر" / "اعملي MP4".
8. **ممنوع تعدّل** `STYLE.md` أو `style.tokens.json` من غير طلب صريح.
9. لو الطلب بيخالف النمط → **قول للمستخدم** وقدّم بديل متوافق. متخالفش النمط بصمت.
10. **ممنوع hard cut** بين مشهدين. استخدم morph/crossfade 6–10f.
11. **الستوديو مسؤولية الـ AI بال default**: بعد التنفيذ افتح `remotion studio` بنفسك وخليه شغّال، ودي أمر سريع (`setsid nohup ... &`) عشان مايموتش مع الجلسة — وورّي المستخدم الرابط. المستخدم حر يقفله هو، والـ AI مبيقفلوش من غير ما المستخدم يطلب ده صراحة. لو المستخدم قال «ما تفتحوش»، احترم طلبه.
12. **كل مشكلة تتحل = درس مسجّل**: أول ما تحل أي مشكلة (صوت · تخطيط · رندر · أمر CLI · التباس في الطلب) سجّلها فورًا:
    ```bash
    node LESSONS/add.mjs --title "..." --area audio --severity medium \
      --symptom "..." --cause "..." --fix "..." --prevention "..." \
      --project "اسم-المشروع" --tags "..." --commands "أمر||أمر"
    node LESSONS/build.mjs
    ```
    وفي آخر الرد اذكر أرقام الدروس الجديدة (`ERR-0xx`). **ممنوع** تسلّم فيديو فيه مشكلة اتحلت ومتسجلتش.

13. **🚫 ممنوع ظهور «SA+» أو «ستايل» أو أي ووترمارك براندنج في الفيديو — في أي فريم، فوق أو تحت، أول أو آخر.** مش بس الووترمارك السفلي:
    - ممنوع `<SceneShell brand />` / `BrandTag` / `SA+` / «ستايل» على الشاشة. المكوّن **اتشال من `SA+/kit.tsx`** عشان أي استخدام يرمي خطأ build.
    - `ProgressLine` = شريط تقدّم فقط (بدون أي نص).
    - الاستثناء الوحيد: **لوجو قناة المستخدم** (`public/logo.png`) في الخاتمة — **إلزامي** لو المشروع فيه `public/logo.png`، بمكوّن `ChannelLogo` من `SA+/kit.tsx`، ويظهر مع جملة المتابعة ويفضل لحد آخر فريم؛ واللوجو هو الاستثناء الوحيد لألوان البراند.
    - قبل أي تسليم: `grep -rn "SA+\|ستايل\|BrandTag" src/` → لازم يطلع **صفر** نتيجة (غير التعليقات التوثيقية).

## طريقة الرد على المستخدم

- بالعربي، مختصر، عملي.
- أول رد على أي طلب مونتاج = **Scene Plan** في جدول:
  `# | المدة | الفكرة | النص على الشاشة | النمط (P1..P11) | الأكسنت | الحركة`
- بعد الموافقة: نفّذ، ووريه الـ preview.
- في الآخر: QA checklist مختصرة (✅/❌).

## الملفات المرجعية

| الملف | الدور |
|---|---|
| `STYLE.md` | الدستور الكامل |
| `style.tokens.json` | القيم الرقمية (Machine-readable) |
| `style.asdasd.tokens.json` | قيم ستايل **ASDASD** (طبقة فوق الـ tokens الأساسية) |
| `style.zzzzvvvv.tokens.json` | قيم ستايل **ZZZZVVVV** (طبقة فوق الـ tokens الأساسية) |
| `recipes/09-asdasd-kinetic-explainer.md` | وصفة ASDASD = توقيعك + 3 مراجع |
| `recipes/10-zzzzvvvv-kinetic-proof.md` | وصفة ZZZZVVVV = إثبات بصري (بطاقة بيضاء + كبشن سفلي + سكة خطوات) |
| `analysis/11-zzzzvvvv-analysis.md` | تحليل فيديو المرجع ZZZZVVVV |
| `SA+/style.saplus.tokens.json` | قيم ستايل **SA+** = استوديو داكن للشورتس (برتقالي #F07A2A + كارت كريمي + كولآوت) |
| `SA+/recipe.md` · `SA+/README.md` · `SA+/tokens.ts` · `SA+/kit.tsx` | وصفة SA+ + كود جاهز (SceneShell · ProofCard · Callout · CompareSplit · MascotOrb · StudioDesk) |
| `SA+/references/` | 15 فريم من الثلاث فيديوهات اللي بنى عليها SA+ |
| `analysis/12-saplus-analysis.md` | تحليل الثلاث فيديوهات + القياسات اللي بنى عليها SA+ |
| `SS+/style.ssplus.tokens.json` | قيم ستايل **SS+** = ستايل القصص العصوية (ستيك سينما بدون تعليق صوتي · ذهبي `#F2A21D` + أحمر دلالي `#E24C49` · وضعين STAGE / WORLD) |
| `SS+/recipe.md` · `SS+/README.md` · `SS+/tokens.ts` · `SS+/kit.tsx` · `SS+/kit.world.tsx` · `SS+/ssaudio.tsx` | وصفة SS+ + كود جاهز (STAGE: SceneBG · StageFrame · SpotCone · StickActor · DayTitle · StatRow · ChapterCard · KineticLabel/TypewriterLabel · VersusCounter · RainLayer/SnowLayer · FinaleTitle — WORLD: WorldCamera · WorldSky · MountainRange · SlopeTrail · GoalFlag · DreamBoulder · StickCast · DoubtGiant · PersistenceGiant · KickBurst · SunriseBurst · LeaderLabel — الصوت: MusicBed · SfxTrack) |
| `SS+/references/` | 20 فريم مرجع (10 من V1 «الحماس × المزاج × العادة» · 10 من V2 «الشك بالنفس ضد الاستمرارية») |
| `analysis/13-ssplus-analysis.md` | تحليل فيديوهي V1 + V2 + القياسات اللي بنى عليها SS+ |
| `ZXZX/style.zxzx.tokens.json` | قيم ستايل **ZXZX** = ZZZZVVVV بألوان براند Stickory Lab (كحلي + تيل) |
| `ZXZX/recipe.md` · `ZXZX/README.md` · `ZXZX/tokens.ts` · `ZXZX/kit.tsx` | وصفة ZXZX + كود جاهز (نفس عناصر ZZZZVVVV بالألوان البراند) |
| `references/zzzzvvvv/` | فريمات مرجع ZZZZVVVV |
| `analysis/10-asdasd-trio-analysis.md` | تحليل الثلاث فيديوهات اللي بنى عليها ASDASD |
| `references/asdasd/` | فريمات المراجع (A · B · C) |
| `REMOTION-SKILLS.md` | مهارات Remotion الإلزامية |
| `skills/hooks/SKILL.md` | مهارة الهوكات: 21 فورمولا + scoring (`hookscore.py` + `hooks.json`) — تُستخدم قبل كتابة الـ Scene Plan |
| `.opencode/skills/saplus-motion-fx/SKILL.md` | مهارة SA+ Motion FX: تحريك سريع · تسجيل شاشة · يمين/شمال · كلام مبهر — تُحمّل فور اختيار SA+ |
| `SA+/motion-fx-pack.md` | تحليل فريم-بفريم + قواعد kinetic boost (استنتاجات `[VERIFY]`) |
| `SA+/style.saplus.motion.tokens.json` | توكنات الحركة/الفلاش/الصوت الجديدة (ممنوع hardcoded) |
| `SA+/kit.motion.tsx` | مكوّنات Remotion: BeatFlash · SpeedRamp · HorizontalSlide · ScreenCapture · SpeedLines |
| `SA+/screen-recording.md` | دليل تسجيل الشاشة كمادة إثبات |
| `LESSONS/index.md` | **قاعدة كل الأخطاء اللي حصلت واتصلحت — تُقرأ أول حاجة قبل أي فيديو** |
| `LESSONS/preflight.md` | 9 شيكات قبل أي رندر (بتوفر ساعات) |
| `LESSONS/errors.json` | المصدر الخام للدروس (بيتعدّل ويتبني منه index.md) |
| `recipes/*.md` | وصفات جاهزة لكل ستايل (01–09 · ASDASD = 09) |
| `prompts/*.md` | قوالب البرومبت والخطة والـ QA |
| `remotion/*` | كود جاهز: theme, motion, components, blocks |
| `remotion/starter/setup.sh` | **يبدأ مشروع فيديو كامل في دقيقتين** |
| `remotion/scripts/*` | تطبيع الصوت + توليد التوقيت من الصوت الحقيقي |
| `remotion/templates/*` | كود مشاريع كاملة كمرجع (quiz · comments) |
| `assets/*` | خطوط · موسيقى · مؤثرات · لوجو — كلها محلية |
| `references/*` | فريمات من الفيديوهات الأصلية |
| `analysis/*` | تحليل رقمي للفيديوهات |

## Definition of Done

- [ ] Scene Plan موافق عليه
- [ ] الكود بيستخدم tokens مش أرقام hardcoded
- [ ] بيشتغل في Remotion Studio
- [ ] QA checklist كلها ✅
- [ ] المستخدم شاف المعاينة
- [ ] كل مشكلة اتحلت اتسجلت في `LESSONS/` و `node LESSONS/build.mjs` اشتغل
