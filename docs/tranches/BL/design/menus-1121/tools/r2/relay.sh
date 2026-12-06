#!/usr/bin/env bash
# relay.sh build | run <engine>: repin-leave's same-frame re-lay and scroll, read with SCROLL_N=2
# on this lane's base and cure. `build` clones r2-base and r2-cure into r2-rl-base and r2-rl-cure
# (node_modules a symlink, tracked in the trees' base commit) and builds repin-leave's round-6 pages into each (its harness/r6/build.sh,
# which writes only into the tree). `run` serves each tree's dist-demo (a child of this run, stopped
# on exit) and runs the round-5 critic's relay suite (critic5/probe5r.mjs) into readings/r2-relay.
# Run each step under the guard. Reads repin-leave's folder, writes only here and in the trees.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121
RL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/repin-leave
OUT=$L/readings/r2-relay
case "$1" in
  build)
    for t in base cure; do
      S=$L/trees/r2-$t; D=$L/trees/r2-rl-$t
      [ -d "$S/.git" ]
      [ -e "$D" ] || git clone -q --no-hardlinks "$S" "$D"
      [ -L "$D/node_modules" ] || ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$D/node_modules"
      bash "$RL/harness/r6/build.sh" "$D" 2>&1 | grep -v 'resolve at build time' | tail -3
    done ;;
  run)
    ENGINE=$2
    for t in base cure; do
      D=$L/trees/r2-rl-$t
      [ -f "$D/dist-demo/index.html" ]
      PORT=$((7300 + RANDOM % 300))
      bash "$RL/harness/r6/serve.sh" "$D" "$PORT" > "$OUT/serve-$t-$ENGINE.log" 2>&1 &
      SERVE=$!
      trap 'kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true' EXIT
      for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
      kill -0 $SERVE 2>/dev/null || { echo "the server did not start" >&2; exit 3; }
      rm -f "$OUT/$t-$ENGINE-sn2.jsonl"
      SCROLL_N=2 HANG_MS=30000 node "$RL/critic5/probe5r.mjs" "$ENGINE" "$PORT" "$OUT/$t-$ENGINE-sn2.jsonl" relay > "$OUT/$t-$ENGINE-sn2.out" 2>&1 || echo "probe exit $?"
      echo "$(date +%T) $t $ENGINE: $(wc -l < "$OUT/$t-$ENGINE-sn2.jsonl") cells"
      kill $SERVE 2>/dev/null; wait $SERVE 2>/dev/null || true
      trap - EXIT
    done ;;
esac
