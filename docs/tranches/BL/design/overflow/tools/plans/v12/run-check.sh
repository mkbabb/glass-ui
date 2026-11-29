#!/usr/bin/env bash
# run-check.sh (v12) <outdir> chromium: previews the tree's dist-base (5736), dist-v11 (5737)
# and dist-v12 (5738) and runs check-overflow.mjs, Chromium, 390 touch and 1440 light: over the
# twelve demo routes of v8's check on the base and v12, and over the fifth critic's page
# (/sci4.html, its five 200 px columns each holding one open layer) on all three. The servers
# stop on exit. The engine argument is always chromium; it names the run as a browser run to
# the guard. TREE defaults to ../../../trees/v11.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="${TREE:-$HERE/../../../trees/v11}"
OUTDIR="$(cd "$1" && pwd)"
CHECK="$HERE/../../../check-overflow.mjs"
cd "$TREE"
for p in 5736 5737 5738; do if curl -s -o /dev/null --max-time 2 "http://127.0.0.1:$p/"; then echo "port $p is served"; exit 2; fi; done
PIDS=()
for b in base:5736 v11:5737 v12:5738; do
  node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir "dist-${b%%:*}" --host 127.0.0.1 --port "${b#*:}" --strictPort > "$TREE/serve-${b#*:}.log" 2>&1 &
  PIDS+=($!)
done
trap 'kill "${PIDS[@]}" 2>/dev/null; wait "${PIDS[@]}" 2>/dev/null' EXIT
for p in 5736 5737 5738; do for i in $(seq 1 80); do curl -sf -o /dev/null "http://127.0.0.1:$p/" && break; sleep 0.25; done; done
ROUTES="containers/configurator containers/sheet navigation/tabs motion/springs forms/labeled-field forms/toggle data/timeline dock/nav dock/rail dock/chrome substrates/aurora substrates/blob"
for b in base:5736 v12:5738; do
  name=${b%%:*}; port=${b#*:}
  args=()
  for r in $ROUTES; do args+=(--url "http://127.0.0.1:$port/$r"); done
  node "$CHECK" "${args[@]}" --cells 390t-light,1440-light --settle 1500 --json "$OUTDIR/check-$name.chromium.json" > "$OUTDIR/check-$name.log" 2>&1
  echo "$name check exit $?"
done
for b in base:5736 v11:5737 v12:5738; do
  name=${b%%:*}; port=${b#*:}
  node "$CHECK" --url "http://127.0.0.1:$port/sci4.html" --cells 390t-light,1440-light --settle 1500 --json "$OUTDIR/check-sci4-$name.chromium.json" > "$OUTDIR/check-sci4-$name.log" 2>&1
  echo "$name sci4 check exit $?"
done
