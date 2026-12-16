#!/usr/bin/env node
/**
 * add.mjs — يضيف درس جديد (مشكلة + حل) لقاعدة المعرفة
 *
 *   node LESSONS/add.mjs \
 *     --title "الصوت بيتقطع" --area audio --severity high \
 *     --symptom "..." --cause "..." --fix "..." --prevention "..." \
 *     --project "my-video" --tags "fps,audio" \
 *     --commands "npx tsc --noEmit||npm run vo:all"
 *
 * بعد الإضافة بيبني index.md أوتوماتيك.
 */

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url));
const DB = join(DIR, "errors.json");

const argv = process.argv.slice(2);
const args = {};
for (let i = 0; i < argv.length; i += 1) {
  const key = argv[i];
  if (!key.startsWith("--")) continue;
  const name = key.slice(2);
  const value = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : "";
  args[name] = value;
  if (value) i += 1;
}

const REQUIRED = ["title", "area", "symptom", "cause", "fix"];
const missing = REQUIRED.filter((k) => !args[k]);
if (missing.length) {
  console.error(`✗ ناقص: ${missing.map((m) => `--${m}`).join(" , ")}`);
  console.error("  مثال: node LESSONS/add.mjs --title \"...\" --area audio --symptom \"...\" --cause \"...\" --fix \"...\"");
  process.exit(1);
}

const db = JSON.parse(readFileSync(DB, "utf8"));
const nextId =
  db.entries.reduce((max, e) => {
    const n = Number(String(e.id).replace(/\D/g, ""));
    return Number.isFinite(n) ? Math.max(max, n) : max;
  }, 0) + 1;

const entry = {
  id: `ERR-${String(nextId).padStart(3, "0")}`,
  date: new Date().toISOString().slice(0, 10),
  project: args.project || "غير محدد",
  area: args.area,
  severity: args.severity || "medium",
  title: args.title,
  symptom: args.symptom,
  cause: args.cause,
  fix: args.fix,
  commands: args.commands ? args.commands.split("||").map((c) => c.trim()).filter(Boolean) : [],
  prevention: args.prevention || "—",
  tags: args.tags ? args.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
};

db.entries.push(entry);
db.updated = entry.date;
writeFileSync(DB, `${JSON.stringify(db, null, 2)}\n`);

console.log(`✓ ${entry.id} اتضاف — ${entry.title}`);
execFileSync(process.execPath, [join(DIR, "build.mjs")], { stdio: "inherit" });
