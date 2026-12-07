#!/bin/bash
# series.sh: rebuild the landing's rows on branch land3f from land2r3 (63f2dc716's tree) in the
# scratch tree, each row's tree from land3 and its message from ~/.dev-logs/glass-1121/land3/msg.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
M=/Users/mkbabb/.dev-logs/glass-1121/land3/msg
test -d "$S/.git"
C=($(git -C "$S" log --reverse --format=%H land2r3..land3))
F=(00-race 02-137 03-138 04-140 05-139 06-141 07-142 08-143 09-144 10-147 11-145 12-235 13-236 14-chip 15-static 16-thumb 17-escape 18-caption)
[ "${#C[@]}" -eq "${#F[@]}" ] || { echo "mismatch ${#C[@]} ${#F[@]}"; exit 1; }
if git -C "$S" rev-parse -q --verify land3f >/dev/null; then echo "land3f exists"; exit 1; fi
git -C "$S" checkout -q -b land3f land2r3
for j in "${!C[@]}"; do
  git -C "$S" cherry-pick -n "${C[$j]}" >/dev/null
  GIT_AUTHOR_DATE="$(git -C "$S" log -1 --format=%aD "${C[$j]}")" git -C "$S" commit -q -F "$M/${F[$j]}.txt"
done
git -C "$S" diff --quiet land3 land3f && echo SAME-TREE
git -C "$S" log --oneline land2r3..land3f
