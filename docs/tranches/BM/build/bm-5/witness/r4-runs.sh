#!/usr/bin/env bash
# Round 4's browser runs, one at a time, each its own guarded run (one browser per run):
# the round-4 cells (probe4.mjs) in Chromium, in Chromium with its anchor read before
# transforms, and in Firefox; then every round-3 cell (probe.mjs) on v11.3.0 and the round-4
# cure in Chromium. WebKit runs apart (r4-webkit.sh), through the WebKit lock.
set -uo pipefail
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5/witness
G=/Users/mkbabb/.claude/guard/guarded
cd "$W" || exit 2
$G --timeout 30 -- node probe4.mjs chromium --out results/r4-chromium.json > results/r4-chromium.log 2>&1; echo "r4 chromium rc=$?"
$G --timeout 30 -- node probe4.mjs chromium-old --cells anchor,portout --out results/r4-chromium-old.json > results/r4-chromium-old.log 2>&1; echo "r4 chromium-old rc=$?"
$G --timeout 30 -- node probe4.mjs firefox --cells anchor,portout,ends,kept --out results/r4-firefox.json > results/r4-firefox.log 2>&1; echo "r4 firefox rc=$?"
$G --timeout 60 -- node probe.mjs chromium --states base,cure --out results/chromium.json > results/chromium.log 2>&1; echo "round-3 cells chromium rc=$?"
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5/trees/v1130
$G --timeout 20 -- bash units-browser.sh chromium > /dev/null 2>&1; echo "units chromium rc=$?"
