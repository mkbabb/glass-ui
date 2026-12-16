#!/usr/bin/env bash
# lib.sh: on this critic's tree at tip: the library build, npm pack --dry-run (shasum and size
# against the build seat's round-2 pack and .bundle-ratchet), typecheck after the build, the
# whole unit suite (--no-cache --maxWorkers=2) and verify:package. Run INSIDE a guarded run.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131
C=$R/trees/c2; O=$R/critic-r2/logs
test -d "$C/.git"; test "$(git -C "$C" rev-parse --show-toplevel)" = "$C"
test -z "$(git -C "$C" status --porcelain --untracked-files=no)"
git -C "$C" checkout -q tip
step() { echo "$(date '+%F %T') lib: $1" >> "$O/runs.log"; }
step "build at $(git -C "$C" rev-parse --short HEAD)"
(cd "$C" && npm run build) > "$O/lib.build.txt" 2>&1 || { step "build FAILED"; exit 2; }
(cd "$C" && npm pack --dry-run --ignore-scripts --json) > "$O/lib.pack.json" 2> "$O/lib.pack.err"
python3 -I -c 'import json,sys; d=json.load(open(sys.argv[1]))[0]; r=open(sys.argv[2]).read().strip(); print("version", d["version"], "files", d["entryCount"], "unpacked", d["unpackedSize"], "ratchet", r, "ratchet equal" if str(d["unpackedSize"])==r else "RATCHET DIFFERS", "shasum", d["shasum"], "= seat r2" if d["shasum"]=="21dc9cba354c8c84e6b87189a1a3e57f84d615ca" else "!= seat r2"); print("readme/changelog in pack:", [f["path"] for f in d["files"] if "README" in f["path"] or "CHANGELOG" in f["path"]][:10])' "$O/lib.pack.json" "$C/.bundle-ratchet" | tee -a "$O/runs.log"
step "typecheck"
(cd "$C" && npm run typecheck) > "$O/lib.typecheck.txt" 2>&1 && step "typecheck exit 0" || step "typecheck FAILED"
step "vitest (whole suite)"
(cd "$C" && node node_modules/vitest/vitest.mjs run --no-cache --maxWorkers=2) > "$O/lib.vitest.txt" 2>&1 && step "vitest exit 0" || step "vitest exit nonzero"
step "verify:package"
(cd "$C" && npm run verify:package) > "$O/lib.verify.txt" 2>&1 && step "verify:package exit 0" || step "verify:package exit nonzero"
