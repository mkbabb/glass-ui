#!/usr/bin/env bash
# covsel13.sh <tree-dir>: MEASURE-13 part H.5, RU-335: the coverage's CSS selector list rebuilt from the measured tree's
# own style files before any tour reads it (m12/covmap12.mjs's `selectors` mode), written as
# logs/m13-cov-selectors.<the tree's commit>.json, so a tour (m12/covtour12.mjs <port> <out> <selectors>) and the map
# read the list of the build they measure. The twelfth's run read the eleventh tip's list (logs/m12-cov-selectors.json,
# 15 December), with rules S3 had removed. Prints the rules added and gone against that list. No browser.
set -euo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; T="$1"; SHA=$(cat "$T/.g16-ref")
OUT="$L/m13-cov-selectors.$SHA.json"
node "$H/m12/covmap12.mjs" selectors "$T" "$OUT"
python3 -I - "$L/m12-cov-selectors.json" "$OUT" <<'PY'
import json, sys
a = {(x["file"].split("styles/")[-1], x["sel"]) for x in json.load(open(sys.argv[1]))}
b = {(x["file"].split("styles/")[-1], x["sel"]) for x in json.load(open(sys.argv[2]))}
print(f"the eleventh's list {len(a)}, this tree's {len(b)}: {len(b - a)} added, {len(a - b)} gone")
for f, s in sorted(a - b): print("  gone ", f, s[:110])
for f, s in sorted(b - a)[:40]: print("  added", f, s[:110])
PY
