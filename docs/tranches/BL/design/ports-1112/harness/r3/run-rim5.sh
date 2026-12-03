#!/usr/bin/env bash
# run-rim5.sh <engine> <port> <prefix>: after 52b's fifth cut, the chip cell on every
# build and the resting rims on both heads and both chains. Run under the guard, WebKit
# under --exclusive webkit.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
bash "$HERE/run.sh" "$1" "$2" "$3-chip" h4-base,h4-r3,h4-o52b,rc3-base,rc3-r2,rc3-r3 chip-pick
bash "$HERE/run.sh" "$1" "$2" "$3-rest" h4-base,h4-r3,rc3-base,rc3-r3 rest-rim
