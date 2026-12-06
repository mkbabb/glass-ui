#!/usr/bin/env bash
# cut.sh: each row of the cure tree (one commit each, over its root commit) into rows/<n>-<name>.patch as a
# git diff of the commit against its parent, the whole as cure.patch (the tree against its root), and a check
# that each row applies alone, over the base tree (an archive of the same release commit).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
C=$L/trees/cure; B=$L/trees/base
[ -d "$C/.git" ] && [ -d "$B/.git" ]
ROOT=$(git -C "$C" rev-list --max-parents=0 HEAD)
rm -f "$L"/rows/*.patch
n=0
for c in $(git -C "$C" rev-list --reverse "$ROOT"..HEAD); do
  n=$((n+1)); name=$(git -C "$C" log -1 --format=%s "$c" | cut -d: -f1)
  f=$(printf "%s/rows/%02d-%s.patch" "$L" "$n" "$name")
  git -C "$C" diff --no-color "$c^" "$c" -- . ':(exclude)slim-r11' > "$f"
  if git -C "$B" apply --check "$f" 2>/dev/null; then alone=alone-ok; else alone=alone-FAILS; fi
  printf "%s\t%s\t%s\t%s\n" "$(basename "$f")" "$(shasum -a 256 "$f" | cut -c1-12)" "$(git -C "$C" diff --shortstat "$c^" "$c" | sed 's/^ //')" "$alone"
done
git -C "$C" diff --no-color "$ROOT" HEAD > "$L/cure.patch"
printf "cure.patch\t%s\t%s\n" "$(shasum -a 256 "$L/cure.patch" | cut -c1-12)" "$(git -C "$C" diff --shortstat "$ROOT" HEAD | sed 's/^ //')"
git -C "$B" apply --check "$L/cure.patch" && echo "cure.patch applies over the base"
