#!/usr/bin/env bash
# cut-rows.sh (round 9, build round 2): cuts rows/ and cure.patch from trees/r9b-work, whose commits
# are base b172fbfed, MB-08 (sheet-rows/cure.patch), M-5, M-4, M-11-dialog. Every git command names
# the tree with git -C and an absolute path, after a check that its .git exists.
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
W="$I/trees/r9b-work"; R="$I/rows"
[ -d "$W/.git" ] && [ -d "$R" ]
X=(-- . ':(exclude)node_modules')
mb08=$(git -C "$W" rev-parse HEAD~3); m5=$(git -C "$W" rev-parse HEAD~2); m4=$(git -C "$W" rev-parse HEAD~1); m11=$(git -C "$W" rev-parse HEAD)
[ "$(git -C "$W" log -1 --format=%s "$mb08")" = "sheet-rows/cure.patch" ]
[ "$(git -C "$W" log -1 --format=%s "$m5")" = "M-5" ]
[ "$(git -C "$W" log -1 --format=%s "$m4")" = "M-4" ]
[ "$(git -C "$W" log -1 --format=%s "$m11")" = "M-11-dialog" ]
git -C "$W" diff "$mb08" "$m5" "${X[@]}" > "$R/4-M-5.patch"
git -C "$W" diff "$m5" "$m4" "${X[@]}" > "$R/5-M-4.patch"
git -C "$W" diff "$m4" "$m11" "${X[@]}" > "$R/7-M-11-dialog.patch"
{
    echo "The atlas minor's motion rows for 11.2.0-rc.5, round 9 (build round 2), against release/11.2.0"
    echo "at b172fbfed with the sheet lane's MB-08 (sheet-rows/cure.patch, sha256 5d200f87) applied first."
    echo "Rows, in order (each its own patch in rows/):"
    for p in 4-M-5 5-M-4 7-M-11-dialog; do
        echo "  rows/$p.patch  sha256 $(shasum -a 256 "$R/$p.patch" | cut -c1-8)"
    done
    echo
    git -C "$W" diff "$mb08" "$m11" "${X[@]}"
} > "$I/cure.patch"
shasum -a 256 "$R"/4-M-5.patch "$R"/5-M-4.patch "$R"/7-M-11-dialog.patch "$I/cure.patch" | awk '{print substr($1,1,8), $2}'
