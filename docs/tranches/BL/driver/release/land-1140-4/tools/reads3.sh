#!/usr/bin/env bash
# The 11.4.0 landing, part 4. reads3.sh <engine>: the item witnesses (read-inner.sh, cells and
# the plate probe) for one engine on three trees in turn, inside the one guarded call queue.sh
# makes: e107a8169 (trees/base, with the witnesses as written), the head (the release worktree)
# and v11.3.1 (the release seat's archive, the spec as 11.3.1 had it).
set -euo pipefail
L4=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-4
engine=$1
if [ "$engine" = webkit ]; then pj=webkit-phone,webkit-desktop; else pj=chromium-phone,chromium-desktop; fi
grep='glass · a phone|form · a (long )?dock Select|round · a (compact|wide) SegmentedTabs'
bash "$L4/tools/read-inner.sh" red "$L4/trees/base" "$L4/trees/vite-cache-base" "$engine" "$pj" "$grep" probe
bash "$L4/tools/read-inner.sh" green /Users/mkbabb/Programming/.glass-release-1140 "$L4/trees/vite-cache-head" "$engine" "$pj" "$grep" probe
bash "$L4/tools/read-inner.sh" v1131 /Users/mkbabb/.dev-logs/glass-1140/rel-final/v1131-tree "$L4/trees/vite-cache-1131" "$engine" "$pj" "$grep" probe
