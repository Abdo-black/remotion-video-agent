/**
 * timeline.ts — خريطة الفيديو (7:00)
 *
 * كل مشهد بمدة بالثواني، والـ from بيتحسب تراكمي.
 * الترتيب والمدد من خطة-7-دقايق.md — ممنوع تعديل عشوائي.
 */

export const FPS = 30;
export const TOTAL_SECONDS = 420;

export type SceneKind =
  | "hero"
  | "chapter"
  | "counter"
  | "cards"
  | "compare"
  | "quote"
  | "grid"
  | "list"
  | "image"
  | "window"
  | "steps"
  | "cta"
  | "outro";

export type CardData = {
  icon: "doc" | "spark" | "clock" | "code" | "layers" | "check" | "x" | "bolt" | "grid" | "palette" | "play" | "mouse" | "text" | "arrow";
  text: string;
  sub?: string;
  active?: boolean;
};

export type Scene = {
  id: string;
  kind: SceneKind;
  dur: number;
  label?: string;
  num?: string;
  title?: string;
  accent?: string;
  text?: string;
  to?: number;
  unit?: string;
  caption?: string;
  a?: string;
  b?: string;
  labelA?: string;
  labelB?: string;
  src?: string;
  items?: string[];
  cards?: CardData[];
  glyphs?: { icon: CardData["icon"]; text: string }[];
  bad?: boolean;
  compact?: boolean;
};

/* ------------------------------- المحتوى ------------------------------- */

