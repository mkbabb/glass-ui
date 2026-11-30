#!/usr/bin/env bash
# assemble.sh (round 7 build seat): writes rows/ and cure.patch from this round's trees.
#   rows/0-stand-in.patch to rows/6-M-2.patch   cut-rows.sh over trees/r7-work
#   rows/5-M-4.over-phone.patch                 M-4's commit in trees/r7-phone (over the phone's cure)
#   rows/4-M-5.over-slide.patch                 M-5's commit in trees/r7-slide (over the slide), with
#                                               its clock test as that tree's later commit has it
#   cure.patch                                  the index, then the base to M-2 over trees/r7-work
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"
OUT="$ITEM/rows"
mkdir -p "$OUT"
"$HERE/cut-rows.sh" "$T/r7-work" "$OUT" > /dev/null
BODY="$OUT/cure.body.patch"
commit_of() { git -C "$1" log --format=%H --grep="^$2\$" -n 1; }
P="$T/r7-phone"; S="$T/r7-slide"
[ -d "$P/.git" ] && [ -d "$S/.git" ]
pm4=$(commit_of "$P" "5-M-4.over-phone"); git -C "$P" diff "$pm4~1" "$pm4" -- src tests > "$OUT/5-M-4.over-phone.patch"
# Over the slide the open and the close ride the compositor, so the row's clock test reads a
# rung change there (a later commit of that tree, the only other one to touch the file).
sm5=$(commit_of "$S" "4-M-5.over-slide")
CLOCK=tests/components/sheet/sheet-detent-clock.test.ts
{
    git -C "$S" diff "$sm5~1" "$sm5" -- src tests ":(exclude)$CLOCK"
    git -C "$S" diff "$sm5~1" HEAD -- "$CLOCK"
} > "$OUT/4-M-5.over-slide.patch"
BASE=$(git -C "$T/r7-work" rev-list --max-parents=0 HEAD)
{
    echo "DataTable and Dialog for atlas: the stand-in and the six rows with code together (M-7 has none), against release/11.1.2 at c61bad04b."
    echo "Apply with git apply from the repository's root. Each row is also its own patch in rows/, in this order:"
    echo
    for c in $(git -C "$T/r7-work" rev-list --reverse "$BASE..HEAD"); do
        subject=$(git -C "$T/r7-work" log -1 --format=%s "$c")
        case "$subject" in
        stand-in*) name=0-stand-in ;; M-6) name=1-M-6 ;; M-3) name=2-M-3 ;; M-1) name=3-M-1 ;;
        M-5) name=4-M-5 ;; M-4) name=5-M-4 ;; M-2) name=6-M-2 ;; *) echo "unknown row: $subject" >&2; exit 2 ;;
        esac
        echo "  rows/$name.patch:$(git -C "$T/r7-work" diff --shortstat "$c~1" "$c" -- src tests)"
        git -C "$T/r7-work" diff --name-only "$c~1" "$c" -- src tests | sed 's/^/      /'
    done
    echo
    echo "rows/0-stand-in.patch is dock-frames' frame step, which dock-frames lands; LANDING.md says how the rest stack, and names the two rows cut over other lanes (4-M-5.over-slide.patch, 5-M-4.over-phone.patch)."
    echo
    cat "$BODY"
} > "$ITEM/cure.patch"
mv "$BODY" "$HERE/../data-r7/cure.body.patch"
for f in "$OUT"/*.patch "$ITEM/cure.patch"; do
    printf '%s %s %s\n' "$(shasum -a 256 "$f" | cut -c1-8)" "$(wc -c < "$f" | tr -d ' ')" "${f#"$ITEM/"}"
done
