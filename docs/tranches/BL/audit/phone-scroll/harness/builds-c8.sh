#!/usr/bin/env bash
# builds-c8.sh: the round-8 critic's page builds (build-c8.sh) into its three trees, one after
# another. Under the guard:  guarded --timeout 30 -- ./builds-c8.sh
cd "$(dirname "$0")"
T="$(cd .. && pwd)/trees"
mkdir -p logs/c8
for t in c8-plain c8-cure c8-1112; do
    t0=$(date +%s)
    ./build-c8.sh "$T/$t" > "logs/c8/build-$t.log" 2>&1
    echo "build $t rc=$? $(( $(date +%s) - t0 ))s $(date +%T)"
done
