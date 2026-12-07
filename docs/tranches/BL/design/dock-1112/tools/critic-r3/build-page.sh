#!/usr/bin/env bash
# build-page.sh (critic round 3): copies this round's page over trees/c1/cpage2 and builds
# it over stack3's src (cpage2-dist-stack3, RED), cure2's (cpage2-dist-cure2, round 2's
# cure) and cure3's (cpage-dist, round 3's cure, GREEN). Reuses round 1 and 2's
# directories, so no tree is added. src goes back to cure3 after.
set -euo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/c1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/tools/critic-r3/page
[ -d "$C" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
mkdir -p "$C/cpage2/mounts"
cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$C/cpage2/"
cp "$P/mounts/cells.vue" "$C/cpage2/mounts/cells.vue"
restore() { git -C "$C" checkout -q cure3 -- src; git -C "$C" clean -fdq -- src; git -C "$C" reset -q; }
trap restore EXIT
build() { local tag="$1" out="$2"
  git -C "$C" checkout -q cure3 -- src; git -C "$C" clean -fdq -- src
  if [ "$tag" != cure3 ]; then git -C "$C" rm -rq --cached src >/dev/null; git -C "$C" checkout -q "$tag" -- src; git -C "$C" clean -fdq -- src 2>/dev/null || true; fi
  cd "$C" && PAGE_OUT="$out" ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config cpage2/vite.page.config.ts --logLevel warn
  echo "built $out over $tag"
}
build stack3 cpage2-dist-stack3
build cure2 cpage2-dist-cure2
build cure3 cpage-dist
