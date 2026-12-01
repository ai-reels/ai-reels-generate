#!/usr/bin/env bash
# Builds one ZIP per skill in dist/, for uploading in claude.ai (Settings → Capabilities → Skills)
# on plans without plugins. Each ZIP holds the skill folder at its root.
# Usage: scripts/build-skill-zips.sh
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
dist="$root/dist"
rm -rf "$dist" && mkdir -p "$dist"

for dir in "$root"/plugins/ai-reels-generate/skills/*/; do
  name="$(basename "$dir")"
  (cd "$root/plugins/ai-reels-generate/skills" && zip -qr "$dist/$name.zip" "$name" -x '*.DS_Store')
  echo "dist/$name.zip"
done
