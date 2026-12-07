#!/usr/bin/env bash
# bytes.sh: the dock's shipped size at round 4's states in trees/d1: the base (h1121, release/11.2.1's head),
# round 3's cure on it (r4-replay) and round 4's cure (r4-d). Each: the
# library build (guarded), tools/r1/size.mjs (dist/dock.js raw and gzip, minified raw and
# gzip, the dock's CSS raw and gzip) and npm pack --dry-run (scripts off). The tree goes
# back to the branch r4 after. With refs as arguments, it appends their rows to the table.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 1; }
OUT="$D/readings/r4/bytes.tsv"
REFS=("$@"); [ ${#REFS[@]} -gt 0 ] || { REFS=(h1121 r4-replay r4-d)
  printf 'state\tjs_raw\tjs_gz\tmin_raw\tmin_gz\tcss_raw\tcss_gz\tcss_files\tpack_size\tpack_unpacked\n' > "$OUT"; }
back() { git -C "$T" checkout -q r4; }
trap back EXIT
for ref in "${REFS[@]}"; do
  git -C "$T" checkout -q "$ref"
  ( cd "$T" && ~/.claude/guard/guarded --timeout 15 -- node node_modules/vite/bin/vite.js build --logLevel error > "$D/readings/r4/bytes-build-$ref.log" 2>&1 )
  line=$(cd "$T" && node "$D/tools/r1/size.mjs" "$T/dist" "$ref")
  pack=$(cd "$T" && npm pack --dry-run --json --ignore-scripts 2>/dev/null | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const j=JSON.parse(s)[0];console.log(j.size+"\t"+j.unpackedSize)})')
  printf '%s\t%s\n' "$line" "$pack" | tee -a "$OUT"
done
