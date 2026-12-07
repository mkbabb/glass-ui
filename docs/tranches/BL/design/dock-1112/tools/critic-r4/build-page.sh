#!/usr/bin/env bash
# build-page.sh (critic round 4): copies this round's page over trees/c1/cpage2 and builds
# it over c4-h1121's src (into cpage2-dist-stack3, RED, release/11.2.1's head) and
# c4-cure's (into cpage-dist, GREEN). Reuses rounds 1 to 3's directories (vite empties each
# first), so no tree is added. src goes back to c4-cure after.
set -euo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/c1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/tools/critic-r4/page
[ -d "$C" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
[ "$(git -C "$C" rev-parse HEAD)" = "$(git -C "$C" rev-parse c4-cure)" ]
mkdir -p "$C/cpage2/mounts"
cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$C/cpage2/"
cp "$P/mounts/cells.vue" "$C/cpage2/mounts/cells.vue"
restore() { git -C "$C" checkout -q c4-cure -- src; git -C "$C" clean -fdq -- src; git -C "$C" reset -q; }
trap restore EXIT
build() { local tag="$1" out="$2"
  git -C "$C" checkout -q c4-cure -- src; git -C "$C" clean -fdq -- src
  if [ "$tag" != c4-cure ]; then git -C "$C" rm -rq --cached src >/dev/null; git -C "$C" checkout -q "$tag" -- src; git -C "$C" clean -fdq -- src 2>/dev/null || true; fi
  ( cd "$C" && PAGE_OUT="$out" ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config cpage2/vite.page.config.ts --logLevel error ) 2>&1 | grep -v -e WARNING -e 'a:b referenced' -e '^$' || true
  echo "built $out over $tag"
}
build c4-h1121 cpage2-dist-stack3
build c4-cure cpage-dist
