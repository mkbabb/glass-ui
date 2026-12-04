#!/usr/bin/env bash
# kfchain.sh: under the seat lock, after chain.sh: builds the app5 page (a scrub whose
# wrapper captures the pointer, as keyframes' does) on each head and each cure, reads it in
# Chromium (kf), then in Playwright WebKit (wkf) under the WebKit lock. Each step under the
# guard; a refusal stops the chain and is logged.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
G=~/.claude/guard/guarded
O=$D/record/critic-r5
cd "$D"
$G --timeout 20 -- "$O/tools/build.sh" "$D/trees/crit5-20" app5 base:h20k cure:c20k
$G --timeout 20 -- "$O/tools/build.sh" "$D/trees/crit5-12" app5 base:b12k cure:c12k
$G --timeout 15 -- "$O/tools/run.sh" chromium "$O/c-5kf.json" h20k,c20k,b12k,c12k kf
$G --exclusive webkit --timeout 15 -- "$O/tools/run.sh" webkit "$O/w-5kf.json" h20k,c20k,b12k,c12k wkf
