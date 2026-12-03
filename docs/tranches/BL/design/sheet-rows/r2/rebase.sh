#!/usr/bin/env bash
# r2/rebase.sh <rev>: release/11.2.0 moved during round 2 (the 11.1.4 merge landed). Makes, in
# trees/sr, `rc4` (a git archive of <rev> without docs/), `base2` (rc4 with phone-register's
# cure.patch) and `cure4` (base2 with the three rows: G-HS-3, G-HF-SCROLL-1, then MB-08, by
# three-way where they share lines), all through a throwaway index, so no file in the tree is
# touched. Prints each check and how the new base differs from the old in the sheet's files.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; REV="$1"; PR="$BL/design/phone-register/cure.patch"
X="$TREES/.x-rebase"; [ ! -e "$X" ] || { echo "refused: $X exists" >&2; exit 9; }
IDX=$(mktemp -d "$TREES/.idx-XXXX"); trap 'rm -rf "$IDX" "$X"' EXIT
mkdir -p "$X"; git -C "$REL" archive "$REV" | tar -x -C "$X" --exclude='docs'
export GIT_INDEX_FILE="$IDX/index"
[ "$(git -C "$P" rev-parse --show-toplevel)" = "$P" ] || exit 9
git -C "$P" --work-tree="$X" add -A
RC=$(git -C "$P" -c user.email=sr@local -c user.name=sr commit-tree "$(git -C "$P" write-tree)" -m "base $REV")
t "$P" branch -f rc4 "$RC"; echo "rc4 $(t "$P" rev-parse --short rc4): archive of $(git -C "$REL" rev-parse --short "$REV")"
t "$P" read-tree rc4
t "$P" apply --cached --check "$PR" && echo "ok    phone-register cure.patch ($(shasum -a 256 "$PR" | cut -c1-12)) on rc4"
t "$P" apply --cached "$PR"
B2=$(t "$P" commit-tree "$(t "$P" write-tree)" -p rc4 -m "phone-register/cure.patch")
t "$P" branch -f base2 "$B2"; echo "base2 $(t "$P" rev-parse --short base2)"
for r in g-hs-3 g-hf-scroll-1 mb-08 ; do
    t "$P" read-tree base2
    if t "$P" apply --cached --check "$SR/rows/$r.patch" 2>"$IDX/err"; then echo "ok    $r.patch alone on base2"; else echo "FAIL  $r.patch alone on base2: $(head -2 "$IDX/err" | tr '\n' ' ')"; fi
done
t "$P" read-tree base2
t "$P" apply --cached --check "$SR/cure.patch" 2>"$IDX/err" && echo "ok    cure.patch on base2" || echo "FAIL  cure.patch on base2: $(head -3 "$IDX/err" | tr '\n' ' ')"
t "$P" read-tree base2
for r in g-hs-3 g-hf-scroll-1 mb-08; do
    t "$P" apply --cached "$SR/rows/$r.patch" 2>/dev/null || { t "$P" apply --cached -3 "$SR/rows/$r.patch" 2>&1 | grep -iv "^applied\|falling back" || true; }
done
[ -z "$(t "$P" ls-files -u)" ] || { echo "conflict"; t "$P" ls-files -u | head; exit 8; }
C4=$(t "$P" commit-tree "$(t "$P" write-tree)" -p base2 -m "cure4: the three rows on base2")
t "$P" branch -f cure4 "$C4"; echo "cure4 $(t "$P" rev-parse --short cure4)"
echo "== the rows' own change, on the old base and on the new: the same lines?"
diff <(t "$P" diff base cure3 | grep -E '^[+-]' | grep -vE '^(\+\+\+|---) ') <(t "$P" diff base2 cure4 | grep -E '^[+-]' | grep -vE '^(\+\+\+|---) ') > "$IDX/d" && echo "same added and removed lines" || { echo "differ:"; head -40 "$IDX/d"; }
echo "== the new base against the old, in the sheet's and the dialog's files and the gate"
t "$P" diff --stat base base2 -- src/components/sheet src/components/dialog src/components/_shared/overlay tests/components/sheet tests/setup.ts tests-visual/release-11-1-1.spec.ts tests-visual/release-11-1-1 | cat
