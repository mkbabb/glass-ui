#!/usr/bin/env bash
# setup.sh: trees/critic3, a git archive of release/11.2.0 as it stands (docs/ left out), its own
# git root (branch rel); rows/mb-08.patch on it (branch mb08). Checks that cure.patch is the same
# bytes, that phone-register's cure.patch and round 2's G-HS-3 and G-HF-SCROLL-1 reverse clean,
# and the two orders with surfaces row 203.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic3/lib.sh"
[ ! -e "$T" ] || { echo "refused: $T exists" >&2; exit 9; }
date '+%F %T'
REV=$(git -C "$REL" rev-parse release/11.2.0)
echo "release/11.2.0 = $REV (origin $(git -C "$REL" rev-parse origin/release/11.2.0))"
git -C "$REL" log --oneline -4 release/11.2.0
mkdir -p "$T"
git -C "$REL" archive "$REV" | tar -x -C "$T" --exclude='docs'
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: not own root" >&2; exit 9; }
printf 'node_modules\ndist\ndist-demo\n.vite*\n.rel-vite.config.ts\ntests-visual/.rel-exits.config.ts\ntest-results\nplaywright-report\n' > "$T/.git/info/exclude"
t "$T" add -A; t "$T" commit -q -m "archive $REV"; t "$T" branch -f rel
echo "rel tree $(t "$T" rev-parse 'rel^{tree}')"
for p in "$BL/design/phone-register/cure.patch" "$SR/r2/rows/g-hs-3.patch" "$SR/r2/rows/g-hf-scroll-1.patch" "$BL/design/repin-leave/landing.patch"; do
  echo "$(shasum -a 256 "$p" | cut -c1-12) $(basename "$(dirname "$p")")/$(basename "$p"): reverse $(t "$T" apply --check -R "$p" 2>&1 >/dev/null && echo clean || echo FAILS); forward $(t "$T" apply --check "$p" 2>&1 >/dev/null && echo applies || echo fails)"
done
for p in cure.patch rows/mb-08.patch rows/mb-08.over-r203.patch rows/r203.over-mb-08.patch; do echo "$(shasum -a 256 "$SR/$p")"; done
t "$T" apply --check "$SR/rows/mb-08.patch" && echo "ok mb-08 on rel"
t "$T" checkout -q -b mb08 rel
t "$T" apply "$SR/rows/mb-08.patch"; t "$T" add -A; t "$T" commit -q -m "mb-08"
echo "mb08 tree $(t "$T" rev-parse 'mb08^{tree}')"
t "$T" checkout -q rel
