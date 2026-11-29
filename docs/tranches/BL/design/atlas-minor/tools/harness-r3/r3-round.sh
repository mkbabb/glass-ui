#!/usr/bin/env bash
# r3-round.sh: round 3's chain (build seat). Assembles trees/r3-harness from tools/harness
# (build-tree.sh, serve.sh, probe.mjs, app/), tools/harness-sci (SciPage.vue, sci-probe.mjs)
# and this folder (R3Page.vue, entry.ts, r3-probe.mjs); builds trees/r3-base (release/11.1.1),
# trees/r3-cure (round 3's cure) and trees/r3-cure2 (round 2's cure); serves them on 5381,
# 5382 and 5383 (refused if busy); then, in Chromium and after it in WebKit under the
# exclusive lock, runs the builder's probe.mjs and the critic's sci-probe.mjs on base and
# cure, and r3-probe.mjs on all three. Each step under the guard, one at a time; a step the
# guard stops or refuses is logged and the chain goes on; nothing is retried. The servers
# stop on exit. SKIP_BUILD=1 reuses builds (BUILD names the trees to build instead);
# ENGINES, STEPS (builder sci r3) narrow it; RUNS lists engine:step:tree triples to run
# instead, in order (a diag step runs diag-ro.mjs); R3CELLS passes cells to r3-probe.mjs.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; H="$T/r3-harness"
DATA="$T/r3-data"; LOGS="$T/r3-logs"
mkdir -p "$DATA" "$LOGS"
G=~/.claude/guard/guarded
ENGINES="${ENGINES:-chromium webkit}"
STEPS="${STEPS:-builder sci r3}"
R3CELLS="${R3CELLS:-}"
stamp() { date "+%H:%M:%S"; }
rm -rf "$H"; mkdir -p "$H/app"
cp "$ITEM/tools/harness/build-tree.sh" "$ITEM/tools/harness/serve.sh" "$ITEM/tools/harness/probe.mjs" "$H/"
cp -R "$ITEM/tools/harness/app/." "$H/app/"
cp "$ITEM/tools/harness-sci/SciPage.vue" "$H/app/"
cp "$ITEM/tools/harness-sci/sci-probe.mjs" "$H/"
cp "$HERE/R3Page.vue" "$HERE/entry.ts" "$H/app/"
cp "$HERE/r3-probe.mjs" "$HERE/diag-ro.mjs" "$H/"
TREES="base cure cure2"
BUILD="${BUILD:-$TREES}"
if [ "${SKIP_BUILD:-}" != 1 ]; then
    for t in $BUILD; do
        echo "$(stamp) build $t"; "$G" --timeout 20 -- "$H/build-tree.sh" "$T/r3-$t" > "$LOGS/build-$t.log" 2>&1; echo "$(stamp) build $t rc=$?"
    done
fi
port_of() { case "$1" in base) echo 5381;; cure) echo 5382;; cure2) echo 5383;; esac; }
for t in $TREES; do
    p=$(port_of $t)
    if lsof -nP -iTCP:$p -sTCP:LISTEN >/dev/null 2>&1; then echo "$(stamp) port $p is busy; stopping"; exit 3; fi
done
PIDS=""
for t in $TREES; do
    "$G" --light --timeout 88 -- "$H/serve.sh" "$T/r3-$t" "$(port_of $t)" > "$LOGS/serve-$t.log" 2>&1 &
    PIDS="$PIDS $!"
done
trap 'kill $PIDS 2>/dev/null; wait $PIDS 2>/dev/null; echo "$(stamp) servers stopped"' EXIT
for t in $TREES; do
    p=$(port_of $t)
    for _ in $(seq 1 120); do curl -s -o /dev/null "http://127.0.0.1:$p/" && break; sleep 1; done
done
cd "$H"
if [ -z "${RUNS:-}" ]; then
    for engine in $ENGINES; do
        for step in $STEPS; do
            case "$step" in builder|sci) these="base cure";; r3) these="base cure cure2";; esac
            for t in $these; do RUNS="${RUNS:-} $engine:$step:$t"; done
        done
    done
fi
for run in $RUNS; do
    IFS=: read -r engine step t <<< "$run"
    ex=""; [ "$engine" = webkit ] && ex="--exclusive webkit"
    p=$(port_of $t)
    case "$step" in
        builder) cmd="node probe.mjs $engine $p $DATA/builder-$engine-$t.json";;
        sci) cmd="node sci-probe.mjs $engine $p $DATA/sci-$engine-$t.json";;
        r3) cmd="node r3-probe.mjs $engine $p $DATA/r3-$engine-$t.json $R3CELLS";;
        diag) cmd="node diag-ro.mjs $engine $p $DATA/diag-$engine-$t.json";;
    esac
    echo "$(stamp) $step $engine $t"
    # shellcheck disable=SC2086
    "$G" $ex --timeout 40 -- $cmd > "$LOGS/$step-$engine-$t.log" 2>&1
    echo "$(stamp) $step $engine $t rc=$?"
done
