#!/usr/bin/env bash
# setup.sh: trees/critic2, a git archive of release/11.2.0 as it stands (docs/ left out), its
# own git root; phone-register's cure.patch on it (branch base); the rows on branches hs3,
# wheel, mb08 (each alone on base) and cure (cure.patch). Then 88bb811f3 (the record's base)
# with phone-register's patch (branch base88) and cure.patch on it (cure88), to read the
# record's tree, and the three apply orders on base.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2/lib.sh"
[ ! -e "$T" ] || { echo "refused: $T exists" >&2; exit 9; }
date '+%F %T'
REV=$(git -C "$REL" rev-parse release/11.2.0)
echo "release/11.2.0 = $REV"
git -C "$REL" log --oneline -4 release/11.2.0
mkdir -p "$T"
git -C "$REL" archive "$REV" | tar -x -C "$T" --exclude='docs'
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: not own root" >&2; exit 9; }
printf 'node_modules\ndist\ndist-demo\n.vite*\n.rel-vite.config.ts\ntests-visual/.rel-exits.config.ts\ntest-results\nplaywright-report\n' > "$T/.git/info/exclude"
t "$T" add -A; t "$T" commit -q -m "archive $REV"; t "$T" branch -f rel
echo "phone-register $(shasum -a 256 "$PR")"
t "$T" apply --check "$PR" && echo "ok phone-register on rel" ; t "$T" apply "$PR"; t "$T" add -A
t "$T" commit -q -m "phone-register/cure.patch"; t "$T" branch -f base
for pair in hs3:rows/g-hs-3.patch wheel:rows/g-hf-scroll-1.patch mb08:rows/mb-08.patch cure:cure.patch; do
    b=${pair%%:*}; p="$SR/${pair#*:}"
    echo "$b $(shasum -a 256 "$p" | cut -d' ' -f1)"
    t "$T" checkout -q -b "$b" base
    t "$T" apply --check "$p" && echo "ok $b alone on base"; t "$T" apply "$p"; t "$T" add -A
    t "$T" commit -q -m "$b: $(basename "$p")"
    echo "$b tree $(t "$T" rev-parse "$b^{tree}")"
done
t "$T" checkout -q base
# the record's base: 88bb811f3 with phone-register, through a throwaway index
X="$TREES/critic2-x88"; [ ! -e "$X" ] || { echo "refused: $X exists" >&2; exit 9; }
IDX=$(mktemp -d "$TREES/.c2idx-XXXX"); trap 'rm -rf "$IDX" "$X"' EXIT
mkdir -p "$X"; git -C "$REL" archive 88bb811f3 | tar -x -C "$X" --exclude='docs'
(
export GIT_INDEX_FILE="$IDX/index"
t "$T" --work-tree="$X" add -A
R88=$(t "$T" commit-tree "$(t "$T" write-tree)" -m "archive 88bb811f3"); t "$T" branch -f rel88 "$R88"
t "$T" read-tree rel88; t "$T" apply --cached "$PR"
B88=$(t "$T" commit-tree "$(t "$T" write-tree)" -p rel88 -m "phone-register"); t "$T" branch -f base88 "$B88"
t "$T" read-tree base88; t "$T" apply --cached "$SR/cure.patch"
echo "cure.patch on base88: tree $(t "$T" write-tree) (record: 43beb3fd7513c6b71e3680ed1207cc0edc0ec14d)"
C88=$(t "$T" commit-tree "$(t "$T" write-tree)" -p base88 -m "cure88"); t "$T" branch -f cure88 "$C88"
echo "== base88 vs base, sheet/dialog/overlay/tests/gate:"
t "$T" diff --stat base88 base -- src/components/sheet src/components/dialog src/components/_shared tests/components/sheet tests/components/dialog tests/setup.ts tests-visual/release-11-1-1.spec.ts tests-visual/release-11-1-1 src/composables/motion | cat
echo "== apply orders on base"
ROWS=("$SR/rows/g-hs-3.patch" "$SR/rows/g-hf-scroll-1.patch" "$SR/rows/mb-08.patch")
for order in "0 1 2" "2 1 0" "1 2 0" "0 2 1" "1 0 2" "2 0 1"; do
    t "$T" read-tree base; line="order"
    for i in $order; do
        p="${ROWS[$i]}"; line="$line $(basename "$p")"
        if ! t "$T" apply --cached "$p" 2>/dev/null; then
            t "$T" apply --cached -3 "$p" >/dev/null 2>&1 || { echo "  $(basename "$p") FAILS -3"; }
            line="$line(-3)"
        fi
    done
    [ -z "$(t "$T" ls-files -u)" ] && echo "$line : $(t "$T" write-tree)" || echo "$line : CONFLICT"
done
echo "cure tree on base: $(t "$T" rev-parse 'cure^{tree}')"
)
t "$T" log --oneline --all | cat
