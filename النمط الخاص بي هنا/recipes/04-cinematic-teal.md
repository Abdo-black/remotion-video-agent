# Recipe 04 — Cinematic Teal

> مستخرج من: `تعلم استايلات المونتاج المختلفة #edit.mp4` (44.6s · 720×1280 · 24fps)
> الإحساس: سينمائي · talking-head · جرافيك فوق الفيديو · داكن

## لو امتى تستخدمه

ريلز تعليمية فيها شخص بيتكلم، مراجعات، "استايلات/تكنيكات"، محتوى يوتيوب داكن.

## الباليتة

| الدور | Hex |
|---|---|
| bg | `#0A1110` |
| bg alt | `#112521` |
| surface | `rgba(255,255,255,0.05)` |
| text | `#F5F3EE` |
| muted | `rgba(245,243,238,0.55)` |
| **accent** | `#2DD4BF` (تيل) |
| accent 2 | `#E8A642` (ذهبي — للتحذير/الهايلايت بس) |
| gray plate | `#B4B4B3` (خلفيات فاصلة) |

## التايبوغرافي

- عربي: `IBM Plex Sans Arabic` 700 — أبيض مع `text-shadow` خفيف.
- لاتيني تقني: `JetBrains Mono` uppercase `label`.
- الكابشن على الفيديو: 40px/600 + خلفية `rgba(0,0,0,0.45)` + `backdrop-blur 8px` + radius 12.

## الأسطح

- **3D Cards**: كروت فون داكنة `radius 28` · border أبيض `1px` opacity 0.35 · shadow `0 40px 80px -20px rgba(0,0,0,0.8)` · highlight خط أبيض رفيع على الحافة العلوية.
- Glass pills: `rgba(255,255,255,0.08)` + blur 14 + border 0.15.
- خلفية: `#B4B4B3` أو رمادي خرساني + grain 0.05.

## الحركة

- الكروت بتطفو: كل كارت بـ `y = sin(t)` amplitude 8px وphase مختلف.
- الدخول: من برّه الكادر (يمين/شمال) 120px + rotate 2deg → 0.
- الفيديو الأساسي: scale 1→1.04 على طول المشهد (push).
- الكابشن: Wipe من اليمين (RTL) 12f.
- البادجات: Scale In 0.9→1 + blur.
- **قطع مسموح** هنا (لأن فيه talking head) — crossfade 6f بين اللقطات.

## الليوت

```
[خلفية رمادية/خرسانية]
[3 كروت فون · واحد في النص فيه الشخص · اتنين حواليه بعلامة ?]
[كابشن عربي أسفل الفيديو]
[بادج تقني فوق]
```

## الصوت

`whoosh` للكروت · `sub hit` للكابشن المهم · voice `-14 LUFS` · bed: cinematic percussion `-24 LUFS` مع ducking.

## ممنوعات

❌ خلفية سوداء نقية · ❌ أكتر من أكسنتين · ❌ كابشن طويل (سطرين max) · ❌ فلات design — لازم depth.

## في Remotion

```tsx
// كارت 3D داكن
<div style={{
  width: 420, height: 760, borderRadius: 28,
  background: "linear-gradient(160deg,#1b2422,#0b1211)",
  border: "1px solid rgba(255,255,255,0.28)",
  boxShadow: "0 40px 80px -20px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.35)",
  transform: `translateY(${Math.sin((frame + phase) / 30) * 8}px) rotate(${rot}deg)`,
}} />
```
