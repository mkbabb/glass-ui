#!/usr/bin/env bash
# build.sh <ref>...: the lane's round-3 witness page (tools/critic-r3/page, a copy of tools/r3/page:
# the shadow-root, plain-run, word-tab and missing-clock switches) built over each ref's src in the
# round-3 critic's tree, trees/k2 (reused), into trees/k2/k3page-dist-<ref>. src goes back to the
# branch head after.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/k2
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/tools/critic-r3/page
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain -- src tests)" ] || { echo "src or tests dirty in $T"; exit 1; }
mkdir -p "$T/k3page/mounts"
cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$T/k3page/"
cp "$P/mounts/cells.vue" "$T/k3page/mounts/cells.vue"
restore() { git -C "$T" checkout -q HEAD -- src; git -C "$T" clean -fdq -- src; git -C "$T" reset -q -- src; }
trap restore EXIT
for ref in "$@"; do
  restore
  git -C "$T" checkout -q "$ref" -- src
  (cd "$T" && PAGE_OUT="k3page-dist-$ref" ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config k3page/vite.page.config.ts --logLevel warn)
  echo "built k3page-dist-$ref over $ref ($(git -C "$T" rev-parse --short "$ref"))"
done
