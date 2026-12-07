#!/usr/bin/env bash
# build-page.sh: copies the critic page into trees/c1/cpage and builds it over the stack's
# src (cpage-dist-stack) and the cure's (cpage-dist), putting src back to `cure` after.
set -euo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/c1
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/tools/critic-r1/page
[ -d "$C" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
rm -rf "$C/cpage"; cp -R "$P" "$C/cpage"
restore() { git -C "$C" checkout -q cure -- src; git -C "$C" clean -fdq -- src; }
trap restore EXIT
for TAG in stack cure; do
  git -C "$C" checkout -q cure -- src; git -C "$C" clean -fdq -- src
  if [ "$TAG" = stack ]; then git -C "$C" rm -rq --cached src >/dev/null; git -C "$C" checkout -q stack -- src; fi
  OUT=cpage-dist; [ "$TAG" = stack ] && OUT=cpage-dist-stack
  cd "$C" && PAGE_OUT=$OUT ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config cpage/vite.page.config.ts --logLevel warn
  echo "built $OUT over $TAG"
done
git -C "$C" reset -q
