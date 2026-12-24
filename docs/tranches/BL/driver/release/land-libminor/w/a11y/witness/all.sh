#!/bin/bash
# all.sh <build> <scripts>: Chromium, light and dark, 1440 and 390
cd "$(dirname "$0")"; b=$1; shift
for t in light dark; do for w in 1440 390; do for s in "$@"; do GO="--t $t --w $w" ./go.sh chromium $b $s; done; done; done
