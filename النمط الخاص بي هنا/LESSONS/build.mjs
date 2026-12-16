#!/usr/bin/env node
/**
 * build.mjs — يبني LESSONS/index.md من LESSONS/errors.json
 *
 *   node LESSONS/build.mjs
 *
 * index.md هو الملف اللي أي AI بيقرأه قبل ما يبدأ فيديو.
 * التعديل دايمًا في errors.json — index.md مولَّد وممنوع يتعدّل يدوي.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url));
const db = JSON.parse(readFileSync(join(DIR, "errors.json"), "utf8"));

const AREA_LABEL = {
  audio: "الصوت",
  timing: "التوقيت والمزامنة",
  layout: "التخطيط والنصوص",
  render: "الرندر والمعاينة",
  tooling: "الأدوات والأوامر",
  content: "المحتوى والطلب",
  assets: "الملفات والصور",
};

const AREA_ORDER = ["audio", "timing", "layout", "render", "tooling", "content", "assets"];
const SEV = { high: "🔴 عالي", medium: "🟠 متوسط", low: "🟡 منخفض" };

const entries = [...db.entries].sort(
  (a, b) => a.id.localeCompare(b.id),
);

const byArea = (area) => entries.filter((e) => e.area === area);

const counts = AREA_ORDER.filter((a) => byArea(a).length).map((a) => {
  const n = byArea(a).length;
  return `- **${AREA_LABEL[a]}**: ${n} ${n === 1 ? "مشكلة" : "مشاكل"}`;
});

const top = entries
  .filter((e) => e.severity === "high")
  .map((e) => `- **${e.id}** — ${e.title}`);

const detail = AREA_ORDER.filter((a) => byArea(a).length)
  .map((area) => {
    const rows = byArea(area)
      .map((e) => {
        const cmds = e.commands?.length
          ? `\n\n\`\`\`bash\n${e.commands.join("\n")}\n\`\`\``
          : "";
        return `### ${e.id} · ${e.title}
${SEV[e.severity] ?? e.severity} · \`${e.area}\` · ${e.date} · مشروع: \`${e.project}\`

**الأعراض:** ${e.symptom}

**السبب:** ${e.cause}

**الحل:** ${e.fix}${cmds}

**الوقاية:** ${e.prevention}
`;
      })
      .join("\n");

    return `## ${AREA_LABEL[area]}\n\n${rows}`;
  })
  .join("\n---\n\n");

const out = `<!-- مولَّد تلقائيًا من errors.json — متعدّلش الملف ده، عدّل errors.json وبعدها: node LESSONS/build.mjs -->

# LESSONS — أخطاء اتعملت واتصلحت (اقرأ ده قبل أي فيديو)

آخر تحديث: **${db.updated}** · عدد الدروس: **${entries.length}**

> الهدف: كل فيديو جديد يبدأ من نقطة أعلى. أي مشكلة تحصل وتتحل → تتسجل هنا فورًا،
> عشان الـ AI اللي بعديك ميعيدهاش. النظام ده هو اللي بيخلي الإنشاء أسرع كل مرة.

## أول 5 حاجات تشيّك عليها قبل أي شغل

1. \`fps\` جاي من \`timing.ts\` بس (مش رقم ثابت) — **ERR-001**.
2. مفيش أي قص للصوت — لا في \`prep-vo\` ولا في التسجيل — **ERR-002 / ERR-004**.
3. التسجيلات الجديدة بتتحط في \`public/voiceover/original/\` — **ERR-003**.
4. \`npx tsc --noEmit\` قبل أي رندر أو ستِل — **ERR-013**.
5. أي طلب «شيل/غيّر» → \`grep\` على الكلمة في \`src/\` والصوت — **ERR-014**.

## الأخطاء الخطيرة (لو تجاهلتها هتكسر الفيديو)

${top.join("\n")}

## إحصائيات

${counts.join("\n")}

---

${detail}
## إزاي تضيف درس جديد

\`\`\`bash
node LESSONS/add.mjs \\
  --title "المشكلة في سطر" \\
  --area audio \\
  --severity medium \\
  --symptom "إيه اللي بيبان" \\
  --cause "ليه بيحصل" \\
  --fix "الحل بالظبط" \\
  --prevention "إزاي نتجنبها بعد كده" \\
  --project "اسم-المشروع" \\
  --tags "fps,audio"

node LESSONS/build.mjs
\`\`\`
`;

writeFileSync(join(DIR, "index.md"), out);
console.log(`✓ index.md اتكتب — ${entries.length} درس`);
