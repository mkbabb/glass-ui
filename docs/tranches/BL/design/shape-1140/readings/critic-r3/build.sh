#!/usr/bin/env bash
# build.sh <ref> <label>: build the critic tree at <ref> with the critic harness to .dist-<label>
set -euo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140/trees/critic3
[ -d "$C/.git" ] || exit 2
REF="$1"; LABEL="$2"
git -C "$C" checkout -q "$REF"
rm -rf "$C/demo/__critic"; mkdir -p "$C/demo/__critic"; cp "$C/critic/entry.ts" "$C/critic/page.vue" "$C/demo/__critic/"
git -C "$C" show "$REF:demo/main.ts" > "$C/demo/main.demo.ts"
cat > "$C/demo/main.ts" <<'TS2'
const params = new URLSearchParams(window.location.search);
const c = params.get("c");
if (c) void import("./__critic/entry").then((m) => m.boot(c, params));
else void import("./main.demo");
TS2
CFG="$C/critic/config.stack.mts"; [ "$REF" = master ] && CFG="$C/critic/config.base.mts"
( cd "$C" && node node_modules/vite/bin/vite.js build --config "$CFG" --logLevel warn )
git -C "$C" checkout -q -- demo/main.ts
rm -f "$C/demo/main.demo.ts"; rm -r "$C/demo/__critic"
rm -rf "$C/.dist-$LABEL"; mv "$C/dist-demo" "$C/.dist-$LABEL"
echo "built $REF -> .dist-$LABEL ($(du -sh "$C/.dist-$LABEL" | cut -f1))"
