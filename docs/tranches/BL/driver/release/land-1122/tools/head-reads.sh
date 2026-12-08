#!/usr/bin/env bash
# head-reads.sh <step>...: the release head's reads in the worktree, each step its own guarded
# call, in turn; logs in $O (default ~/.dev-logs/glass-1122/head)/<step>.log, a line per step here.
# Steps: build typecheck demo boot vitest browser package pack (npm pack after the build, unpacked,
# and tools/bytes.py against the published 11.2.1 tarball's tree).
set -uo pipefail
W=/Users/mkbabb/Programming/.glass-release-1122
O=${O:-$HOME/.dev-logs/glass-1122/head}
G=$HOME/.claude/guard/guarded
mkdir -p "$O"
[ -d "$W/src" ] || exit 1
cd "$W" || exit 1
for step in "$@"; do
  case $step in
    build) run=("$G" --timeout 30 -- npm run build) ;;
    typecheck) run=("$G" --light --timeout 20 -- npm run typecheck) ;;
    demo) run=("$G" --timeout 30 -- npm run demo:dist:build) ;;
    boot) run=("$G" --light --timeout 10 -- node node_modules/vitest/vitest.mjs run tests/gates/boot-graph.test.ts) ;;
    vitest) run=("$G" --timeout 60 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2) ;;
    browser) run=("$G" --timeout 30 -- node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=1) ;;
    package) run=("$G" --timeout 20 -- npm run verify:package) ;;
    pack) mkdir -p "$O/pack/x"; run=("$G" --light --timeout 10 -- bash -c "npm pack --ignore-scripts --pack-destination '$O/pack' > /dev/null && tar -xzf '$O'/pack/*.tgz -C '$O/pack/x' && python3 -I /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122/tools/bytes.py \"$HOME/.dev-logs/glass-1122/ref1121/x/package\" '$O/pack/x/package'") ;;
    *) echo "no step $step"; continue ;;
  esac
  t0=$(date '+%H:%M:%S')
  "${run[@]}" > "$O/$step.log" 2>&1
  rc=$?
  echo "$step $t0 to $(date '+%H:%M:%S') rc $rc $(grep -E '^ +(Test Files|Tests) ' "$O/$step.log" | tr -s ' ' | tr '\n' ' ')"
done
