#!/usr/bin/env bash
# behind.sh: overlay-1200's cut on paths-1200 against this lane on the lanes ahead: the files that conflict, read with no checkout merge.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; T=$S/trees/t; P=$S/../overlay-1200/cure-on-paths.patch
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; [ -z "$(git -C "$T" status --porcelain)" ]
gt() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
stat -f 'overlay-1200/cure-on-paths.patch %Sm' -t '%Y-%m-%d %H:%M:%S' "$P"
gt checkout -q -B overlay "$(gt log --format=%h --grep='^paths-1200$' -1 ahead6)"
gt apply --index --exclude='docs/*' "$P"; gt commit -qm overlay-1200; gt checkout -q master
echo "ahead alone against overlay:"; gt merge-tree --write-tree --name-only ahead6 overlay 2>&1 | grep -E '^CONFLICT' || echo none
echo "with this lane:"; gt merge-tree --write-tree --name-only onahead6 overlay 2>&1 | grep -E '^CONFLICT' || echo none
