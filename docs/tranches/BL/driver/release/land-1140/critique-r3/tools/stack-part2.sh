#!/usr/bin/env bash
# stack-part2.sh: part 2's four patches on the landing's head, in a scratch index of the tree
# (no working file is touched): each alone, then all four in the order shape, hint-strip,
# latch, glide, with --3way where a plain apply rejects.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
T=$L/trees/c3; D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 2
export GIT_INDEX_FILE=$L/trees/c3-stack.index
echo "head $(git -C "$T" log -1 --format='%h %s' ${REF:-land})"
for p in shape-1140 hint-strip-1140 latch-1140 glide-1140; do
  git -C "$T" read-tree ${REF:-land}
  echo "-- $p ($(shasum -a 256 "$D/$p/cure.patch" | cut -c1-16)) alone"; git -C "$T" apply --cached "$D/$p/cure.patch" 2>&1 | head -5; echo "rc=${PIPESTATUS[0]}"
done
git -C "$T" read-tree ${REF:-land}
for p in shape-1140 hint-strip-1140 latch-1140 glide-1140; do
  echo "-- $p on the stack"
  if git -C "$T" apply --cached "$D/$p/cure.patch" 2>"$L/trees/c3-stack.err"; then echo clean; else
    head -4 "$L/trees/c3-stack.err"
    git -C "$T" apply --cached --3way "$D/$p/cure.patch" 2>&1 | grep -viE "cleanly" | head -8; echo "3way rc=${PIPESTATUS[0]}, unmerged $(git -C "$T" ls-files -u | wc -l | tr -d ' ')"
  fi
done
echo "tree $(git -C "$T" write-tree)"
rm -f "$GIT_INDEX_FILE" "$L/trees/c3-stack.err"
