#!/usr/bin/env bash
# r2-webkit.sh: round 2's one WebKit lock, run as `guarded --exclusive webkit -- r2-webkit.sh`.
# The witnesses on trees/r2 at fix, r1 and base; test:browser in WebKit on the release
# worktree's head; the exits gate's part 4 in its two WebKit projects on trees/r2 (the head,
# with the private-cache wrappers).
set -uo pipefail
W=/Users/mkbabb/Programming/.glass-release-1130
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/r2"
O="$R/readings/r2/head"
test -d "$W/.git" -o -f "$W/.git" || exit 2
test -d "$T/.git" || exit 2
mkdir -p "$O"
echo "$(date +%H:%M:%S) lock held"
"$R/tools/r2-run.sh" webkit fix r1 base
echo "$(date +%H:%M:%S) witnesses exit $?"
cd "$W" || exit 2
GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts --maxWorkers=1 > "$O/test-browser-webkit.txt" 2>&1
echo "$(date +%H:%M:%S) browser-webkit exit $?"
cd "$T/tests-visual" || exit 2
export GLASS_UI_DEMO_OWN=1 GLASS_REL_VITE_CACHE="$R/trees/vite-cache"
PART="(site|fade|fold|mark|press|still) · "
for project in webkit-phone webkit-desktop; do
    port=$(node -e 'const s = require("net").createServer(); s.listen(0, "localhost", () => { console.log(s.address().port); s.close(); });')
    PLAYWRIGHT_JSON_OUTPUT_NAME="$O/exits-$project-4.json" GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL="http://localhost:$port" \
        npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "$PART" --reporter=list,json \
        > "$O/exits-$project-4.txt" 2> "$O/exits-$project-4.err"
    echo "$(date +%H:%M:%S) exits-$project exit $?"
done
