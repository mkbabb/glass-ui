#!/usr/bin/env bash
# vt.sh: the critic's vitest reads, one guarded run at a time, --maxWorkers=2.
#  1. the cure's changed test files plus the select, command, menu, dialog, tooltip and motion folders, on c3-cure;
#  2. the cure's changed test files over the base source (c3-rows with src/ taken from its base commit,
#     then put back), so each new case shows whether it bites.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121
O=$L/readings/crit-r3
C=$L/trees/c3-cure
R=$L/trees/c3-rows
G=~/.claude/guard/guarded
[ -d "$C/.git" ] && [ -d "$R/.git" ]
B=$(git -C "$R" log --format=%h --grep='^base ' -1)
F=($(git -C "$R" diff --name-only "$B" master -- tests))
cd "$C" && $G --timeout 20 -- npx vitest run --maxWorkers=2 "${F[@]}" tests/components/select tests/components/command tests/components/menu tests/components/dialog tests/composables/motion tests/components/data-table tests/components/_shared > "$O/vitest-cure-lane.log" 2>&1 || true
grep -E 'Test Files|Tests ' "$O/vitest-cure-lane.log" | tail -2
git -C "$R" checkout "$B" -- src
cd "$R" && $G --timeout 20 -- npx vitest run --maxWorkers=2 "${F[@]}" > "$O/vitest-tests-over-base.log" 2>&1 || true
git -C "$R" checkout master -- src
git -C "$R" status --short | head -5
grep -E 'Test Files|Tests ' "$O/vitest-tests-over-base.log" | tail -2
grep -E '^\s+(×|✗|FAIL)' "$O/vitest-tests-over-base.log" | head -60
