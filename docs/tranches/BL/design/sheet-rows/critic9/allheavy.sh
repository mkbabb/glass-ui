#!/usr/bin/env bash
# allheavy.sh: one heavy run: the witness builds at rel, mb6 and mb9, then bytes.sh.
#   guarded --timeout 40 -- bash critic9/allheavy.sh
set -euo pipefail
C9="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic9"
bash "$C9/build.sh" rel,mb6,mb9
bash "$C9/bytes.sh"
