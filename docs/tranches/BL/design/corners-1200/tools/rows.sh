#!/usr/bin/env bash
# rows.sh: writes the three patches and rows/ from trees/t, then checks that the rows in order rebuild the same tree as cure.patch.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; [ -z "$(git -C "$T" status --porcelain)" ]
gt() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
at() { gt log --format=%h --fixed-strings --grep="$1" -1 master; }
prev=base; n=0
for r in "row1 bar names:1-bar-names" "row2 strip, panel, xl:2-strip-panel-xl" "row3 aliases:3-aliases" "row4 scales:4-scales" "row5 card pad:5-card-pad" "row6 chip pill:6-chip-pill"; do
    c=$(at "${r%%:*}"); [ -n "$c" ]; gt diff --binary "$prev" "$c" > "$S/rows/${r##*:}.patch"; prev=$c
done
P=(DESIGN.md .published-roster tests-visual/ghost-dashed.spec.ts)
gt diff --binary "$prev" master -- . "${P[@]/#/:!}" > "$S/rows/7-chip-booleans.patch"
gt diff --binary "$prev" master -- "${P[@]}" > "$S/rows/8-roster-and-docs.patch"
gt diff --binary base master > "$S/cure.patch"
gt diff --binary ahead9 onahead9 > "$S/cure-on-ahead.patch"
gt diff --binary r1150d on1150d > "$S/cure-on-1150.patch"
gt checkout -q -B rows base; for p in "$S"/rows/*.patch; do gt apply --index "$p"; done; gt commit -qm rows
gt checkout -q -B whole base; gt apply --index "$S/cure.patch"; gt commit -qm whole
gt diff --quiet rows master && gt diff --quiet whole master && echo "rows and cure.patch rebuild the same tree"
gt checkout -q master
stat -f '%Sm %z %N' -t '%Y-%m-%d %H:%M:%S' "$S"/*.patch "$S"/rows/*.patch; shasum -a 256 "$S"/*.patch
