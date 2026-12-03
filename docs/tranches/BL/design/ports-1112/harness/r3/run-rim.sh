#!/usr/bin/env bash
# run-rim.sh <engine> <port> <prefix>: the rim notation experiment, then the chip cell on
# every build, then (when the third argument's run is the full one) nothing else. Run
# under the guard, WebKit under --exclusive webkit.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
R2="$(cd "$HERE/../.." && pwd)"
node "$HERE/rim/exp.mjs" "$1" "$R2/record/r3/rim-$1.json"
bash "$HERE/run.sh" "$1" "$2" "$3-chip" h4-base,h4-r3,h4-o52b,rc3-base,rc3-r2,rc3-r3 chip-pick
