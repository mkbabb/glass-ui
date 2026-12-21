#!/usr/bin/env bash
# am-land.sh <from> <to> <want>: this seat's commits, built and read on the scratch tree
# (trees/t, <from>..<to>), onto release/11.4.0 by `git am`, in order. Refuses a branch whose
# head is not <want> or a worktree with changes. Logs each commit to readings/am.log, then
# compares the branch's tree with the scratch tree's, docs/ aside but for the files the
# scratch tree carries.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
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
# The two trees, file for file: every path outside docs/, and each docs/ path the scratch tree has.
a=$(git -c core.quotePath=false -C "$W" ls-tree -r HEAD | awk -F'\t' '$2 !~ /^docs\//' | shasum -a 256 | cut -c1-16)
b=$(git -c core.quotePath=false -C "$T" ls-tree -r "$TO" | awk -F'\t' '$2 !~ /^docs\//' | shasum -a 256 | cut -c1-16)
d=$(for f in $(git -C "$T" ls-tree -r --name-only "$TO" -- docs); do [ "$(git -C "$W" rev-parse "HEAD:$f")" = "$(git -C "$T" rev-parse "$TO:$f")" ] || echo "differs $f"; done)
echo "branch $(git -C "$W" rev-parse --short=9 HEAD): outside docs/ $a, scratch $b; docs files: ${d:-all equal}" | tee -a "$L/readings/am.log"
