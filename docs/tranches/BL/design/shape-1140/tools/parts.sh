#!/usr/bin/env bash
# parts.sh: per site at its ref, the number of source files that import each glass part
# whose corner, shadow or plate 11.4.0 moves (git grep only).
set -u
for r in atlas:u/lv-atlas value.js:origin/master keyframes.js:origin/master fourier-analysis:origin/master daraksha:origin/master gaggle:origin/site-redesign hassio-config:hassos/master wedding:master; do
  d="$HOME/Programming/${r%%:*}"; ref="${r#*:}"; line="${r%%:*}:"
  for c in button tabs toggle-group input textarea select card chip badge dialog sheet popover menu tooltip toast dock checkbox; do
    n=$(git -C "$d" grep -l -E "@mkbabb/glass-ui/$c([\"'/]|\$)" "$ref" -- '*.vue' '*.ts' ':!docs' ':!**/dist/**' ':!www' ':!tests' ':!e2e' 2>/dev/null | wc -l | tr -d ' ')
    [ "$n" != 0 ] && line="$line $c=$n"
  done
  echo "$line"
done
