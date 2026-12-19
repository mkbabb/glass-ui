#!/usr/bin/env bash
# Round 3's copy of tools/am-land.sh, the patches' folder removed with `rm -r`.
# am-land.sh <from> <to> <want>: the landing's commits, built and read on the scratch tree
# (trees/t, <from>..<to>), onto release/11.4.0 by `git am`, in order. Refuses a branch whose
# head is not <want> or a dirty worktree. Logs each commit to readings/am.log.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/t; W=/Users/mkbabb/Programming/.glass-release-1140; FROM=$1; TO=$2; WANT=$3
test -d "$W"; test -d "$T/.git"
test "$(git -C "$W" rev-parse --show-toplevel)" = "$W"
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
test "$(git -C "$W" rev-parse --abbrev-ref HEAD)" = release/11.4.0
test "$(git -C "$W" rev-parse --short=9 HEAD)" = "$WANT"
test -z "$(git -C "$W" status --porcelain --untracked-files=no)"
P=$L/trees/am; [ -e "$P" ] && { echo "exists: $P"; exit 2; }; mkdir -p "$P"
git -C "$T" format-patch -q --no-signature --zero-commit -o "$P" "$FROM..$TO"
for p in "$P"/*.patch; do
  git -C "$W" am -q --keep-cr "$p"
  echo "$(date '+%F %T') $(git -C "$W" log -1 --format='%h %s')" | tee -a "$L/readings/am.log"
done
rm -r "$P"
