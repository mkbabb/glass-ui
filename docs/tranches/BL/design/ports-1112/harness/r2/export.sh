#!/usr/bin/env bash
# export.sh: writes each row commit of `chain` in trees/r2 as its own patch, the diff
# from the commit before it, into patches/<name>.patch.
source "$(dirname "$0")/lib.sh"
P="$TREES/r2"; D="$R2/patches"
. "$(dirname "$0")/names.sh"
t "$P" log --reverse --format='%H %s' base..chain | while read -r sha subj; do
    name="$(name_of "$subj")"; [ -n "$name" ] || { echo "skip $subj"; continue; }
    t "$P" diff --full-index "$sha~1" "$sha" > "$D/$name.patch"
    echo "$subj -> $name.patch ($(grep -c '^+++ ' "$D/$name.patch") files)"
done
