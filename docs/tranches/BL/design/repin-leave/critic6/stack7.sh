#!/usr/bin/env bash
# stack7.sh <base> <patch>...: applies the patches in order in a scratch git index of <base>
# (git apply --cached, no fuzz) and says where a stack parts. Touches no working tree.
set -uo pipefail
REPO=/Users/mkbabb/Programming/glass-ui
BASE="$1"; shift
IDX="${SCRATCH:?set SCRATCH}/c7-stack-index-$$"
GIT_INDEX_FILE="$IDX" git -C "$REPO" read-tree "$BASE"
line="$BASE:"
for p in "$@"; do
  o="$(GIT_INDEX_FILE="$IDX" git -C "$REPO" apply --cached --whitespace=nowarn "$p" 2>&1)"
  if [ $? -eq 0 ]; then line="$line $(basename "$p") ok,"; else
    line="$line $(basename "$p") FAILS ($(echo "$o" | grep -oE 'patch failed: [^:]+|[^ ]+: does not exist in index|[^ ]+: already exists in index' | sort -u | tr '\n' ' '))"; echo "$line"; rm -f "$IDX"; exit 1; fi
done
echo "$line"; rm -f "$IDX"
