#!/bin/bash
# measure-cure.sh: the cure's bytes on the critic tree's `cure` branch: the library build and
# npm pack's unpacked size, then the demo build's eager graph (modulepreloads and the entry)
# and the boot-graph gate. Run under guarded and this seat's lock.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/trees/critic3
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/critic/r3
test -d "$T/.git"
git -C "$T" checkout -q cure
cd "$T"
npm run build > "$R/logs/build-cure.log" 2>&1
npm pack --dry-run --json --ignore-scripts 2>/dev/null > "$R/logs/pack-cure.json"
npm run demo:dist:build > "$R/logs/demo-cure.log" 2>&1
node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/gates/boot-graph.test.ts > "$R/logs/bootgraph-cure.log" 2>&1 || true
python3 -I - "$T/dist-demo" "$R/logs/pack-cure.json" <<'PY'
import sys, os, re, json
d = sys.argv[1]
html = open(os.path.join(d, "index.html")).read()
pre = re.findall(r'<link rel="modulepreload"[^>]*href="([^"]+)"', html)
ent = re.findall(r'<script type="module"[^>]*src="([^"]+)"', html)
def local(p):
    p = p.lstrip("/")
    return os.path.join(d, p) if os.path.exists(os.path.join(d, p)) else os.path.join(d, p.split("/", 1)[-1])
tot = sum(os.path.getsize(local(p)) for p in pre + ent)
j = json.load(open(sys.argv[2]))[0]
print(f"cure: pack unpacked {j['unpackedSize']} files {j['entryCount']}; eager {len(pre)} modulepreloads {len(ent)} entries {tot} B")
PY
