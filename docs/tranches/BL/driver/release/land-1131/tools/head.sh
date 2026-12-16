#!/usr/bin/env bash
# head.sh [step...]: the head's readings in the release worktree, each step its own guarded
# call under this seat's lock (tools/seat.sh), in order: the library build; npm pack's dry
# listing of that build (the ratchet; scripts ignored, so the build measured is the one
# above); typecheck after the build; the demo build; the whole unit suite; verify:package;
# regen-exports. Each step records the commit it read.
set -uo pipefail
W=/Users/mkbabb/Programming/.glass-release-1131
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
O=${HEAD_OUT:-$R/readings/head}
G=$HOME/.claude/guard/guarded
S="bash $R/tools/seat.sh"
test -d "$W" && test "$(git -C "$W" rev-parse --show-toplevel)" = "$W" || exit 2
mkdir -p "$O"
cd "$W" || exit 2
STEPS=${*:-build pack typecheck demo vitest verify regen}
for s in $STEPS; do
    git -C "$W" rev-parse --short HEAD > "$O/at-$s.txt"
    git -C "$W" status --porcelain --untracked-files=no >> "$O/at-$s.txt"
    case $s in
    build) $G --timeout 20 -- $S build -- npm run build > "$O/build.txt" 2>&1 ;;
    pack) $G --light --timeout 5 -- $S pack -- npm pack --dry-run --json --ignore-scripts > "$O/npm-pack-dry.json" 2> "$O/npm-pack-dry.err"
          python3 /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1130/tools/r3-ratchet.py \
              "$R/readings/base/npm-pack-dry.json" "$O/npm-pack-dry.json" > "$O/ratchet-diff.txt" ;;
    typecheck) $G --timeout 20 -- $S typecheck -- npm run typecheck > "$O/typecheck.txt" 2>&1 ;;
    demo) $G --timeout 20 -- $S demo -- npm run demo:dist:build > "$O/build-demo.txt" 2>&1 ;;
    vitest) $G --timeout 45 -- $S vitest -- npx vitest run --no-cache --maxWorkers=2 > "$O/vitest-full.txt" 2>&1 ;;
    verify) $G --timeout 20 -- $S verify -- npm run verify:package > "$O/verify-package.txt" 2>&1 ;;
    regen) $G --light --timeout 5 -- $S regen -- node scripts/regen-exports.mjs > "$O/regen-exports.txt" 2>&1 ;;
    esac
    echo "$(date '+%F %T') head $s exit $? at $(head -1 "$O/at-$s.txt")" >> "$R/logs/runs.log"
done
