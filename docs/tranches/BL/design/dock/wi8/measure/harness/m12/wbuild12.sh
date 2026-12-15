#!/usr/bin/env bash
# wbuild12.sh <tree-dir> <label>: MEASURE-12 part H. m11/wbuild11.sh with the build as a quick command (`--light`: a
# vite build of one page, seconds; the heavy pool waits behind other seats' suites) and the page m12/wpage (m11's
# invitation-form page with the twelfth's options: the pointer cell's leftover probe, the capsule's seat counts) when
# it exists. Output <tree-dir>/wdist-<label>, deleted by the item that reads it.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; T="$1"; LAB="$2"; L="$H/../logs"
[ -d "$T/src/components/dock" ] || { echo "no tree at $T"; exit 2; }
P="$H/m12/wpage"; [ -f "$P/mounts/w.vue" ] || P="$H/m11/wpage"
rm -rf "$T/wpage11"; mkdir -p "$T/wpage11/mounts"
cp "$P/index.html" "$P/main.ts" "$P/vite.page.config.ts" "$T/wpage11/"
cp "$P/mounts/w.vue" "$T/wpage11/mounts/w.vue"
echo "$(date '+%F %T') wbuild12 $LAB in $T from $P start load $(sysctl -n vm.loadavg)" >> "$L/m12-q.log"
(cd "$T" && PAGE_OUT="wdist-$LAB" ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config wpage11/vite.page.config.ts --logLevel warn) > "$L/m12-wbuild-$LAB.log" 2>&1
rc=$?; echo "$(date '+%F %T') wbuild12 $LAB rc=$rc" >> "$L/m12-q.log"; echo "$(date '+%F %T') $T/wdist-$LAB built" >> "$L/m12-disk.log"
exit $rc
