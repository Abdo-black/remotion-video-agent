/**
 * بيانات التعليقات السبعة — أسماء + سكرين شوت + الردود.
 *
 * الصور سكرين شوت حقيقية من صفحة الفيديو (مصوّرة 2× ونضّفت من UI يوتيوب).
 * العرض/الطول بالبكسل الأصلي — الكومبوزيشن بيضربهم في COMMENT_SCALE.
 *
 * تعليق @Abdo-Ai-c5x مستبعَد بقرار صاحب القناة.
 */

export type CommentItem = {
  /** رقم في الفيديو 1..7 */
  index: number;
  /** اسم الملف في public/comments */
  img: string;
  /** المقاس الأصلي للصورة */
  nativeW: number;
  nativeH: number;
  /** الهاندل زي ما هو في السكرين شوت */
  handle: string;
  /** الرد */
  reply: string;
  /** كلمة مميّزة في الرد (اختياري) */
  highlight?: string;
};

export const COMMENT_SCALE = 1.32;

export const COMMENTS: CommentItem[] = [
  {
    index: 1,
    img: "comments/c1.png",
    nativeW: 500,
    nativeH: 179,
    handle: "@HemaAhmed",
    reply: "القلوب دي في عيني",
    highlight: "في عيني",
  },
  {
    index: 2,
    img: "comments/c2.png",
    nativeW: 453,
    nativeH: 179,
    handle: "@EslamSalah",
    reply: "الاحتفال بيك",
    highlight: "بيك",
  },
  {
    index: 3,
    img: "comments/c3.png",
    nativeW: 670,
    nativeH: 179,
    handle: "@Fatma-advice",
    reply: "الدعم القليل هو اللي بيكبّر الحكاية",
    highlight: "بيكبّر",
  },
  {
    index: 4,
    img: "comments/c4.png",
    nativeW: 444,
    nativeH: 179,
    handle: "@songgenwho",
    reply: "التالت في القلب",
    highlight: "التالت",
  },
  {
    index: 5,
    img: "comments/c5.png",
    nativeW: 614,
    nativeH: 179,
    handle: "@MOMEAL-s2h",
    reply: "أول مشترك في الحكاية الجديدة",
    highlight: "أول",
  },
  {
    index: 6,
    img: "comments/c6.png",
    nativeW: 622,
    nativeH: 179,
    handle: "@MiChel-i9n9j",
    reply: "من سوريا للحلم… هفتكرك",
    highlight: "هفتكرك",
  },
  {
    index: 7,
    img: "comments/c7.png",
    nativeW: 467,
    nativeH: 179,
    handle: "@Marwan_7400",
    reply: "اسمك أول اسم في اللستة",
    highlight: "اللستة",
  },
];
