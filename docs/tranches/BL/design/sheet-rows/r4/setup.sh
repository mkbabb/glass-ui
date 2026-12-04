#!/usr/bin/env bash
# setup.sh: trees/sr4, a git archive of release/11.2.0 as it stands (docs/ left out), its own
# git root (branch rel); round 3's rows/mb-08.patch on it (branch mb3). Checks what the head
# holds: phone-register's cure.patch, round 2's G-HS-3 and G-HF-SCROLL-1, repin-leave.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
[ ! -e "$T" ] || { echo "refused: $T exists" >&2; exit 9; }
date '+%F %T'
REV=$(git -C "$REL" rev-parse release/11.2.0)
echo "release/11.2.0 = $REV (origin $(git -C "$REL" rev-parse origin/release/11.2.0))"
git -C "$REL" log --oneline -8 release/11.2.0
echo "sheet, dialog files since round 3's base b3939cbb8:"
git -C "$REL" diff --stat b3939cbb8 "$REV" -- src/components/sheet src/components/dialog src/components/_shared tests/components/sheet tests/components/dialog tests-visual/release-11-1-1.spec.ts tests-visual/release-11-1-1
mkdir -p "$T"
git -C "$REL" archive "$REV" | tar -x -C "$T" --exclude='docs'
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: not own root" >&2; exit 9; }
printf 'node_modules\ndist\ndist-demo\n.vite*\n.rel-vite.config.ts\ntests-visual/.rel-exits.config.ts\ntest-results\nplaywright-report\n' > "$T/.git/info/exclude"
t "$T" add -A; t "$T" commit -q -m "archive $REV"; t "$T" branch -f rel
echo "rel tree $(t "$T" rev-parse 'rel^{tree}')"
for p in "$PR" "$SR/r2/rows/g-hs-3.patch" "$SR/r2/rows/g-hf-scroll-1.patch" "$BL/design/repin-leave/landing.patch"; do
  echo "$(shasum -a 256 "$p" | cut -c1-16) $(basename "$(dirname "$p")")/$(basename "$p"): reverse $(t "$T" apply --check -R "$p" 2>&1 >/dev/null && echo clean || echo FAILS); forward $(t "$T" apply --check "$p" 2>&1 >/dev/null && echo applies || echo fails)"
done
shasum -a 256 "$SR/rows/mb-08.patch"
t "$T" apply --check "$SR/rows/mb-08.patch" && echo "ok round 3's mb-08 on rel"
t "$T" checkout -q -b mb3 rel
t "$T" apply "$SR/rows/mb-08.patch"; t "$T" add -A; t "$T" commit -q -m "round 3 mb-08"
echo "mb3 tree $(t "$T" rev-parse 'mb3^{tree}')"
t "$T" checkout -q -b mb4 mb3
