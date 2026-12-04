#!/usr/bin/env bash
# r2/cut7.sh: the resumed round's patches. cure7 is cure4 with one change in MB-08's own files
# (detents/travel.ts and sheet-travel.test.ts, which only MB-08 touches), so G-HS-3's and
# G-HF-SCROLL-1's patches stand as they are. Makes mb08e (mb08c, on the first base, with the same
# change), writes rows/mb-08.patch (git diff base mb08e) and cure.patch (git diff base2 cure7),
# then checks every apply on base2, on 88bb811f3 alone (rc4) and on the first base, all through a
# throwaway index, so no file in trees/sr is touched (a chain may be using its checkout).
# Log: r2/readings/cut7.log
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; PR="$BL/design/phone-register/cure.patch"; OUT="$SR/r2/readings/cut7.log"
IDX=$(mktemp -d "$TREES/.idx-XXXX"); trap 'rm -rf "$IDX"' EXIT
export GIT_INDEX_FILE="$IDX/index"
ROWS=("$SR/rows/g-hs-3.patch" "$SR/rows/g-hf-scroll-1.patch" "$SR/rows/mb-08.patch")
n() { basename "$1"; }
check() { local label="$1"; shift
    if t "$P" apply --cached --check "$@" 2>"$IDX/err"; then echo "ok    $label"; else echo "FAIL  $label: $(head -2 "$IDX/err" | tr '\n' ' ')"; fi; }
{
echo "== $(date '+%F %T') release/11.2.0 at $(git -C "$REL" rev-parse --short release/11.2.0); phone-register cure.patch $(shasum -a 256 "$PR" | cut -d' ' -f1)"
t "$P" diff cure4 cure7 --stat | cat
t "$P" diff cure4 cure7 > "$IDX/d5.patch"
t "$P" read-tree mb08c
t "$P" apply --cached "$IDX/d5.patch"
M=$(t "$P" commit-tree "$(t "$P" write-tree)" -p mb08c -m "MB-08 resumed round 2: the open slide shows its path a 60 Hz frame in on the frame that first paints the box")
t "$P" branch -f mb08e "$M"; echo "mb08e $(t "$P" rev-parse --short mb08e)"
t "$P" diff base mb08e > "$SR/rows/mb-08.patch"
t "$P" diff base2 cure7 > "$SR/cure.patch"
for f in rows/g-hs-3.patch rows/g-hf-scroll-1.patch rows/mb-08.patch cure.patch; do
    echo "$f $(wc -c < "$SR/$f" | tr -d ' ') $(shasum -a 256 "$SR/$f" | cut -d' ' -f1)"
done
C5=$(t "$P" rev-parse cure7^{tree}); echo "cure7 tree $C5"
for b in base2 rc4 base; do
    echo "== on $b ($(t "$P" rev-parse --short "$b"))"
    for p in "$SR/cure.patch" "${ROWS[@]}"; do t "$P" read-tree "$b"; check "$(n "$p") alone" "$p"; done
    t "$P" read-tree "$b"; t "$P" apply --cached "$SR/cure.patch" 2>/dev/null && echo "cure.patch on $b: tree $(t "$P" write-tree)"
    for order in "0 1 2" "2 1 0" "1 2 0"; do
        t "$P" read-tree "$b"
        for i in $order; do
            if ! t "$P" apply --cached "${ROWS[$i]}" 2>/dev/null; then
                echo "   $(n "${ROWS[$i]}") needs -3 after $(for j in $order; do [ "$j" = "$i" ] && break; printf '%s ' "$(n "${ROWS[$j]}")"; done)"
                t "$P" apply --cached -3 "${ROWS[$i]}" 2>&1 | grep -i "conflict" || true
            fi
        done
        R=$(t "$P" write-tree); echo "   order $(for i in $order; do printf '%s ' "$(n "${ROWS[$i]}")"; done): $R"
    done
done
echo "== the other order of the two lanes: rc4, cure.patch, then phone-register's cure.patch"
t "$P" read-tree rc4; t "$P" apply --cached "$SR/cure.patch"; check "phone-register cure.patch after cure.patch" "$PR"
t "$P" apply --cached "$PR"; O=$(t "$P" write-tree); echo "that tree $O $( [ "$O" = "$C5" ] && echo "= cure7" || echo "DIFFERS from cure7" )"
echo "== slide.patch on base2"
t "$P" read-tree base2; check "phone-scroll slide.patch on base2" "$BL/audit/phone-scroll/slide.patch"
echo "== the other lanes' patches that touch these files"
FILES=$(grep -h '^+++ b/' "$SR/cure.patch" | sed 's|^+++ b/||' | sort -u)
shopt -s nullglob
for q in "$BL"/design/dock-rail/rows/*.patch "$BL"/design/dock-rail/*.patch "$BL"/design/dock-rail/o29/*.patch "$BL"/design/ports-1112/patches/*.patch "$BL"/design/ports-1112/*.patch; do
    shared=$(grep -h '^+++ b/' "$q" | sed 's|^+++ b/||' | sort -u | comm -12 - <(echo "$FILES") | tr '\n' ' ')
    [ -n "$shared" ] && echo "shares  ${q#$BL/design/}: $shared"
done
echo "(any dock-rail or ports-1112 patch not listed shares no file)"
echo "== hunks"
for p in "$SR/cure.patch" "${ROWS[@]}"; do
    echo "$(n "$p"): $(awk '/^diff --git/{f=$3; sub(/^a\//,"",f)} /^@@/{printf "%s %s; ", f, $2}' "$p")"
done
} 2>&1 | tee "$OUT"
