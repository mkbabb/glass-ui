#!/usr/bin/env bash
# Runs critic/r2/probe.mjs on the critic's tree, base or cure, through the guard.
# Usage: probe-run.sh base|cure chromium|webkit
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/c2
side=$1; eng=$2
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
mkdir -p "$L/critic/r2/probe"
log="$L/critic/r2/probe/run-$side-$eng-$(date +%H%M%S).log"
lock=()
[ "$eng" = webkit ] && lock=(--exclusive webkit)
inner='set -e; cd "$T"; if [ "$side" = base ]; then git -C "$T" diff base -- src > "$L/critic/r2/src.diff"; [ -s "$L/critic/r2/src.diff" ] && git -C "$T" apply -R "$L/critic/r2/src.diff"; trap "git -C \"$T\" apply \"$L/critic/r2/src.diff\"" EXIT; fi; node "$L/critic/r2/probe.mjs" "$eng" "$side" "${only:-}"'
cd "$T" && ~/.claude/guard/guarded ${lock[@]+"${lock[@]}"} --timeout 20 -- \
    env T="$T" L="$L" side="$side" eng="$eng" only="${3:-}" bash -c "$inner" > "$log" 2>&1 || true
tail -c 3000 "$log"
