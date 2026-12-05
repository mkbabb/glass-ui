#!/usr/bin/env bash
# witness.sh <tree> <log> <file>: one browser witness file in one tree (vitest, --maxWorkers=2).
set -uo pipefail
T="$1"; LOG="$2"; F="$3"
[ -d "$T/.git" ] || { echo "no tree $T"; exit 9; }
cd "$T" && node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=2 "$F" > "$LOG" 2>&1; echo "exit $?" >> "$LOG"
