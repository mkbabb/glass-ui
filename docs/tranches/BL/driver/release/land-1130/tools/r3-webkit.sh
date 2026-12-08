#!/usr/bin/env bash
# r3-webkit.sh: round 3's one WebKit lock, run as `guarded --exclusive webkit -- r3-webkit.sh`.
# On trees/r3 (a git archive of the head, its own git root): test:browser in WebKit; the
# Constellation witness with the clock's source reversed (red expected) and restored; the exits
# gate's part 4 in its two WebKit projects, through the private-cache wrappers. It takes the
# seat lock once it holds the WebKit lock, so it never overlaps this seat's other heavy runs.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/r3"
O="$R/readings/r3/head"
LOCK="$R/readings/r3/.seat"
test -d "$T/.git" || exit 2
mkdir -p "$O"
echo "$(date +%H:%M:%S) webkit lock held"
until mkdir "$LOCK" 2>/dev/null; do sleep 10; done
trap 'git -C "$T" apply "$R/readings/r3/fix-src.patch" 2>/dev/null; rmdir "$LOCK" 2>/dev/null' EXIT
echo "$(date +%H:%M:%S) seat lock held"
cd "$T" || exit 2
GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts --maxWorkers=1 > "$O/test-browser-webkit.txt" 2>&1
echo "$(date +%H:%M:%S) test:browser webkit exit $?"
if git -C "$T" apply -R "$R/readings/r3/fix-src.patch"; then
    GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts --maxWorkers=1 \
        tests/components/custom/constellation/constellation-rerender.browser.test.ts > "$R/readings/r3/cbrowser-webkit-row.txt" 2>&1
    echo "$(date +%H:%M:%S) constellation webkit row exit $?"
    git -C "$T" apply "$R/readings/r3/fix-src.patch" && echo "$(date +%H:%M:%S) fix restored"
fi
git -C "$T" diff --quiet -- src && echo "$(date +%H:%M:%S) tree src equals the head"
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
