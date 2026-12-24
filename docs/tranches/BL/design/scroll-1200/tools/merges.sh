#!/usr/bin/env bash
# merges.sh <lane...>: each lane's cure.patch on the base, then this lane's cure.patch three-way on top; prints the conflicts.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
g() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
for l in "$@"; do
    p=$S/../$l/cure.patch; [ -f "$p" ] || { echo "$l: no cure.patch"; continue; }
    g checkout -q -B m base
    if ! ex=$(g apply --index --exclude='docs/*' "$p" 2>&1); then echo "$l does not apply to the base: $(echo "$ex" | head -1)"; g reset -q --hard base; continue; fi
    g commit -qm "$l"
    out=$(g apply --3way --index "$S/cure.patch" 2>&1 | grep -E 'with conflicts|error' | sort -u)
    echo "$l: ${out:-no conflict}"; g reset -q --hard m
done
g checkout -q cure; g branch -q -D m; g status --short
