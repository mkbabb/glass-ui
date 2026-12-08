#!/usr/bin/env bash
# wbuild11.sh <tree-dir> <label>: MEASURE-11 part H (RU-224, RU-225, RU-238, RU-243; ORCH-LINES-10 items 12 and 14). The
# invitation-form witness page (m11/wpage: 11.2.2's landing page, `driver/release/land-1122/tools/page/`, with the
# capsule count and the separator's place as options) built over <tree-dir>'s own src into <tree-dir>/wdist-<label>
# under the guard. The trees: .m10-tip (the tenth tip's src, `fd6dc77cc`) and .m11-1122 (v11.2.2's, the comparator).
# The page is copied in as <tree-dir>/wpage11 and left there; the build's output is deleted by the item that reads it.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; T="$1"; LAB="$2"; L="$H/../logs"
[ -d "$T/src/components/dock" ] || { echo "no tree at $T"; exit 2; }
rm -rf "$T/wpage11"; mkdir -p "$T/wpage11/mounts"
cp "$H/m11/wpage/index.html" "$H/m11/wpage/main.ts" "$H/m11/wpage/vite.page.config.ts" "$T/wpage11/"
cp "$H/m11/wpage/mounts/w.vue" "$T/wpage11/mounts/w.vue"
echo "$(date '+%F %T') wbuild11 $LAB in $T start load $(sysctl -n vm.loadavg)" >> "$L/m11-q.log"
(cd "$T" && PAGE_OUT="wdist-$LAB" ~/.claude/guard/guarded --timeout 10 -- node node_modules/vite/bin/vite.js build --config wpage11/vite.page.config.ts --logLevel warn) > "$L/m11-wbuild-$LAB.log" 2>&1
rc=$?; echo "$(date '+%F %T') wbuild11 $LAB rc=$rc" >> "$L/m11-q.log"; echo "$(date '+%F %T') $T/wdist-$LAB built" >> "$L/m11-disk.log"
exit $rc
