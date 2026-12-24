#!/usr/bin/env bash
# rbuild15.sh <tree> <rpage|gpage> <out> [plant]: H.3. Lays m15/rpage (or m14/gpage, gregg's figure dock) beside the tree's
# own pages as <tree>/<page>15 and builds it over the tree's src into <tree>/<out> (vite empties it), one quick guarded run.
# With a plant, m14m/plant14m.py's exact replacements (or PLANTPY's) are applied before and reverted after, also on exit.
# src is then checked equal to the tree's own ref. The stamp names the plant. Log: logs/m15/build.log.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; T="$1"; PG="$2"; OUT="$3"; PL="${4:-}"; L="$H/../logs/m15"; log="$L/build.log"; mkdir -p "$L"
PP="${PLANTPY:-$H/m14m/plant14m.py}"; REF="$(cat "$T/.s13-ref" 2>/dev/null || cat "$T/.ref")"
S="$H/m15/$PG"; [ -d "$S" ] || S="$H/m14/$PG"; D="$T/${PG}15"; mkdir -p "$D/mounts"; cp "$S/index.html" "$S/main.ts" "$S/vite.page.config.ts" "$D/"; cp "$S/mounts/"* "$D/mounts/"
echo "== $(date '+%F %T') $PG -> $T/$OUT ${PL:+plant $PL} on $REF" >> "$log"
revert() { [ -n "$PL" ] && python3 -I "$PP" "$T" "$PL" revert >> "$log" 2>&1; return 0; }
if [ -n "$PL" ]; then python3 -I "$PP" "$T" "$PL" apply >> "$log" 2>&1 || { echo "apply failed: $PL" | tee -a "$log"; exit 2; }; fi
trap revert EXIT INT TERM
(cd "$T" && PAGE_OUT="$OUT" ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config "${PG}15/vite.page.config.ts" --logLevel warn >> "$log" 2>&1); rc=$?
[ $rc = 0 ] && echo "BUILT ${PL:-tip} $(date +%s) on $REF" > "$T/$OUT/plant14.txt"
revert; trap - EXIT; CLEAN_REF="$REF" python3 -I "$H/pm/clean.py" "$T" >> "$log" 2>&1 || { echo "TREE NOT CLEAN after the build" | tee -a "$log"; exit 3; }
echo "-- $PG rc=$rc" | tee -a "$log"; exit $rc
