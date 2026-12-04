#!/usr/bin/env bash
# shared.sh: for each surfaces patch as it stands: the files it shares with rows/mb-08.patch,
# whether it applies on MB-08 (branch mb4: plain, three-way, or not), and whether MB-08 applies
# on the head with it. BR=mb5 reads it on the cut over 237e9fa69 (default mb4). Read in a private index over trees/sr4's objects; no tree's files touched.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
IDX="$R4/readings/.idx-shared"
files() { grep -E '^diff --git' "$1" | sed 's#^diff --git a/\([^ ]*\) .*#\1#' | sort -u; }
MB="$SR/rows/mb-08.patch"
BR="${BR:-mb4}"
try() { # try <base> <patch>: plain, 3way or fails
  rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$1"
  if GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$2" 2>/dev/null; then echo plain
  else
    # Check only: an apply -3 that fails writes the files it creates into the tree.
    local out; out=$(GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check -3 "$2" 2>&1 || true)
    if grep -q "with conflicts\|does not apply\|patch failed" <<<"$out"; then echo "conflicts in $(grep -o "Applied patch to '[^']*' with conflicts\|patch failed: [^:]*" <<<"$out" | sed "s/Applied patch to '\([^']*\)' with conflicts/\1/" | sort -u | tr '\n' ' ')"
    else echo "three-way clean"; fi
  fi
  rm -f "$IDX"
}
for r in 85 67 65 71 68 203 167 218 86 64c; do
  p="$SU/r$r.patch"
  shared=$(comm -12 <(files "$p") <(files "$MB") | tr '\n' ' ')
  echo "r$r $(shasum -a 256 "$p" | cut -c1-8): shares [${shared}]; on $BR: $(try "$BR" "$p")"
done
