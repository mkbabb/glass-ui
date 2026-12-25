#!/usr/bin/env bash
# mix15m.sh: MEASURE-15 part M (m14/mix14.sh with m15m/plant15mm.py and its logs in logs/m15m). mix14.sh <plant>: MEASURE-14 part H.4 (RU-395 as amended M13-12): the mix-crash lane's real-dock reader (m13m/mixcells13m.mjs,
# the lane's 66 cells) in WebKit 2311 on the tip with <plant> applied (ru395-out: the static partner's three places as
# v11.3.1 has them), built into the tree's dist-mix13 (one reused directory, its build's; nothing removed), the plant
# reverted and the tree checked after the build. The tip's and v11.3.1's 2311 readings are MEASURE-13's, banked
# (logs/m13m/mix/cells.{tip,v1131}.webkit.txt). Run inside a guarded --exclusive webkit run. Logs: logs/m15m/mix/.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m15m/mix"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.s13-tree; PL="$1"
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/mix-crash-1131; mkdir -p "$L"
mkdir -p "$T/tests-visual/mix-crash"; cp "$D/tools/harness/mix-harness.html" "$D/tools/harness/mix-harness.ts" "$T/tests-visual/mix-crash/"; cp "$D/tools/vite.mix.config.ts" "$T/mix.config.ts"
python3 -I "$H/m15m/plant15mm.py" "$T" "$PL" apply > "$L/build.$PL.log" 2>&1 || exit 2
(cd "$T" && MIX_OUT=dist-mix13 node node_modules/vite/bin/vite.js build --config mix.config.ts --logLevel warn) >> "$L/build.$PL.log" 2>&1; brc=$?
python3 -I "$H/m15m/plant15mm.py" "$T" "$PL" revert >> "$L/build.$PL.log" 2>&1
CLEAN_REF="$(cat "$T/.s13-ref")" python3 -I "$H/pm/clean.py" "$T" >> "$L/build.$PL.log" 2>&1 || { echo "TREE NOT CLEAN"; exit 3; }
[ $brc = 0 ] || { echo "NOT READ: the mix build of $PL failed rc=$brc"; exit 0; }
echo '<!doctype html><title>mix build</title>' > "$T/dist-mix13/index.html"; echo "BUILT $PL $(date +%s)" > "$T/dist-mix13/plant14.txt"
cd "$T" && (MIX_OUT=dist-mix13 exec node node_modules/vite/bin/vite.js preview --config mix.config.ts --host 127.0.0.1 --port 5644 --strictPort) > /dev/null 2>&1 &
SP=$!; trap "kill $SP 2>/dev/null" EXIT
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 http://127.0.0.1:5644/tests-visual/mix-crash/mix-harness.html && break; sleep 0.5; done
cd "$H" && node m13m/mixcells13m.mjs webkit "$PL" 5644 "$L/cells.$PL.webkit.json" > "$L/cells.$PL.webkit.txt" 2>&1
echo "$PL 2311: $(grep -c '^CRASH' "$L/cells.$PL.webkit.txt") crash, $(grep -c '^alive' "$L/cells.$PL.webkit.txt") alive"
