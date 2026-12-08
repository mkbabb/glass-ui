#!/usr/bin/env bash
# v1121.sh: the cure's checks on the v11.2.1 stack, one guarded run at a time:
#   the library build, the demo build, the full vitest suite and the typecheck on `cure`;
#   the demo moved to tools/out/demo-v1121-cure and its eager graph read against the
#   stack's (demo-v1121-stack); the marks harness built on the cure (marks-v1121-cure).
# Each step's exit lands in readings/r2/v1121/log.txt.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
O=$D/readings/r2/v1121
G=~/.claude/guard/guarded
mkdir -p "$O"
log() { echo "$(date '+%H:%M:%S') $*" >> "$O/log.txt"; }
CURE=$D/tools/out/demo-v1121-cure
[ -e "$CURE" ] && { echo "exists: $CURE"; exit 1; }
[ -e "$T/dist-demo" ] && { echo "a dist-demo is in the tree"; exit 1; }
git -C "$T" checkout -q -f cure
log "cure $(git -C "$T" rev-parse --short HEAD)"
cd "$T" || exit 1
"$G" --timeout 20 -- npx vite build > "$O/lib-build.txt" 2>&1; log "lib build exit $?"
"$G" --timeout 20 -- npx vite build --config demo/vite.demo-dist.config.ts > "$O/demo-build.txt" 2>&1; log "demo build exit $?"
"$G" --timeout 45 -- npx vitest run --maxWorkers=2 > "$O/vitest.txt" 2>&1; log "vitest exit $?"
"$G" --light --timeout 15 -- npm run typecheck > "$O/typecheck.txt" 2>&1; log "typecheck exit $?"
mv "$T/dist-demo" "$CURE" && log "demo moved"
node "$D/tools/eager.mjs" "$D/tools/out/demo-v1121-stack" "$CURE" > "$O/eager-stack-cure.txt" 2>&1; log "eager exit $?"
"$G" --timeout 20 -- bash "$D/tools/marks/build.sh" cure a marks-v1121-cure > "$O/marks-build-cure.txt" 2>&1; log "marks build exit $?"
git -C "$T" checkout -q -f cure
log done
