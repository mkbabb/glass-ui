#!/usr/bin/env bash
# pack-at.sh <ref> <label>: the library built from the critic's tree (trees/critic-r2) at <ref>,
# with the 11.4.0 packages' types in tsconfig.json's paths (uncommitted, put back after), then
# `npm pack --dry-run --json` and `verify:package`, into critique-r2/readings/<label>-*.
# The tree goes back to its branch after. Each step runs under the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2
T=$L/trees/critic-r2; G=/Users/mkbabb/.claude/guard/guarded; REF="$1"; LABEL="$2"; R=$L/critique-r2/readings
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/pkgs/node_modules/@mkbabb
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
was=$(git -C "$T" branch --show-current)
trap 'git -C "$T" checkout -q -- tsconfig.json; git -C "$T" checkout -q "$was"' EXIT
git -C "$T" checkout -q "$REF"
python3 -I - "$T/tsconfig.json" "$P" <<'PY'
import sys
p, P = sys.argv[1], sys.argv[2]
s = open(p).read()
old = '''        "paths": {
            "@glass/*": ["./src/*"]
        }'''
new = f'''        "paths": {{
            "@glass/*": ["./src/*"],
            "@mkbabb/keyframes.js": ["{P}/keyframes.js/dist/keyframes.d.ts"],
            "@mkbabb/value.js/*": ["{P}/value.js/dist/subpaths/*.d.ts"],
            "@mkbabb/fourier": ["{P}/fourier/dist/index.d.ts"],
            "@mkbabb/fourier/client": ["{P}/fourier/dist/client.d.ts"]
        }}'''
assert s.count(old) == 1, "tsconfig.json paths not as committed"
open(p, "w").write(s.replace(old, new))
PY
cd "$T"
$G --timeout 30 -- node node_modules/vite/bin/vite.js build > "$R/$LABEL-build.txt" 2>&1 || { echo "build rc=$?"; tail -5 "$R/$LABEL-build.txt"; exit 1; }
git -C "$T" checkout -q -- tsconfig.json
$G --light --timeout 10 -- npm pack --dry-run --json --ignore-scripts > "$R/$LABEL-pack.json" 2> "$R/$LABEL-pack.err"
node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1]))[0];console.log(process.argv[2],"unpacked",j.unpackedSize,"files",j.entryCount)' "$R/$LABEL-pack.json" "$LABEL@$(git -C "$T" rev-parse --short HEAD)"
echo "ratchet $(cat "$T/.bundle-ratchet")"
$G --timeout 20 -- npm run verify:package > "$R/$LABEL-verify.txt" 2>&1 && rc=0 || rc=$?; echo "verify rc=$rc"; grep -E 'CLEAN|FAIL|roster|ratchet|datum' "$R/$LABEL-verify.txt" | tail -6
