#!/usr/bin/env bash
# The 11.4.0 landing, part 4 (copied from the release seat's rel-final/seat.sh, the lock path changed;
# added): seat.sh <command>... runs the command holding this seat's one heavy-run slot (a directory
# at rel-final/seat.lock holding the holder's pid, taken in turn, polled every 5 s), so the seat's
# heavy runs never overlap. It is called inside a guarded call, so a WebKit run reaches here only
# once it holds the engine's machine-wide lock; it then goes first: while one waits
# (rel-final/seat.want), any other run waits for it. A lock whose holder is gone (a run the guard
# killed) is taken back.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/readings
LOCK=$L/seat.lock
WANT=$L/seat.want
take() {
    if mkdir "$LOCK" 2>/dev/null; then echo $$ > "$LOCK/pid"; return 0; fi
    local holder; holder=$(cat "$LOCK/pid" 2>/dev/null || true)
    if [ -n "$holder" ] && ! kill -0 "$holder" 2>/dev/null; then
        echo "$(date '+%H:%M:%S') seat: holder $holder gone, lock taken back"
        rm -f "$LOCK/pid"; rmdir "$LOCK" 2>/dev/null || true
    fi
    return 1
}
if [[ "$*" == *webkit* ]]; then
    mkdir -p "$WANT"
    until take; do sleep 5; done
    rmdir "$WANT" 2>/dev/null || true
else
    until [ ! -d "$WANT" ] && take; do sleep 5; done
fi
trap 'rm -f "$LOCK/pid"; rmdir "$LOCK" 2>/dev/null || true' EXIT
echo "$(date '+%H:%M:%S') seat taken: $*"
if "$@"; then rc=0; else rc=$?; fi
echo "$(date '+%H:%M:%S') seat let go: rc $rc"
exit $rc
