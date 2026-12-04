#!/usr/bin/env bash
set -euo pipefail
S=/private/tmp/claude-504/s/988127592248/scratchpad
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
P=$D/patches
run() { local T=$1; shift; export GIT_INDEX_FILE=$S/idx-dep; rm -f $GIT_INDEX_FILE; git -C $T read-tree base; local out=""; for f in "$@"; do if git -C $T apply --cached "$P/$f" 2>/dev/null; then out="$out ok"; else out="$out FAIL"; fi; done; echo "$* =>$out"; unset GIT_INDEX_FILE; }
T=$D/trees/crit2-20
run $T 152-cross-axis-floor-and-chip.1120.patch 150-held-fill-shape.1120.patch
run $T 152-cross-axis-floor-and-chip.1120.patch M-15-touch-target.1120.patch
run $T 149-touch-intent.1120.patch M-15-touch-target.1120.patch
run $T 149-touch-intent.1120.patch 152-cross-axis-floor-and-chip.1120.patch 150-held-fill-shape.1120.patch 219-no-carriers-disabled-press.1120.patch
run $T 152-cross-axis-floor-and-chip.1120.patch 150-held-fill-shape.1120.patch 219-no-carriers-disabled-press.1120.patch
run $T 152-cross-axis-floor-and-chip.1120.patch 148-thumb-first-frame.1120.patch 150-held-fill-shape.1120.patch M-15-touch-target.1120.patch
T=$D/trees/crit2-12
run $T 150-held-fill-shape.1112.patch 219-no-carriers-disabled-press.1112.patch
run $T 149-touch-intent.1112.patch 219-no-carriers-disabled-press.1112.patch
run $T 149-touch-intent.1112.patch 150-held-fill-shape.1112.patch 219-no-carriers-disabled-press.1112.patch
