#!/usr/bin/env bash
# only.sh <row>...: in trees/r2, branch only-<row> = base with that row's patch alone (a
# row cut over an earlier one takes that one too: 45 over 44, 57 over 54).
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/names.sh"
P="$TREES/r2"; D="$R2/patches"
pre_of() { case "$1" in 45) echo 44 ;; 57) echo 54 ;; 52a) echo "44 45" ;; *) echo "" ;; esac; }
for r in "$@"; do
    t "$P" checkout -q -f -B "only-$r" base
    for p in $(pre_of "$r"); do t "$P" apply --index "$D/$(name_of "r$p").patch"; done
    t "$P" apply --index "$D/$(name_of "r$r").patch"
    t "$P" commit -q -m "only $r"
    echo "only-$r $(t "$P" rev-parse --short HEAD)"
done
t "$P" checkout -q -f chain
