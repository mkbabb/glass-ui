#!/usr/bin/env bash
# witness.sh <tree> <log>: G-1's room and seam witness (its file as the patch writes it) in
# trees/critic-r2-<tree>, Chromium, vitest --maxWorkers=2. On a tree without the file it is copied
# in untracked and removed after.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-relay-1204
T="$LANE/trees/critic-r2-$1"; LOG="$LANE/$2"
[ -d "$T/.git" ] || { echo "no tree $T"; exit 9; }
F="tests/components/custom/dock/dock-persistent-room.browser.test.ts"
SRC="$LANE/trees/critic-r2-g1/$F"
copied=0; [ -f "$T/$F" ] || { cp "$SRC" "$T/$F"; copied=1; }
echo "$(date '+%F %T') tree critic-r2-$1 ($(git -C "$T" log --oneline -1)) file $(shasum -a 256 "$SRC" | cut -c1-8)" > "$LOG"
cd "$T" && { rc=0; node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=2 "$F" >> "$LOG" 2>&1 || rc=$?; echo "exit $rc" >> "$LOG"; }
if [ $copied = 1 ]; then rm -f "${T:?}/${F:?}"; fi
git -C "$T" status --porcelain >> "$LOG"
