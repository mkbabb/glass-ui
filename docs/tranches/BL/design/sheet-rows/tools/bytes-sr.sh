#!/usr/bin/env bash
# bytes-sr.sh: the library's packed bytes on trees/sr at its base branch and at the cure
# (tools/lib-bytes.sh each), ending on the cure branch.
#   guarded --timeout 30 -- tools/seat.sh tools/bytes-sr.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"
trap 't "$P" checkout -q cure' EXIT
for b in base cure; do
    [ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
    t "$P" checkout -q "$b"; echo "##### $b"
    bash "$SR/tools/lib-bytes.sh" sr
done
