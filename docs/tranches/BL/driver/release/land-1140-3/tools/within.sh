#!/usr/bin/env bash
# within.sh <seconds> <cmd...>: runs cmd and stops it (SIGTERM) after <seconds>, for a probe
# whose browser can stall with no timeout of its own; the guarded run around it removes what
# the probe leaves. Exit 124 when stopped.
secs="$1"; shift
"$@" & pid=$!
( sleep "$secs"; kill -TERM "$pid" 2>/dev/null ) & dog=$!
wait "$pid"; rc=$?
kill "$dog" 2>/dev/null; wait "$dog" 2>/dev/null
[ $rc = 143 ] && exit 124
exit $rc
