# Recipe 03 — Warm Arabic Explainer ⭐ (النمط الأساسي/التوقيع)

> مستخرج من: `الفيديو ده كله اتعمل بـ Claude … .mp4` (40.5s · 576×1024 · 30fps)
> الإحساس: دافي · ورقي · هادي · premium · عربي أولًا

## لو امتى تستخدمه

**الافتراضي لأي فيديو عربي**: شرح، منتج، AI، تعليم، برومو هادي، محتوى شخصي.

## الباليتة

| الدور | Hex |
|---|---|
| bg | `#F2EDE4` (كريمي) |
| bg alt | `#F7F4EC` |
| surface | `#FFFFFF` |
| text | `#12100E` |
| text soft | `#9A948A` |
| **accent** | `#E8641F` (برتقالي ember) |
| accent soft | `#F2A46B` |
| hairline | `rgba(18,16,14,0.10)` |

## التايبوغرافي

- عربي: **IBM Plex Sans Arabic**
  - أساسي: `displayM` 84/700 (أو `title` 64/700)
  - ثانوي: `body` 44/300 لون `#9A948A`
- لاتيني صغير: `Inter Tight` `label` 26/500 tracking 0.1em.
- **التباين هنا بالوزن مش بالحجم**: عنوان Bold + سطر Light تحته بنفس الحجم تقريبًا.

## الأسطح

- كارت أبيض `radius 28` · shadow: `0 24px 60px -20px rgba(18,16,14,0.22)`.
- خط فاصل `1px` بلون `hairline` جوه الكارت.
- أيقونات جوه مربعات بيضاء `radius 18` + shadow خفيف.
- زر دايري `radius 999` · `56×56` · accent · أيقونة بيضاء 24px.
- grain خفيف `opacity 0.04`.

## الحركة

- كل حاجة **بتطلع من تحت لفوق** 32px + opacity، 20f، ease-out.
- الكارت: scale 0.96→1 + y 60→0، spring damping 200.
- النص الثانوي بيتأخر 4f عن الأساسي.
- الأيقونات: stagger 3f، scale 0.8→1.
- **drift** بطيء جدًا للكارت: y ±6px كل 150f.
- الانتقال: fade + scale 1→1.03 للخلفية (زي zoom ناعم).

## الليوت

```
[label صغير · مركز · فوق]
[عنوان عربي · Bold · مركز]
[سطر ثانوي · Light · muted]
[كارت أبيض · 880px · فيه المحتوى]
[زر/أيقونة accent · تحت]
```

## الصوت

`soft tick` للنص · `pop` للأيقونة · `click` للزر · bed: piano/ambient دافي `-24 LUFS` · سكتة 3f قبل ظهور الأكسنت.

## ممنوعات

❌ أسود خلفية · ❌ glow قوي · ❌ أكتر من 3 ألوان · ❌ نص لاتيني كبير · ❌ حركة سريعة.

## في Remotion

```tsx
<AbsoluteFill style={{ background: T.colors.neutral.cream }}>
  <SafeArea>
    <Label>طلب جديد</Label>
    <KineticTitle text="مونتاج بالكود" size="displayM" />
    <SoftCard delay={6}>
      <IconTile icon="mic" />
    </SoftCard>
  </SafeArea>
  <Grain opacity={0.04} />
</AbsoluteFill>
```
