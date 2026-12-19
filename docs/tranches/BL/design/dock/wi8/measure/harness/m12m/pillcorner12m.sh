#!/usr/bin/env bash
# pillcorner12m.sh <build|chromium|webkit|clean> [plant]: MEASURE-12 part M, the fifth attempt. The pill's corners by
# RU-213's sentence on the tip's own src (M8 had them "not read": no cell of the corner run set shape="pill" once S4
# made rounded the default). m12's measure page with shape="pill" added to the seven demo-page docks corner12m reads
# (w-tallrow, w-tall, w-xf, w-cockpit, w-speedtest, w-twoline, w-transport); nothing else on the page changes.
# With no plant, no src file is touched; with a plant of m12m/plant12m.py (the corner plants s12-facesunset,
# s12-crossbefore and ru213-cross, whose own runs read rounded docks at 16 px, where their clauses cannot fail), the
# plant is applied to .m10-tip's src for the build and reverted after it, and the tree checked equal to HEAD.
# `build` lays the page into .m10-tip, builds dist-pillc[-<plant>] (`--light`), lays m12's page back and checks the src.
# `chromium` and `webkit` serve that build on 5597 inside one guarded browser run each (WebKit 2287 under --exclusive
# webkit) and run m12m/corner12m.mjs on the ten demo-page cells (logs/m12-corner-m12m-pillc[-<plant>].<engine>.json,
# stdout in logs/m12m-pillc[-<plant>].<engine>.txt). `clean` deletes the build.
set -euo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; G=~/.claude/guard/guarded
T=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip
P="${2:-}"; LAB="pillc${P:+-$P}"
CELLS="w-tallrow,w-tall,w-xf:assets,w-xf:layers,w-xf:type,w-xf:media,w-cockpit,w-speedtest,w-twoline,w-transport-coarse"
[ -e "$T/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
case "$1" in
build)
  revert() { [ -n "$P" ] && [ -d "$T/.s9-orig/$P" ] && python3 -I "$H/m12m/plant12m.py" "$T" "$P" revert >> "$L/m12-build.log" 2>&1; cp "$H/m12/dock-wi8.vue" "$T/demo/__anim/mounts/dock-wi8.vue"; return 0; }
  trap revert EXIT INT TERM
  python3 -I - "$H/m12/dock-wi8.vue" "$T/demo/__anim/mounts/dock-wi8.vue" <<'PY'
import re, sys
s = open(sys.argv[1]).read()
for i in ["w-tallrow", "w-tall", "w-xf", "w-cockpit", "w-speedtest", "w-twoline", "w-transport"]:
    s, n = re.subn(r'(<GlassDock\b[^>]*?data-testid="%s")' % re.escape(i), r'\1 shape="pill"', s)
    if n != 1: sys.exit(f"{i}: {n} dock tags")
open(sys.argv[2], "w").write(s)
print("page: shape=\"pill\" on 7 docks")
PY
  [ -n "$P" ] && python3 -I "$H/m12m/plant12m.py" "$T" "$P" apply
  rc=0
  (cd "$T" && $G --light --timeout 10 -- sh -c "VITE_DOCK_HOLD=1 node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir dist-$LAB --emptyOutDir --sourcemap" >> "$L/m12-build.log" 2>&1) || rc=$?
  revert; trap - EXIT
  echo "$(date '+%F %T') $T/dist-$LAB built (rc $rc), the fifth attempt's pill corners" >> "$L/m12-disk.log"
  python3 -I "$H/pm/clean.py" "$T"
  exit $rc;;
chromium)
  $G --cpu-cores 0 --timeout 15 -- "$H/m10/at10.sh" "m12m-$LAB.chromium" bash "$H/m12/serve12.sh" "$T" "dist-$LAB" 5597 -- \
    node m12m/corner12m.mjs 5597 5596 "m12m-$LAB" --engine chromium --only "$CELLS" 2>&1 | tee "$L/m12m-$LAB.chromium.txt";;
webkit)
  $G --exclusive webkit --timeout 20 -- "$H/m10/at10.sh" "m12m-$LAB.webkit" bash "$H/m12/serve12.sh" "$T" "dist-$LAB" 5597 -- \
    node m12m/corner12m.mjs 5597 5596 "m12m-$LAB" --engine webkit --only "$CELLS" 2>&1 | tee "$L/m12m-$LAB.webkit.txt";;
clean)
  rm -rf "${T:?}/dist-${LAB:?}"; echo "$(date '+%F %T') $T/dist-$LAB deleted, read in both engines" >> "$L/m12-disk.log";;
esac
