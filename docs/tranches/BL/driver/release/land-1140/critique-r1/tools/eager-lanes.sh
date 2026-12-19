#!/usr/bin/env bash
# eager-lanes.sh: the demo built at each lane's head on the landing's tree and its eager graph
# measured (tools/eager.mjs), to readings/eager-lanes.jsonl. The base and the rows build with
# the main checkout's packages (the base lock's keyframes.js 6.0.0 and value.js 4.0.0); BM-3 on
# with tools/aliases.mts (6.6.1 and 4.3.0, the lock's from BM-3). Each build is deleted once
# measured. The tree is left on `land`. Run under the guard.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/c-head; O=$L/critique-r1/readings/eager-lanes.jsonl; : > "$O"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 2
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
trap 'git -C "$T" checkout -q land' EXIT
for pair in base:plain rows-fix:plain bm3-cure:alias bm3-fix:alias bm13:alias bm5-cure:alias bm5-tc:alias bm6-cure:alias land:alias; do
  ref=${pair%%:*}; how=${pair#*:}
  git -C "$T" checkout -q "$ref" || exit 2
  cfg=demo/vite.demo-dist.config.ts; [ "$how" = alias ] && cfg=$L/critique-r1/tools/vite.demo.land.config.mts
  (cd "$T" && node node_modules/vite/bin/vite.js build --config "$cfg" --logLevel error > /dev/null 2>&1) || { echo "{\"label\":\"$ref\",\"error\":\"build failed\"}" >> "$O"; continue; }
  node "$L/critique-r1/tools/eager.mjs" "$T/dist-demo" "$ref" >> "$O"
  rm -r "$T/dist-demo"
done
