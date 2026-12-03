#!/usr/bin/env bash
# run-rim4.sh <engine> <port> <prefix>: after 52b's fourth cut. The pointer-pick diagnosis
# (rim/diag2.mjs) on the third cut's build (h4-c3), then the chip cell on every build and
# the resting rims on both heads and both chains. Run under the guard, WebKit under
# --exclusive webkit.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
bash "$HERE/rim/diag.sh" "$1" "$2" h4-c3 diag2.mjs
bash "$HERE/run.sh" "$1" "$2" "$3-chip" h4-base,h4-r3,h4-o52b,rc3-base,rc3-r2,rc3-r3 chip-pick
bash "$HERE/run.sh" "$1" "$2" "$3-rest" h4-base,h4-r3,rc3-base,rc3-r3 rest-rim
