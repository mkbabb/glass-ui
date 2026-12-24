#!/usr/bin/env bash
# onto.sh: branch `ahead` of trees/t is v11.4.0, upkeep-minor (names-1200's base) and names-1200's cure.patch; branch `onto`
# puts this lane's cure.patch on it three-way. Prints what conflicts. The names patch leaves out docs/, as the tree does.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
g() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
g checkout -q -B ahead base
for l in upkeep-minor names-1200; do
    p=$S/../$l/cure.patch; stat -f "$l %Sm" -t "%Y-%m-%d %H:%M:%S" "$p"
    g apply --index --exclude='docs/*' "$p"; g commit -qm "$l"
done
g checkout -q -B onto ahead
g apply --3way --index "$S/cure.patch" 2>&1 | grep -E 'with conflicts|error' | sort -u || true
g status --short | grep -E '^(UU|AA|DU|UD)' || echo "no conflict"
