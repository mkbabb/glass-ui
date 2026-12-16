#!/usr/bin/env bash
# sites-read.sh: read each site at its ref (git grep, read-only) for the parts these rows
# change. Prints counts and the first lines.
set -uo pipefail
P=/Users/mkbabb/Programming
read_site() {
  local name="$1" repo="$2" ref="$3"
  [ -e "$repo/.git" ] || { echo "== $name: no repo at $repo"; return; }
  echo "== $name ($repo @ $ref $(git -C "$repo" rev-parse --short "$ref" 2>/dev/null) $(git -C "$repo" log -1 --format=%cs "$ref" 2>/dev/null))"
  echo "   glass-ui dep: $(git -C "$repo" grep -h '"@mkbabb/glass-ui"' "$ref" -- '*package.json' ':!**/node_modules/**' 2>/dev/null | head -3 | tr -s ' ' | tr '\n' ' ')"
  local pats=(
    'SegmentedTabs' 'DataTable\b' 'LabeledField' 'CommandInput' '<Input\b' '<Textarea\b'
    '<Dialog\b|DialogContent' 'SheetContent' 'data-plate="firm"|plate="firm"'
    '--destructive\s*:' 'var\(--destructive\)|tone="destructive"|variant="destructive"|destructive'
    '--muted-foreground\s*:' '--muted-foreground-strong\s*:' '--on-glass-muted(-strong)?\s*:' '--input-on-glass\s*:' '::placeholder' '--foreground\s*:\s*color-mix' '--ink-perimeter\s*:'
  )
  for p in "${pats[@]}"; do
    local hits; hits=$(git -C "$repo" grep -n -I -E -e "$p" "$ref" -- ':!**/node_modules/**' ':!**/dist/**' ':!**/*.lock' ':!**/package-lock.json' ':!**/docs/**' ':!docs/**' ':!**/*.md' ':!**/*.map' ':!**/*.min.*' ':!**/*.json' ':!bench/**' ':!**/bench/**' ':!**/tests/**' ':!tests/**' ':!**/test/**' ':!**/*.test.*' ':!**/*.spec.*' ':!**/*.png' ':!**/*.svg' 2>/dev/null)
    local n; n=$(printf '%s' "$hits" | grep -c . || true)
    [ "$n" -gt 0 ] && { echo "   [$p] $n"; printf '%s\n' "$hits" | head -6 | cut -c1-200 | sed 's/^/      /'; }
  done
}
read_site "atlas (live line)" $P/.u-build/o95-w-atlas HEAD
read_site "atlas (origin/master)" $P/sci-report origin/master
read_site value.js $P/value.js origin/master
read_site keyframes.js $P/keyframes.js origin/master
read_site fourier $P/fourier-analysis origin/master
read_site "Home Assistant" $P/hassio-config HEAD
read_site daraksha $P/daraksha origin/master
read_site gaggle $P/gaggle HEAD
read_site wedding $P/wedding HEAD
read_site slides $P/slides HEAD
read_site reddit $P/reddit HEAD
