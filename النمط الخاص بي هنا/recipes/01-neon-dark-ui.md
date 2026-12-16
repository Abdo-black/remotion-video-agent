# Recipe 01 — Neon Dark UI

> مستخرج من: `160da22cb7c62cead9d374e6328f6fcc_720w.mp4` (9.9s · 720×1280 · 30fps)
> الإحساس: تقني · طاقة · إعلان تطبيق · premium dark

## لو امتى تستخدمه

إعلان تطبيق، feature reveal، SaaS، عدّادات إنجاز، "قبل/بعد" رقمي، outro تقني.

## الباليتة

| الدور | Hex |
|---|---|
| bg | `#000000` (أسود نقي) |
| surface | `rgba(255,255,255,0.04)` |
| text | `#F5F3EE` |
| muted | `rgba(245,243,238,0.45)` |
| **accent** | `#5BD41E` (lime) |
| glow | `rgba(91,212,30,0.45)` |

## التايبوغرافي

- `displayXL` 148/800 uppercase، tracking `-0.04em`.
- `label` 26/500 uppercase tracking `0.16em` muted.
- كلمة واحدة لكل شاشة. مفيش جمل.

## الحركة

- عناصر بتظهر **من مركز الشاشة** بـ Scale In 0.88→1 + opacity + blur 12→0.
- الـ glow بينبض: `opacity 0.35 → 0.6` بدورة 60f.
- العدّاد: 0 → القيمة على 40f بـ spring ناعم.
- الـ grid: stagger 2f لكل مربع.
- الانتقال بين الشاشات: **morph** — العنصر القديم يصغر لـ 0.92 ويختفي، الجديد يكبر من 0.92.

## الليوت

```
[label أعلى · 26px · muted]
[كلمة كبيرة · displayXL · مركز]
[عنصر UI صغير تحتها · 220×220 · radius 32]
[عدّاد صغير تحت · label]
```

## الصوت

`sub hit` عند ظهور الكلمة الكبيرة · `click` لكل مربع · `whoosh` عند الـ morph · bed: techno هادي `-24 LUFS`.

## ممنوعات

❌ أكتر من لون · ❌ gradient خلفية · ❌ نصوص طويلة · ❌ حركة سريعة أو glitch.

## في Remotion

```tsx
const glow = interpolate(frame, [0, 30, 60], [0.35, 0.6, 0.35]);
<AbsoluteFill style={{ background: "#000" }}>
  <GlowOrb color="#5BD41E" opacity={glow} />
  <KineticTitle text="CREATE" mode="dark" accent="#5BD41E" />
</AbsoluteFill>
```
