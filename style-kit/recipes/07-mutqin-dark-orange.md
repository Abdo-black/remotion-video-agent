# Recipe 07 — Mutqin Dark Orange ⭐ (دارك عربي)

> مستخرج من: `07-Mutqin-Dark-Orange.mp4` (47s · 240×426 · 30fps)
> الإحساس: تقني عربي · داكن دافي · براند · هادي واثق

## لو امتى تستخدمه

براند عربي تقني، شرح منتج/SaaS، محتوى AI، مقدمة قناة، إعلان أداة، أي حاجة عايزة **وقار + دفء** في نفس الوقت.

## الباليتة

| الدور | Hex | ملاحظة |
|---|---|---|
| bg | `#0F1014` | أسود مزرق |
| bg warm | `#1C1819` | منطقة التوهج |
| surface | `#1C1B20` | كارت داكن |
| border | `rgba(251,120,4,0.55)` | حدود برتقالية للكارت المميز |
| border soft | `rgba(255,255,255,0.10)` | حدود عادية |
| text | `#FEFDFD` | أبيض |
| text muted | `rgba(254,253,253,0.55)` | رمادي |
| **accent** | `#FB7804` | برتقالي Mutqin |
| accent soft | `#FFA24D` | |
| glow | `rgba(251,120,4,0.35)` | |

> الفرق عن `warm-arabic`: هنا الخلفية **غامقة** والأكسنت **أكثر إشباعًا**. نفس العائلة، وضع مختلف.

## التايبوغرافي

- عربي: **Cairo / IBM Plex Sans Arabic** · 700
- العنوان: 72px · أبيض · **كلمة واحدة بس بالبرتقالي**
- الليبل/الهيدر: 20px · `rgba(255,255,255,0.55)`
- ممنوع أكتر من سطرين في العنوان.

## العناصر المميزة (Brand Kit)

| العنصر | المواصفة |
|---|---|
| **Header Bar** | لوجو يمين + بادج نص يسار · ثابت في كل المشاهد · ارتفاع 90px |
| **Orange Pill Badge** | `background: #FB7804` · نص أبيض 26/700 · `radius: 999` · padding 12×28 |
| **Outline Pill** | شفاف + `border: 1px solid #FB7804` + نص برتقالي |
| **Dark Card** | `#1C1B20` · `radius: 18` · `border: 1px solid rgba(251,120,4,0.55)` · padding 28 |
| **Icon Tile** | مربع 96×96 · `radius: 14` · خلفية `#FB7804` · أيقونة بيضاء |
| **Phone Frame** | outline أبيض 2px · `radius: 32` · خلفية `#0B0B0F` |
| **Glow Orb** | برتقالي · blur 80–140px · opacity 0.25–0.40 |
| **Sparkle** | أيقونة نجمة/بوصلة برتقالية بتلف ببطء |
| **Connector** | خط برتقالي 1.5px بـ elbow (زي circuit) |
| **Mascot** | شخصية vector بسيطة (لحية + لابتوب) · ارتفاع 260px · تحت النص |
| **Decorative Bars** | شرايط داكنة مائلة `-45deg` · opacity 0.04 |

## الحركة

- العناصر: **fade + rise 24px** · 22f · ease-out · **بدون spring** (وقار).
- الكارت: `scale 0.97→1` + border بيلمع مرة واحدة.
- الـ Connector: **Draw** من فوق لتحت 18f.
- الـ Glow: نبض بطيء 0.25 ↔ 0.40 · دورة 90f.
- الـ Sparkle: دوران 360° كل 240f (بطيء جدًا).
- الـ Mascot: يدخل من تحت 40px + drift 4px.
- الانتقال بين المشاهد: fade 10f — **مفيش zoom**.

## الليوت

```
[Header: لوجو + بادج]                    ← ثابت
[glow orb مركزي خلف الكونتنت]
[بادج برتقالي صغير]
[عنوان عربي · سطرين max · كلمة برتقالية]
[كارت داكن بحدود برتقالية]
   [icon tile] [نص أبيض] [2 سطر skeleton رمادي]
[connector خط برتقالي نازل]
[mascot تحت]
```

## الصوت

`sub hit` ناعم عند ظهور العنوان · `tick` للكارت · `whoosh` خفيف للانتقال · bed: ambient tech دافي `-24 LUFS` · مفيش موسيقى عدوانية.

## ممنوعات

❌ خلفية فاتحة · ❌ أكتر من كلمة برتقالية في العنوان · ❌ glow قوي أو ألوان نيون
❌ حركة سريعة/bounce · ❌ أكتر من كارت واحد على الشاشة · ❌ ظلال رمادية فاتحة (على الدارك استخدم حدود بدل ظل).

## في Remotion

```tsx
const P = palettes["mutqin-dark-orange"];

<AbsoluteFill style={{ background: P.bg }}>
  <GlowOrb color={P.accent} size={900} opacity={0.3} pulse={0.08} y="38%" />
  <BrandFrame brand="Mutqin" tagline="أتقن الذكاء الاصطناعي في شغلك" palette={P} />
  <SafeArea>
    <Badge palette={P} variant="solid">الريل ده ↓</Badge>
    <KineticTitle text="أنا معمولتيش فيه حاجة" palette={P} accentWord="حاجة" size="displayM" />
    <DarkCard palette={P}>
      <IconTile palette={P}>📄</IconTile>
      <span>كتب السكريبت</span>
    </DarkCard>
  </SafeArea>
  <Grain opacity={0.05} />
</AbsoluteFill>
```
