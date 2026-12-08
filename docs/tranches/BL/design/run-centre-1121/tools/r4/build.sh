#!/usr/bin/env bash
# build.sh <ref>...: the round-3 critic's witness page (tools/critic-r3/page: the shadow-root,
# observe and missing-clock switches) built over each ref's src in the lane tree trees/c1, into
# trees/c1/c4page-dist-<ref>. src goes back to the branch head after (the script refuses a dirty
# src). Each build is a guarded light run (about 7 s).
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/c1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/tools/critic-r3/page
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain -- src tests)" ] || { echo "src or tests dirty in $T"; exit 1; }
mkdir -p "$T/c4page/mounts"
cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$T/c4page/"
cp "$P/mounts/cells.vue" "$T/c4page/mounts/cells.vue"
restore() { git -C "$T" checkout -q HEAD -- src; git -C "$T" clean -fdq -- src; git -C "$T" reset -q; }
trap restore EXIT
for ref in "$@"; do
  restore
  git -C "$T" rm -rq --cached src >/dev/null; git -C "$T" checkout -q "$ref" -- src; git -C "$T" clean -fdq -- src
  (cd "$T" && PAGE_OUT="c4page-dist-$ref" ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config c4page/vite.page.config.ts --logLevel warn)
  echo "built c4page-dist-$ref over $ref ($(git -C "$T" rev-parse --short "$ref"))"
done
