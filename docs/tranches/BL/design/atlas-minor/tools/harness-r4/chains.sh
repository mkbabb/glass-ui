#!/usr/bin/env bash
# chains.sh <1|2|3>: round 4's chains, each one r4-round.sh run with reused builds.
#   1: Chromium. The r4 cells on round 4's cure, 11.1.1 and round 3's cure in the headless shell
#      (cpu), the grow cells and the heavy phone route on the GPU lane (gpu), then the builder's,
#      round 3's and the critic's probes on round 4's cure.
#   2: WebKit, under the exclusive lock: the r4 cells (the grain switch five times on round 4's
#      cure and three on round 3's); then Chromium again for the phone route on round 4's cure and
#      11.1.1 in both lanes (judged from the screen's foot) and the grain switch on round 3's cure;
#      then the builder's, round 3's and the critic's probes in WebKit.
#   3: Chromium, both lanes: the grow under a trace on 11.1.1, round 3's cure and round 4's
#      (the raster tasks and drawn frames in each 100 ms after the click); then the grain switch
#      with the ruler's report a frame late on round 3's cure and round 4's, in Chromium and in
#      WebKit, and the fold's frame time in WebKit again with every frame kept (atlas's layout
#      three times, with when the resize was made).
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
case "${1:-}" in
1) RUNS="chromium:r4:cure+base+cure3:cpu:sheet-390@cure/base/cure3+sheet-heavy-390@cure/base/cure3+grain-task-1-1440@cure/cure3+grain-task-2-1440@cure/cure3+grain-raf-1-1440@cure+grain-atlas-1-1440@cure+foldcost-glass-1440@cure+foldcost-atlas-1440@cure+grow-small-1440+grow-atlas-1440+grow-small-2-1440+grow-atlas-2-1440
chromium:r4:base+cure3+cure:gpu:grow-small-1440+grow-atlas-1440+grow-small-2-1440+grow-atlas-2-1440+sheet-heavy-390@cure/cure3
chromium:builder:cure
chromium:r3:cure
chromium:sci:cure" ;;
2) RUNS="webkit:r4:cure+base+cure3:webkit:sheet-390@cure/base/cure3+sheet-heavy-390@cure/base/cure3+grain-task-1-1440@cure/cure3+grain-task-2-1440@cure/cure3+grain-task-3-1440@cure/cure3+grain-task-4-1440@cure+grain-task-5-1440@cure+grain-raf-1-1440@cure+grain-raf-2-1440@cure+grain-atlas-1-1440@cure+grain-atlas-2-1440@cure+foldcost-glass-1440@cure+foldcost-atlas-1440@cure+grow-small-1440@cure/cure3+grow-atlas-1440@cure/cure3
chromium:r4:cure+base:cpu:sheet-390+sheet-heavy-390
chromium:r4:cure+base:gpu:sheet-390+sheet-heavy-390
chromium:r4:cure3:cpu:grain-task-1-1440+grain-task-2-1440
webkit:builder:cure
webkit:r3:cure
webkit:sci:cure" ;;
3) RUNS="chromium:r4:base+cure3+cure:gpu:raster-small-1440+raster-atlas-1440
chromium:r4:base+cure3+cure:cpu:raster-small-1440+raster-atlas-1440+grain-late-1-1440@cure/cure3+grain-late-2-1440@cure/cure3
webkit:r4:cure+cure3:webkit:grain-late-1-1440+grain-late-2-1440+grain-late-3-1440+foldcost-glass-1440@cure+foldcost-atlas-1-1440@cure+foldcost-atlas-2-1440@cure+foldcost-atlas-3-1440@cure"
   export TAG=r4b ;;
*) echo "chains.sh <1|2|3>" >&2; exit 2 ;;
esac
SKIP_BUILD=1 RUNS="$RUNS" exec "$HERE/r4-round.sh"
