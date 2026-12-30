#!/bin/bash
# cut.sh: the lane's patches from the tree's branches: one patch a row over the two lanes ahead, the whole over them, and the whole over the bare base.
set -e
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200; T=$R/trees/t; test -d $T/.git
g() { git -C $T -c user.name=t -c user.email=t@t "$@"; }
[ "$(g branch --show-current)" = work ]; g add -A; g commit -qm "round 3" || true
python3 $R/witness/split.py ahead2 work rows2
g diff ahead2 work > $R/cure-on-ahead.patch
i=0; prev=ahead2; for n in 1-specular 2-press-hover-tone 4-entrances 7-height-engine 8-tests 9-docs-and-records; do i=$((i+1)); c=$(g rev-parse rows2~$((6-i))); g diff $prev $c > $R/rows/$n.patch; prev=$c; done
g branch -f base2 cure-rel; g checkout -q base2; r1=$(g log --format=%h --grep='^9-docs-and-records$' -1 work)
g diff $r1 work | g apply --3way - || { g status --short | grep -E '^(UU|AA|U|.U)'; exit 3; }
g add -A; g commit -qm "the lane on the base"; g diff rel base2 > $R/cure.patch; g checkout -q work
shasum -a 256 $R/cure*.patch; g diff --shortstat ahead2 work; g diff --shortstat ahead2 work -- src
