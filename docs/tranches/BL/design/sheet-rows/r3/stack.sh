#!/usr/bin/env bash
# stack.sh <base-branch> <patch...>: whether each patch applies on a branch of trees/sr3, read
# into a private index (GIT_INDEX_FILE under r3/readings), so the tree's own index and files
# are never touched. Prints, per patch: plain, reverse (already in), three-way, or the failing
# paths. The private index is removed on exit.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3/lib.sh"
B="$1"; shift
IDX="$R3/readings/.idx-$$"
trap 'rm -f "$IDX" "$IDX.lock"' EXIT
for p in "$@"; do
    name="${p#$BL/design/}"; h=$(shasum -a 256 "$p" | cut -c1-8)
    rm -f "$IDX"; GIT_INDEX_FILE="$IDX" t "$T" read-tree "$B"
    if GIT_INDEX_FILE="$IDX" t "$T" apply --cached --check "$p" 2>/dev/null; then echo "$B  $name ($h): plain"; continue; fi
    if GIT_INDEX_FILE="$IDX" t "$T" apply --cached --check -R "$p" 2>/dev/null; then echo "$B  $name ($h): in already (reverses clean)"; continue; fi
    out=$(GIT_INDEX_FILE="$IDX" t "$T" apply --cached -3 "$p" 2>&1) && { echo "$B  $name ($h): three-way clean"; continue; }
    fails=$(echo "$out" | grep -E "^error: patch failed|conflict|does not exist|not apply" | sed 's/^error: //' | sort -u | tr '\n' ';' | cut -c1-300)
    echo "$B  $name ($h): FAILS: $fails"
done
