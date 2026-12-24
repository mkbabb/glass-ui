#!/bin/bash
# commit.sh <lane/ or one row>: that lane's rows from branch land of the tree, one commit each, on release/11.5.0. Each patch must apply clean, and the trees must agree after it.
set -euo pipefail
L=$(cd "$(dirname "$0")/.." && pwd); T=$L/trees/t; W=/Users/mkbabb/Programming/.glass-release-1150; l=$1
test "$(git -C "$W" rev-parse --show-toplevel)" = "$W"; test "$(git -C "$W" branch --show-current)" = release/11.5.0; test -d "$T/.git"
test -z "$(git -C "$W" status --porcelain)"
for c in $(git -C "$T" log --reverse --format='%H %s' base141..land | grep " $l" | cut -d' ' -f1); do s=$(git -C "$T" log -1 --format=%s "$c")
  awk -v k="@$s" '$0==k{f=1;next} /^@/{f=0} f' "$L/texts/rows.txt" > "$L/trees/.msg"; test -s "$L/trees/.msg"
  git -C "$T" diff --binary "$c~1" "$c" > "$L/trees/.row"; git -C "$W" apply --index "$L/trees/.row"
  git -C "$W" diff --cached --name-only | { ! grep -q node_modules; }
  git -C "$W" commit -q -F "$L/trees/.msg"; echo "$s $(git -C "$W" log -1 --format='%h %s')"
  diff <(git -C "$T" ls-tree -r "$c" -- src demo tests scripts package.json) <(git -C "$W" ls-tree -r HEAD -- src demo tests scripts package.json) >/dev/null || { echo "trees differ after $s"; exit 1; }
done
