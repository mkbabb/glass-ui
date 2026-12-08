#!/usr/bin/env bash
# build.sh <ref>...: the lane's witness page (tools/page, unchanged) built over each ref's
# src in the critic tree trees/k1, into trees/k1/kpage-dist-<ref>. src goes back to HEAD after.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/k1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/tools/page
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain -- src tests)" ] || { echo "src or tests dirty in $T"; exit 1; }
mkdir -p "$T/cpage/mounts"
cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$T/cpage/"
cp "$P/mounts/cells.vue" "$T/cpage/mounts/cells.vue"
restore() { git -C "$T" checkout -q HEAD -- src; git -C "$T" clean -fdq -- src; }
trap restore EXIT
for ref in "$@"; do
  restore
  git -C "$T" checkout -q "$ref" -- src
  (cd "$T" && PAGE_OUT="kpage-dist-$ref" ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config cpage/vite.page.config.ts --logLevel warn)
  git -C "$T" reset -q -- src
  echo "built kpage-dist-$ref over $ref ($(git -C "$T" rev-parse --short "$ref"))"
done
