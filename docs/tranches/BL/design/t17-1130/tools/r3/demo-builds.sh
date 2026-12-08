#!/usr/bin/env bash
# demo-builds.sh <ref:name> ...: builds the demo at each ref in trees/r1, one guarded run at a
# time, and moves dist-demo to tools/out/<name>. Logs to readings/r3/log.txt.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
T=$D/trees/r1
O=$D/readings/r3
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
mkdir -p "$O"
log() { echo "$(date '+%Y-%m-%d %H:%M:%S') $*" | tee -a "$O/log.txt"; }
for spec in "$@"; do
  ref=${spec%%:*}; name=${spec#*:}
  [ -e "$D/tools/out/$name" ] && { log "exists: $name"; continue; }
  [ -e "$T/dist-demo" ] && { log "a dist-demo is in the tree"; exit 1; }
  git -C "$T" checkout -q -f "$ref" || exit 1
  log "demo build $name at $(git -C "$T" rev-parse --short HEAD)"
  ( cd "$T" && ~/.claude/guard/guarded --timeout 20 -- npx vite build --config demo/vite.demo-dist.config.ts ) > "$O/demo-build-$name.txt" 2>&1
  rc=$?; log "demo build $name exit $rc"
  [ $rc = 0 ] && mv "$T/dist-demo" "$D/tools/out/$name"
done
