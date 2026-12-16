# Recipe 05 — Playful Outro

> مستخرج من: `Create_YouTube_outro_animation_d06f2baa.mp4` (10s · 360×640 · 24fps)
> الإحساس: مرِح · لوجو · ماسكوت · outro

## لو امتى تستخدمه

آخر 5–10 ثواني من أي فيديو: outro، subscribe، لوجو reveal، شكرًا.

## الباليتة

| الدور | Hex |
|---|---|
| bg | `#071119` (نيفي غامق) |
| bg glow | `#0C1B26` |
| text | `#FFFFFF` |
| **accent** | `#2DD4BF` (تيل/سماوي) |
| accent 2 | `#E8A642` (ذهبي — bokeh بس) |
| button | `#3473E2` (أزرق — للـ LIKE) |

## التايبوغرافي

- اسم البراند: 72/700 أبيض + letter-spacing `0.02em`.
- 3 كلمات تحت: `label` 24/500 tracking `0.2em` muted (`LIKE · SUBSCRIBE · KEEP EXPLORING`).

## العناصر

- **دائرة لوجو** 520px · حلقتين (خارجية رقيقة + داخلية) · glow تيل.
- **Bokeh particles**: 20–30 دايرة blur 8–20px · تيل + ذهبي · opacity 0.2–0.7 · بتطفو ببطء.
- **ماسكوت** (اختياري): شخصية بسيطة تطلع من تحت وتعمل فعل (👍 / 👋 / يشاور).
- **Buttons**: `LIKE` (أزرق) · `SUBSCRIBED` (رمادي) · radius 999 · shadow ملوّن خفيف.

## الحركة

- اللوجو: scale 0.4→1 بـ `springPop` + glow بينبض 0.35→0.65.
- الحلقة: SVG `stroke-dashoffset` من 100%→0 على 30f.
- الـ bokeh: drift عشوائي 20–40px بدورة 120–200f.
- الماسكوت: يدخل من أسفل 200px بـ spring، وبعدها `rotate ±4deg` loop.
- الأزرار: pop + confetti أيقونات (12–20 أيقونة تطير برّه).
- آخر 1.5s: كل حاجة تعمل fade + scale 1.04.

## الصوت

`pop` للوجو · `sparkle` للـ confetti · `click` للزر · bed: upbeat `-22 LUFS`.

## ممنوعات

❌ أكتر من 3 ألوان · ❌ حركة زيادة عن اللزوم في نفس الوقت · ❌ نص طويل · ❌ خلفية سوداء نقية.

## في Remotion

```tsx
const s = spring({ frame, fps, config: { damping: 12, stiffness: 120, mass: 0.8 } });
<AbsoluteFill style={{ background: "#071119" }}>
  <Bokeh count={24} />
  <div style={{ transform: `scale(${0.4 + 0.6 * s})`, filter: "drop-shadow(0 0 60px #2DD4BF88)" }}>
    <LogoRing progress={Math.min(1, frame / 30)} />
  </div>
</AbsoluteFill>
```
