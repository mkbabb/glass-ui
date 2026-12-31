#!/bin/bash
# snap.sh <name> : a copy of the build a batch reads, so a later build does not change it under a run.
cd "$(dirname "$0")/../trees" && rm -rf "dist-$1" && cp -Rc arm/demo-dist "dist-$1" && echo "dist-$1 $(shasum "dist-$1/index.html" | cut -c1-10) $(date +%H:%M)"
