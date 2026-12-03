#!/usr/bin/env bash
# run-rim3.sh <engine> <port> <prefix>: the rim page with the light-dark() ink (exp2),
# then the chip cell on every build and the resting rims on both heads and both chains,
# after 52b's third cut. Run under the guard, WebKit under --exclusive webkit.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
R2="$(cd "$HERE/../.." && pwd)"
node "$HERE/rim/exp2.mjs" "$1" "$R2/record/r3/rim2-$1.json"
bash "$HERE/run.sh" "$1" "$2" "$3-chip" h4-base,h4-r3,h4-o52b,rc3-base,rc3-r2,rc3-r3 chip-pick
bash "$HERE/run.sh" "$1" "$2" "$3-rest" h4-base,h4-r3,rc3-base,rc3-r3 rest-rim
