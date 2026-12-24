#!/bin/bash
# The lines each site has at the ref it was read at. census.sh <pattern> [pathspec...]
P=/Users/mkbabb/Programming; pat=$1; shift
while read -r r ref; do
  git -C "$P/$r" grep -nIE -e "$pat" "$ref" -- "${@:-.}" ':!**/node_modules/**' ':!**/dist/**' ':!*.md' ':!**/*.json' ':!**/*.html' ':!**/*.map' ':!**/*.min.*' ':!**/www/**' ':!**/vendor/**' 2>/dev/null | cut -c1-240 | head -${M:-40} | sed "s|^|$r |"
done <<'R'
atlas u/o95-r12-atlas
sci-report u/school-grades-sci
value.js val-431
keyframes.js kf662
fourier-analysis f62g
daraksha origin/master
gaggle tranche-c
gaggle site-r-w6
hassio-config master
slides npig
wedding notes-1223
wedding refine
speedtest glass-10.1
parkway npig/v3
words master
R
grep -rnIE "$pat" $P/gregg/src --include='*.vue' --include='*.ts' --include='*.css' 2>/dev/null | cut -c1-240 | sed 's|^|gregg |' | head -20
