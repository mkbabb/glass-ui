#!/usr/bin/env bash
# r4-webkit.sh: round 4's one WebKit lock, run as `guarded --exclusive webkit -- r4-webkit.sh`,
# on trees/r4 (a git archive of the head, its own git root), once it also holds the seat lock:
# 1. Constellation's browser file and the round 3 critic's reseed witness on the head (the cure),
#    on round 3's head (the re-pin step's source reversed) and on round 2's head (the field
#    clock's source reversed as well), the source restored after;
# 2. test:browser in WebKit on the head;
# 3. the exits gate's part 4 in its two WebKit projects, through the private-cache wrappers.
set -uo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/r4"
O="$R/readings/r4"
LOCK="$O/.seat"
test -d "$T/.git" || exit 2
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T" || exit 2
mkdir -p "$O/head"
echo "$(date +%H:%M:%S) webkit lock held"
until mkdir "$LOCK" 2>/dev/null; do sleep 10; done
restore() {
    git -C "$T" checkout -q HEAD -- src
    git -C "$T" diff --quiet HEAD -- src && echo "$(date +%H:%M:%S) tree src equals the head"
    rmdir "$LOCK" 2>/dev/null
    echo "$(date +%H:%M:%S) batch end"
}
trap restore EXIT
echo "$(date +%H:%M:%S) seat lock held"
cd "$T" || exit 2
FILES="tests/components/custom/constellation/constellation-rerender.browser.test.ts tests/r4-critic/reseed.browser.test.ts"
run_files() {
    GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --no-file-parallelism \
        --silent=false --reporter=verbose $FILES > "$O/cbrowser-webkit-$1.txt" 2>&1
    echo "$(date +%H:%M:%S) constellation webkit $1 exit $?"
}
run_files cure
if git -C "$T" apply -R "$O/fix-src.patch"; then
    run_files r3head
    if git -C "$T" apply -R "$R/readings/r3/fix-src.patch"; then run_files r2head; fi
fi
git -C "$T" checkout -q HEAD -- src
git -C "$T" diff --quiet HEAD -- src || exit 3
echo "$(date +%H:%M:%S) src restored"
GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts --maxWorkers=1 > "$O/head/test-browser-webkit.txt" 2>&1
echo "$(date +%H:%M:%S) test:browser webkit exit $?"
cd "$T/tests-visual" || exit 2
export GLASS_UI_DEMO_OWN=1 GLASS_REL_VITE_CACHE="$R/trees/vite-cache"
PART="(site|fade|fold|mark|press|still) · "
for project in webkit-phone webkit-desktop; do
    port=$(node -e 'const s = require("net").createServer(); s.listen(0, "localhost", () => { console.log(s.address().port); s.close(); });')
    PLAYWRIGHT_JSON_OUTPUT_NAME="$O/head/exits-$project-4.json" GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL="http://localhost:$port" \
        npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "$PART" --reporter=list,json \
        > "$O/head/exits-$project-4.txt" 2> "$O/head/exits-$project-4.err"
    echo "$(date +%H:%M:%S) exits-$project exit $?"
done
