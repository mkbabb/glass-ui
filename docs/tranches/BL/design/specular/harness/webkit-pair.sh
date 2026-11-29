#!/usr/bin/env bash
# webkit-pair.sh <base-url> <cure-url> <record-dir>: the WebKit witness, base then cure, one
# ground at a time, each ground its own file, so a stopped run keeps the pairs it finished.
# Run under one lock: guarded --exclusive webkit --timeout 20 -- ./webkit-pair.sh ...
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
for g in dark-busy light-busy dark-plain light-plain; do
    for t in base cure; do
        url="$1"; [ "$t" = cure ] && url="$2"
        node "$HERE/witness.mjs" --url "$url" --engine webkit --grounds "$g" --out "$3/witness-$t-webkit-$g.json" || echo "failed: $t $g"
    done
done
