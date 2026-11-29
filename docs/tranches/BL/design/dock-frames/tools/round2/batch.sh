#!/usr/bin/env bash
# batch.sh <chromium|webkit>: one engine's round-2 runs in sequence, run inside one guard call
# by run-all.sh. Each step's output goes to readings/log-<step>.txt.
set -u
E="$1"
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
R="$HERE/readings"
cd "$REC"
step() { local name="$1"; shift; echo "[$(date '+%H:%M:%S')] start $name"; "$@" > "$R/log-$name.txt" 2>&1; echo "[$(date '+%H:%M:%S')] end $name exit $?"; }
if [ "$E" = chromium ]; then
  step probe-chromium-insert node tools/round2/probe.mjs chromium "$R/probe-chromium-insert.json" r2-base,r1-cure insert
  step witness-chromium node tools/root/witness.mjs chromium "$R/witness-chromium.json" r2-base,r2-cure
  step second-chromium node tools/second/probe.mjs chromium "$R/second-probe-chromium.json" r2-base,r2-cure
  step fold-spec-chromium bash -c 'cd trees/r2-cure && CI=1 GLASS_UI_DEMO_PORT=5847 PI_REPORT=.cache/fold-chromium.json node node_modules/@playwright/test/cli.js test -c tests-visual/playwright.config.ts tests-visual/release-11-0-2.spec.ts -g "fold · a" --project=chromium-headless-new --workers=1'
else
  step probe-webkit node tools/round2/probe.mjs webkit "$R/probe-webkit.json" r2-base,r1-cure,r2-cure
  step witness-webkit node tools/root/witness.mjs webkit "$R/witness-webkit.json" r2-base,r2-cure
  step second-webkit node tools/second/probe.mjs webkit "$R/second-probe-webkit.json" r2-base,r2-cure
  step fold-spec-webkit bash -c 'cd trees/r2-cure && CI=1 GLASS_UI_DEMO_PORT=5848 PI_REPORT=.cache/fold-webkit.json node node_modules/@playwright/test/cli.js test -c tests-visual/playwright.config.ts tests-visual/release-11-0-2.spec.ts -g "fold · a" --project=webkit --workers=1'
fi
echo "[$(date '+%H:%M:%S')] batch $E done"
