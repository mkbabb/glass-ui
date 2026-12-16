#!/usr/bin/env bash
# seat.sh <cmd...>: runs <cmd> holding this lane's seat lock (a directory beside the tree),
# so the lane's Chromium and WebKit chains never run a browser at the same time. Waits for
# the lock; frees it on exit.
set -uo pipefail
LOCK=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/trees/.seat-lock
until mkdir "$LOCK" 2>/dev/null; do sleep 5; done
trap 'rmdir "$LOCK"' EXIT
echo "seat $(date '+%H:%M:%S') $*"
"$@"
