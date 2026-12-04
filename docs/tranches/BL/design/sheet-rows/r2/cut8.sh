#!/usr/bin/env bash
# r2/cut8.sh: the resumed round's patches, after the typecheck of the test project read one error in
# sheet-travel.test.ts (its mock's startTime getter returns number | null, its setter took number).
# cure8 is cure7 with that setter typed number | null (a start time of null leaves the animation as
# it is); src is cure7's to the byte. mb08f is mb08e with the same change (the file is MB-08's own,
# the same blob in both). Both are made through a throwaway index, so no file in trees/sr is touched
# (a WebKit hold may be using its checkout). Then rows/mb-08.patch (git diff base mb08f) and
# cure.patch (git diff base2 cure8), and every apply check on base2, on 88bb811f3 alone (rc4) and
# on the first base. Log: r2/readings/cut8.log
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; PR="$BL/design/phone-register/cure.patch"; OUT="$SR/r2/readings/cut8.log"
IDX=$(mktemp -d "$TREES/.idx-XXXX"); trap 'rm -rf "$IDX"' EXIT
export GIT_INDEX_FILE="$IDX/index"
ROWS=("$SR/rows/g-hs-3.patch" "$SR/rows/g-hf-scroll-1.patch" "$SR/rows/mb-08.patch")
n() { basename "$1"; }
check() { local label="$1"; shift
    if t "$P" apply --cached --check "$@" 2>"$IDX/err"; then echo "ok    $label"; else echo "FAIL  $label: $(head -2 "$IDX/err" | tr '\n' ' ')"; fi; }
F=tests/components/sheet/sheet-travel.test.ts
{
echo "== $(date '+%F %T') release/11.2.0 at $(git -C "$REL" rev-parse --short release/11.2.0); phone-register cure.patch $(shasum -a 256 "$PR" | cut -d' ' -f1)"
B7=$(t "$P" rev-parse "cure7:$F"); BE=$(t "$P" rev-parse "mb08e:$F")
[ "$B7" = "$BE" ] || { echo "refused: $F differs between cure7 and mb08e"; exit 9; }
t "$P" show "cure7:$F" > "$IDX/old.ts"
python3 -I - "$IDX/old.ts" "$IDX/new.ts" <<'PY'
import sys
s = open(sys.argv[1]).read()
old = """            set startTime(at: number) {
                // A start time set on a paused animation runs it from there.
                rec.startTime = at;
                rec.paused = false;
            },"""
new = """            set startTime(at: number | null) {
                // A start time set on a paused animation runs it from there.
                rec.startTime = at;
                if (at !== null) rec.paused = false;
            },"""
assert s.count(old) == 1
open(sys.argv[2], "w").write(s.replace(old, new))
PY
NB=$(t "$P" hash-object -w "$IDX/new.ts")
for pair in cure7:cure8 mb08e:mb08f; do
    from="${pair%%:*}"; to="${pair#*:}"
    t "$P" read-tree "$from"
    t "$P" update-index --cacheinfo "100644,$NB,$F"
    C=$(t "$P" commit-tree "$(t "$P" write-tree)" -p "$from" -m "MB-08 resumed round 2: the travel test's mock takes a start time of null, as its getter gives")
    t "$P" branch -f "$to" "$C"; echo "$to $(t "$P" rev-parse --short "$to") from $from"
done
echo "src between cure7 and cure8: $(t "$P" diff --stat cure7 cure8 -- src | wc -l | tr -d ' ') lines of stat"
t "$P" diff cure7 cure8 --stat | cat
t "$P" diff base mb08f > "$SR/rows/mb-08.patch"
t "$P" diff base2 cure8 > "$SR/cure.patch"
for f in rows/g-hs-3.patch rows/g-hf-scroll-1.patch rows/mb-08.patch cure.patch; do
    echo "$f $(wc -c < "$SR/$f" | tr -d ' ') $(shasum -a 256 "$SR/$f" | cut -d' ' -f1)"
done
C5=$(t "$P" rev-parse cure8^{tree}); echo "cure8 tree $C5"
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
t "$P" apply --cached "$PR"; O=$(t "$P" write-tree); echo "that tree $O $( [ "$O" = "$C5" ] && echo "= cure8" || echo "DIFFERS from cure8" )"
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
