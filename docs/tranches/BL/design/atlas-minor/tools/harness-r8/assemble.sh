#!/usr/bin/env bash
# assemble.sh <rows|over> (round 8 build seat): writes rows/ and cure.patch from this round's trees.
#   rows   rows/0-stand-in.patch to rows/6-M-2.patch, cut-rows.sh over trees/r8-work, and
#          cure.patch: the index, then the base to M-2 over trees/r8-work
#   over   rows/5-M-4.over-phone.patch   M-4's commit in trees/r8-phone (over the phone's cure)
#          rows/4-M-5.over-repin.patch   M-5's commit in trees/r8-repin (over repin-leave's)
# rows/4-M-5.over-slide.patch is round 7's: M-5 is unchanged this round.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"
OUT="$ITEM/rows"
W="$T/r8-work"
[ -d "$W/.git" ]
commit_of() { git -C "$1" log --format=%H --grep="^$2\$" -n 1; }
case "$1" in
rows)
    "$HERE/cut-rows.sh" "$W" "$OUT" > /dev/null
    BODY="$OUT/cure.body.patch"
    BASE=$(git -C "$W" rev-list --max-parents=0 HEAD)
    {
        echo "DataTable and Dialog for atlas: the stand-in and the six rows with code together (M-7 has none), against release/11.1.2 at 980ecba68."
        echo "Apply with git apply from the repository's root. Each row is also its own patch in rows/, in this order:"
        echo
        for c in $(git -C "$W" rev-list --reverse "$BASE..HEAD"); do
            subject=$(git -C "$W" log -1 --format=%s "$c")
            case "$subject" in
            stand-in*) name=0-stand-in ;; M-6) name=1-M-6 ;; M-3) name=2-M-3 ;; M-1) name=3-M-1 ;;
            M-5) name=4-M-5 ;; M-4) name=5-M-4 ;; M-2) name=6-M-2 ;; *) echo "unknown row: $subject" >&2; exit 2 ;;
            esac
            echo "  rows/$name.patch:$(git -C "$W" diff --shortstat "$c~1" "$c" -- src tests)"
            git -C "$W" diff --name-only "$c~1" "$c" -- src tests | sed 's/^/      /'
        done
        echo
        echo "rows/0-stand-in.patch is dock-frames' frame step, which dock-frames lands; LANDING.md says how the rest stack, and names the rows cut over other lanes (4-M-5.over-slide.patch, 4-M-5.over-repin.patch, 5-M-4.over-phone.patch)."
        echo
        cat "$BODY"
    } > "$ITEM/cure.patch"
    mv "$BODY" "$ITEM/tools/data-r8/cure.body.patch"
    ;;
over)
    P="$T/r8-phone"; Q="$T/r8-repin"
    [ -d "$P/.git" ] && [ -d "$Q/.git" ]
    pm4=$(commit_of "$P" "5-M-4.over-phone"); git -C "$P" diff "$pm4~1" "$pm4" -- src tests > "$OUT/5-M-4.over-phone.patch"
    qm5=$(commit_of "$Q" "4-M-5.over-repin"); git -C "$Q" diff "$qm5~1" "$qm5" -- src tests > "$OUT/4-M-5.over-repin.patch"
    ;;
*) echo "usage: $0 rows|over" >&2; exit 2 ;;
esac
for f in "$OUT"/*.patch "$ITEM/cure.patch"; do
    printf '%s %s %s\n' "$(shasum -a 256 "$f" | cut -c1-8)" "$(wc -c < "$f" | tr -d ' ')" "${f#"$ITEM/"}"
done
