#!/usr/bin/env bash
# build.sh <ref> <cand ctl|a> <name>: builds the marks harness at <ref> into tools/out/<name>,
# with the SSR markup the no-script cells read in <name>/ab/static.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
REF=$1; CAND=$2; NAME=$3
[ -e "$D/tools/out/$NAME" ] && { echo "exists: $NAME"; exit 1; }
git -C "$T" checkout -q -f "$REF"
cp "$D/tools/marks/adapter-$CAND.ts" "$T/ab/adapter.ts"
FOLD=0; [ "$CAND" = a ] && FOLD=1
MARKS_TREE=$T MARKS_OUT=$D/tools/out/$NAME MARKS_FOLD=$FOLD \
  /Users/mkbabb/Programming/glass-ui/node_modules/.bin/vite build --config "$D/tools/marks/vite.marks.config.ts"
mkdir -p "$D/tools/out/$NAME/ab/static"
(cd "$T" && mkdir -p ab/static && node ab/ssr.mjs) || echo "ssr threw (the no-script cell emulates the markup)"
for f in "$T"/ab/static/ssr-*.html; do [ -e "$f" ] && cp "$f" "$D/tools/out/$NAME/ab/static/"; done
echo "built $NAME at $(git -C "$T" rev-parse --short HEAD)"
