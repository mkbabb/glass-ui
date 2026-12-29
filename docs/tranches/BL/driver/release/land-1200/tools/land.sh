#!/bin/bash
# land.sh <message file>: the tree as it stands is one commit here and the same one on release/12.0.0. The patch must apply clean, and the two trees agree after it.
source "$(dirname "$0")/env.sh"; m=$(cd "$(dirname "$1")" && pwd)/$(basename "$1"); test -s "$m"
test "$(git -C "$W" rev-parse --show-toplevel)" = "$W"; test "$(git -C "$W" branch --show-current)" = release/12.0.0; test -z "$(git -C "$W" status --porcelain --untracked-files=no)"
if g grep -nE '^(<<<<<<< |>>>>>>> |\|\|\|\|\|\|\| )' -- . ; then exit 1; fi
g add -A; g diff --cached --name-only | { ! grep -E '(^|/)node_modules|^dist'; }
[ -z "$(g diff --cached --name-only)" ] || g commit -q -F "$m"; mkdir -p "$L/trees/x"; g diff --binary --full-index landed HEAD > "$L/trees/x/row"; git -C "$W" apply --index "$L/trees/x/row"
git -C "$W" commit -q -F "$m"; git -C "$W" log -1 --format='%h %ci %s' | tee -a "$L/readings/commits.txt"
x() { grep -vE 'docs/(tranches/|precepts$)'; }; diff <(g ls-tree -r HEAD | x) <(git -C "$W" ls-tree -r HEAD | x) > /dev/null || { echo "the trees differ"; exit 1; }
g tag -f landed > /dev/null
