#!/usr/bin/env bash
# setup.sh — ينشئ مشروع Remotion جديد جاهز من الستارتر ده.
#
#   bash remotion/starter/setup.sh "/path/to/new-video"
#
# بيعمل: سكافولدنج + نظام النمط + خطوط + مؤثرات + موسيقى + لوجو + سكريبتات الصوت.
# بعده بس: حطّ ملفات التعليق الصوتي في public/voiceover ثم npm run sync

set -euo pipefail

TARGET="${1:-}"
if [[ -z "$TARGET" ]]; then
  echo "الاستخدام: bash setup.sh /path/to/new-video"
  exit 1
fi

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STYLE="$(cd "$HERE/../.." && pwd)"

mkdir -p "$TARGET"/{src/{style,components,scenes},public/{fonts,sfx,music,voiceover},scripts}

# 1) السكافولدنج
cp "$HERE"/{package.json,tsconfig.json,remotion.config.ts,eslint.config.mjs,.prettierrc} "$TARGET"/
cp "$HERE/index.ts" "$TARGET/src/index.ts"
cp "$HERE/timing.template.ts" "$TARGET/src/timing.ts"

# 2) نظام النمط (ألوان + حركة + خطوط + كومبوننتس الـ style)
cp "$STYLE/remotion/theme.ts" "$STYLE/remotion/motion.ts" "$TARGET/src/style/"
cp "$HERE/fonts.ts" "$HERE/fonts.data.ts" "$TARGET/src/style/"
cp -r "$STYLE/remotion/components" "$TARGET/src/style/components"

# 3) الأصول
cp "$STYLE"/assets/fonts/* "$TARGET/public/fonts/"
cp "$STYLE"/assets/sfx/*.wav "$TARGET/public/sfx/"
cp "$STYLE"/assets/music/*.mp3 "$TARGET/public/music/"
cp "$STYLE"/assets/brand/logo.png "$TARGET/public/logo.png"

# 4) سكريبتات الصوت
cp "$STYLE"/remotion/scripts/*.mjs "$TARGET/scripts/"

# 5) الكومبوننتس الجاهزة (Backdrop · Fade · Wordmark · LogoMark · DrawLine · CheckMark)
cp "$STYLE"/remotion/blocks/ui.tsx "$TARGET/src/components/ui.tsx"

cd "$TARGET"
npm install --no-audit --no-fund

echo
echo "✅ المشروع جاهز: $TARGET"
echo "   1) حطّ ملفات الصوت في public/voiceover/"
echo "   2) شغّل:  npm run sync     (تطبيع الصوت + توليد src/timing.ts)"
echo "   3) شغّل:  npm run dev      (Remotion Studio)"
