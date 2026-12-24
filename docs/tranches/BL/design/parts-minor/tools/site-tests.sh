#!/bin/bash
# site-tests.sh: every line of a site's own tests and gates that names what this minor moves: the
# tokens, the files the letters edit, and the sizes that change. git grep only, at each letter's ref.
R=/Users/mkbabb/Programming
refs="atlas:u/o95-r12-atlas sci-report:u/school-grades-sci sci-report:u/o95-r12-sci value.js:val-431 keyframes.js:kf662 fourier-analysis:f62g daraksha:origin/master gaggle:site-r-w6 hassio-config:apx/ui-w6 slides:npig wedding:notes-1223 wedding:refine speedtest:glass-10.1 parkway:npig/v3"
T='(^|/)(tests?|e2e|__tests__|spec|specs|gates|oracles|witness)/|\.(test|spec)\.[a-z]+$'
TOK='--(space-(family|body|atom|residue)|pad-|card-pad|overlay-pad|sheet-foot|type-(display|title|heading|caption|small|micro|body)|control-(text|label|floor|h-)|touch-target|spacing|ui-base|pane-title|text-link-box|menu-)|(space-family|space-body|space-atom|type-display|type-title|type-micro|touch-target|control-floor|card-pad)\b'
LOOK='SelectTrigger|select-trigger|control-target|segmented|menu-item|select-item|role=.?(menuitem|option)|dialog-content|sheet-content|minHeight|min-height|\b(44|32\.9|25\.8|2\.75rem)\b'
for x in $refs; do repo=${x%%:*}; ref=${x#*:}
  files=$(git -C "$R/$repo" ls-tree -r --name-only "$ref" | grep -E "$T" | grep -vE '(^|/)(docs|dist|vendor|node_modules|archive|www)/|\.(png|json|snap|webp|jpg|md|txt|py)$')
  echo; echo "=== $repo $ref $(git -C "$R/$repo" log -1 --format='%h %cd' --date=format:'%m-%d %H:%M' "$ref"), $(echo "$files" | grep -c .) test files"
  [ -n "$files" ] || continue
  for q in "tokens:$TOK" "looks:$LOOK"; do echo "-- ${q%%:*}"; echo "$files" | tr '\n' '\0' | xargs -0 git -C "$R/$repo" grep -nPI -e "${q#*:}" "$ref" -- 2>/dev/null | sed "s|^$ref:||" | cut -c1-220; done
done
