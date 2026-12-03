#!/usr/bin/env bash
# webkit2.sh: the WebKit cells the first WebKit run did not reach before the guard stopped it at
# its 30 min limit: the grab cells (base and cure), and the cure's HA and reverse cells. One
# hold of the WebKit lock; each run.sh starts and stops its own server.
set -euo pipefail
C1="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic1"
export DIST="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees/critic1-dist2"
bash "$C1/run.sh" webkit 4721 grab-webkit grab base,cure
bash "$C1/run.sh" webkit 4722 rest-webkit ha,rev cure
