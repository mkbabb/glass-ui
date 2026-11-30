#!/usr/bin/env bash
# builds.sh <tree>...: builds each tree's demo with round 5's pages (build.sh), in turn.
set -uo pipefail
cd "$(dirname "$0")"
for t in "$@"; do
  ./build.sh "$t" > "logs/build-$(basename "$t").log" 2>&1; echo "$(date +%T) $(basename "$t") build exit $?"
done
