#!/usr/bin/env bash
# build-many.sh <ref:label>...: build-tree.sh for each pair, one after another, in one
# guarded run:  guarded --timeout 45 -- ./build-many.sh r46:r46 r49:r49 ...
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
for pair in "$@"; do
    start=$(date +%s)
    "$HERE/build-tree.sh" "${pair%%:*}" "${pair##*:}"
    echo "  ${pair##*:}: $(( $(date +%s) - start )) s"
done
