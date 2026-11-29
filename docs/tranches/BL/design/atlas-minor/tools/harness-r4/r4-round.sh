#!/usr/bin/env bash
# r4-round.sh: round 4's chain (build seat). Assembles trees/r4-harness from tools/harness
# (build-tree.sh, serve.sh, probe.mjs, app/), tools/harness-sci (SciPage.vue, sci-probe.mjs),
# tools/harness-r3 (r3-probe.mjs) and this folder (R3Page.vue with the frame time, R4Page.vue,
# entry.ts, r4-probe.mjs, judge-fold.mjs); builds trees/r4-base (release/11.1.1) and trees/r4-cure (round 4's
# cure); serves them on 5401 and 5402, and trees/r3-cure's build (round 3's cure, the control
# for the plate's raster) on 5403, each refused if its port is busy; then runs RUNS, a list of
# engine:step:tree[:lane[:cells]] steps, one at a time, each under the guard (WebKit under
# the exclusive lock). An r4 step's tree field may name several trees joined by + (one browser
# for all of them); its cells field joins cells by +, each with an optional @tree/tree list.
# A step the guard stops or refuses is logged and the chain goes on;
# nothing is retried. The servers stop on exit. SKIP_BUILD=1 reuses builds; BUILD names the
# trees to build.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; H="$T/r4-harness"
DATA="$ITEM/tools/data-r4"; LOGS="$ITEM/tools/logs-r4"
mkdir -p "$DATA" "$LOGS"
G=~/.claude/guard/guarded
stamp() { date "+%H:%M:%S"; }
rm -rf "$H"; mkdir -p "$H/app"
cp "$ITEM/tools/harness/build-tree.sh" "$ITEM/tools/harness/serve.sh" "$ITEM/tools/harness/probe.mjs" "$H/"
cp -R "$ITEM/tools/harness/app/." "$H/app/"
cp "$ITEM/tools/harness-sci/SciPage.vue" "$H/app/"
cp "$ITEM/tools/harness-sci/sci-probe.mjs" "$ITEM/tools/harness-r3/r3-probe.mjs" "$H/"
cp "$HERE/R3Page.vue" "$HERE/R4Page.vue" "$HERE/entry.ts" "$H/app/"
cp "$HERE/r4-probe.mjs" "$HERE/judge-fold.mjs" "$H/"
BUILD="${BUILD:-base cure}"
if [ "${SKIP_BUILD:-}" != 1 ]; then
    for t in $BUILD; do
        echo "$(stamp) build $t"; "$G" --timeout 20 -- "$H/build-tree.sh" "$T/r4-$t" > "$LOGS/build-$t.log" 2>&1; echo "$(stamp) build $t rc=$?"
    done
fi
port_of() { case "$1" in base) echo 5401;; cure) echo 5402;; cure3) echo 5403;; esac; }
dir_of() { case "$1" in base) echo "$T/r4-base";; cure) echo "$T/r4-cure";; cure3) echo "$T/r3-cure";; esac; }
TREES="base cure cure3"
for t in $TREES; do
    p=$(port_of $t)
    if lsof -nP -iTCP:$p -sTCP:LISTEN >/dev/null 2>&1; then echo "$(stamp) port $p is busy; stopping"; exit 3; fi
done
PIDS=""
for t in $TREES; do
    "$G" --light --timeout 88 -- "$H/serve.sh" "$(dir_of $t)" "$(port_of $t)" > "$LOGS/serve-$t.log" 2>&1 &
    PIDS="$PIDS $!"
done
trap 'kill $PIDS 2>/dev/null; wait $PIDS 2>/dev/null; echo "$(stamp) servers stopped"' EXIT
for t in $TREES; do
    p=$(port_of $t)
    for _ in $(seq 1 120); do curl -s -o /dev/null "http://127.0.0.1:$p/" && break; sleep 1; done
done
cd "$H"
for run in ${RUNS:-}; do
    IFS=: read -r engine step t lane cells <<< "$run"
    lane="${lane:-cpu}"; cells="${cells:-all}"
    ex=""; [ "$engine" = webkit ] && ex="--exclusive webkit"
    p=$(port_of "${t%%+*}")
    tag="$step-$engine-${t//+/-}"; [ "$engine" = chromium ] && [ "$step" = r4 ] && tag="$tag-$lane"
    [ -n "${TAG:-}" ] && tag="$tag-$TAG"
    case "$step" in
        builder) cmd="node probe.mjs $engine $p $DATA/$tag.json";;
        sci) cmd="node sci-probe.mjs $engine $p $DATA/$tag.json";;
        r3) cmd="node r3-probe.mjs $engine $p $DATA/$tag.json";;
        r4) pairs=""; for x in ${t//+/ }; do pairs="$pairs${pairs:+,}$x=$(port_of $x)"; done
            c="${cells//+/,}"; cmd="node r4-probe.mjs $engine $pairs $DATA/$tag.json ${c//\//+} $lane";;
    esac
    echo "$(stamp) $tag"
    # shellcheck disable=SC2086
    "$G" $ex --timeout 40 -- $cmd > "$LOGS/$tag.log" 2>&1
    echo "$(stamp) $tag rc=$?"
done
