#!/usr/bin/env bash
# seat.sh <cmd>...: runs <cmd> once this seat's other heavy run has ended (a mkdir lock), so
# the WebKit run and the Chromium chunks never overlap. A lock whose owner is gone is taken.
set -uo pipefail
S="$(cd "$(dirname "$0")" && pwd)/.seat"
while ! mkdir "$S" 2>/dev/null; do
  owner=$(cat "$S/pid" 2>/dev/null || echo)
  if [ -n "$owner" ] && ! kill -0 "$owner" 2>/dev/null; then rm -rf "$S"; continue; fi
  sleep 3
done
echo $$ > "$S/pid"
trap 'rm -rf "$S"' EXIT
"$@"
