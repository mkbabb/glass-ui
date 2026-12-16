#!/usr/bin/env bash
# pack-browser.sh: in the tree as it stands (the row applied), the library build, the packed
# bytes from a scripts-free dry-run pack (the ratchet's measure: v11.3.0's reads 3350697), and
# the browser suite (`vitest.browser.config.ts`, Chromium), two workers. Run INSIDE a guarded run.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131
T=$D/trees/t
L=$D/logs
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 1; }
cd "$T" || exit 1
echo "$(date '+%F %T') pack-browser start" >> "$L/runs.log"
node node_modules/vite/bin/vite.js build --logLevel warn > "$L/pack.row.build.txt" 2>&1; echo "build rc=$?" >> "$L/pack.row.build.txt"
npm pack --dry-run --json --ignore-scripts 2>/dev/null > "$L/pack.row.json"
bytes=$(python3 -c "import json; print(json.load(open('$L/pack.row.json'))[0]['unpackedSize'])")
node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=2 > "$L/browser.row.txt" 2>&1; echo "vitest rc=$?" >> "$L/browser.row.txt"
echo "$(date '+%F %T') pack-browser done: packed $bytes B, browser $(grep -E '^\s+Tests ' "$L/browser.row.txt" | tr -s ' ')" >> "$L/runs.log"
