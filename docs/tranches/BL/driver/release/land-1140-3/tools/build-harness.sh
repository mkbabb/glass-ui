#!/usr/bin/env bash
# build-harness.sh <lane> <ref> <label>: the demo built from trees/t at <ref> with one lane's
# harness pages (tools/<lane>/harness, lane shape, hint or latch) at demo/__<lane>/, the demo
# entry wrapped so /?c=<page> boots a harness page and any other URL boots the demo, into
# trees/<lane>-dist-<label>. The entry is put back and the tree goes back to its branch.
# Run under the guard.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
T=$L/trees/t; LANE="$1"; REF="$2"; LABEL="$3"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 2; }
[ -d "$L/tools/$LANE/harness" ] || { echo "no harness for $LANE"; exit 2; }
for x in "demo/__$LANE" demo/main.demo.ts dist-demo; do grep -qx "$x" "$T/.git/info/exclude" || echo "$x" >> "$T/.git/info/exclude"; done
was=$(git -C "$T" branch --show-current)
cleanup() {
  git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.ts" 2>/dev/null || true
  rm -f "$T/demo/main.demo.ts"; [ -d "$T/demo/__$LANE" ] && rm -r "$T/demo/__$LANE"
  git -C "$T" checkout -q "$was"
}
trap cleanup EXIT
git -C "$T" checkout -q "$REF"
mkdir -p "$T/demo/__$LANE"; cp -R "$L/tools/$LANE/harness/." "$T/demo/__$LANE/"
git -C "$T" show "$REF:demo/main.ts" > "$T/demo/main.demo.ts"
cat > "$T/demo/main.ts" <<TS
// Harness wrapper (land-1140-3 tools/build-harness.sh). ?c=<page> boots a harness page; any
// other URL boots the demo's own entry.
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__$LANE/entry").then((m) => m.boot(c, params));
else void import("./main.demo");
TS
( cd "$T" && node node_modules/vite/bin/vite.js build --config "$L/tools/vite.demo.harness.config.mts" --logLevel warn )
OUT="$L/trees/$LANE-dist-$LABEL"; [ -d "$OUT" ] && rm -r "$OUT"
mv "$T/dist-demo" "$OUT"
echo "built $LANE $REF ($(git -C "$T" rev-parse --short "$REF")) -> $OUT ($(du -sh "$OUT" | cut -f1))"
