#!/usr/bin/env bash
# seat.sh <cmd...>: runs <cmd> while holding this seat's one-run mutex (trees/.seat-run, made
# with mkdir), so the seat never has two heavy runs going at once. A WebKit run takes it inside
# its guarded lock: it waits for the lock first, then for the seat's other run.
set -euo pipefail
LOCK="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees/.seat-run"
until mkdir "$LOCK" 2>/dev/null; do
    owner=$(cat "$LOCK/pid" 2>/dev/null || echo)
    if [ -n "$owner" ] && ! kill -0 "$owner" 2>/dev/null; then rm -rf "$LOCK"; continue; fi
    sleep 3
done
echo $$ > "$LOCK/pid"
trap 'rm -rf "$LOCK" 2>/dev/null || true' EXIT
"$@"
