#!/usr/bin/env bash
# build-page.sh: copies the round-2 critic page into trees/c1/cpage2 and builds it over
# stack3's src (cpage2-dist-stack3) and cure2's (cpage2-dist-cure2), src back to cure2 after.
set -euo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/c1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/tools/critic-r2/page
[ -d "$C" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
rm -rf "$C/cpage2"; cp -R "$P" "$C/cpage2"
restore() { git -C "$C" checkout -q cure2 -- src; git -C "$C" clean -fdq -- src; git -C "$C" reset -q; }
trap restore EXIT
for TAG in stack3 cure2; do
  git -C "$C" checkout -q cure2 -- src; git -C "$C" clean -fdq -- src
  if [ "$TAG" != cure2 ]; then git -C "$C" rm -rq --cached src >/dev/null; git -C "$C" checkout -q "$TAG" -- src; fi
  cd "$C" && PAGE_OUT="cpage2-dist-$TAG" ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config cpage2/vite.page.config.ts --logLevel warn
  echo "built cpage2-dist-$TAG over $TAG"
done
