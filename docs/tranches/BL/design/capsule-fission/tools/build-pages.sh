#!/usr/bin/env bash
# build-pages.sh [tag...]: copies tools/page over trees/c1/cpage and builds it over each
# tag's src (default: base, the RED rc.5, and cure, GREEN) into trees/c1/cpage-dist-<tag>.
# src goes back to the tag `cure` after.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/c1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/tools/page
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
mkdir -p "$T/cpage/mounts"
cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$T/cpage/"
cp "$P/mounts/cells.vue" "$T/cpage/mounts/cells.vue"
restore() { git -C "$T" checkout -q cure -- src; git -C "$T" clean -fdq -- src; git -C "$T" reset -q; }
trap restore EXIT
TAGS=("$@"); [ ${#TAGS[@]} -gt 0 ] || TAGS=(base cure)
for tag in "${TAGS[@]}"; do
  git -C "$T" checkout -q cure -- src; git -C "$T" clean -fdq -- src
  if [ "$tag" != cure ]; then git -C "$T" rm -rq --cached src >/dev/null; git -C "$T" checkout -q "$tag" -- src; git -C "$T" clean -fdq -- src; fi
  (cd "$T" && PAGE_OUT="cpage-dist-$tag" ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config cpage/vite.page.config.ts --logLevel warn)
  echo "built cpage-dist-$tag over $tag"
done
