#!/usr/bin/env bash
# rechain.sh <row>...: rebuilds `chain` in trees/r2 from base, applying patches/<name>.patch
# for each row in the order given, one commit per row named r<row>.
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
P="$TREES/r2"; D="$R2/patches"
. "$HERE/names.sh"
t "$P" checkout -q -f base
t "$P" branch -q -f chain base
t "$P" checkout -q -f chain
for r in "$@"; do
    f="$D/$(name_of "r$r").patch"
    t "$P" apply --index "$f"
    t "$P" commit -q -m "r$r"
done
t "$P" log --oneline base..chain | cat
