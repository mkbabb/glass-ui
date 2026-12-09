#!/usr/bin/env bash
# r4-head.sh [step...]: round 4's readings of the head in Chromium, each step under the seat
# lock (tools/r4-step.sh) and its own guarded call: the library build and `npm pack --dry-run`
# (the ratchet), typecheck after the build, the demo build, the full suite, test:browser,
# verify:package and regen-exports in the release worktree; the exits gate's part 4 in its two
# Chromium projects on trees/r4, through the private-cache wrappers.
set -uo pipefail
W=/Users/mkbabb/Programming/.glass-release-1130
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
T="$R/trees/r4"
O="$R/readings/r4/head"
G=$HOME/.claude/guard/guarded
S="$R/tools/r4-step.sh"
mkdir -p "$O"
cd "$W" || exit 2
STEPS=${*:-build pack typecheck demo vitest browser verify regen exits}
for s in $STEPS; do
    git -C "$W" rev-parse --short HEAD > "$O/at-$s.txt"
    case $s in
    build) "$S" build "$G" --timeout 20 -- npm run build > "$O/build.txt" 2>&1 ;;
    pack) "$S" pack "$G" --light --timeout 5 -- npm pack --dry-run --json > "$O/npm-pack-dry.json" 2> "$O/npm-pack-dry.err"
          python3 "$R/tools/r3-ratchet.py" "$R/readings/r3/npm-pack-dry.json" "$O/npm-pack-dry.json" > "$O/ratchet-diff.txt" ;;
    typecheck) "$S" typecheck "$G" --timeout 20 -- npm run typecheck > "$O/typecheck.txt" 2>&1 ;;
    demo) "$S" demo "$G" --timeout 20 -- npm run demo:dist:build > "$O/build-demo.txt" 2>&1 ;;
    vitest) "$S" vitest "$G" --timeout 45 -- npx vitest run --maxWorkers=2 > "$O/vitest-full.txt" 2>&1 ;;
    browser) "$S" browser "$G" --timeout 30 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=1 > "$O/test-browser-chromium.txt" 2>&1 ;;
    verify) "$S" verify "$G" --timeout 20 -- npm run verify:package > "$O/verify-package.txt" 2>&1 ;;
    regen) "$S" regen "$G" --light --timeout 5 -- node scripts/regen-exports.mjs > "$O/regen-exports.txt" 2>&1 ;;
    exits)
        test -d "$T/.git" || exit 2
        cd "$T/tests-visual" || exit 2
        export GLASS_UI_DEMO_OWN=1 GLASS_REL_VITE_CACHE="$R/trees/vite-cache"
        PART="(site|fade|fold|mark|press|still) · "
        for project in chromium-phone chromium-desktop; do
            port=$(node -e 'const s = require("net").createServer(); s.listen(0, "localhost", () => { console.log(s.address().port); s.close(); });')
            PLAYWRIGHT_JSON_OUTPUT_NAME="$O/exits-$project-4.json" GLASS_UI_DEMO_PORT=$port GLASS_UI_DEMO_URL="http://localhost:$port" \
                "$S" "exits-$project" "$G" --timeout 60 -- npx playwright test -c .rel-exits.config.ts --project="$project" --workers=1 -g "$PART" \
                --reporter=list,json > "$O/exits-$project-4.txt" 2> "$O/exits-$project-4.err"
        done
        cd "$W" || exit 2 ;;
    esac
done
echo "$(date +%H:%M:%S) steps done: $STEPS" >> "$R/readings/r4/steps.log"
