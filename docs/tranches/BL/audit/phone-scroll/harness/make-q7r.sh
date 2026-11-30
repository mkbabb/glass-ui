#!/usr/bin/env bash
# make-q7r.sh: the round-7 critic's refit trees, fresh `git archive`s of release/11.1.1 at
# 82d8691c8 less docs/, tests/docs/ and tests-visual/, with node_modules linked:
# q7r-plain as it is and q7r-cure with cure.patch. build-q7.sh then builds the pages.
set -euo pipefail
cd "$(dirname "$0")"
T="$(cd .. && pwd)/trees"
for t in q7r-plain q7r-cure; do
    rm -rf "$T/$t"; mkdir -p "$T/$t"
    git -C /Users/mkbabb/Programming/glass-ui archive 82d8691c8 | tar -x -C "$T/$t" --exclude='docs' --exclude='tests/docs' --exclude='tests-visual'
    ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/$t/node_modules"
done
(cd "$T/q7r-cure" && patch -p1 -F0 -N -V none < ../../cure.patch > /dev/null)
echo "made $(date +%T)"
