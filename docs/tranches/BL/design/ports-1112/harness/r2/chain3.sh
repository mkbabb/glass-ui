#!/usr/bin/env bash
# chain3.sh <tree> <row:patchfile>...: in <tree> (a ports tree under trees/, its own git
# root), rebuilds `chain` from `base` with one commit per row, applying each patch from
# patches/ in the order given, and rebuilds only-<row> (base with that row alone, and
# the rows it is cut over: 45 over 44, 52a over 44 and 45, 57 over 54).
#   ./chain3.sh "$TREES/h4" 44:44-select-chevron-own-trigger 45:45-select-command-coarse-floor ...
source "$(dirname "$0")/lib.sh"
P="$1"; shift
D="$R2/patches"
pre_of() { case "$1" in 45) echo 44 ;; 52a) echo "44 45" ;; 57) echo 54 ;; *) echo "" ;; esac; }
ALL="$*"
file_of() { for pair in $ALL; do [ "${pair%%:*}" = "$1" ] && { echo "${pair#*:}"; return; }; done; }
t "$P" checkout -q -f -B chain base
for pair in "$@"; do
    r=${pair%%:*}
    t "$P" apply --index "$D/$(file_of "$r").patch"
    t "$P" commit -q -m "r$r"
done
for pair in "$@"; do
    r=${pair%%:*}
    t "$P" checkout -q -f -B "only-$r" base
    for q in $(pre_of "$r"); do t "$P" apply --index "$D/$(file_of "$q").patch"; done
    t "$P" apply --index "$D/$(file_of "$r").patch"
    t "$P" commit -q -m "only $r"
done
t "$P" checkout -q -f chain
t "$P" log --oneline base..chain | cat
