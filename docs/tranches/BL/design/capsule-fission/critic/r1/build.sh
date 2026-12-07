#!/usr/bin/env bash
# build.sh [tag...]: the critic's page (critic/r1/page) built over each tag's src in
# trees/k1 (default: base, r1) into trees/k1/cpage-dist-<tag>. src goes back to r1 after.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/k1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/critic/r1/page
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
mkdir -p "$T/cpage/mounts"
cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$T/cpage/"
cp "$P/mounts/cells.vue" "$T/cpage/mounts/cells.vue"
restore() { git -C "$T" checkout -q r1 -- src; git -C "$T" clean -fdq -- src; git -C "$T" reset -q; }
trap restore EXIT
TAGS=("$@"); [ ${#TAGS[@]} -gt 0 ] || TAGS=(base r1)
for tag in "${TAGS[@]}"; do
  git -C "$T" checkout -q r1 -- src; git -C "$T" clean -fdq -- src
  if [ "$tag" != r1 ]; then git -C "$T" rm -rq --cached src >/dev/null; git -C "$T" checkout -q "$tag" -- src; git -C "$T" clean -fdq -- src; fi
  (cd "$T" && PAGE_OUT="${PREFIX:-cpage-dist}-$tag" ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config cpage/vite.page.config.ts --logLevel warn)
  echo "built ${PREFIX:-cpage-dist}-$tag over $tag"
done
