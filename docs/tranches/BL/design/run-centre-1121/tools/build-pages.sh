#!/usr/bin/env bash
# build-pages.sh <tag>...: copies tools/page over trees/c1/cpage and builds it over each
# tag's src into trees/c1/cpage-dist-<tag>. src goes back to the branch head after (the
# script refuses a dirty src). LIGHT=1 runs each build as a guarded light run (a page build is
# about as long as a typecheck).
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/trees/c1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/tools/page
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain -- src tests)" ] || { echo "src or tests dirty in $T"; exit 1; }
mkdir -p "$T/cpage/mounts"
cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$T/cpage/"
cp "$P/mounts/cells.vue" "$T/cpage/mounts/cells.vue"
restore() { git -C "$T" checkout -q HEAD -- src; git -C "$T" clean -fdq -- src; git -C "$T" reset -q; }
trap restore EXIT
for tag in "$@"; do
  restore
  git -C "$T" rm -rq --cached src >/dev/null; git -C "$T" checkout -q "$tag" -- src; git -C "$T" clean -fdq -- src
  (cd "$T" && PAGE_OUT="cpage-dist-$tag" ~/.claude/guard/guarded ${LIGHT:+--light} --timeout 10 -- node node_modules/vite/bin/vite.js build --config cpage/vite.page.config.ts --logLevel warn)
  echo "built cpage-dist-$tag over $tag ($(git -C "$T" rev-parse --short "$tag"))"
done
