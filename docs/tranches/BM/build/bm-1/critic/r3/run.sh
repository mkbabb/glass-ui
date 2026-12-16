#!/usr/bin/env bash
# The critic's round-3 runner: browser test files on the base (the cure's src diff reversed
# inside the guarded run) or on the cure, in one engine, in the critic's tree.
# Usage: run.sh base|cure chromium|webkit TAG FILE...
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/c2
C=$L/critic/r3
side=$1; eng=$2; tag=$3; shift 3
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
out=$C/$tag/$side
mkdir -p "$out"
log="$out/run-$eng-$(date +%H%M%S).log"
lock=()
[ "$eng" = webkit ] && lock=(--exclusive webkit)
inner='set -e; cd "$T"; if [ "$side" = base ]; then git -C "$T" diff base -- src > "$C/src.diff"; [ -s "$C/src.diff" ] && git -C "$T" apply -R "$C/src.diff"; trap "git -C \"$T\" apply \"$C/src.diff\"" EXIT; fi; npx vitest run --config vitest.browser.config.ts --no-file-parallelism --reporter=verbose "$@"'
cd "$T" && ~/.claude/guard/guarded ${lock[@]+"${lock[@]}"} --timeout 45 -- \
    env GLASS_BROWSER="$eng" BM1_OUT="$out" T="$T" L="$L" C="$C" side="$side" bash -c "$inner" bash "$@" > "$log" 2>&1 || true
grep -E "Tests |Test Files|REFUSED|refused" "$log" | tail -3
echo "log: $log"
