#!/usr/bin/env bash
# lib-pair.sh <out-dir>: the library build (vite build -> dist/) on the critic's base and
# cure trees, one after the other; lists the built chunks named vSpecular-*.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
TREES="$HERE/../../../trees"
for t in base cure; do
    cd "$TREES/critic-r1b-$t" || exit 2
    node node_modules/vite/bin/vite.js build > "$1/lib-$t.log" 2>&1
    echo "$t rc=$?"
    ls dist | grep -i specular > "$1/lib-$t-specular-chunks.txt" 2>&1
done
