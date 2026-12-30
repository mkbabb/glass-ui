#!/usr/bin/env bash
# wit.sh <tree: head|base|path> <engine> <label> <file>...: browser witnesses, one guarded
# call, log in readings/<label>.<engine>.txt. WebKit runs under the machine-wide lock on the
# build WK_BUILD names (2287).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142
case $1 in head) T=/Users/mkbabb/Programming/.glass-release-1142 ;; base) T=$D/trees/base ;; *) T=$1 ;; esac
e=$2 l=$3; shift 3; test -d "$T"; cd "$T"
out=$D/readings/$l.$e.txt
X=(); if [ "$e" = webkit ]; then X=(--exclusive webkit); export WK_BUILD=${WK_BUILD:-2287} NODE_OPTIONS="--import $D/tools/wk-build.mjs"; fi
export GLASS_BROWSER=$e
rc=0; "$D/tools/g.sh" ${X[@]+"${X[@]}"} --timeout 40 -- npx vitest run --config vitest.browser.config.ts --maxWorkers=2 --reporter=verbose "$@" > "$out" 2>&1 || rc=$?
echo "$(date '+%T') $l $e at $(git -C "$T" rev-parse --short HEAD) rc=$rc $(grep -E '^ +(Test Files|Tests) ' "$out" | tr -s ' ' | tr '\n' ';')" | tee -a "$D/readings/wit-summary.txt"
