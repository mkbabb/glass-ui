#!/usr/bin/env bash
# build-all.sh <tree>...: builds each tree's slim witness page (tools/root/slim/build.sh), in turn.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/../.." && pwd)"
for t in "$@"; do
  echo "== $t"
  bash "$REC/tools/root/slim/build.sh" "$REC/trees/$t" 2>&1 | tail -4
done
