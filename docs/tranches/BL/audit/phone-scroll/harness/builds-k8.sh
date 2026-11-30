#!/usr/bin/env bash
# builds-k8.sh: round 8's page builds (build-q7.sh: the record's page ?ps=1, the hosts page
# ?r8=1, the round-6 critic's page ?k6=1 and the round-7 critic's page ?q7=1), one after
# another, into the four trees. Under the guard:
#   guarded --timeout 30 -- ./builds-k8.sh
cd "$(dirname "$0")"
T="$(cd .. && pwd)/trees"
mkdir -p logs/k8
for t in k8-plain k8-cure k8-slide k8-1112; do
    t0=$(date +%s)
    ./build-q7.sh "$T/$t" > "logs/k8/build-$t.log" 2>&1
    echo "build $t rc=$? $(( $(date +%s) - t0 ))s $(date +%T)"
done
