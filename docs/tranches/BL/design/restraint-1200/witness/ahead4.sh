#!/bin/bash
# ahead4.sh: round 4's stack: the base, sheets-1200's newest cut, material-1200's, then this lane's whole change merged on
set -e
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design; T=$S/restraint-1200/trees/t; test -d $T/.git
g() { git -C $T -c user.name=t -c user.email=t@t "$@"; }
[ -z "$(g status --porcelain)" ]; [ "$(g branch --show-current)" = work ]
g branch -f work-1416 work; g checkout -q -B sheets3 rel
cd $T; sed -E 's/^([-+ ].*)@layer components( *\{)/\1@layer components.glass\2/' $S/sheets-1200/cure-on-ahead.patch > $S/restraint-1200/witness/.sheets.patch
git apply --3way $S/restraint-1200/witness/.sheets.patch || git apply --reject $S/restraint-1200/witness/.sheets.patch 2>&1 | grep -i reject || true
g status --short | grep -E "rej$|^UU|^AA" || echo "sheets clean"
g add -A; g commit -qm "sheets-1200's newest cut"
g checkout -q -B ahead3; g apply --3way $S/material-1200/cure-on-ahead.patch 2>&1 | grep -v "cleanly\|Falling" || true; g add -A; g commit -qm "material-1200 cut 12-29 12:06:24"
g checkout -q -B work; g diff ahead2 work-1416 | g apply --3way - 2>&1 | grep -v "cleanly\|Falling" || true; g status --short | grep -E "^(UU|AA|.U|U)" && exit 3
g add -A; g commit -qm "round 4 on the newest cuts"; g diff --stat work-1416 work | tail -1
