#!/usr/bin/env bash
# buildtip11.sh <label>: MEASURE-11 part H (m10/buildtip10.sh with m11/dock-wi8.vue, the eleventh page: w-gregg, w-toolbar, w-vpane; built --light). Rebuilds .m10-tip/dist-m10 (the tip's src, VITE_DOCK_HOLD=1, source maps) with
# the page m11/dock-wi8.vue as m10/mkpage10.py now writes it (H8 adds w-ringd and the head row's live reservation), as the
# first build did (logs/m10-build.log); the library's src is unchanged, so every earlier cell reads the same build. Holds
# the seat (m10/seat10.py's lock) so no run reads the preview mid-build. Log: logs/m10-build-<label>.log.
set -u; H="$(cd "$(dirname "$0")/.." && pwd)"; T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip; L="$H/../logs"
cp "$H/m11/dock-wi8.vue" "$T/demo/__anim/mounts/dock-wi8.vue"
# the second resume (RU-227): the static paper dock, ink9's `--pages paper` (m11/paper.stage.vue)
cp "$H/m11/paper.stage.vue" "$T/demo/__anim/mounts/comp/paper.stage.vue"
python3 "$H/pm/clean.py" "$T" || exit 3
echo "$(date '+%F %T') buildtip11 $1 start load $(sysctl -n vm.loadavg)" >> "$L/m10-q.log"
(cd "$T" && ~/.claude/guard/guarded --light --timeout 10 -- sh -c "VITE_DOCK_HOLD=1 node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir dist-m10 --emptyOutDir --sourcemap > '$L/m10-build-$1.log' 2>&1")
rc=$?; echo "$(date '+%F %T') buildtip11 $1 rc=$rc" >> "$L/m10-q.log"; echo "$(date '+%F %T') dist-m10 rebuilt ($1), the page with H8's cells" >> "$L/m10-disk.log"
exit $rc
