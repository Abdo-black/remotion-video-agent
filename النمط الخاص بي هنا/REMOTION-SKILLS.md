# REMOTION-SKILLS.md — بروتوكول إلزامي

> **ممنوع تكتب سطر Remotion واحد قبل ما تحمّل المهارات اللي في الملف ده.**

المهارات دي متسطّبة Globally في:
`~/.config/opencode/skills/`

## إزاي تستدعيها

| الطريقة | الشكل |
|---|---|
| من الشات | اكتب `@remotion-markup` في الرسالة |
| من الأداة | `skill({ id: "remotion-markup" })` |
| تحميل إجباري بالكود | `@remotion-best-practices` |

---

## جدول التحميل — امتى تحمّل إيه

| المهارة (ID) | حمّلها لما… | إلزامية؟ |
|---|---|---|
| `remotion-best-practices` | **أول مهارة دايمًا** — راوتر لكل حاجة | ✅ دائمًا |
| `remotion-create` | تنشئ مشروع أو كومبوزيشن جديد من الصفر | ✅ عند الإنشاء |
| `remotion-markup` | تكتب أي React markup / أنيميشن / نص / صوت / transitions | ✅ دائمًا |
| `remotion-interactivity` | تعمل عناصر قابلة للتعديل في الـ Studio | ✅ دائمًا |
| `remotion-studio` | تشغّل المعاينة | ✅ قبل التسليم |
| `remotion-render` | المستخدم طلب تصدير صريح | ⬜ عند الطلب |
| `remotion-captions` | كابشنز / SRT / ترجمة | ⬜ عند الحاجة |
| `remotion-multimedia` | مدة/أبعاد فيديو أو صوت (Mediabunny) | ⬜ عند الحاجة |
| `remotion-maps` | خرائط ومسارات | ⬜ عند الحاجة |
| `remotion-saas` | تطبيق/منتج فوق Remotion | ⬜ عند الحاجة |
| `remotion-docs` | مش متأكد من API أو props | ⬜ عند الشك |
| `remotion-license` | أسئلة ترخيص | ⬜ عند السؤال |
| `remotion-upgrade` | ترقية الباكدجات | ⬜ عند الطلب |

---

## سلسلة التنفيذ القياسية

```txt
@remotion-best-practices
        ↓
@remotion-create      (لو المشروع جديد)
        ↓
@remotion-markup      ← هنا بنكتب الستايل بتاعنا
        ↓
@remotion-interactivity
        ↓
@remotion-studio      (معاينة)
        ↓
@remotion-render      (لو مطلوب تصدير)
```

## أول أمر في أي جلسة مونتاج

```
حمّل @remotion-best-practices و @remotion-markup و @remotion-interactivity،
وقرأ STYLE.md و style.tokens.json قبل أي كود.
```

## ربط المهارات بالنمط

| المهارة | بتستخدمها في إيه جوه نظامنا |
|---|---|
| `remotion-markup` | كل الـ components: `SoftCard` · `KineticTitle` · `Counter` · `Grain` · `GlowOrb` |
| `remotion-interactivity` | عشان المستخدم يعدّل النص/الألوان من الـ Studio بدون كود |
| `remotion-captions` | كابشنز الفيديوهات العربية (transcribe + display) |
| `remotion-multimedia` | قراءة مدة وأبعاد الفيديوهات الأصلية قبل القص |
| `remotion-studio` | معاينة سريعة أثناء الشغل (سيبه مفتوح) |
| `remotion-render` | تصدير MP4 / still / transparent WebM |

## قواعد إضافية

1. لو مهارة فشلت في التحميل → **بلّغ المستخدم** ووقف. متكملش بـ API من دماغك.
2. لو الـ API مش متأكد منه → `@remotion-docs` قبل التخمين.
3. ممنوع `npm install` باكدجات جديدة من غير إذن.
4. ممنوع تكتب كود بيعتمد على نسخة Remotion قديمة — اسأل عن النسخة أو اقرأ `package.json`.
5. خلّي الـ Studio شغال طول ما انت بتعدّل، عشان المستخدم يشوف التغيير لحظيًا.
