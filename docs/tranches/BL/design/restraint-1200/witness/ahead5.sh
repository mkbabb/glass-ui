#!/bin/bash
# ahead5.sh: the same stack over the cut sheets-1200 made after ahead4.sh ran
set -e
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design; T=$S/restraint-1200/trees/t; test -d $T/.git
g() { git -C $T -c user.name=t -c user.email=t@t "$@"; }
[ -z "$(g status --porcelain)" ]; [ "$(g branch --show-current)" = work ]
g branch -f work-0020 work; g branch -f ahead-0020 ahead3; g checkout -q -B sheets3 rel
sed -E 's/^([-+ ].*)@layer components( *\{)/\1@layer components.glass\2/' $S/sheets-1200/cure-on-ahead.patch | g apply -
g add -A; g commit -qm "sheets-1200's newest cut"
g checkout -q -B ahead3; g apply $S/material-1200/cure-on-ahead.patch; g add -A; g commit -qm "material-1200 cut 12-29 12:06:24"
g checkout -q -B work; g diff ahead-0020 work-0020 | g apply --3way - 2>&1 | grep -v "cleanly\|Falling" || true; if g status --short | grep -E "^(UU|AA|.U|U)"; then exit 3; fi
g add -A; g commit -qm "round 4 on the last cuts"; g diff --stat work-0020 work | cat
