#!/usr/bin/env bash
# seat.sh <cmd>...: runs <cmd> once this seat's other heavy run has ended (one heavy run per
# seat); a held seat whose owner is gone is taken over. The builder's harness/r6/seat.sh.
set -uo pipefail
L="$(cd "$(dirname "$0")" && pwd)/.seat"
while ! mkdir "$L" 2>/dev/null; do
  owner=$(cat "$L/pid" 2>/dev/null || echo)
  if [ -n "$owner" ] && ! kill -0 "$owner" 2>/dev/null; then rm -rf "$L"; continue; fi
  sleep 5
done
echo $$ > "$L/pid"
trap 'rm -rf "$L"' EXIT
"$@"
