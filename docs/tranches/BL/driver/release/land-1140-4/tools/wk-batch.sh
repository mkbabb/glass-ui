#!/usr/bin/env bash
# The 11.4.0 landing, part 4 (the release seat's rel-final/wk-batch.sh, the path changed):
# wk-batch.sh <webkit project> [part...] runs one WebKit project's exits parts (x-project.sh,
# all four by default) inside one `g.sh --exclusive webkit` call through seat.sh, so the batch
# holds the engine's lock once. Runs past any failure.
set -euo pipefail
project=$1; shift
parts=("$@"); [ ${#parts[@]} -gt 0 ] || parts=(1 2 3 4)
bash /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4/tools/x-project.sh "$project" "${parts[@]}"
