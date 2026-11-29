#!/usr/bin/env bash
# round2-tables.sh <engine>: round 2's tables (tools/round2/tables.py) for v11.1.1 and this
# patch from this round's runs of round 2's probe, into readings/round2-tables-<engine>.md.
set -u
E="$1"; HERE="$(cd "$(dirname "$0")" && pwd)"; R="$HERE/readings"; REC="$(cd "$HERE/../.." && pwd)"
T="$R/.round2-$E.json"
python3 - "$E" "$R" "$T" <<'PY'
import json, os, sys
e, r, t = sys.argv[1:]
cure = json.load(open(os.path.join(r, f"round2-probe-{e}-cure.json")))
base = cure["cells"].get("c4-base")
if base is None:
    base = json.load(open(os.path.join(r, f"round2-probe-{e}.json")))["cells"]["c4-base"]
cure["cells"] = {"r2-base": base, "r2-cure": cure["cells"]["c4-cure"]}
json.dump(cure, open(t, "w"))
PY
python3 "$REC/tools/round2/tables.py" "r2-base=$T" "r2-cure=$T" | sed 's/| round 2 |/| this patch |/' > "$R/round2-tables-$E.md"
rm -f "$T"
echo "$R/round2-tables-$E.md"
