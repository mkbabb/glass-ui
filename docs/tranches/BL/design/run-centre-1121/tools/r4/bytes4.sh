#!/usr/bin/env bash
# bytes4.sh <ref>...: the round-4 byte readings (tools/r3/bytes3.sh, writing to readings/r4/bytes) in trees/c1, each ref checked out in turn: the
# library build, tools/size.mjs (dist/dock.js raw and gzip, minified, the dock's CSS), npm pack
# --dry-run (scripts off), the package check (the bundle ratchet), the public-surface spec
# against the built dist, then the demo's dist build and the boot-graph gate. One guarded
# call per build; the tree goes back to its branch after. Run outside any other heavy run.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121; T=$L/trees/c1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 1; }
BR=$(git -C "$T" branch --show-current)
D=$L/readings/r4/bytes; mkdir -p "$D"
OUT="$D/bytes.tsv"
[ -f "$OUT" ] || printf 'state\tjs_raw\tjs_gz\tmin_raw\tmin_gz\tcss_raw\tcss_gz\tcss_files\tpack_size\tpack_unpacked\n' > "$OUT"
back() { git -C "$T" checkout -q "$BR"; }
trap back EXIT
G=$HOME/.claude/guard/guarded
for ref in "$@"; do
  git -C "$T" checkout -q "$ref"
  ( cd "$T" && $G --timeout 15 -- node node_modules/vite/bin/vite.js build --logLevel error > "$D/build-$ref.log" 2>&1 )
  line=$(cd "$T" && node "$L/tools/size.mjs" "$T/dist" "$ref")
  pack=$(cd "$T" && npm pack --dry-run --json --ignore-scripts 2>/dev/null | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const j=JSON.parse(s)[0];console.log(j.size+"\t"+j.unpackedSize)})')
  printf '%s\t%s\n' "$line" "$pack" | tee -a "$OUT"
  ( cd "$T" && node scripts/verify-export-types.mjs > "$D/verify-$ref.log" 2>&1 || true )
  grep -o 'G-BUNDLE-RATCHET[^"]*' "$D/verify-$ref.log" | head -2 || true
  ( cd "$T" && $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/public-surface.spec.ts > "$D/public-surface-$ref.log" 2>&1 || true )
  grep -E 'Test Files|Tests ' "$D/public-surface-$ref.log" || true
  ( cd "$T" && $G --timeout 20 -- node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel error > "$D/demo-build-$ref.log" 2>&1 || true )
  ( cd "$T" && $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/gates/boot-graph.test.ts > "$D/boot-graph-$ref.log" 2>&1 || true )
  grep -E 'Test Files|Tests |bytes|ceiling' "$D/boot-graph-$ref.log" | head -6 || true
done
