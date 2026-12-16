#!/usr/bin/env bash
# Runs browser witness files on the base (v11.3.0's src: the cure's src diff reversed) or on
# the cure, in one engine, through the guard as a browser run.
# Usage: witness.sh base|cure chromium|webkit TAG FILE...
# Readings go to readings/<TAG>/<side>/. On the base the src diff is saved to work/src.diff,
# reversed only inside the guarded run, and re-applied when the run ends.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/t
side=$1; eng=$2; tag=$3; shift 3
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
out=$L/readings/$tag/$side
mkdir -p "$out" "$L/work"
log="$out/run-$eng-$(date +%H%M%S).log"
lock=()
[ "$eng" = webkit ] && lock=(--exclusive webkit)
inner='set -e; cd "$T"; if [ "$side" = base ]; then git -C "$T" diff -- src > "$L/work/src.diff"; [ -s "$L/work/src.diff" ] && git -C "$T" apply -R "$L/work/src.diff"; trap "git -C \"$T\" apply \"$L/work/src.diff\"" EXIT; fi; npx vitest run --config vitest.browser.config.ts --no-file-parallelism --reporter=verbose "$@"'
cd "$T" && ~/.claude/guard/guarded ${lock[@]+"${lock[@]}"} --timeout 40 -- \
    env GLASS_BROWSER="$eng" BM1_OUT="$out" BM1_FILM="${BM1_FILM:-}" T="$T" L="$L" side="$side" bash -c "$inner" bash "$@" > "$log" 2>&1 || true
grep -E "Tests |Test Files|REFUSED|refused" "$log" | tail -3
echo "log: $log"
