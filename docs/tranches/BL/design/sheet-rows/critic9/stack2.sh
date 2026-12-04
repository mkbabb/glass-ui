#!/usr/bin/env bash
# stack2.sh: the surfaces lane's rows, each reversed on rel (the head) and on mb9 (the cut), and
# applied forward on rel, by `git apply --cached --check` in a private index inside the tree's own
# .git (read-tree rewrites it for each check; no work tree is read or touched).
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic9/lib.sh"
D="$BL/design"
IDX="$T/.git/idx-stack-c9b"
ck() { GIT_INDEX_FILE="$IDX" t "$T" read-tree "$1"
  local r=0; GIT_INDEX_FILE="$IDX" t "$T" apply --cached --check ${3:+-R} "$2" >/dev/null 2>&1 || r=1; return $r; }
date '+%F %T'
for p in "$D"/surfaces-1112/r*.patch; do
  printf '%-28s rel-rev=%s mb9-rev=%s rel-fwd=%s\n' "$(basename "$p")" "$(ck rel "$p" R && echo yes || echo -)" "$(ck mb9 "$p" R && echo yes || echo -)" "$(ck rel "$p" && echo yes || echo -)"
done
