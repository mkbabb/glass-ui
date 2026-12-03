#!/usr/bin/env bash
# seed-c3.sh: round 3's critic. trees/c3 is an archive of release/11.2.0 at 2ffa97b9e less docs/.
# Makes it its own git root (branch base), then `cure` with the six in LANDING's order.
# Every git call names the tree by its absolute path.
set -euo pipefail
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-ports
T=$M/trees/c3
S=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad
[ -d "$T" ] || { echo "no tree $T" >&2; exit 2; }
gt() { git -C "$T" -c user.name=critic3 -c user.email=critic3@local "$@"; }
if [ ! -d "$T/.git" ]; then
  git -C "$T" init -q -b base
  ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
  printf '/node_modules\n/dist\n/dist-*\n' >> "$T/.git/info/exclude"
  gt add -A >/dev/null
  gt commit -q -m "release/11.2.0 2ffa97b9e less docs/"
fi
git -C /Users/mkbabb/Programming/.glass-release-1112 ls-tree 2ffa97b9e | awk '$4 != "docs"' | awk '{print $3, $4}' | sort > "$S/ref.txt"
git -C "$T" ls-tree base | awk '{print $3, $4}' | sort > "$S/mine.txt"
diff "$S/ref.txt" "$S/mine.txt" && echo "base: top-level entries equal 2ffa97b9e less docs/"
if ! git -C "$T" rev-parse -q --verify cure >/dev/null; then
  gt branch cure base
  gt checkout -q cure
  for p in M-8 M-9.over-dock-frames M-10.over-dock-frames M-11 M-12 M-25; do
    gt apply --index "$M/$p.patch"; gt commit -q -m "$p"
    echo "cure: $p applied ($(shasum -a 256 "$M/$p.patch" | cut -c1-8))"
  done
  gt checkout -q base
fi
echo "cure tree: $(git -C "$T" rev-parse 'cure^{tree}')"
git -C "$T" branch -v
