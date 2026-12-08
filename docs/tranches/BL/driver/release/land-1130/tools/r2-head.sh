#!/usr/bin/env bash
# r2-head.sh [step...]: round 2's readings of the head in Chromium, one guarded run at a time:
# the library build, typecheck, the demo build, the full suite, test:browser, verify:package
# and regen-exports in the release worktree; the exits gate's part 4 in its two Chromium
# projects on trees/r2 (the head, with the private-cache wrappers). Each step waits while this
# seat's WebKit batch runs, so no two of its heavy runs overlap.
set -uo pipefail
W=/Users/mkbabb/Programming/.glass-release-1130
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/r2"
O="$R/readings/r2/head"
G=$HOME/.claude/guard/guarded
test -d "$T/.git" || exit 2
mkdir -p "$O"
held() { grep -q "lock held" "$R/readings/r2/webkit-run.log" 2>/dev/null && ! grep -q "guarded exit" "$R/readings/r2/webkit-run.log"; }
gate() { while held; do sleep 20; done; echo "$(date +%H:%M:%S) $1 start"; }
done_() { echo "$(date +%H:%M:%S) $1 exit $2"; }
cd "$W" || exit 2
git -C "$W" rev-parse --short HEAD > "$O/at.txt"
STEPS=${*:-build typecheck demo vitest browser verify regen exits}
for s in $STEPS; do
    case $s in
    build) gate build; "$G" --timeout 20 -- npm run build > "$O/build-lib.txt" 2>&1; done_ build $? ;;
    typecheck) gate typecheck; "$G" --timeout 20 -- npm run typecheck > "$O/typecheck.txt" 2>&1; done_ typecheck $? ;;
    demo) gate demo; "$G" --timeout 20 -- npm run demo:dist:build > "$O/build-demo.txt" 2>&1; done_ demo $? ;;
    vitest) gate vitest; "$G" --timeout 45 -- npx vitest run --maxWorkers=2 > "$O/vitest-full.txt" 2>&1; done_ vitest $? ;;
    browser) gate browser; "$G" --timeout 30 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=1 > "$O/test-browser-chromium.txt" 2>&1; done_ browser $? ;;
    verify) gate verify; "$G" --timeout 20 -- npm run verify:package > "$O/verify-package.txt" 2>&1; done_ verify $? ;;
    regen) gate regen; "$G" --light --timeout 5 -- node scripts/regen-exports.mjs > "$O/regen-exports.txt" 2>&1; done_ regen $? ;;
    exits)
        cd "$T/tests-visual" || exit 2
        export GLASS_UI_DEMO_OWN=1 GLASS_REL_VITE_CACHE="$R/trees/vite-cache"
        PART="(site|fade|fold|mark|press|still) · "
        for project in chromium-phone chromium-desktop; do
            port=$(node -e 'const s = require("net").createServer(); s.listen(0, "localhost", () => { console.log(s.address().port); s.close(); });')
            gate "exits-$project"
            PLAYWRIGHT_JSON_OUTPUT_NAME="$O/exits-$project-4.json" GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL="http://localhost:$port" \
                "$G" --timeout 60 -- npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "$PART" \
                --reporter=list,json > "$O/exits-$project-4.txt" 2> "$O/exits-$project-4.err"
            done_ "exits-$project" $?
        done
        cd "$W" || exit 2 ;;
    esac
done
