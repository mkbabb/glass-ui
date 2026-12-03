#!/usr/bin/env bash
# builds.sh <tree>...: builds each tree's demo with round 6's pages (build.sh), in turn.
set -euo pipefail
cd "$(dirname "$0")"
for t in "$@"; do
  ./build.sh "$t" > "logs/build-$(basename "$t").log" 2>&1 && R=0 || R=$?
  echo "$(date +%T) $(basename "$t") build exit $R"
done
