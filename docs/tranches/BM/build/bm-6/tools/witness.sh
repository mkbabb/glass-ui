#!/usr/bin/env bash
# Runs witness files on the base (v11.3.0's src: the cure's src diff reversed) or on the
# cure, in one engine, through the guard, as a browser run (the engine is named in the
# command). Usage: witness.sh base|cure chromium|webkit FILE...
# Readings go to readings/${ROUND:-r3}/<side>/. On the base the src diff is saved to work/src.diff and
# reversed only inside the guarded run, and re-applied when the run ends.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-6
T=$L/trees/base
side=$1; eng=$2; shift 2
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
out=$L/readings/${ROUND:-r3}/$side
mkdir -p "$out"
log="$out/run-$eng-$(date +%H%M%S).log"
lock=()
[ "$eng" = webkit ] && lock=(--exclusive webkit)
inner='set -e; cd "$T"; if [ "$side" = base ]; then git -C "$T" diff -- src > "$L/work/src.diff"; [ -s "$L/work/src.diff" ] && git -C "$T" apply -R "$L/work/src.diff"; trap "git -C \"$T\" apply \"$L/work/src.diff\"" EXIT; fi; npx vitest run --config vitest.browser.config.ts --no-file-parallelism "$@"'
cd "$T" && ~/.claude/guard/guarded ${lock[@]+"${lock[@]}"} --timeout 30 -- \
    env GLASS_BROWSER="$eng" PRESENT_OUT="$out" T="$T" L="$L" side="$side" bash -c "$inner" bash "$@" > "$log" 2>&1 || true
grep -E "Tests |Test Files|REFUSED|refused" "$log" | tail -3
