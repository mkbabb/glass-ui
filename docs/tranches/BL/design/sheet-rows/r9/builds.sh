#!/usr/bin/env bash
# builds.sh: one heavy run, in turn: the witness page (r9/build.sh rel,mb,mb9) and repin-leave's
# leave pages on mb9 (r9/build-rl.sh mb9). The tree ends on mb9, clean.
#   guarded --timeout 40 -- bash r9/builds.sh
set -euo pipefail
R9="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9"
bash "$R9/build.sh" rel,mb,mb9
bash "$R9/build-rl.sh" mb9
