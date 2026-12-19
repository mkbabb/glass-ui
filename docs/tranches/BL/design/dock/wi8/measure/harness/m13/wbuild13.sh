#!/usr/bin/env bash
# wbuild13.sh <state> [out]: MEASURE-13 part H. The invitation-form page (m12/wpage) built over .m10-tip with <state>
# (`tip` or a plant of m13/plant13.py) applied before and reverted after, into one reused directory <out> (default
# wdist-h13), which the build empties itself. The page's files are copied over the tree's wpage11/ (no directory is
# removed). A quick command (`guarded --light`); the tree is checked equal to 01bbb68e7 after. Log: logs/m13-build.log.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; ST="$1"; OUT="${2:-wdist-h13}"
T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; G=~/.claude/guard/guarded; PL="$H/m13/plant13.py"; log="$L/m13-build.log"
[ -e "$T/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
revert() { if [ "$ST" != tip ]; then python3 -I "$PL" "$T" "$ST" revert >> "$log" 2>&1; fi; return 0; }
echo "== $(date '+%F %T') wbuild13 $ST -> $OUT load $(sysctl -n vm.loadavg)" >> "$log"
if [ "$ST" != tip ]; then python3 -I "$PL" "$T" "$ST" apply >> "$log" 2>&1 || { echo "apply failed: $ST" | tee -a "$log"; exit 2; }; fi
trap revert EXIT INT TERM
mkdir -p "$T/wpage11/mounts"; cp "$H/m12/wpage/index.html" "$H/m12/wpage/main.ts" "$H/m12/wpage/vite.page.config.ts" "$T/wpage11/"; cp "$H/m12/wpage/mounts/w.vue" "$T/wpage11/mounts/w.vue"
(cd "$T" && PAGE_OUT="$OUT" $G --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config wpage11/vite.page.config.ts --logLevel warn >> "$log" 2>&1); rc=$?
revert; trap - EXIT
echo "$(date '+%F %T') $T/$OUT built from $ST (rc $rc)" >> "$L/m13-disk.log"
CLEAN_REF=01bbb68e7 python3 -I "$H/pm/clean.py" "$T" >> "$log" 2>&1 || { echo "TREE NOT CLEAN after $ST" | tee -a "$log"; exit 3; }
echo "-- $(date '+%F %T') wbuild13 $ST rc=$rc" >> "$log"; exit $rc
