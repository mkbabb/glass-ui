#!/bin/bash
# layered.sh <commit> <branch>: the same tree with every `@layer components {` outside the dock named components.glass, as one
# commit on <branch>, so that a three-way merge with paths-1200 meets only where two lanes change the same rule.
source "$(dirname "$0")/env.sh"
export GIT_INDEX_FILE=$L/trees/idx; X=$L/trees/x; mkdir -p "$X"
rm -f "$GIT_INDEX_FILE"; g read-tree "$1"
g ls-files -s -- 'src/*.css' 'src/*.vue' ':!src/components/dock' | while read -r mode sha st path; do
  g cat-file blob "$sha" > "$X/f"
  if grep -qE '^\s*@layer components \{' "$X/f"; then
    sed -i '' -E 's/^([[:space:]]*@layer components) \{/\1.glass {/' "$X/f"
    printf '%s %s 0\t%s\n' "$mode" "$(g hash-object -w "$X/f")" "$path"
  fi
done > "$X/list"
g update-index --index-info < "$X/list"; wc -l < "$X/list"
g branch -f "$2" "$(g commit-tree "$(g write-tree)" -p "$1" -m "layers of $1")"; rm -f "$GIT_INDEX_FILE"
