#!/usr/bin/env bash
# setup.sh: trees/sr3, a git archive of release/11.2.0 as it stands (docs/ left out), its own
# git root (branch head). Then round 2's mb-08.patch on it (branch r2mb), the RED build.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3/lib.sh"
[ ! -e "$T" ] || { echo "refused: $T exists" >&2; exit 9; }
date '+%F %T'
REV=$(git -C "$REL" rev-parse release/11.2.0)
echo "release/11.2.0 = $REV"
git -C "$REL" log --oneline -8 release/11.2.0
mkdir -p "$T"
git -C "$REL" archive "$REV" | tar -x -C "$T" --exclude='docs'
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: not own root" >&2; exit 9; }
printf 'node_modules\ndist\ndist-demo\n.vite*\n.rel-vite.config.ts\ntests-visual/.rel-exits.config.ts\ntest-results\nplaywright-report\n' > "$T/.git/info/exclude"
t "$T" add -A; t "$T" commit -q -m "archive $REV"; t "$T" branch -m head
echo "phone-register $(shasum -a 256 "$PR")"
if t "$T" apply -R --check "$PR"; then echo "phone-register cure.patch reverses clean on head: landed whole"; else echo "phone-register cure.patch does NOT reverse on head"; fi
for p in rows/g-hs-3.patch rows/g-hf-scroll-1.patch; do
  if t "$T" apply -R --check "$SR/$p"; then echo "$p reverses clean on head: landed"; else echo "$p does NOT reverse"; fi
done
P="$SR/r2/readings/r2-mb-08.f7703dd1.patch"
cp "$SR/rows/mb-08.patch" "$P"
echo "round 2 mb-08 $(shasum -a 256 "$P")"
t "$T" checkout -q -b r2mb head
if t "$T" apply --check "$P"; then t "$T" apply "$P"; echo "r2 mb-08 applies plain on head";
else t "$T" apply -3 "$P"; echo "r2 mb-08 applies with -3 on head"; t "$T" ls-files -u | head; fi
t "$T" add -A; t "$T" commit -q -m "round 2 mb-08.patch"
echo "r2mb tree $(t "$T" rev-parse 'r2mb^{tree}')"
t "$T" checkout -q head
t "$T" log --oneline --all | cat
