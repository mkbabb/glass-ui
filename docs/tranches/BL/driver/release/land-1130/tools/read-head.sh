#!/usr/bin/env bash
# read-head.sh: the head's readings, one guarded run at a time. The library build, typecheck,
# the demo build, the full suite, test:browser in Chromium and verify:package in the
# release worktree; then the 11.2.1 release's exits gate part 4 in the WebKit tree (a copy of
# the head) through the private-cache wrappers, Chromium's two projects one guarded run each,
# then one WebKit lock for test:browser in WebKit and part 4's two WebKit projects.
set -uo pipefail
W=/Users/mkbabb/Programming/.glass-release-1130
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
WK=$R/trees/wk
O=${1:-$R/readings/head}
G=$HOME/.claude/guard/guarded
test -d "$W" && test -d "$WK/.git" || exit 2
mkdir -p "$O"
step() { echo "$(date +%H:%M:%S) $1 start"; }
done_() { echo "$(date +%H:%M:%S) $1 exit $2"; }

cd "$W" || exit 2
git -C "$W" rev-parse --short HEAD > "$O/at.txt"
step build; "$G" --timeout 20 -- npm run build > "$O/build-lib.txt" 2>&1; done_ build $?
step typecheck; "$G" --timeout 20 -- npm run typecheck > "$O/typecheck.txt" 2>&1; done_ typecheck $?
step demo; "$G" --timeout 20 -- npm run demo:dist:build > "$O/build-demo.txt" 2>&1; done_ demo $?
step vitest; "$G" --timeout 45 -- npx vitest run --maxWorkers=2 > "$O/vitest-full.txt" 2>&1; done_ vitest $?
step browser-chromium; "$G" --timeout 30 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=1 > "$O/test-browser-chromium.txt" 2>&1; done_ browser-chromium $?
step verify; "$G" --timeout 20 -- npm run verify:package > "$O/verify-package.txt" 2>&1; done_ verify $?

cd "$WK/tests-visual" || exit 2
export GLASS_UI_DEMO_OWN=1 GLASS_REL_VITE_CACHE="$R/trees/vite-cache"
PART="(site|fade|fold|mark|press|still) · "
free_port() { node -e 'const s = require("net").createServer(); s.listen(0, "localhost", () => { console.log(s.address().port); s.close(); });'; }
for project in chromium-phone chromium-desktop; do
    port=$(free_port)
    step "exits-$project"
    PLAYWRIGHT_JSON_OUTPUT_NAME="$O/exits-$project-4.json" \
        GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL="http://localhost:$port" "$G" --timeout 60 -- \
        npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "$PART" \
        --reporter=list,json > "$O/exits-$project-4.txt" 2> "$O/exits-$project-4.err"
    done_ "exits-$project" $?
done

step webkit
"$G" --exclusive webkit --timeout 75 -- bash -c '
    set -uo pipefail
    W="$1"; WK="$2"; O="$3"; PART="$4"
    cd "$W" && GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts --maxWorkers=1 > "$O/test-browser-webkit.txt" 2>&1
    echo "$(date +%H:%M:%S) browser-webkit exit $?"
    cd "$WK/tests-visual" || exit 2
    for project in webkit-phone webkit-desktop; do
        port=$(node -e "const s = require(\"net\").createServer(); s.listen(0, \"localhost\", () => { console.log(s.address().port); s.close(); });")
        PLAYWRIGHT_JSON_OUTPUT_NAME="$O/exits-$project-4.json" \
            GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL="http://localhost:$port" npx playwright test -c .rel-exits.config.ts \
            --project="$project" --workers=1 -g "$PART" --reporter=list,json > "$O/exits-$project-4.txt" 2> "$O/exits-$project-4.err"
        echo "$(date +%H:%M:%S) exits-$project exit $?"
    done
' _ "$W" "$WK" "$O" "$PART"
done_ webkit $?
