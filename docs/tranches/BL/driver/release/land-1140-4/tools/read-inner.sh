#!/usr/bin/env bash
# The 11.4.0 landing, part 4. read-inner.sh <label> <tree> <cache> <engine> <projects> <grep>
# [probe]: the item witnesses for one engine, run inside one guarded call (read.sh): the exits
# cells the grep names, one Playwright process for the projects named (a comma list),
# --workers=1, through the tree's untracked private-cache wrappers on a free port with its
# own server; then, with `probe`, the plate probe (plate-probe.mjs) on the same tree. Logs and
# reports in readings/<label>-*.
set -euo pipefail
label=$1 tree=$2 cache=$3 engine=$4 projects=$5 grep=$6 probe=${7:-}
L4=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4
R=$L4/readings
test "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree"
test -f "$tree/.rel-vite.config.ts" && test -f "$tree/tests-visual/.rel-exits.config.ts"
mkdir -p "$cache"
IFS=, read -r -a ps <<< "$projects"
pflags=(); for p in "${ps[@]}"; do pflags+=("--project=$p"); done
port=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
echo "$(date '+%H:%M:%S') cells $label $engine at $(git -C "$tree" rev-parse --short HEAD 2>/dev/null || echo archive) src-diff=$(git -C "$tree" diff --stat -- src 2>/dev/null | tail -1)" >> "$R/reads.log"
cd "$tree/tests-visual"
if env "GLASS_REL_VITE_CACHE=$cache" GLASS_UI_DEMO_OWN=1 "GLASS_UI_DEMO_PORT=$port" "GLASS_UI_DEMO_URL=http://localhost:$port" "PI_REPORT=$R/$label-$engine-cells.json" npx playwright test -c .rel-exits.config.ts "${pflags[@]}" --workers=1 -g "$grep" > "$R/$label-$engine-cells.log" 2>&1; then rc=0; else rc=$?; fi
tally=$(grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped|did not run|interrupted)' "$R/$label-$engine-cells.log" | tr -s ' ' | tr '\n' ';' || true)
echo "$(date '+%H:%M:%S') cells $label $engine rc=$rc $tally" >> "$R/reads.log"
if [ -n "$probe" ]; then
    if node "$L4/tools/plate-probe.mjs" "$tree" "$engine" "$R/$label-$engine-probe.json" "$cache" > "$R/$label-$engine-probe.log" 2>&1; then prc=0; else prc=$?; fi
    echo "$(date '+%H:%M:%S') probe $label $engine rc=$prc" >> "$R/reads.log"
fi
