#!/usr/bin/env bash
# Runs one of the lane's probes on the lane's tree through the guard as a browser run, on the
# base (the cure's src diff reversed inside the run, put back as it ends) or on the cure.
# Usage: probe-run.sh base|cure chromium|webkit PROBE.mjs
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/t
side=$1; eng=$2; probe=$3
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
mkdir -p "$L/readings/probe" "$L/work"
log="$L/readings/probe/run-$(basename "$probe" .mjs)-$side-$eng-$(date +%H%M%S).log"
lock=()
[ "$eng" = webkit ] && lock=(--exclusive webkit)
inner='set -e; cd "$T"; if [ "$side" = base ]; then git -C "$T" diff -- src > "$L/work/src.diff"; [ -s "$L/work/src.diff" ] && git -C "$T" apply -R "$L/work/src.diff"; trap "git -C \"$T\" apply \"$L/work/src.diff\"" EXIT; fi; node "$L/tools/$probe" "$eng" "$side"'
cd "$T" && ~/.claude/guard/guarded ${lock[@]+"${lock[@]}"} --timeout 20 -- \
    env ONLY_KEY="${ONLY_KEY:-}" T="$T" L="$L" side="$side" eng="$eng" probe="$probe" bash -c "$inner" > "$log" 2>&1 || true
tail -c 6000 "$log"
echo "log: $log"
