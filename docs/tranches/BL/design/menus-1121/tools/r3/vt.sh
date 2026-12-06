#!/usr/bin/env bash
# vt.sh <tree> <log> [files...]: vitest over the given test files (default: every test file the cure
# tree's master changes from its base), --maxWorkers=2, one guarded run.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121
T="$L/trees/$1"; LOG="$2"; shift 2
[ -d "$T/.git" ]
C="$L/trees/r3-cure"
if [ $# -eq 0 ]; then
  B=$(git -C "$C" log --format=%h --grep='^base ' -1)
  F=($(git -C "$C" diff --name-only "$B" master -- tests))
else F=("$@"); fi
cd "$T" && ~/.claude/guard/guarded --timeout 15 -- npx vitest run --maxWorkers=2 "${F[@]}" > "$LOG" 2>&1 || true
grep -E 'Test Files|Tests ' "$LOG" | tail -2
