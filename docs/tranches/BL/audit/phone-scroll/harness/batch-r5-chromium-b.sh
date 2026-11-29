#!/usr/bin/env bash
# batch-r5-chromium-b.sh: the fifth round's second Chromium pass, after the side detented
# Sheet's slide past its edge went into the cure: the exits on the cured tree again, the
# nested cells and the cuts on the cured tree (the first pass was stopped before them),
# and the root's gutter under a modal Sheet with `scroll` on both trees (dbg-gutter.mjs).
# Under the guard: guarded --timeout 40 -- ./batch-r5-chromium-b.sh
set -uo pipefail
cd "$(dirname "$0")"
source ./serve-pair-r5.sh
node dbg-gutter.mjs 5471 > logs/r5/gutter-chromium-plain.log 2>&1
node dbg-gutter.mjs 5472 > logs/r5/gutter-chromium-cure.log 2>&1
node exits.mjs chromium 5472 data/r5/exits-chromium-cure.json > logs/r5/exits-chromium-cure.log 2>&1
node nested.mjs chromium 5472 data/r5/nested-chromium-cure.json nested,dsel,chips,mouse,scrim > logs/r5/nested-chromium-cure.log 2>&1
node cuts.mjs chromium 5472 data/r5/cuts-chromium-cure.json > logs/r5/cuts-chromium-cure.log 2>&1
echo done
