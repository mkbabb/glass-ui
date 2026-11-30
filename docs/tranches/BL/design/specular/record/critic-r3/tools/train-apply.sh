#!/usr/bin/env bash
# train-apply.sh: on fresh full archives of release/11.1.2's head (without docs/), apply
# this row's release patch (record/critic-r3/recovered/) beside dock-frames' 11.1.2 patch,
# in both orders, and report each step.
set -u
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular
A=$S/trees/critic-r3-apply
R=/Users/mkbabb/Programming/.glass-release-1112
patch_of() { case $1 in sp) echo "$S/record/critic-r3/recovered/cure-release-11.1.2.patch";; df) echo "$S/../dock-frames/cure-11.1.2.patch";; esac; }
for order in "df sp" "sp df"; do
    name=train-${order// /-}
    mkdir -p "$A/$name"
    git -C "$R" archive HEAD -- . ':(exclude)docs' | tar -x -C "$A/$name"
    git -C "$A/$name" init -q
    line="$name:"
    for p in $order; do
        if out=$(cd "$A/$name" && git apply --check "$(patch_of $p)" 2>&1); then
            (cd "$A/$name" && git apply "$(patch_of $p)") && line="$line $p ok"
        else
            line="$line $p FAIL [$(echo "$out" | head -4 | tr '\n' ' ')]"
        fi
    done
    echo "$line"
done
