#!/usr/bin/env bash
# seat.sh <cmd...>: runs <cmd> while holding this seat's one-run mutex (trees/.seat-run, made
# with mkdir), so the seat never has two heavy runs going at once: a queued WebKit run that
# gets its lock waits here for the seat's Chromium run, and the other way round.
set -euo pipefail
LOCK="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/trees/.seat-run"
until mkdir "$LOCK" 2>/dev/null; do sleep 3; done
trap 'rmdir "$LOCK" 2>/dev/null || true' EXIT
"$@"
