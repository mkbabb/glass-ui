#!/usr/bin/env bash
# train-apply.sh: on fresh archives of release/11.1.2's head (src, tests), apply this
# row's release patch beside dock-frames' and repin-ink's 11.1.2 patches, in both orders.
set -u
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular
A=$S/trees/critic-r3-apply
R=/Users/mkbabb/Programming/.glass-release-1112
declare -A P=([sp]=$S/cure-release-11.1.2.patch [df]=$S/../dock-frames/cure-11.1.2.patch [ri]=$S/../repin-ink/cure.patch)
for order in "df sp" "sp df" "ri sp" "sp ri" "df ri sp"; do
    name=${order// /-}
    mkdir -p "$A/$name"
    git -C "$R" archive HEAD -- src tests | tar -x -C "$A/$name"
    git -C "$A/$name" init -q
    line="$name:"
    for p in $order; do
        if out=$(cd "$A/$name" && git apply --check "${P[$p]}" 2>&1); then
            (cd "$A/$name" && git apply "${P[$p]}") && line="$line $p ok"
        else
            line="$line $p FAIL [$(echo "$out" | head -3 | tr '\n' ' ')]"
        fi
    done
    echo "$line"
done
