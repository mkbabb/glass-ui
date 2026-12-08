#!/usr/bin/env bash
# seat.sh <command>...: runs the command holding this seat's one heavy-run slot (a directory
# made at trees/seat.lock, taken in turn, polled every 5 s), so the seat's heavy runs never
# overlap: a WebKit batch queued behind the engine's lock waits here for a Chromium batch or a
# head read already running, and the reverse. The slot is let go when the command ends.
# A WebKit run reaches here only once it holds the engine's machine-wide lock, so it goes first:
# while one waits (trees/seat.want), any other run waits for it.
set -uo pipefail
LOCK=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122/trees/seat.lock
WANT=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1122/trees/seat.want
if [[ "$*" == *webkit* ]]; then
  mkdir -p "$WANT"
  until mkdir "$LOCK" 2>/dev/null; do sleep 5; done
  rmdir "$WANT" 2>/dev/null || true
else
  until [ ! -d "$WANT" ] && mkdir "$LOCK" 2>/dev/null; do sleep 5; done
fi
trap 'rmdir "$LOCK"' EXIT
echo "$(date '+%H:%M:%S') seat taken: $*"
"$@"
rc=$?
echo "$(date '+%H:%M:%S') seat let go: rc $rc"
exit $rc
