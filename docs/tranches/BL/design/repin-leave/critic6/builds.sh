#!/usr/bin/env bash
# builds.sh <tree>...: builds each tree's demo with round 6's pages (the builder's
# harness/r6/build.sh), in turn, logs in critic6/logs.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
for t in "$@"; do
  ../harness/r6/build.sh "$t" > "logs/build-$(basename "$t").log" 2>&1 && R=0 || R=$?
  echo "$(date +%T) $(basename "$t") build exit $R"
done
