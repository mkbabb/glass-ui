#!/usr/bin/env bash
# Runs unit test files on the base: the cure's src diff reversed inside the guarded run, then
# re-applied. Usage: unit-base.sh LOG FILE...
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/t
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
log=$1; shift
inner='set -e; cd "$T"; git -C "$T" diff -- src > "$L/work/src.diff"; [ -s "$L/work/src.diff" ] && git -C "$T" apply -R "$L/work/src.diff"; trap "git -C \"$T\" apply \"$L/work/src.diff\"" EXIT; npx vitest run --maxWorkers=2 "$@"'
cd "$T" && ~/.claude/guard/guarded --timeout 20 -- env T="$T" L="$L" bash -c "$inner" bash "$@" > "$log" 2>&1 || true
grep -E "Test Files|Tests " "$log" | tail -2
