#!/bin/bash
# census.sh: what each site's newest refs hold that a row reaches (git grep only; nothing is checked out).
R=/Users/mkbabb/Programming
refs="atlas:u/o95-r12-atlas sci-report:u/school-grades-sci sci-report:u/o95-r12-sci value.js:origin/master value.js:val-431 keyframes.js:origin/master keyframes.js:kf662 fourier-analysis:f62g daraksha:origin/master gaggle:site-r-w6 gaggle:tranche-c hassio-config:master hassio-config:apx/core-w1b hassio-config:apx/home-w7 slides:npig wedding:refine wedding:notes-1223 speedtest:glass-10.1 parkway:npig/v3"
S=("*.vue" "*.ts" "*.tsx" "*.css" "*.html" "*.mjs" ":!*.d.ts" ":!docs" ":!*/docs/*" ":!*dist/*" ":!*archive*" ":!*vendor*" ":!*node_modules*")
gr() { git -C "$R/$repo" grep -nPI -e "$1" "$ref" -- "${S[@]}" 2>/dev/null | sed "s|^$ref:||" | cut -c1-230; }
q() { local o; o=$(gr "$2"); [ -n "$o" ] && { echo "-- $1 ($(echo "$o" | wc -l | tr -d ' '))"; echo "$o" | head -"${3:-25}"; }; }
for x in $refs; do repo=${x%%:*}; ref=${x#*:}; echo; echo "=== $repo $ref $(git -C "$R/$repo" log -1 --format='%h %cd' --date=format:'%m-%d %H:%M' "$ref")"
  q "root size" '^\s*(html|:root)[^{]*\{[^}]*font-size|(^|[;{\s])font-size:\s*(clamp|1[0-9](\.\d+)?px|[0-9.]+%).*(root|html)|documentElement\.style\.fontSize|html\s*\{\s*font-size' 10
  q "scale lines" '--ui-(base-size|scale)|--spacing\s*:|--control-h-(xs|sm|md|lg)\s*:' 20
  q "SelectTrigger" '<SelectTrigger|h\(\s*SelectTrigger' 40
  q "horizontal field" 'layout="horizontal"|layout:\s*.horizontal' 20
  q "hit attribute" 'data-control-target' 15
  q "reads a token in JS" 'getPropertyValue\(\s*.--(space|control-h|control-text|touch|type|icon|radius|overlay|card|pad|ui|dock)' 15
  q "bleeds by a space rung" '-1 \* var\(--space-(family|body|atom)|-\s*var\(--space-(family|body|atom)' 15
  q "sets a pad" '--(card-pad|overlay-pad|overlay-pad-inline|overlay-pad-block|space-family|space-body|space-atom|pad-\w+)\s*:' 15
  q "display 1" 'type-display-1|text-display-1' 15
  q "direction" '\bdir="rtl"|\bdir=.rtl|direction:\s*rtl|:dir\(rtl|\brtl:' 15
  q "a button's children by place" '(button|\.button)[^{]*>\s*(\*|span|:last-child|:only-child)|\[&>(span|\*)' 10
  q "sortable, timeline, expandable" '<(SortableHandle|Timeline|ExpandableContainer)\b' 10
done
