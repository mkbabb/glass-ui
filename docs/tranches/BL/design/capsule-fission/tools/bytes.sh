#!/usr/bin/env bash
# bytes.sh: the dock's shipped size on rc.5 (tag base) and the cure (tag r1) in trees/c1:
# the library build (guarded), tools/size.mjs (dist/dock.js raw and gzip, minified raw
# and gzip, the dock's CSS raw and gzip; dock-1112's script, copied) and npm pack
# --dry-run (scripts off). The tree goes back to its branch after.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission; T=$L/trees/c1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 1; }
BR=$(git -C "$T" branch --show-current)
OUT="$L/readings/bytes.tsv"
printf 'state\tjs_raw\tjs_gz\tmin_raw\tmin_gz\tcss_raw\tcss_gz\tcss_files\tpack_size\tpack_unpacked\n' > "$OUT"
back() { git -C "$T" checkout -q "$BR"; }
trap back EXIT
for ref in base r1; do
  git -C "$T" checkout -q "$ref"
  ( cd "$T" && ~/.claude/guard/guarded --timeout 15 -- node node_modules/vite/bin/vite.js build --logLevel error > "$L/readings/bytes-build-$ref.log" 2>&1 )
  line=$(cd "$T" && node "$L/tools/size.mjs" "$T/dist" "$ref")
  pack=$(cd "$T" && npm pack --dry-run --json --ignore-scripts 2>/dev/null | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const j=JSON.parse(s)[0];console.log(j.size+"\t"+j.unpackedSize)})')
  printf '%s\t%s\n' "$line" "$pack" | tee -a "$OUT"
done
