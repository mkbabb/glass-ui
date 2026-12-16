#!/usr/bin/env bash
# pack.sh: the library build of the critic's tree at tip (npm run build), then npm pack --dry-run;
# the unpacked size against .bundle-ratchet. Run INSIDE a guarded run.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
C=$R/trees/c1; O=$R/critic-r1/logs
test -d "$C/.git"; test "$(git -C "$C" rev-parse --show-toplevel)" = "$C"
test -z "$(git -C "$C" status --porcelain --untracked-files=no)"
git -C "$C" checkout -q tip
echo "$(date '+%F %T') pack: build at $(git -C "$C" rev-parse --short HEAD)" >> "$O/runs.log"
(cd "$C" && npm run build) > "$O/lib.build.txt" 2>&1
(cd "$C" && npm pack --dry-run --ignore-scripts --json) > "$O/lib.pack.json" 2> "$O/lib.pack.err"
python3 -I -c 'import json,sys; d=json.load(open(sys.argv[1]))[0]; r=open(sys.argv[2]).read().strip(); print("version", d["version"], "files", d["entryCount"], "unpacked", d["unpackedSize"], "ratchet", r, "equal" if str(d["unpackedSize"])==r else "DIFFERS")' "$O/lib.pack.json" "$C/.bundle-ratchet" | tee -a "$O/runs.log"
