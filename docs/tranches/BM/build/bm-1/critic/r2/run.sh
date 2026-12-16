#!/usr/bin/env bash
# Critic round 2: runs browser test files (or a probe) on the critic's own tree, base or cure,
# in one engine, through the guard. Usage: run.sh base|cure chromium|webkit TAG FILE...
# On base, the cure's src diff is reversed inside the guarded run and put back on exit.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/c2
side=$1; eng=$2; tag=$3; shift 3
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
out=$L/critic/r2/$tag/$side
mkdir -p "$out"
log="$out/run-$eng-$(date +%H%M%S).log"
lock=()
[ "$eng" = webkit ] && lock=(--exclusive webkit)
inner='set -e; cd "$T"; if [ "$side" = base ]; then git -C "$T" diff base -- src > "$L/critic/r2/src.diff"; [ -s "$L/critic/r2/src.diff" ] && git -C "$T" apply -R "$L/critic/r2/src.diff"; trap "git -C \"$T\" apply \"$L/critic/r2/src.diff\"" EXIT; fi; npx vitest run --config vitest.browser.config.ts --no-file-parallelism --reporter=verbose "$@"'
cd "$T" && ~/.claude/guard/guarded ${lock[@]+"${lock[@]}"} --timeout 40 -- \
    env GLASS_BROWSER="$eng" BM1_OUT="$out" T="$T" L="$L" side="$side" bash -c "$inner" bash "$@" > "$log" 2>&1 || true
grep -E "Tests |Test Files|REFUSED|refused|DISK" "$log" | tail -4
echo "log: $log"
