#!/usr/bin/env bash
# batch.sh <engine: chromium|webkit> [step...]: one engine's browser readings on the scratch
# tree, one step after another. Run INSIDE one guarded run (WebKit under --exclusive webkit)
# and this seat's lock (tools/seat.sh). Steps (all by default):
#   press   the press witness (tools/press.mjs) on dist-rows (red) and dist-fix (green)
#   firm    the firm plate's red at 390 (tools/firm.mjs) on dist-base and dist-fix
#   rows    the WCAG lane's cells, set all (tools/wcag-cells.mjs), on dist-fix
#   sites   the same cells on the wedding admin's and atlas's own sheets (sets wedding, atlas)
#   dock    the dock lane's critic cells (tools/dock-cells.mjs) on dist-fix; in WebKit also in
#           build 2370 (Playwright 1.64.1's driver, as that lane's critic drove it)
#   look    the owner's crops (Chromium only) on dist-base and dist-fix
#   browser test:browser in the tree, with the tree's own Vite cache
#   exits   the 11.2.1 release's exits gate part 4, the engine's two projects, through the
#           private-cache wrappers
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
T=$R/trees/t; L=$R/logs; O=$R/readings
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/private-vite-cache
engine=$1; shift
STEPS=${*:-press firm rows dock look browser exits}
test -d "$T/.git" && test "$(git -C "$T" rev-parse --show-toplevel)" = "$T" || exit 2
mkdir -p "$O"
stamp() { echo "$(date '+%F %T') $engine $*" >> "$L/runs.log"; }
port=$([ "$engine" = webkit ] && echo 4871 || echo 4881)
SR="$R/tools/serve-run.sh"
for s in $STEPS; do
    stamp "$s start ($(git -C "$T" describe --tags --always))"
    case $s in
    press)
        bash "$SR" $port rows -- press.mjs "$engine" rows $port "$O/press.rows.$engine.json" > "$O/press.rows.$engine.txt" 2>&1
        bash "$SR" $((port + 1)) fix -- press.mjs "$engine" fix $((port + 1)) "$O/press.fix.$engine.json" > "$O/press.fix.$engine.txt" 2>&1 ;;
    firm)
        bash "$SR" $port base -- firm.mjs "$engine" base $port "$O/firm.base.$engine.json" > "$O/firm.base.$engine.txt" 2>&1
        bash "$SR" $((port + 1)) fix -- firm.mjs "$engine" fix $((port + 1)) "$O/firm.fix.$engine.json" > "$O/firm.fix.$engine.txt" 2>&1 ;;
    rows)
        bash "$SR" $port fix -- wcag-cells.mjs "$engine" fix $port "$O/cells.fix.all.$engine.json" all > "$O/cells.fix.all.$engine.txt" 2>&1 ;;
    sites)
        for set in wedding atlas; do
            bash "$SR" $port fix -- wcag-cells.mjs "$engine" fix $port "$O/cells.fix.$set.$engine.json" $set > "$O/cells.fix.$set.$engine.txt" 2>&1
        done ;;
    dock)
        bash "$SR" $port fix -- dock-cells.mjs "$engine" $port "$O/dock.fix.$engine.json" > "$O/dock.fix.$engine.txt" 2>&1
        if [ "$engine" = webkit ]; then
            bash "$SR" $((port + 1)) fix -- dock-cells.mjs webkit-2370 $((port + 1)) "$O/dock.fix.webkit-2370.json" > "$O/dock.fix.webkit-2370.txt" 2>&1
        fi ;;
    look)
        [ "$engine" = chromium ] || continue
        bash "$SR" $port base -- look.mjs base $port "$R/crops" > "$O/look.base.txt" 2>&1
        bash "$SR" $((port + 1)) fix -- look.mjs after $((port + 1)) "$R/crops" > "$O/look.fix.txt" 2>&1 ;;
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
