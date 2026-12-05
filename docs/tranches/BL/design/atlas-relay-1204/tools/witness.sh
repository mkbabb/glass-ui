#!/usr/bin/env bash
# witness.sh <tree> <log>: the G-1 browser witness in one tree (Chromium, one browser for the file).
set -euo pipefail
T="$1"; LOG="$2"
cd "$T" && node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=2 \
  tests/components/custom/dock/dock-persistent-room.browser.test.ts > "$LOG" 2>&1 || echo "exit $?" >> "$LOG"
