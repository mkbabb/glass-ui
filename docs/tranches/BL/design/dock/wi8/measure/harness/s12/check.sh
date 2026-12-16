#!/usr/bin/env bash
# check.sh <label>: MEASURE-12 part S. The source seat's per-item check on the worktree as it stands: typecheck
# (both projects; errors listed by file) and the vitest files that read the dock (s12/dockunits.txt, --maxWorkers=2),
# each under ~/.claude/guard/guarded. Log: logs/s12/<label>-check.txt.
set -u
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; H="$W/docs/tranches/BL/design/dock/wi8/measure/harness"
B=/Users/mkbabb/Programming/glass-ui/node_modules/.bin; G=~/.claude/guard/guarded; L="$H/../logs/s12/$1-check.txt"
cd "$W" || exit 9
{ echo "== $(date '+%F %T') check $1 at $(git rev-parse --short HEAD) (+ worktree) load $(sysctl -n vm.loadavg)"
  $G --light --timeout 15 -- sh -c "$B/vue-tsc --noEmit; $B/vue-tsc --noEmit -p tsconfig.test.json" 2>&1 | grep -E 'error TS' | sed -E 's/\(([0-9]+),[0-9]+\).*/ /' | sort | uniq -c | sed 's/^/typecheck: /'
  echo "typecheck done"
  $G --timeout 20 -- $B/vitest run $(grep -v '^#' "$H/s12/dockunits.txt" | tr '\n' ' ') --maxWorkers=2 2>&1 | grep -E '✓|×|FAIL|Test Files|Tests |AssertionError|Error:' | grep -v '✓' | head -80
} > "$L" 2>&1
cat "$L"
