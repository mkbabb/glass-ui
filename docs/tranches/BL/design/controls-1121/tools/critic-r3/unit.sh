#!/usr/bin/env bash
# unit.sh <tree> <log> <tests...>: vitest on a critic tree, one guarded light run, two workers.
# With OVER=<tree> that tree's copies of the files are laid over <tree> first and taken back after.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/controls-1121
t=$1; log=$2; shift 2
T="$L/trees/$t"
[ -d "$T/.git" ] || { echo "no tree $t"; exit 2; }
if [ -n "${OVER:-}" ]; then for f in "$@"; do mkdir -p "$(dirname "$T/$f")"; cp "$L/trees/$OVER/$f" "$T/$f"; done; fi
~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $*" > "$log" 2>&1
rc=$?
if [ -n "${OVER:-}" ]; then for f in "$@"; do if git -C "$T" cat-file -e "HEAD:$f" 2>/dev/null; then git -C "$T" checkout -- "$f"; else rm -f "$T/$f"; fi; done; fi
grep -E 'Test Files|Tests |FAIL|×' "$log" | grep -v ARMED | head -40
echo "rc=$rc"
