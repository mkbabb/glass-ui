#!/usr/bin/env bash
# heads.sh: the critic's reads of the landed head in its own tree (trees/critic, branch
# landed, the release head's tree outside docs/): build, typecheck after it, demo build,
# vitest, verify:package; each under guarded, one after another. Logs in r1/head/.
set -uo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/trees/critic
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/critic/r1/head
G=/Users/mkbabb/.claude/guard/guarded
cd "$T" || exit 1
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
[ "$(git -C "$T" branch --show-current)" = landed ] || exit 1
echo "tree $(git -C "$T" rev-parse --short HEAD) $(date '+%H:%M:%S')" > "$L/heads.txt"
run() { local n="$1"; shift; local t0=$(date +%s); "$@" > "$L/$n.log" 2>&1; local rc=$?; echo "$(date '+%H:%M:%S') $n rc $rc $(( $(date +%s) - t0 ))s" >> "$L/heads.txt"; }
run build $G --timeout 20 -- npm run build
run typecheck $G --light --timeout 20 -- npm run typecheck
run demo $G --timeout 20 -- npm run demo:dist:build
run vitest $G --timeout 45 -- npx vitest run --maxWorkers=2
run verify $G --light --timeout 15 -- npm run verify:package
echo "done $(date '+%H:%M:%S')" >> "$L/heads.txt"
