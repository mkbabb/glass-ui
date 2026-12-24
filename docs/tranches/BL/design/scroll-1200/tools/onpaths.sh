#!/usr/bin/env bash
# onpaths.sh: branch `paths` of trees/t is v11.4.0, upkeep-minor and paths-1200's cure.patch; branch `onpaths` puts this lane's
# cure.patch on it three-way. The one conflict is styles/index.css's comments, where paths-1200's file stands whole.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
g() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
g checkout -q -B paths base
for l in upkeep-minor paths-1200; do
    p=$S/../$l/cure.patch; stat -f "$l %Sm" -t "%Y-%m-%d %H:%M:%S" "$p"
    g apply --index --exclude='docs/*' "$p"; g commit -qm "$l"
done
g checkout -q -B onpaths paths
g apply --3way --index "$S/cure.patch" 2>&1 | grep -E 'with conflicts|error' | sort -u || true
g checkout -q paths -- src/styles/index.css
g add -A src; g commit -qm "scroll-1200 on paths-1200"; g checkout -q cure
