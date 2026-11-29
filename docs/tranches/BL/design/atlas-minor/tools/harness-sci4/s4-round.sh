#!/usr/bin/env bash
# s4-round.sh: the round-3 SCI critic's chain. Assembles trees/sci4-harness from tools/harness
# (build-tree.sh, serve.sh, probe.mjs, app/), tools/harness-sci (SciPage.vue, sci-probe.mjs),
# tools/harness-r3 (R3Page.vue, r3-probe.mjs) and this folder (S4Page.vue, entry.ts,
# s4-probe.mjs); builds trees/sci4-base (release/11.1.1) and trees/sci4-cure (cure.patch) unless
# SKIP_BUILD=1; serves them on 5395 and 5396 (refused if busy); then runs RUNS, a list of
# engine:step:tree triples (step: builder, sci, r3, s4; CELLS_<step> narrows a step's cells), each
# under the guard, WebKit under the exclusive lock. A step the guard stops or refuses is logged
# and the chain goes on; nothing is retried. The servers stop on exit.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; H="$T/sci4-harness"
DATA="$T/sci4-data"; LOGS="$T/sci4-logs"
mkdir -p "$DATA" "$LOGS"
G=~/.claude/guard/guarded
stamp() { date "+%H:%M:%S"; }
rm -rf "$H"; mkdir -p "$H/app"
cp "$ITEM/tools/harness/build-tree.sh" "$ITEM/tools/harness/serve.sh" "$ITEM/tools/harness/probe.mjs" "$H/"
cp -R "$ITEM/tools/harness/app/." "$H/app/"
cp "$ITEM/tools/harness-sci/SciPage.vue" "$H/app/"
cp "$ITEM/tools/harness-sci/sci-probe.mjs" "$H/"
cp "$ITEM/tools/harness-r3/R3Page.vue" "$H/app/"
cp "$ITEM/tools/harness-r3/r3-probe.mjs" "$H/"
cp "$HERE/S4Page.vue" "$HERE/entry.ts" "$H/app/"
cp "$HERE/s4-probe.mjs" "$H/"
port_of() { case "$1" in base) echo 5395;; cure) echo 5396;; esac; }
if [ "${SKIP_BUILD:-}" != 1 ]; then
    for t in ${BUILD:-base cure}; do
        echo "$(stamp) build $t"; "$G" --timeout 20 -- "$H/build-tree.sh" "$T/sci4-$t" > "$LOGS/build-$t.log" 2>&1; echo "$(stamp) build $t rc=$?"
    done
fi
for t in base cure; do
    if lsof -nP -iTCP:"$(port_of $t)" -sTCP:LISTEN >/dev/null 2>&1; then echo "$(stamp) port $(port_of $t) is busy; stopping"; exit 3; fi
done
PIDS=""
for t in base cure; do
    "$G" --light --timeout 88 -- "$H/serve.sh" "$T/sci4-$t" "$(port_of $t)" > "$LOGS/serve-$t.log" 2>&1 &
    PIDS="$PIDS $!"
done
trap 'kill $PIDS 2>/dev/null; wait $PIDS 2>/dev/null; echo "$(stamp) servers stopped"' EXIT
for t in base cure; do
    for _ in $(seq 1 120); do curl -s -o /dev/null "http://127.0.0.1:$(port_of $t)/" && break; sleep 1; done
done
cd "$H"
for run in ${RUNS:-}; do
    IFS=: read -r engine step t <<< "$run"
    ex=""; [ "$engine" = webkit ] && ex="--exclusive webkit"
    p=$(port_of "$t")
    case "$step" in
        builder) cmd="node probe.mjs $engine $p $DATA/builder-$engine-$t.json";;
        sci) cmd="node sci-probe.mjs $engine $p $DATA/sci-$engine-$t.json ${CELLS_sci:-}";;
        r3) cmd="node r3-probe.mjs $engine $p $DATA/r3-$engine-$t.json ${CELLS_r3:-}";;
        s4) cmd="node s4-probe.mjs $engine $p $DATA/s4-$engine-$t.json ${CELLS_s4:-}";;
    esac
    echo "$(stamp) $step $engine $t"
    # shellcheck disable=SC2086
    "$G" $ex --timeout 40 -- $cmd > "$LOGS/$step-$engine-$t.log" 2>&1
    echo "$(stamp) $step $engine $t rc=$?"
done
