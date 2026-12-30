#!/bin/bash
# lays sheets-1200's newest cut and material-1200's on the base, then the lane's rows
set -e
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/trees/t; S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design; X=/private/tmp/claude-504/s/988127592248/scratchpad
test -d $T/.git; cd $T
g() { git -C $T -c user.name=t -c user.email=t@t "$@"; }
g checkout -q -f rel; g clean -fdq src demo tests tests-visual scripts; g branch -D sheets2 ahead2 work >/dev/null
g checkout -q -b sheets2
sed -E 's/^([-+ ].*)@layer components( *\{)/\1@layer components.glass\2/' $S/sheets-1200/cure-on-ahead.patch > $X/sheets-new.patch
git apply --reject $X/sheets-new.patch 2>&1 | grep Rejected || true
python3 - <<'P'
p="src/components/dialog/styles.css";s=open(p).read()
a="            transition: var(--_plate-fade) !important;"
assert s.count(a)==1
s=s.replace(a,"            transition:\n                var(--_plate-fade), var(--_sheet-legs, opacity 0s),\n                var(--_sheet-fade-leg, opacity 0s) !important;");open(p,"w").write(s)
P
rm src/components/dialog/styles.css.rej; g add -A; g commit -qm "sheets-1200 cut 12-29 14:16:06"; g diff --stat sheets sheets2
g checkout -q -b ahead2; g apply $S/material-1200/cure-on-ahead.patch; g add -A; g commit -qm "material-1200 cut 12-29 12:06:24"; g diff --stat ahead ahead2 | tail -1
g checkout -q -b work; g cherry-pick ahead..rows | grep -c "^ "; g log --oneline | head -9; g diff --stat rows work | tail -1
