#!/usr/bin/env bash
# witness-on-stack.sh <row> <out> <test files...>: runs a row's new witnesses against the
# stack's source (the base), to read them red; the tree returns to the row after.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
row=$1; out=$2; shift 2
cd "$T"
git -C "$T" checkout -q stack
for f in "$@"; do mkdir -p "$(dirname "$T/$f")"; git -C "$T" show "$row:$f" > "$T/$f"; done
~/.claude/guard/guarded --light --timeout 10 -- npx vitest run "$@" --maxWorkers=2 > "$out" 2>&1 || true
for f in "$@"; do rm -f -- "${T:?}/${f:?}"; done
git -C "$T" checkout -q "$row"
git -C "$T" rev-parse --abbrev-ref HEAD
