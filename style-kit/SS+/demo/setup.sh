#!/usr/bin/env bash
# SS+ Demo — يجهّز المشروع للمعاينة في Remotion Studio (من غير npm install).
set -euo pipefail

DEMO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STYLE_DIR="$(cd "$DEMO_DIR/.." && pwd)"          # SS+/
ROOT_DIR="$(cd "$STYLE_DIR/.." && pwd)"          # النمط الخاص بي هنا/
ASSETS="$ROOT_DIR/assets"

mkdir -p "$DEMO_DIR/public" "$DEMO_DIR/src/ssplus" "$DEMO_DIR/src/style"

# 1) الأصول المحلية
cp -r "$ASSETS/fonts" "$DEMO_DIR/public/"
cp -r "$ASSETS/music" "$DEMO_DIR/public/"
cp -r "$ASSETS/sfx"   "$DEMO_DIR/public/"
cp "$ASSETS/logo.png" "$DEMO_DIR/public/logo.png"

# 2) كود SS+
cp "$STYLE_DIR/tokens.ts" "$STYLE_DIR/kit.tsx" "$STYLE_DIR/kit.world.tsx" "$STYLE_DIR/ssaudio.tsx" "$DEMO_DIR/src/ssplus/"

# 3) ملفات الخطوط
cp "$DEMO_DIR/style/fonts.ts" "$DEMO_DIR/style/fonts.data.ts" "$DEMO_DIR/src/style/"

echo "✅ SS+ demo جاهز. بعدها: npm install && npm run dev"
