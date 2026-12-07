#!/usr/bin/env bash
# fold.sh build | <chromium|webkit> <tag> <cells> <scheme> <motion>: the dwell fold's witness page
# (dock-linger tools/critic-r7/slim) built from the assembled head's src (trees/stack), and the
# round-8 critic's probe run on it, one guarded run, WebKit under --exclusive webkit. Never retries.
set -uo pipefail
LR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121
DL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
S=$LR/trees/stack
test -d "$S/src"
if [ "$1" = build ]; then
  set -e
  mkdir -p "$S/slim/mounts"
  cp "$DL/tools/critic-r7/slim/index.html" "$DL/tools/critic-r7/slim/main.ts" "$DL/tools/critic-r7/slim/vite.slim.config.ts" "$S/slim/"
  cp "$DL/tools/critic-r7/slim/mounts/r6.vue" "$S/slim/mounts/"
  cd "$S" && ~/.claude/guard/guarded --timeout 15 -- node node_modules/vite/bin/vite.js build --config slim/vite.slim.config.ts --logLevel warn > "$LR/readings/fold/build.log" 2>&1
  echo "build rc=$?"; exit 0
fi
E="$1"; TAG="$2"; CELLS="$3"; SC="$4"; MO="$5"
G=(~/.claude/guard/guarded --timeout 45 --)
[ "$E" = webkit ] && G=(~/.claude/guard/guarded --exclusive webkit --timeout 45 --)
echo "== $E $TAG $(date '+%H:%M:%S')"
"${G[@]}" node "$DL/tools/critic-r8/probe.mjs" "$E" "$LR/readings/fold/$E-$TAG.json" "$S#$CELLS" "$(echo "$CELLS" | tr '+' ',')" "$SC" "$MO" > "$LR/readings/fold/$E-$TAG.log" 2>&1
echo "rc=$? $(date '+%H:%M:%S')"
grep -E 'REFUSED|stopped|killed|"error"' "$LR/readings/fold/$E-$TAG.log" | head -5 || true
