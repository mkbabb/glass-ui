#!/usr/bin/env bash
# batch-r2.sh <engine: chromium|webkit> [step...]: round 2's browser readings of the head,
# on the scratch tree at its tag r2head and its witness pages dist-head (tools/tree.sh,
# tools/build.sh). Run INSIDE one guarded run (WebKit under --exclusive webkit) and this
# seat's lock (tools/seat.sh). Readings go to readings/r2/. Steps (all by default):
#   dockx   the critic's dockx.mjs, its eleven cells (critic-r1/dockx.mjs, unchanged), and
#           this round's dockx-r2.mjs (the currentcolor arm, opposite arms, the turns); in
#           WebKit in build 2311 and in build 2370
#   dock    the dock row's cells (dock-cells.mjs, 14 cells, light and dark, 1440 and 390);
#           in WebKit in 2311 and 2370
#   press   the press witness on the head (the WCAG ruling's fix)
#   firm    the firm plate's red at 390 on the head
#   rows    the WCAG lane's cells, set all, on the head
#   browser test:browser in the tree, with the tree's own Vite cache
#   exits   the 11.2.1 release's exits gate part 4, the engine's two projects, through the
#           private-cache wrappers
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
T=$R/trees/t; L=$R/logs; O=$R/readings/r2
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache
engine=$1; shift
STEPS=${*:-dockx dock press firm rows browser exits}
test -d "$T/.git" && test "$(git -C "$T" rev-parse --show-toplevel)" = "$T" || exit 2
test -d "$T/dist-head" || exit 2
mkdir -p "$O"
stamp() { echo "$(date '+%F %T') r2 $engine $*" >> "$L/runs.log"; }
port=$([ "$engine" = webkit ] && echo 4875 || echo 4885)
SR="$R/tools/serve-run.sh"
DX="$R/critic-r1/dockx.mjs"
for s in $STEPS; do
    stamp "$s start ($(git -C "$T" describe --tags --always))"
    case $s in
    dockx)
        bash "$SR" $port head -- "$DX" "$engine" $port "$O/dockx.$engine.json" > "$O/dockx.$engine.txt" 2>&1
        bash "$SR" $((port + 1)) head -- dockx-r2.mjs "$engine" $((port + 1)) "$O/dockx-r2.$engine.json" > "$O/dockx-r2.$engine.txt" 2>&1
        if [ "$engine" = webkit ]; then
            bash "$SR" $port head -- "$DX" webkit $port "$O/dockx.webkit-2370.json" 2370 > "$O/dockx.webkit-2370.txt" 2>&1
            bash "$SR" $((port + 1)) head -- dockx-r2.mjs webkit $((port + 1)) "$O/dockx-r2.webkit-2370.json" 2370 > "$O/dockx-r2.webkit-2370.txt" 2>&1
        fi ;;
    dock)
        bash "$SR" $port head -- dock-cells.mjs "$engine" $port "$O/dock.head.$engine.json" > "$O/dock.head.$engine.txt" 2>&1
        if [ "$engine" = webkit ]; then
            bash "$SR" $((port + 1)) head -- dock-cells.mjs webkit-2370 $((port + 1)) "$O/dock.head.webkit-2370.json" > "$O/dock.head.webkit-2370.txt" 2>&1
        fi ;;
    press)
        bash "$SR" $port head -- press.mjs "$engine" head $port "$O/press.head.$engine.json" > "$O/press.head.$engine.txt" 2>&1 ;;
    firm)
        bash "$SR" $((port + 1)) head -- firm.mjs "$engine" head $((port + 1)) "$O/firm.head.$engine.json" > "$O/firm.head.$engine.txt" 2>&1 ;;
    rows)
        bash "$SR" $port head -- wcag-cells.mjs "$engine" head $port "$O/cells.head.all.$engine.json" all > "$O/cells.head.all.$engine.txt" 2>&1 ;;
    browser)
        cp "$R/tools/vitest.land.config.ts" "$T/vitest.land.config.ts"
        (cd "$T" && GLASS_BROWSER=$engine npx vitest run --config vitest.land.config.ts --maxWorkers=1) > "$O/test-browser-$engine.txt" 2>&1 ;;
    exits)
        cp "$P/rel-vite.config.ts" "$T/.rel-vite.config.ts"
        cp "$P/rel-exits.config.ts" "$T/tests-visual/.rel-exits.config.ts"
        PART="(site|fade|fold|mark|press|still) · "
        for project in $engine-phone $engine-desktop; do
            p=$(node -e 'const s = require("net").createServer(); s.listen(0, "localhost", () => { console.log(s.address().port); s.close(); });')
            (cd "$T/tests-visual" && GLASS_UI_DEMO_OWN=1 GLASS_REL_VITE_CACHE="$R/trees/vite-cache" \
                PLAYWRIGHT_JSON_OUTPUT_NAME="$O/exits-$project-4.json" GLASS_UI_DEMO_PORT=$p GLASS_UI_DEMO_URL="http://localhost:$p" \
                npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "$PART" --reporter=list,json) \
                > "$O/exits-$project-4.txt" 2> "$O/exits-$project-4.err"
            stamp "exits $project exit $? ($(tail -5 "$O/exits-$project-4.txt" | grep -E 'passed|failed|skipped' | tr '\n' ' '))"
        done ;;
    esac
    stamp "$s done"
done
