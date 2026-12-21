#!/usr/bin/env bash
# demo-gate.sh: the demo rebuilt fresh from trees/t at its head (the land demo config), its
# eager graph measured (readings/r2/eager-head.jsonl), and gate:boot-graph read on it.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2
T=$L/trees/t; G=/Users/mkbabb/.claude/guard/guarded
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
cd "$T"
[ -e dist-demo ] && rm -r dist-demo
$G --timeout 20 -- node node_modules/vite/bin/vite.js build --config "$L/tools/vite.demo.land.config.mts" --logLevel error > "$L/readings/r2/demo-build.txt" 2>&1
node "$L/tools/eager.mjs" "$T/dist-demo" head > "$L/readings/r2/eager-head.jsonl"
$G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --config "$L/tools/vitest.land.config.mts" --maxWorkers=2 tests/gates/boot-graph.test.ts > "$L/readings/r2/boot-graph-gate.txt" 2>&1 || true
cut -c1-110 "$L/readings/r2/eager-head.jsonl"
grep -E "Tests |FAIL" "$L/readings/r2/boot-graph-gate.txt"
