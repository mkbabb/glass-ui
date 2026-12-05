#!/usr/bin/env bash
# witness.sh <tree-name> <engine> <log>: the room and seam witness (the fix tree's file) in
# trees/r2-<tree-name>, in Chromium (the file as written) or WebKit (a twin with `webkit` for
# `chromium`, written beside it untracked and removed after). vitest --maxWorkers=2.
#   guarded --timeout 15 -- bash tools/r2/witness.sh base chromium readings/r2/w-base-chromium.log
#   guarded --exclusive webkit --timeout 15 -- bash tools/r2/witness.sh base webkit ...
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-relay-1204
T="$LANE/trees/r2-$1"; ENGINE="$2"; LOG="$3"
[ -d "$T/.git" ] || { echo "no tree $T"; exit 9; }
SRC="$LANE/trees/r2-fix/tests/components/custom/dock/dock-persistent-room.browser.test.ts"
DIR="$T/tests/components/custom/dock"
if [ "$ENGINE" = chromium ]; then
  F="tests/components/custom/dock/dock-persistent-room.browser.test.ts"
  [ "$T" = "$LANE/trees/r2-fix" ] || cp "$SRC" "$T/$F"
else
  F="tests/components/custom/dock/dock-persistent-room.webkit.browser.test.ts"
  sed -e 's/chromium/webkit/g' -e 's/Chromium/WebKit/g' "$SRC" > "$T/$F"
fi
echo "$(date '+%F %T') tree r2-$1 ($(git -C "$T" log --oneline -1)) engine $ENGINE file $F ($(shasum -a 256 "$SRC" | cut -c1-8))" > "$LOG"
cd "$T" && { rc=0; node node_modules/vitest/vitest.mjs run --config vitest.browser.config.ts --maxWorkers=2 "$F" >> "$LOG" 2>&1 || rc=$?; echo "exit $rc" >> "$LOG"; }
if [ "$ENGINE" != chromium ]; then rm -f "$T/$F"; fi
if [ "$T" != "$LANE/trees/r2-fix" ] && [ "$ENGINE" = chromium ]; then git -C "$T" checkout -q -- "$F" 2>/dev/null || rm -f "$T/$F"; fi
git -C "$T" status --porcelain >> "$LOG"
