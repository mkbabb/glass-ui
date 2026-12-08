#!/usr/bin/env bash
# hbuild11.sh <tree-dir> <label>: MEASURE-11 part H5 (RU-246). The three harness pages built over <tree-dir>'s src
# (m11/hbuild/vite.harness.config.ts copied in as m11-harness.config.ts) into <tree-dir>/dist-harness, `--light` (a
# quick build). The tree's src is not changed. Log: logs/m11-hbuild-<label>.log.
set -uo pipefail
H="$(cd "$(dirname "$0")/../.." && pwd)"; T="$1"; LAB="$2"; L="$H/../logs"
cp "$H/m11/hbuild/vite.harness.config.ts" "$T/m11-harness.config.ts"
(cd "$T" && ~/.claude/guard/guarded --light --timeout 10 -- node node_modules/vite/bin/vite.js build --config m11-harness.config.ts --logLevel warn) > "$L/m11-hbuild-$LAB.log" 2>&1
rc=$?
# a page at "/" so the specs' config finds its server up (Playwright reads a 404 there as not ready) and reuses it
[ $rc = 0 ] && echo '<!doctype html><title>MEASURE-11 harness build</title>' > "$T/dist-harness/index.html"
echo "$(date '+%F %T') $T/dist-harness built ($LAB) rc=$rc" >> "$L/m11-disk.log"; exit $rc
