#!/usr/bin/env bash
# hspec11.sh <tree-dir> <label> <port> <engine>: MEASURE-11 part H5 (RU-246). Run INSIDE a guarded run. Serves
# <tree-dir>/dist-harness (m11/hbuild/hbuild11.sh) with vite preview on <port> (stopped on exit) and runs the tree's own
# three master-shared tests against it, by title, with GLASS_UI_DEMO_URL: `:545` (D-1) and `:1228` (k3) under
# tests-visual/playwright.config.ts, `:493` (the edge) under tests-visual/release-11-0-2.config.ts; Chromium's projects
# chromium-headless-new and coarse-touch, or WebKit's webkit and webkit-touch. --workers=1, retries 0. Reports:
# logs/m11-h5-specs/<label>.<engine>.<spec>.json.
set -u
H="$(cd "$(dirname "$0")/../.." && pwd)"; L="$H/../logs"; T="$1"; LAB="$2"; PORT="$3"; E="$4"; O="$L/m11-h5-specs"; mkdir -p "$O"
(cd "$T" && exec node node_modules/vite/bin/vite.js preview --config m11-harness.config.ts --host 127.0.0.1 --port "$PORT" --strictPort) > /dev/null 2>&1 &
SP=$!; trap 'kill $SP 2>/dev/null' EXIT
for _ in $(seq 1 60); do curl -sf -o /dev/null -m 3 "http://127.0.0.1:$PORT/tests-visual/release-11-0-2/press-harness.html" && break; sleep 0.5; done
run() { local cfg="$1" spec="$2" g="$3" tag="$4"; echo "-- $LAB $E $tag"
  # WebKit's projects as the config names them (playwright.config.ts has webkit; release-11-0-2.config.ts on the tip adds webkit-touch)
  if [ "$E" = webkit ]; then P1="--project=webkit"; grep -q '"webkit-touch"' "$T/tests-visual/$cfg" && P1="$P1 --project=webkit-touch"; else P1="--project=chromium-headless-new --project=coarse-touch"; fi; (cd "$T" && GLASS_UI_DEMO_URL="http://127.0.0.1:$PORT" PI_REPORT="$O/$LAB.$E.$tag.json" node node_modules/@playwright/test/cli.js test -c "tests-visual/$cfg" "tests-visual/$spec" -g "$g" $P1 --workers=1 --retries=0 --reporter=list 2>&1 | grep -E "✓|✘|passed|failed|skipped|Error:|expected|Received" | head -24); }
run playwright.config.ts release-10-1-3.spec.ts "clickless, cancel-less touch press" d1-545
run playwright.config.ts release-10-1-5.spec.ts "holds the fit law and rests round" k3-1228
run release-11-0-2.config.ts release-11-0-2.spec.ts "glass-border-floating colours the folded edge" edge-493
