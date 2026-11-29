#!/usr/bin/env bash
# s5-round.sh (round 4's SCI critic): serves trees/sci5-cure on 5411 and trees/sci5-base on 5412
# (each built with tools/harness/build-tree.sh from trees/sci5-harness, which holds the builder's
# pages and probes as tools/harness-r4/r4-round.sh assembles them), then runs RUNS one step at a
# time, each under the guard (WebKit under the exclusive lock). A step the guard stops or refuses
# is logged and the chain goes on; nothing is retried. The servers stop on exit.
#   RUNS entries: engine:blur:lane[:VAR=v,VAR=v] (s5-blur.mjs with those variables, DSF and STOPS
#   from the environment), engine:r3rc:-:cells (round 3's cells on the cure, frame cost kept)
#   or engine:r4:lane:cells (cells joined by +, each cell@tree/tree)
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; H="$T/sci5-harness"
DATA="$ITEM/tools/data-sci5"; LOGS="$ITEM/tools/logs-sci5"
mkdir -p "$DATA" "$LOGS"
G=~/.claude/guard/guarded
stamp() { date "+%H:%M:%S"; }
cp "$HERE/s5-blur.mjs" "$HERE/r3-probe-rc.mjs" "$H/"
for p in 5411 5412; do
    if lsof -nP -iTCP:$p -sTCP:LISTEN >/dev/null 2>&1; then echo "$(stamp) port $p is busy; stopping"; exit 3; fi
done
"$G" --light --timeout 80 -- "$H/serve.sh" "$T/sci5-cure" 5411 > "$LOGS/serve-cure.log" 2>&1 &
P1=$!
"$G" --light --timeout 80 -- "$H/serve.sh" "$T/sci5-base" 5412 > "$LOGS/serve-base.log" 2>&1 &
P2=$!
trap 'kill $P1 $P2 2>/dev/null; wait $P1 $P2 2>/dev/null; echo "$(stamp) servers stopped"' EXIT
for p in 5411 5412; do
    for _ in $(seq 1 120); do curl -s -o /dev/null "http://127.0.0.1:$p/" && break; sleep 1; done
done
cd "$H"
for run in ${RUNS:-}; do
    IFS=: read -r engine step lane cells <<< "$run"
    ex=""; [ "$engine" = webkit ] && ex="--exclusive webkit"
    case "$step" in
        blur) opts="${cells:-}"; tag="blur-$engine-$lane${TAGS:+-}${TAGS:-}"; n=$(( ${n:-0} + 1 )); tag="$tag-$n"
              cmd="env ${opts//,/ } SAVE=1 node s5-blur.mjs $engine 5411 $DATA/$tag.json $lane ${DSF:-1,2} ${STOPS:-0.5,0.85}";;
        r3rc) tag="r3rc-$engine"; cmd="node r3-probe-rc.mjs $engine 5411 $DATA/$tag.json ${cells//+/,}";;
        r4) tag="r4-$engine-$lane"; c="${cells//+/,}"; cmd="node r4-probe.mjs $engine cure=5411,base=5412 $DATA/$tag.json ${c//\//+} $lane";;
    esac
    echo "$(stamp) $tag"
    # shellcheck disable=SC2086
    "$G" $ex --timeout 40 -- $cmd > "$LOGS/$tag.log" 2>&1
    echo "$(stamp) $tag rc=$?"
done
