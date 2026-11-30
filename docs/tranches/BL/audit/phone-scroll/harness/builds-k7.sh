#!/usr/bin/env bash
# builds-k7.sh: round 7's four page builds (build-k6.sh: the record's page, the hosts page
# and the round-6 critic's page), one after another. Under the guard:
#   guarded --timeout 30 -- ./builds-k7.sh
cd "$(dirname "$0")"
T="$(cd .. && pwd)/trees"
for t in k7-plain k7-cure k7-1112 k7-slide; do
    t0=$(date +%s)
    ./build-k6.sh "$T/$t" > "logs/k7/build-$t.log" 2>&1
    echo "build $t rc=$? $(( $(date +%s) - t0 ))s $(date +%T)"
done
