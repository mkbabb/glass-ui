#!/usr/bin/env bash
# run-check.sh <outdir>: previews the tree's dist-v9 (5653) and runs check-overflow.mjs over
# the twelve demo routes of v8's check (../v8/run-check.sh), Chromium, 390 touch and 1440
# light, for comparison with record/inspect/v8/check-{base,v8}.chromium.json; the server
# stops on exit. TREE defaults to ../../../trees/v9.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TREE="${TREE:-$HERE/../../../trees/v9}"
OUTDIR="$(cd "$1" && pwd)"
CHECK="$HERE/../../../check-overflow.mjs"
cd "$TREE"
if curl -s -o /dev/null --max-time 2 "http://127.0.0.1:5653/"; then echo "port 5653 is served"; exit 2; fi
node node_modules/vite/bin/vite.js preview --config demo/vite.demo-dist.config.ts --outDir dist-v9 --host 127.0.0.1 --port 5653 --strictPort > "$TREE/serve-5653.log" 2>&1 &
P=$!
trap 'kill $P 2>/dev/null; wait $P 2>/dev/null' EXIT
for i in $(seq 1 80); do curl -sf -o /dev/null "http://127.0.0.1:5653/" && break; sleep 0.25; done
ROUTES="containers/configurator containers/sheet navigation/tabs motion/springs forms/labeled-field forms/toggle data/timeline dock/nav dock/rail dock/chrome substrates/aurora substrates/blob"
args=()
for r in $ROUTES; do args+=(--url "http://127.0.0.1:5653/$r"); done
node "$CHECK" "${args[@]}" --cells 390t-light,1440-light --settle 1500 --json "$OUTDIR/check-v9.chromium.json" > "$OUTDIR/check-v9.log" 2>&1
echo "v9 check exit $?"
