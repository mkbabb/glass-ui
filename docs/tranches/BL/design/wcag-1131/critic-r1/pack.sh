#!/usr/bin/env bash
# pack.sh <label>: build the library into dist (as the package ships it) and read the
# unpacked content bytes npm would pack. Run INSIDE a guarded run.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131
T=$D/trees/c1; L=$D/critic-r1/logs
[ -d "$T/.git" ] || exit 1
cp "$D/critic-r1/crit.config.ts" "$T/crit.config.ts"
cd "$T"
CRIT_OUT=dist node node_modules/vite/bin/vite.js build --config crit.config.ts --logLevel warn > "$L/lib.$1.build.log" 2>&1
npm pack --dry-run --json --ignore-scripts 2> /dev/null > "$L/lib.$1.pack.json"
node -e 'const j=require(process.argv[1])[0]; let css=0; for (const f of j.files) if (f.path.endsWith(".css")) css+=f.size; console.log(process.argv[2], "unpacked", j.unpackedSize, "files", j.entryCount, "css", css)' "$L/lib.$1.pack.json" "$1" | tee -a "$L/lib.bytes.txt"
