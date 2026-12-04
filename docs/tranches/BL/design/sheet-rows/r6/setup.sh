#!/usr/bin/env bash
# setup.sh: trees/sr6, a git archive of release/11.2.0 as it stands (the top-level docs/ left
# out by a pathspec, so tests/docs/ stays), its own git root. Branches: rel (the head), mb
# (round 5's rows/mb-08.patch), r203 (the surfaces lane's r203.patch), mbo (r203 with round 5's
# cure.patch, the cut that lands), st (the surfaces lane's nine in their order), mbs (st with
# round 5's rows/mb-08.over-surfaces.patch). Round 5's cuts are read from r5/rows/ (copied there
# by cut.sh before it writes this round's). Checks what the head holds.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6/lib.sh"
[ ! -e "$T" ] || { echo "refused: $T exists" >&2; exit 9; }
date '+%F %T'
REV=$(git -C "$REL" rev-parse release/11.2.0)
echo "release/11.2.0 = $REV (origin ref $(git -C "$REL" rev-parse origin/release/11.2.0); ls-remote $(git -C "$REL" ls-remote origin refs/heads/release/11.2.0 | cut -c1-40))"
git -C "$REL" log --oneline -8 release/11.2.0
echo "sheet, dialog, overlay files since 237e9fa69:"
git -C "$REL" diff --stat 237e9fa69 "$REV" -- src/components/sheet src/components/dialog src/components/_shared tests/components/sheet tests/components/dialog tests-visual/release-11-1-1.spec.ts tests/setup.ts
# Round 5's cuts, kept whole under r5/rows/ before this round writes its own.
OLD="$SR/r5/rows"; mkdir -p "$OLD"
for f in mb-08.patch mb-08.over-r203.patch mb-08.over-surfaces.patch; do
  [ -f "$OLD/$f" ] || cp "$SR/rows/$f" "$OLD/$f"
done
for f in mb-08.patch mb-08.over-r203.patch mb-08.over-surfaces.patch; do echo "r5/rows/$f $(shasum -a 256 "$OLD/$f" | cut -c1-16)"; done
echo "cure.patch $(shasum -a 256 "$SR/cure.patch" | cut -c1-16)"
mkdir -p "$T"
git -C "$REL" archive "$REV" -- . ':(exclude)docs' | tar -x -C "$T"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: not own root" >&2; exit 9; }
printf 'node_modules\ndist\ndist-demo\n.vite*\n.rel-vite.config.ts\ntests-visual/.rel-exits.config.ts\ntest-results\nplaywright-report\n' > "$T/.git/info/exclude"
t "$T" add -A; t "$T" commit -q -m "archive $REV"; t "$T" branch -f rel
echo "rel tree $(t "$T" rev-parse 'rel^{tree}')"
for p in "$PR" "$SR/r2/rows/g-hs-3.patch" "$SR/r2/rows/g-hf-scroll-1.patch" "$BL/design/repin-leave/landing.patch"; do
  echo "$(shasum -a 256 "$p" | cut -c1-16) $(basename "$(dirname "$p")")/$(basename "$p"): reverse $(t "$T" apply --check -R "$p" 2>&1 >/dev/null && echo clean || echo FAILS); forward $(t "$T" apply --check "$p" 2>&1 >/dev/null && echo applies || echo fails)"
done
mk() { # mk <branch> <from> <patch...>
  local b="$1" from="$2"; shift 2
  t "$T" checkout -q -b "$b" "$from"
  for p in "$@"; do
    if t "$T" apply "$p"; then echo "  $b: $(basename "$p") ($(shasum -a 256 "$p" | cut -c1-8)) applies plain"; else echo "  $b: $(basename "$p") FAILS plain"; t "$T" checkout -q -f rel; return 1; fi
  done
  t "$T" add -A; t "$T" commit -q -m "$b"
  echo "$b tree $(t "$T" rev-parse "$b^{tree}")"
}
mk mb rel "$OLD/mb-08.patch"
mk r203 rel "$SU/r203.patch"
mk mbo r203 "$OLD/mb-08.over-r203.patch"
mk st rel "$SU/r85.patch" "$SU/r67.patch" "$SU/r65.patch" "$SU/r71.patch" "$SU/r68.patch" "$SU/r203.patch" "$SU/r167.patch" "$SU/r218.patch" "$SU/r86.patch"
mk mbs st "$OLD/mb-08.over-surfaces.patch"
t "$T" checkout -q mbo
t "$T" branch -v
