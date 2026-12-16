#!/usr/bin/env bash
# pack.sh <label>: build the library into the tree's dist as the package ships it, then read
# what npm would pack (the unpacked content bytes the bundle ratchet measures) and each
# file's size. Run INSIDE a guarded run; the tree stays at whatever state it is in.
set -euo pipefail
source /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/tools/lib.sh
label="$1"
cp "$D/tools/lib.config.ts" "$T/lib.config.ts"
grep -qx '/lib.config.ts' "$T/.git/info/exclude" || echo /lib.config.ts >> "$T/.git/info/exclude"
grep -qx '/dist' "$T/.git/info/exclude" || echo /dist >> "$T/.git/info/exclude"
(cd "$T" && node node_modules/vite/bin/vite.js build --config lib.config.ts --logLevel warn) > "$L/lib.$label.build.log" 2>&1
(cd "$T" && npm pack --dry-run --json --ignore-scripts 2>/dev/null) > "$L/lib.$label.pack.json"
node -e 'const j=require(process.argv[1])[0]; let css=0; for (const f of j.files) if (f.path.endsWith(".css")) css+=f.size; console.log(process.argv[2], "unpacked", j.unpackedSize, "files", j.entryCount, "css", css, "ratchet", require("fs").readFileSync(process.argv[3], "utf8").trim())' "$L/lib.$label.pack.json" "$label" "$T/.bundle-ratchet" | tee -a "$L/lib.bytes.txt"
echo "$(date '+%F %T') packed $label: $(tail -1 "$L/lib.bytes.txt")" >> "$L/runs.log"
