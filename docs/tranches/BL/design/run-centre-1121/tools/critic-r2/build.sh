#!/usr/bin/env bash
# build.sh <ref>...: the round-2 critic's witness page (tools/critic-r2/page: the lane's page
# with the shadow-root and plain-run switches) built over each ref's src in the critic tree
# trees/k2, into trees/k2/kpage-dist-<ref>. src goes back to the branch head after.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/k2
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/tools/critic-r2/page
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain -- src tests)" ] || { echo "src or tests dirty in $T"; exit 1; }
mkdir -p "$T/kpage/mounts"
cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$T/kpage/"
cp "$P/mounts/cells.vue" "$T/kpage/mounts/cells.vue"
restore() { git -C "$T" checkout -q HEAD -- src; git -C "$T" clean -fdq -- src; git -C "$T" reset -q -- src; }
trap restore EXIT
for ref in "$@"; do
  restore
  git -C "$T" checkout -q "$ref" -- src
  (cd "$T" && PAGE_OUT="kpage-dist-$ref" ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config kpage/vite.page.config.ts --logLevel warn)
  echo "built kpage-dist-$ref over $ref ($(git -C "$T" rev-parse --short "$ref"))"
done
