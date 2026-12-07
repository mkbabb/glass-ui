#!/usr/bin/env bash
# heads.sh: the release worktree's head reads in order, each under guarded and this seat's lock:
# build, typecheck (after the build), demo build, the boot-graph gate on that demo build, vitest,
# test:browser, verify:package. Logs in ~/.dev-logs/glass-1121/land3/head/.
set -uo pipefail
W=/Users/mkbabb/Programming/.glass-release-1121
L=/Users/mkbabb/.dev-logs/glass-1121/land3/head
LK=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/tools/seatlock.py
G=/Users/mkbabb/.claude/guard/guarded
mkdir -p "$L"
[ -d "$W" ] || exit 1
cd "$W" || exit 1
[ "$(git -C "$W" rev-parse --show-toplevel)" = "$W" ] || exit 1
echo "head $(git -C "$W" rev-parse --short HEAD)" > "$L/heads.txt"
run() { local n="$1"; shift; local t0=$(date +%s); python3 "$LK" "$@" > "$L/$n.log" 2>&1; local rc=$?; echo "$(date '+%H:%M:%S') $n rc $rc $(( $(date +%s) - t0 ))s" | tee -a "$L/heads.txt"; }
run build $G --timeout 20 -- npm run build
run typecheck $G --light --timeout 20 -- npm run typecheck
run demo $G --timeout 20 -- npm run demo:dist:build
run bootgraph $G --light --timeout 10 -- npx vitest run --maxWorkers=2 tests/gates/boot-graph.test.ts
run vitest $G --timeout 45 -- npx vitest run --maxWorkers=2
run browser $G --timeout 30 -- npm run test:browser -- --maxWorkers=2
run verify $G --light --timeout 15 -- npm run verify:package
