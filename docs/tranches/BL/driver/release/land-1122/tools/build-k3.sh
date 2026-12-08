#!/usr/bin/env bash
# build-k3.sh <tag>...: the centring lane's critic page (design/run-centre-1121/tools/critic-r3/page)
# built over each tag's src in the scratch tree trees/t (tags made by build.sh), into
# trees/t/k3page-dist-<tag>, for critic3-land.mjs and critic4-land.mjs. The tree is left on the last tag.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122
T=$L/trees/t
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121/tools/critic-r3/page
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tracked files dirty in $T"; exit 1; }
mkdir -p "$T/k3page/mounts"
cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$T/k3page/"
cp "$P/mounts/cells.vue" "$T/k3page/mounts/cells.vue"
for tag in "$@"; do
  git -C "$T" checkout -q --detach "$tag"
  (cd "$T" && PAGE_OUT="k3page-dist-$tag" ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config k3page/vite.page.config.ts --logLevel warn)
  echo "built k3page-dist-$tag over src $(git -C "$T" rev-parse --short HEAD:src)"
done
