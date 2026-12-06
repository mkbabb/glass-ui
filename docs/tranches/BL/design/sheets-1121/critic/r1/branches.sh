#!/usr/bin/env bash
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121
T=$R/trees/k1
test -d "$T/.git"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
gg() { git -C "$T" -c user.name=k -c user.email=k@k "$@"; }
cur=$(gg rev-parse --abbrev-ref HEAD)
[ "$cur" = rel ] || gg branch -m "$cur" rel
mk() { name=$1; shift; gg checkout -q -B "$name" rel; for p in "$@"; do gg apply "$R/$p"; done; gg add -A src tests; gg commit -qm "$name"; echo "$name $(gg rev-parse --short=12 HEAD^{tree})"; }
mk wheel rows/sheet-wheel.patch
mk armed rows/armed-ctx.patch
mk handover rows/d15-handover.patch
mk offscrim rows/off-scrim.patch
mk three cure-without-d15.patch
mk cure cure.patch
mk seqthree rows/sheet-wheel.patch rows/armed-ctx.patch rows/off-scrim.patch
mk stacked cure-without-d15.patch rows/d15-handover-stacked.patch
gg checkout -q rel
gg status --short
