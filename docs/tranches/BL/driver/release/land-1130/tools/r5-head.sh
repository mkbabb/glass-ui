#!/usr/bin/env bash
# r5-head.sh [step...]: round 5's readings of the head in the release worktree, each step under
# the seat lock (tools/r5-step.sh) and its own guarded call: the library build and
# `npm pack --dry-run` (the ratchet, file by file against round 4's listing), typecheck after
# the build, the demo build, the full suite, verify:package and regen-exports.
set -uo pipefail
W=/Users/mkbabb/Programming/.glass-release-1130
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130
O="$R/readings/r5/head"
G=$HOME/.claude/guard/guarded
S="$R/tools/r5-step.sh"
mkdir -p "$O"
cd "$W" || exit 2
STEPS=${*:-build pack typecheck demo vitest verify regen}
for s in $STEPS; do
    git -C "$W" rev-parse --short HEAD > "$O/at-$s.txt"
    case $s in
    build) "$S" build "$G" --timeout 20 -- npm run build > "$O/build.txt" 2>&1 ;;
    pack) "$S" pack "$G" --light --timeout 5 -- npm pack --dry-run --json > "$O/npm-pack-dry.json" 2> "$O/npm-pack-dry.err"
          python3 "$R/tools/r3-ratchet.py" "$R/readings/r4/head/npm-pack-dry.json" "$O/npm-pack-dry.json" > "$O/ratchet-diff.txt" ;;
    typecheck) "$S" typecheck "$G" --timeout 20 -- npm run typecheck > "$O/typecheck.txt" 2>&1 ;;
    demo) "$S" demo "$G" --timeout 20 -- npm run demo:dist:build > "$O/build-demo.txt" 2>&1 ;;
    vitest) "$S" vitest "$G" --timeout 45 -- npx vitest run --maxWorkers=2 > "$O/vitest-full.txt" 2>&1 ;;
    verify) "$S" verify "$G" --timeout 20 -- npm run verify:package > "$O/verify-package.txt" 2>&1 ;;
    regen) "$S" regen "$G" --light --timeout 5 -- node scripts/regen-exports.mjs > "$O/regen-exports.txt" 2>&1 ;;
    esac
done
echo "$(date +%H:%M:%S) steps done: $STEPS" >> "$R/readings/r5/steps.log"
