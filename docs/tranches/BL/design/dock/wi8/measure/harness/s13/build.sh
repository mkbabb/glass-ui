#!/usr/bin/env bash
# build.sh <kinds> [plant]: MEASURE-13 part S. Builds over .s13-tree (laid by s13/tree.sh) into one reused directory per
# kind, which the build empties itself: demo (the measure page m13/dock-wi8.vue, VITE_DOCK_HOLD=1, source maps) into
# dist-s13, wpage (the invitation-form page, m12/wpage) into wdist-s13. With [plant], an exact replacement list in
# s13/plant.py is applied before and reverted after, and the tree checked equal to its ref. A quick command each
# (`guarded --light`). Log: logs/s13/build.log.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; T="$W/.s13-tree"; L="$H/../logs/s13"
KINDS="$1"; PL="${2:-}"; G=~/.claude/guard/guarded; log="$L/build.log"; SUF="${3:-s13}"
revert() { if [ -n "$PL" ]; then python3 -I "$H/s13/plant.py" "$T" "$PL" revert >> "$log" 2>&1; fi; return 0; }
echo "== $(date '+%F %T') build [$KINDS] ${PL:+plant $PL }on $(cat "$T/.s13-ref") load $(sysctl -n vm.loadavg)" >> "$log"
if [ -n "$PL" ]; then python3 -I "$H/s13/plant.py" "$T" "$PL" apply >> "$log" 2>&1 || { echo "apply failed: $PL" | tee -a "$log"; exit 2; }; fi
trap revert EXIT INT TERM
rc=0
case ",$KINDS," in *,demo,*)
  cp "$H/m13/dock-wi8.vue" "$T/demo/__anim/mounts/dock-wi8.vue"
  (cd "$T" && $G --light --timeout 10 -- sh -c "VITE_DOCK_HOLD=1 node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir dist-$SUF --emptyOutDir --sourcemap" >> "$log" 2>&1) || rc=$?;; esac
case ",$KINDS," in *,wpage,*)
  mkdir -p "$T/wpage11/mounts"; cp "$H/m12/wpage/index.html" "$H/m12/wpage/main.ts" "$H/m12/wpage/vite.page.config.ts" "$T/wpage11/"; cp "$H/m12/wpage/mounts/w.vue" "$T/wpage11/mounts/w.vue"
  (cd "$T" && PAGE_OUT="wdist-$SUF" $G --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config wpage11/vite.page.config.ts --logLevel warn >> "$log" 2>&1) || rc=$?;; esac
revert; trap - EXIT
git -C "$W" show "$(cat "$T/.s13-ref"):demo/__anim/mounts/dock-wi8.vue" > "$T/demo/__anim/mounts/dock-wi8.vue" 2>/dev/null
CLEAN_REF="$(cat "$T/.s13-ref")" python3 -I "$H/pm/clean.py" "$T" >> "$log" 2>&1 || { echo "TREE NOT CLEAN after build" | tee -a "$log"; exit 3; }
echo "-- $(date '+%F %T') build [$KINDS] rc=$rc" >> "$log"; exit $rc
