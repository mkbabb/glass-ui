#!/usr/bin/env bash
# base10m.sh: MEASURE-10 part M. v11.0.2's page for the rows read against today (the loose control's fills, RU-155; the
# plate's today rungs; question 21's today frame): .v11.0.2 is a `git archive` of v11.0.2 (m10/tree10.sh), the measure's
# base pages laid in by m10/pages10.sh with `base` (its dist-config plugin written first on v11.0.2's own plugin line,
# which pages10.sh's anchor does not match), and its demo built once to .v11.0.2/dist-base under the guard, served by
# m10/serve10.sh base on 5593. Logs: logs/m10m-base-*.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; B="$W/.v11.0.2"; L="$H/../logs"
bash "$H/m10/tree10.sh" v11.0.2 "$B" > "$L/m10m-base-tree.txt" 2>&1 || exit 2
python3 - "$B/demo/vite.demo-dist.config.ts" <<'PY' >> "$L/m10m-base-tree.txt" 2>&1 || exit 2
import sys
p = sys.argv[1]; s = open(p).read()
if "m10-demo-entry" not in s:
    old = "plugins: [tailwindcss(), vue(), darkModeStamp(), normalizeDemoCssAssets(), pagesHeaders()],"
    assert s.count(old) == 1, "v11.0.2 plugin line"
    s = s.replace(old, old[:-2] + ", { name: \"m10-demo-entry\", transform: (code: string, id: string) => (id.endsWith(\"/demo/main.demo.ts\") ? { code, map: null, moduleSideEffects: true } : null) }],")
    open(p, "w").write(s); print("v11.0.2 dist config: the demo entry plugin written")
PY
bash "$H/m10/pages10.sh" "$B" base >> "$L/m10m-base-tree.txt" 2>&1 || exit 2
echo "$(date '+%F %T') base10m build start load $(sysctl -n vm.loadavg)" >> "$L/m10m-q.log"
(cd "$B" && ~/.claude/guard/guarded --timeout 25 -- sh -c "node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir dist-base --emptyOutDir > '$L/m10m-base-build.log' 2>&1")
rc=$?; echo "$(date '+%F %T') base10m build rc=$rc" >> "$L/m10m-q.log"
echo "$(date '+%F %T') m10m: .v11.0.2/dist-base built (rc=$rc), v11.0.2's page for the today rows" >> "$L/m10-disk.log"
[ $rc = 0 ] && [ -f "$B/dist-base/index.html" ] && date > "$B/dist-base/.m10m"
exit $rc
