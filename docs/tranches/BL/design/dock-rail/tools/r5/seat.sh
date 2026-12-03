#!/usr/bin/env bash
# seat.sh <cmd>...: run <cmd> holding this seat's one-run mutex (a directory made atomically),
# so this seat's Chromium and WebKit chains never run two browsers at once. Spins until free.
set -u
M="$(cd "$(dirname "$0")" && pwd)/.seat-mutex"
until mkdir "$M" 2>/dev/null; do sleep 3; done
trap 'rmdir "$M"' EXIT
echo "$(date +%H:%M:%S) seat: $*"
"$@"
rc=$?
echo "$(date +%H:%M:%S) seat rc=$rc"
exit $rc
