#!/usr/bin/env bash
# overlay.sh on|off: put the 11.4.0 packages' types (pkgs/) into the tree's tsconfig.json
# `paths`, uncommitted, for the type check and the library build's declarations; `off` puts
# the committed file back. The tree's node_modules links to the main checkout's and is never
# installed into.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
T=$L/trees/t; P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/pkgs/node_modules/@mkbabb
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
case "$1" in
on)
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
    ;;
off) git -C "$T" checkout -q -- tsconfig.json ;;
*) echo "on|off"; exit 2 ;;
esac
