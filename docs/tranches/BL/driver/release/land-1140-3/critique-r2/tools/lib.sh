#!/usr/bin/env bash
# lib.sh <step>...: the critic's reads of the library on trees/c at its checked-out commit,
# each its own guarded run, logs in critique-r1/readings/lib-<step>.txt.
#   build      the library, with the 11.4.0 packages' types in the tsconfig overlay
#   typecheck  vue-tsc on the sources and the tests, overlay on
#   pack       npm pack --dry-run --json after the build
#   verify     verify:package
#   regen      regen-exports --check
#   drop       dist/ removed and logged
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
C=$L/critique-r2; T=$L/trees/c2; G=/Users/mkbabb/.claude/guard/guarded; R=$C/readings
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/pkgs/node_modules/@mkbabb
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
overlay() {
  case "$1" in
  on) python3 -I - "$T/tsconfig.json" "$P" <<'PY'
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
  esac
}
cd "$T" || exit 2
for step in "$@"; do
  out=$R/lib-$step.txt; echo "== $(date '+%H:%M:%S') $step at $(git -C "$T" rev-parse --short HEAD)" > "$out"
  case $step in
    build) overlay on; $G --timeout 30 -- node node_modules/vite/bin/vite.js build >> "$out" 2>&1; rc=$?; overlay off ;;
    typecheck) overlay on; $G --light --timeout 20 -- bash -c 'node node_modules/vue-tsc/bin/vue-tsc.js --noEmit && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json' >> "$out" 2>&1; rc=$?; overlay off ;;
    pack) $G --light --timeout 10 -- npm pack --dry-run --json --ignore-scripts > "$R/pack.json" 2>> "$out"; rc=$?; node -e 'const j=require(process.argv[1]);const p=j[0];const s=p.files.reduce((a,f)=>a+f.size,0);console.log("files",p.files.length,"unpackedSize",p.unpackedSize,"sum",s)' "$R/pack.json" >> "$out" ;;
    verify) $G --timeout 20 -- npm run verify:package >> "$out" 2>&1; rc=$? ;;
    regen) $G --light --timeout 10 -- node scripts/regen-exports.mjs >> "$out" 2>&1; rc=$? ;;
    drop) bytes=$(( $(du -sk "$T/dist" | cut -f1) * 1024 )); rm -r "$T/dist"; rc=$?; printf '%s\t%s\t%s\t%s\t%s\n' "$(date '+%F %T')" "$T/dist" "$bytes" "build-output" "glass 11.4.0 landing part 3, critic round 2: the library build, read by the pack and verify:package" >> /Users/mkbabb/.dev-logs/disk-reclaim/DELETED.tsv; echo "deleted $T/dist ($bytes B)" >> "$out" ;;
    *) echo "no step $step"; rc=2 ;;
  esac
  echo "rc=$rc" >> "$out"
  echo "$step rc=$rc: $(grep -E 'Test Files|error TS|built in|REFUSED|CLEAN|EXACT|unpackedSize|deleted|FAIL' "$out" | tail -3 | tr '\n' ' ')"
done
