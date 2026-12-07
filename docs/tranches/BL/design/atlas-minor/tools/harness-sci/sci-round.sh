#!/usr/bin/env bash
# sci-round.sh: the SCI critic's chain. To run it, copy tools/harness/{app,build-tree.sh,serve.sh,probe.mjs}
# and this folder into trees/sci3-harness (SciPage.vue and entry.ts into its app/), next to
# trees/sci3-base and trees/sci3-cure (git archives of release/11.1.1, the cure applied to one).
# Builds sci3-base and sci3-cure with this folder's app,
# serves them on 5397 and 5398 (refused if busy), runs the builder's probe.mjs and sci-probe.mjs
# on each in Chromium, then in WebKit under the exclusive lock, and stops the servers on exit.
# Each step under the guard, one at a time; a step the guard stops or refuses is logged and the
# chain goes on; nothing is retried. SKIP_BUILD=1 reuses builds; SKIP_BUILDER=1 / SKIP_SCI=1.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(cd "$HERE/.." && pwd)"
BASE="$T/sci3-base"; CURE="$T/sci3-cure"
DATA="$T/sci3-data"; LOGS="$T/sci3-logs"
mkdir -p "$DATA" "$LOGS"
G=~/.claude/guard/guarded
ENGINES="${ENGINES:-chromium webkit}"
SCELLS="${SCELLS:-}"
stamp() { date "+%H:%M:%S"; }
if [ "${SKIP_BUILD:-}" != 1 ]; then
    echo "$(stamp) build base"; "$G" --timeout 20 -- "$HERE/build-tree.sh" "$BASE" > "$LOGS/build-base.log" 2>&1; echo "$(stamp) build base rc=$?"
    echo "$(stamp) build cure"; "$G" --timeout 20 -- "$HERE/build-tree.sh" "$CURE" > "$LOGS/build-cure.log" 2>&1; echo "$(stamp) build cure rc=$?"
fi
PB=5397; PC=5398
for port in $PB $PC; do
    if lsof -nP -iTCP:$port -sTCP:LISTEN >/dev/null 2>&1; then echo "$(stamp) port $port is busy; stopping"; exit 3; fi
done
"$G" --light --timeout 88 -- "$HERE/serve.sh" "$BASE" $PB > "$LOGS/serve-base.log" 2>&1 &
SB=$!
"$G" --light --timeout 88 -- "$HERE/serve.sh" "$CURE" $PC > "$LOGS/serve-cure.log" 2>&1 &
SC=$!
trap 'kill $SB $SC 2>/dev/null; wait $SB $SC 2>/dev/null; echo "$(stamp) servers stopped"' EXIT
for port in $PB $PC; do
    for _ in $(seq 1 120); do curl -s -o /dev/null "http://127.0.0.1:$port/" && break; sleep 1; done
done
cd "$HERE"
for engine in $ENGINES; do
    ex=""; [ "$engine" = webkit ] && ex="--exclusive webkit"
    for build in base cure; do
        port=$PB; [ "$build" = cure ] && port=$PC
        if [ "${SKIP_SCI:-}" != 1 ]; then
            echo "$(stamp) sci-probe $engine $build"
            # shellcheck disable=SC2086
            "$G" $ex --timeout 30 -- node sci-probe.mjs "$engine" "$port" "$DATA/sci-$engine-$build.json" $SCELLS > "$LOGS/sci-probe-$engine-$build.log" 2>&1
            echo "$(stamp) sci-probe $engine $build rc=$?"
        fi
        if [ "${SKIP_BUILDER:-}" != 1 ]; then
            echo "$(stamp) builder-probe $engine $build"
            # shellcheck disable=SC2086
            "$G" $ex --timeout 30 -- node probe.mjs "$engine" "$port" "$DATA/builder-$engine-$build.json" > "$LOGS/builder-probe-$engine-$build.log" 2>&1
            echo "$(stamp) builder-probe $engine $build rc=$?"
        fi
    done
done
