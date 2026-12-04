#!/usr/bin/env bash
# stack.sh <base-branch> <patch...>: applies the patches in order on <base-branch> of
# trees/critic3 in a private index (never the tree's own index or files), each plain, else
# three-way, and says which. Prints the tree at the end, or where it stopped.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic3/lib.sh"
B="$1"; shift
IDX="$C3/readings/.idx-$$"
trap 'rm -f "$IDX" "$IDX.lock"' EXIT
export GIT_INDEX_FILE="$IDX"
t "$T" read-tree "$B"
line="$B"
for p in "$@"; do
    n="$(basename "$p")($(shasum -a 256 "$p" | cut -c1-8))"
    if t "$T" apply --cached "$p" 2>/dev/null; then line="$line + $n"; continue; fi
    if out=$(t "$T" apply --cached -3 "$p" 2>&1) && [ -z "$(t "$T" ls-files -u)" ]; then line="$line + $n[3-way]"; continue; fi
    echo "$line + $n: FAILS: $(echo "$out" | grep -E "error|conflict|Applied patch .* with conflicts" | sort -u | tr '\n' ';' | cut -c1-400)"
    exit 0
done
echo "$line => tree $(t "$T" write-tree)"
