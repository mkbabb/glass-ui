#!/bin/bash
# cut.sh: the lane's patches from the tree's branches: one patch a row over the two lanes ahead, the whole over them, and the whole over the bare base.
set -e
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200; T=$R/trees/t; test -d $T/.git
g() { git -C $T -c user.name=t -c user.email=t@t "$@"; }
[ "$(g branch --show-current)" = work ]; g add -A; g commit -qm "round 4" || true
python3 $R/witness/split.py ahead3 work rows2
g diff ahead3 work > $R/cure-on-ahead.patch
i=0; prev=ahead3; for n in 1-specular 2-press-hover-tone 4-entrances 7-height-engine 8-tests 9-docs-and-records; do i=$((i+1)); c=$(g rev-parse rows2~$((6-i))); g diff $prev $c > $R/rows/$n.patch; prev=$c; done
# the bare base: round 1's lane there, then what the lane changed since on the older cut (work-1416), then since on each newer one
g branch -f base2 cure-rel; g checkout -q base2; r1=$(g log --format=%h --grep='^9-docs-and-records$' -1 work-1416); n=$(g log --format=%h --grep='^round 4 on the newest cuts$' -1 work-0020); m=$(g log --format=%h --grep='^round 4 on the last cuts$' -1 work)
for d in "$r1 work-1416" "$n work-0020" "$m work"; do [ -z "$(g diff $d)" ] || g diff $d | g apply --3way - || { [ "$(g diff --name-only --diff-filter=U)" = src/components/button/styles.css ] && python3 $R/witness/onbase-r4.py $T/src/components/button/styles.css; } || { g status --short | grep -E '^(UU|AA|U|.U)'; exit 3; }; g add -A; g commit -qm "the lane on the base" || true; done
g diff rel base2 > $R/cure.patch; g checkout -q work
shasum -a 256 $R/cure*.patch; g diff --shortstat ahead3 work; g diff --shortstat ahead3 work -- src
