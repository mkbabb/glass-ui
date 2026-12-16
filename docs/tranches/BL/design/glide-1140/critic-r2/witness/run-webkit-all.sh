#!/usr/bin/env bash
# The critic's one WebKit run, kept short, in turn: the critic's seeking cells on the stack, the
# cure and the cure on the corners lane (light, both rates, with and without Reduce Motion;
# dark for resume); then the critic's real-time cells on the stack and the cure. Run through:
#   guarded --exclusive webkit --cpu-cores 0 --timeout 45 -- bash witness/run-webkit-all.sh
set -uo pipefail
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/critic-r2/witness || exit 2
R=../readings
date
node glide.mjs webkit --states c2stack,c2cure,c2shapecure --cells resume,accel,dropped,quant --themes light --out $R/glide-critic-webkit.json > $R/glide-critic-webkit.log 2>&1; echo "critic seek rc=$?"; date
node glide.mjs webkit --states c2stack,c2cure --cells resume --themes dark --out $R/glide-critic-webkit-dark.json > $R/glide-critic-webkit-dark.log 2>&1; echo "critic seek dark rc=$?"; date
node probe.mjs webkit --states c2stack,c2cure --cells resume,accel,timeline --out $R/probe-critic-webkit.json > $R/probe-critic-webkit.log 2>&1; echo "critic rt rc=$?"; date
