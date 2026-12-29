#!/usr/bin/env bash
# lib.sh <ref> <label> [...]: the library built at each <ref> of trees/t, moved to trees/lib-<label>, which must not exist yet.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; [ -z "$(git -C "$T" status --porcelain)" ]
while [ $# -ge 2 ]; do
    [ ! -e "$S/trees/lib-$2" ]
    git -C "$T" checkout -q "$1"
    ( cd "$T" && node node_modules/vite/bin/vite.js build --logLevel warn )
    mv "$T/dist" "$S/trees/lib-$2"; echo "built $1 -> trees/lib-$2"; shift 2
done
git -C "$T" checkout -q master
