#!/usr/bin/env bash
# pages-r2.sh: round 2's witness pages. r1 is round 1's head (land2, release/11.2.1 at
# fb4c2e290 outside docs/), head is round 2's code head (land2r2). Every page over both.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/tools
bash "$T/build-pages.sh" r1=land2 head=land2r2
bash "$T/dock/r1page.sh" r1 head
bash "$T/dock/c2page.sh" r1 head
