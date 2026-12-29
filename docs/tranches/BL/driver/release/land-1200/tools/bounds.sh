#!/bin/bash
# bounds.sh: each landed lane's payload rows and the demo's eager graph, one build a commit in trees/v. Writes readings/bounds/<lane>.txt.
source "$(dirname "$0")/env.sh"; V=$L/trees/v; mkdir -p "$L/readings/bounds"
[ -d "$V" ] || { git clone -q --shared "$T" "$V"; ln -s "$(readlink "$T/node_modules")" "$V/node_modules"; }
while read -r n c; do [ -s "$L/readings/bounds/$n.txt" ] && continue
  git -C "$V" checkout -q --detach "$c"; cd "$V"
  "$GD" --light --timeout 20 -- npx vite build > "$L/readings/bounds/$n.build.log" 2>&1 </dev/null || true
  "$GD" --light --timeout 10 -- node scripts/payload.mjs > "$L/readings/bounds/$n.txt" 2>&1 </dev/null || true
  "$GD" --light --timeout 20 -- npx vite build --config demo/vite.demo-dist.config.ts >> "$L/readings/bounds/$n.build.log" 2>&1 </dev/null || true
  "$GD" --light --timeout 10 -- npx vitest run --maxWorkers=2 tests/gates/boot-graph.test.ts > "$L/readings/bounds/$n.boot.txt" 2>&1 </dev/null || true
  echo "$n done"; done <<'X'
r1150 r1150
paths 5a0f0466
names da3f78c4
scroll 97db4774
corners b60202ff
overlay 58a7b6e8
X
