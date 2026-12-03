#!/usr/bin/env bash
# prep.sh: round-3 work branches in trees/h4 and trees/rc3 (each its own git root).
#   pre52a  base with 44 and 45 (that head's cut), the base 52a is cut over
#   w52a    pre52a with round 2's 52a, edited in this round
#   w52b    base with round 2's 52b, edited in this round
#   w146    base with round 2's 146 (that head's cut), edited in this round
source "$(dirname "$0")/lib.sh"
D="$R2/patches"
for tree in h4 rc3; do
    P="$TREES/$tree"
    [ -d "$P/.git" ] || { echo "no tree $P"; exit 9; }
    if [ "$tree" = rc3 ]; then c45=45-select-coarse-floor.over-rc3; c146=146-range-end-and-command-field-rings.over-M-12; else c45=45-select-command-coarse-floor; c146=146-range-end-and-command-field-rings; fi
    t "$P" checkout -q -f -B pre52a base
    t "$P" apply --index "$D/44-select-chevron-own-trigger.patch"; t "$P" commit -q -m "r44"
    t "$P" apply --index "$D/$c45.patch"; t "$P" commit -q -m "r45"
    t "$P" checkout -q -f -B w52a pre52a
    t "$P" apply --index "$D/52a-no-overshoot-past-panel.patch"; t "$P" commit -q -m "r52a round 2"
    t "$P" checkout -q -f -B w52b base
    t "$P" apply --index "$D/52b-selected-chip-fill-and-rim.patch"; t "$P" commit -q -m "r52b round 2"
    t "$P" checkout -q -f -B w146 base
    t "$P" apply --index "$D/$c146.patch"; t "$P" commit -q -m "r146 round 2"
    t "$P" checkout -q -f w52a
    echo "$tree: $(t "$P" branch --list 'w*' 'pre*' | tr -d ' *' | tr '\n' ' ')"
done