const RAW: Scene[] = [
  /* ===== 0 · HOOK — 0:00 → 0:12 ===== */
  { id: "s01", kind: "hero", dur: 4, label: "المقدمة", title: "الفيديو ده…" },
  { id: "s02", kind: "hero", dur: 4, title: "أنا مامسكتش فيه مونتاج", accent: "مامسكتش" },
  { id: "s03", kind: "hero", dur: 4, title: "ولا فتحت After Effects", accent: "After" },

  /* ===== 1 · الوعد — 0:12 → 0:45 ===== */
  { id: "s04", kind: "hero", dur: 5, label: "الخريطة", title: "٧ دقايق… وانت تعمل زيه" },
  { id: "s05", kind: "steps", dur: 6, items: ["المشكلة", "الفكرة", "الأدوات", "الستايل", "الحركة", "الأخطاء"] },
  { id: "s06", kind: "hero", dur: 5, title: "من غير برنامج مونتاج", accent: "مونتاج" },
  { id: "s07", kind: "image", dur: 5, src: "images/01-hero-desk.png", label: "٢ الليل… وقهوة" },
  { id: "s08", kind: "quote", dur: 6, text: "أنا بوصف… وهو بيبني", accent: "بيبني" },
  { id: "s09", kind: "hero", dur: 6, title: "يالا نبدأ", accent: "نبدأ" },

  /* ===== 2 · المشكلة — 0:45 → 1:35 ===== */
  { id: "s10", kind: "chapter", dur: 5, num: "01", title: "المشكلة", label: "الفصل الأول" },
  { id: "s11", kind: "counter", dur: 5, label: "مونتاج فيديو واحد", to: 6, unit: "ساعات", caption: "على الأقل" },
  { id: "s12", kind: "list", dur: 6, title: "اللي بيحصل كل مرة", items: ["تايم لاين طويل", "مئات الكي فريمز", "تصدير كل شوية"] },
  { id: "s13", kind: "image", dur: 5, src: "images/02-chaos-timeline.png", label: "الواقع" },
  { id: "s14", kind: "hero", dur: 6, title: "كل فيديو… بياخد يوم", accent: "يوم" },
  { id: "s15", kind: "counter", dur: 5, label: "تصديرات", to: 3, unit: "مرات", caption: "وانت مش مبسوط" },
  { id: "s16", kind: "quote", dur: 6, text: "والنتيجة تعبان… ومش عاجبك", accent: "تعبان" },
  { id: "s17", kind: "hero", dur: 6, title: "فا جربت حاجة تانية", accent: "تانية" },
  { id: "s18", kind: "compare", dur: 6, labelA: "الطريقة القديمة", labelB: "الطريقة الجديدة", a: "بريمير", b: "كود" },

  /* ===== 3 · الفكرة — 1:35 → 2:25 ===== */
  { id: "s19", kind: "chapter", dur: 5, num: "02", title: "الفكرة", label: "الفصل التاني" },
  { id: "s20", kind: "hero", dur: 5, title: "قول بالمصري", accent: "بالمصري" },
  { id: "s21", kind: "window", dur: 6, text: "عاوز العنوان يدخل من تحت", label: "أنت بتكتب" },
  { id: "s22", kind: "image", dur: 6, src: "images/03-ai-chat.png", label: "وصف… مش كود" },
  { id: "s23", kind: "cards", dur: 6, cards: [
    { icon: "code", text: "هو يكتب الكود" },
    { icon: "layers", text: "هو يعمل الحركة", active: true },
  ] },
  { id: "s24", kind: "hero", dur: 5, title: "وانت بتتفرج", accent: "بتتفرج" },
  { id: "s25", kind: "steps", dur: 6, items: ["وصف", "كود", "معاينة"] },
  { id: "s26", kind: "counter", dur: 5, label: "مرة فتحت فيها بريمير", to: 0, unit: "مرة", caption: "ولا مرة" },
  { id: "s27", kind: "image", dur: 6, src: "images/04-build-blocks.png", label: "البلوكات بتتبني لوحدها" },

  /* ===== 4 · الأدوات — 2:25 → 3:15 ===== */
  { id: "s28", kind: "chapter", dur: 5, num: "03", title: "الأدوات", label: "الفصل التالت" },
  { id: "s29", kind: "cards", dur: 6, cards: [
    { icon: "spark", text: "Claude", sub: "يكتب الكود" },
    { icon: "play", text: "Remotion", sub: "يرندر الفيديو", active: true },
    { icon: "bolt", text: "Node", sub: "يشغّل كل حاجة" },
  ] },
  { id: "s30", kind: "hero", dur: 5, title: "٣ أدوات… وبس", accent: "٣" },
  { id: "s31", kind: "image", dur: 6, src: "images/05-code-window.png", label: "الكود هو المونتاج" },
  { id: "s32", kind: "compare", dur: 5, labelA: "اللي الناس فاكراه", labelB: "اللي بيحصل", a: "After Effects", b: "كود" },
  { id: "s33", kind: "hero", dur: 5, title: "مفيش After Effects", accent: "After" },
  { id: "s34", kind: "list", dur: 6, title: "اللي محتاجه فعلاً", items: ["Claude للكود", "Remotion للحركة", "Node للتشغيل"] },
  { id: "s35", kind: "quote", dur: 5, text: "الأدوات مش المهم… الوصف هو المهم", accent: "الوصف" },
  { id: "s36", kind: "hero", dur: 7, title: "تعالى بقى للجزء اللي بيفرق", accent: "بيفرق" },

  /* ===== 5 · CTA — 3:15 → 3:30 ===== */
  { id: "s37", kind: "cta", dur: 15 },

  /* ===== 6 · الستايل — 3:30 → 4:20 ===== */
  { id: "s38", kind: "chapter", dur: 5, num: "04", title: "الستايل", label: "الفصل الرابع" },
  { id: "s39", kind: "hero", dur: 5, title: "لون واحد… مش سبعة", accent: "واحد" },
  { id: "s40", kind: "image", dur: 6, src: "images/06-style-swatch.png", label: "أكسنت واحد" },
  { id: "s41", kind: "cards", dur: 6, cards: [
    { icon: "palette", text: "أكسنت واحد" },
    { icon: "grid", text: "خلفية كحلي", active: true },
    { icon: "text", text: "خط عربي واحد" },
  ] },
  { id: "s42", kind: "quote", dur: 6, text: "لو كل حاجة برتقالية… مفيش حاجة مهمة", accent: "مهمة" },
  { id: "s43", kind: "counter", dur: 5, label: "أقصى تغطية للبرتقالي", to: 12, unit: "%", caption: "بالمية واحدة بس" },
  { id: "s44", kind: "compare", dur: 6, labelA: "برتقالي كتير", labelB: "برتقالي في مكانه", a: "تشويش", b: "معنى" },
  { id: "s45", kind: "list", dur: 6, title: "البرتقالي بيحط فين", items: ["كلمة واحدة في العنوان", "رقم واحد", "زر واحد بس"] },
  { id: "s46", kind: "hero", dur: 5, title: "ده اللي بيخلي الشغل يبان غالي", accent: "غالي" },

  /* ===== 7 · الحركة — 4:20 → 5:10 ===== */
  { id: "s47", kind: "chapter", dur: 5, num: "05", title: "الحركة", label: "الفصل الخامس" },
  { id: "s48", kind: "hero", dur: 5, title: "مفيش قطع جاف", accent: "جاف" },
  { id: "s49", kind: "image", dur: 6, src: "images/07-motion-arcs.png", label: "منحنى واحد… لكل حاجة" },
  { id: "s50", kind: "cards", dur: 6, cards: [
    { icon: "arrow", text: "إزاحة ٢٤ بكسل" },
    { icon: "clock", text: "دخول ٢٠ فريم", active: true },
    { icon: "spark", text: "خروج ١٠ فريم" },
  ] },
  { id: "s51", kind: "quote", dur: 6, text: "الحركة المستمرة… هي التوقيع", accent: "التوقيع" },
  { id: "s52", kind: "counter", dur: 5, label: "قطع جاف في الفيديو كله", to: 0, unit: "قطع", caption: "ولا واحد" },
  { id: "s53", kind: "grid", dur: 6, glyphs: [
    { icon: "arrow", text: "Rise" },
    { icon: "text", text: "Wipe" },
    { icon: "code", text: "Draw" },
    { icon: "grid", text: "Count" },
    { icon: "layers", text: "Morph" },
    { icon: "spark", text: "Pulse" },
  ] },
  { id: "s54", kind: "list", dur: 6, title: "أرقام الحركة", items: ["دخول ٢٠ فريم", "خروج ١٠ فريم", "ستاجر ٤ فريم"] },
  { id: "s55", kind: "hero", dur: 5, title: "بطيء… ومقصود", accent: "مقصود" },

  /* ===== 8 · الأخطاء — 5:10 → 6:00 ===== */
  { id: "s56", kind: "chapter", dur: 5, num: "06", title: "الأخطاء", label: "الفصل السادس" },
  { id: "s57", kind: "counter", dur: 5, label: "أخطاء", to: 4, unit: "أخطاء", caption: "وقعت فيهم كلهم" },
  { id: "s58", kind: "list", dur: 6, bad: true, title: "اللي غلطته", items: ["كتبت كلام كتير", "حطيت لونين", "سرّعت الحركة", "نسيت الصوت"] },
  { id: "s59", kind: "image", dur: 6, src: "images/08-errors.png", label: "كل مرة… من الأول" },
  { id: "s60", kind: "hero", dur: 6, title: "أطول غلطة… الكلام الكتير", accent: "الكتير" },
  { id: "s61", kind: "counter", dur: 5, label: "أقصى حاجة في السطر", to: 6, unit: "كلمات", caption: "وبس" },
  { id: "s62", kind: "quote", dur: 6, text: "الناس مش بتقرا… الناس بتتفرج", accent: "بتتفرج" },
  { id: "s63", kind: "cards", dur: 6, cards: [
    { icon: "text", text: "قصّر" },
    { icon: "clock", text: "بطّأ", active: true },
    { icon: "palette", text: "وحّد اللون" },
  ] },
  { id: "s64", kind: "hero", dur: 5, title: "التلاتة دول… غيروا كل حاجة", accent: "التلاتة" },

  /* ===== 9 · النتيجة — 6:00 → 6:40 ===== */
  { id: "s65", kind: "chapter", dur: 5, num: "07", title: "النتيجة", label: "الفصل السابع" },
  { id: "s66", kind: "compare", dur: 6, labelA: "قبل", labelB: "بعد", a: "٦ ساعات", b: "٤٠ دقيقة" },
  { id: "s67", kind: "counter", dur: 6, label: "فيديو كامل من الأول للآخر", to: 40, unit: "دقيقة", caption: "بدل يوم كامل" },
  { id: "s68", kind: "image", dur: 6, src: "images/09-result-screen.png", label: "الناتج" },
  { id: "s69", kind: "image", dur: 6, src: "images/11-mascot-guide.png", label: "والباقي؟" },
  { id: "s70", kind: "hero", dur: 6, title: "وبعمل ٥ فيديوهات في اليوم", accent: "٥" },
  { id: "s71", kind: "quote", dur: 5, text: "ده مش سحر… ده نظام", accent: "نظام" },

  /* ===== 10 · OUTRO — 6:40 → 7:00 ===== */
  { id: "s72", kind: "hero", dur: 4, title: "لو عايز تعمل زيه" },
  { id: "s73", kind: "cta", dur: 5, compact: true },
  { id: "s74", kind: "cards", dur: 5, cards: [
    { icon: "play", text: "الفيديو الجاي" },
    { icon: "doc", text: "الوصف فيه كل حاجة", active: true },
  ] },
  { id: "s15o", kind: "outro", dur: 6 },
];

/* ------------------------- حساب التوقيتات ------------------------- */

export type TimedScene = Scene & { from: number; frames: number };

export const SCENES: TimedScene[] = (() => {
  let acc = 0;
  return RAW.map((s) => {
    const from = acc;
    acc += s.dur;
    return { ...s, from, frames: Math.round(s.dur * FPS) };
  });
})();

export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.frames, 0);

if (TOTAL_FRAMES !== TOTAL_SECONDS * FPS) {
  throw new Error(
    `مدة الفيديو ${TOTAL_FRAMES / FPS} ثانية بدل ${TOTAL_SECONDS} — عدّل مدد المشاهد في timeline.ts`,
  );
}

export const chapterCount = SCENES.filter((s) => s.kind === "chapter").length;
