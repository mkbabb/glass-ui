#!/usr/bin/env bash
# r2/apply.sh (round 2, from tools/apply-sr.sh): git apply --check of the sheet rows on their base (rc.3 d515ec44b with
# repin-leave's landing.patch and the phone-register lane's cure.patch: trees/sr's `base`
# branch), each alone, in pairs both ways, together against cure.patch, with ports rows 49, 55
# and 56 (in rc.3 as commits), and on dock-hover's merge of 11.1.4 into
# release/11.2.0 (tree 953beac7, trees/m953) with the phone-register cure.patch, through a
# throwaway index (GIT_INDEX_FILE), so no tree's files are touched.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
B="$TREES/sr"; M="$TREES/m953"; PR="$BL/design/phone-register"; PORTS="$BL/design/ports-1112/patches"
ROWS=("$SR/rows/g-hs-3.patch" "$SR/rows/g-hf-scroll-1.patch" "$SR/rows/mb-08.patch")
IDX=$(mktemp -d "$TREES/.idx-XXXX"); trap 'rm -rf "$IDX"' EXIT
export GIT_INDEX_FILE="$IDX/index"
fresh() { if [ "${1:-$B}" = "$B" ]; then t "$B" read-tree base; else t "$1" read-tree HEAD; fi; }
check() { local tree="$1" label="$2"; shift 2
    if t "$tree" apply --cached --check "$@" 2>"$IDX/err"; then echo "ok    $label"; else echo "FAIL  $label: $(head -2 "$IDX/err" | tr '\n' ' ')"; fi; }
n() { basename "$1"; }
echo "== base: trees/sr base $(t "$B" rev-parse --short base) = d515ec44b + landing.patch ($(shasum -a 256 "$BL/design/repin-leave/landing.patch" | cut -c1-12)) + phone-register cure.patch ($(shasum -a 256 "$PR/cure.patch" | cut -c1-12)); release/11.2.0 now at $(git -C "$REL" rev-parse --short release/11.2.0)"
for p in "$SR/cure.patch" "${ROWS[@]}"; do fresh; check "$B" "$(n "$p") ($(shasum -a 256 "$p" | cut -c1-12)) alone" "$p"; done
echo "== pairs, both orders"
for a in "${ROWS[@]}"; do for b in "${ROWS[@]}"; do [ "$a" = "$b" ] && continue
    fresh; t "$B" apply --cached "$a"; check "$B" "$(n "$a") then $(n "$b")" "$b"; done; done
echo "== the rows in three orders (three-way where they share a hunk) give cure.patch's tree"
fresh; t "$B" apply --cached "$SR/cure.patch"; C=$(t "$B" write-tree)
echo "cure.patch $C; cure3 branch $(t "$B" rev-parse cure3^{tree})"
for order in "0 1 2" "2 1 0" "1 2 0"; do
    fresh; for i in $order; do t "$B" apply --cached "${ROWS[$i]}" 2>/dev/null || t "$B" apply --cached -3 "${ROWS[$i]}" 2>&1 | grep -i "conflict" || true; done
    R=$(t "$B" write-tree); echo "order $(for i in $order; do printf '%s ' "$(n "${ROWS[$i]}")"; done): $R $( [ "$R" = "$C" ] && echo same || echo DIFFER )"
done
echo "== ports rows 49, 55 and 56 (sheet files) landed on 11.1.2 and are in rc.3, as commits"
for c in a91a0fcfa 07b6dbe3f fded56da7; do
    if git -C "$REL" merge-base --is-ancestor "$c" d515ec44b; then echo "in    $(git -C "$REL" log -1 --format='%h %s' "$c")"; else echo "NOT   $c"; fi
done
echo "== on dock-hover's merge of 11.1.4 (953beac7) with the phone-register cure.patch"
fresh "$M"; check "$M" "phone-register cure.patch on 953beac7" "$PR/cure.patch"
for p in "$SR/cure.patch" "${ROWS[@]}"; do fresh "$M"; t "$M" apply --cached "$PR/cure.patch"; check "$M" "$(n "$p") on 953beac7 + phone-register" "$p"; done
echo "== without the landing form: rc.3 (e3c7e04, the archive) with the phone-register cure.patch, and rc.3 alone"
for p in "$SR/cure.patch" "${ROWS[@]}"; do t "$B" read-tree e3c7e04; t "$B" apply --cached "$PR/cure.patch"; check "$B" "$(n "$p") on rc.3 + phone-register" "$p"; done
for p in "$SR/cure.patch" "${ROWS[@]}"; do t "$B" read-tree e3c7e04; check "$B" "$(n "$p") on rc.3 alone" "$p"; done
echo "== without phone-register's cure.patch: rc.3 with the landing form (4c507cd)"
for p in "$SR/cure.patch" "${ROWS[@]}"; do t "$B" read-tree 4c507cd; check "$B" "$(n "$p") on rc.3 + landing" "$p"; done
echo "== the other order: rc.3 with the landing form (4c507cd), cure.patch, then phone-register's cure.patch"
t "$B" read-tree 4c507cd; t "$B" apply --cached "$SR/cure.patch"; check "$B" "phone-register cure.patch after cure.patch" "$PR/cure.patch"
t "$B" apply --cached "$PR/cure.patch"; O=$(t "$B" write-tree); echo "the tree $O $( [ "$O" = "$C" ] && echo "same as cure.patch on the base" || echo DIFFERS )"
echo "== the other lanes' patches that touch the files these rows touch"
FILES=$(grep -h '^+++ b/' "$SR/cure.patch" | sed 's|^+++ b/||' | sort -u)
shopt -s nullglob
for q in "$BL"/design/dock-rail/rows/*.patch "$BL"/design/dock-rail/cure.patch "$PORTS"/*.patch; do
    shared=$(grep -h '^+++ b/' "$q" | sed 's|^+++ b/||' | sort -u | comm -12 - <(echo "$FILES") | tr '\n' ' ')
    [ -n "$shared" ] && echo "shares  ${q#$BL/design/}: $shared"
done
echo "(any patch of dock-rail or ports-1112 not listed shares no file)"
echo "== hunks"
for p in "$SR/cure.patch" "${ROWS[@]}"; do
    echo "$(n "$p"): $(awk '/^diff --git/{f=$3; sub(/^a\//,"",f)} /^@@/{printf "%s %s; ", f, $2}' "$p")"
done
