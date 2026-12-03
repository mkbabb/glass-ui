#!/usr/bin/env bash
# setup.sh: trees/critic1, a git archive of release/11.2.0 as it stands (docs/ left out), its
# own git root; then repin-leave's landing.patch and phone-register's cure.patch (the base),
# then the rows on branches: hs3, wheel, mb08 (each alone on the base), and cure (cure.patch).
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic1/lib.sh"
[ ! -e "$T" ] || { echo "refused: $T exists" >&2; exit 9; }
REV=$(git -C "$REL" rev-parse release/11.2.0)
echo "release/11.2.0 = $REV"
git -C "$REL" log --oneline -3 release/11.2.0
mkdir -p "$T"
git -C "$REL" archive "$REV" | tar -x -C "$T" --exclude='docs'
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: not own root" >&2; exit 9; }
printf 'node_modules\ndist\ndist-demo\n.vite*\n.rel-vite.config.ts\ntests-visual/.rel-exits.config.ts\ntest-results\nplaywright-report\n' > "$T/.git/info/exclude"
t "$T" add -A; t "$T" commit -q -m "archive $REV"
for p in "$BL/design/repin-leave/landing.patch" "$BL/design/phone-register/cure.patch"; do
    shasum -a 256 "$p"
    t "$T" apply --check "$p"; t "$T" apply "$p"; t "$T" add -A
    t "$T" commit -q -m "$(basename "$(dirname "$p")")/$(basename "$p")"
done
t "$T" branch -f base
for pair in hs3:rows/g-hs-3.patch wheel:rows/g-hf-scroll-1.patch mb08:rows/mb-08.patch cure:cure.patch; do
    b=${pair%%:*}; p="$SR/${pair#*:}"
    shasum -a 256 "$p"
    t "$T" checkout -q -b "$b" base
    t "$T" apply --check "$p"; t "$T" apply "$p"; t "$T" add -A
    t "$T" commit -q -m "$b: $(basename "$p")"
    echo "$b tree $(t "$T" rev-parse "$b^{tree}")"
done
t "$T" checkout -q base
t "$T" log --oneline --all
