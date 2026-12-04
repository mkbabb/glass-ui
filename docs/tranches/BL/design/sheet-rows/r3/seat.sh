#!/usr/bin/env bash
# seat.sh <cmd...>: runs one heavy step of this seat at a time. It takes r3/readings/.seat2
# (waiting while another step of this seat holds it), runs the command, and lets the seat go
# on exit, so a WebKit step and a Chromium step never run together. A WebKit step (one whose
# command names webkit) already holds the machine's WebKit lock while it waits here, so it
# marks r3/readings/.wk-want while it waits, and a Chromium step does not take the seat while
# that mark stands.
set -euo pipefail
R="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3/readings"
LOCK="$R/.seat2"; WANT="$R/.wk-want"
case " $* " in *webkit*) WK=1 ;; *) WK=0 ;; esac
if [ "$WK" = 1 ]; then
    mkdir -p "$WANT"
    trap 'rmdir "$WANT" 2>/dev/null || true' EXIT
    while ! mkdir "$LOCK" 2>/dev/null; do sleep 2; done
    rmdir "$WANT" 2>/dev/null || true
else
    while :; do
        if [ ! -d "$WANT" ] && mkdir "$LOCK" 2>/dev/null; then break; fi
        sleep 5
    done
fi
trap 'rmdir "$LOCK" 2>/dev/null || true' EXIT
echo "$(date +%T) seat: $*" >> "$R/chain.log"
"$@"
