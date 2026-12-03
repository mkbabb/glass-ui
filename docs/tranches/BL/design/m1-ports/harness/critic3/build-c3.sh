#!/usr/bin/env bash
# build-c3.sh <ref> <label>: round 3's critic. Checks <ref> out in trees/c3 (by its absolute
# path), copies the pages (?m1=1, ?r2=1, ?c2=1, ?r3=1 and this seat's ?c3=1) into demo/,
# wraps the demo entry so those params boot them, builds into trees/c3/dist-<label>, then
# puts the tree back on its base branch.
# Run under the guard:  ~/.claude/guard/guarded --timeout 20 -- ./build-c3.sh <ref> <label>
set -euo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-ports/harness
TREE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-ports/trees/c3
REF="$1"; LABEL="$2"
[ -d "$TREE/.git" ] || { echo "no tree at $TREE" >&2; exit 2; }
git -C "$TREE" checkout -q -f "$REF"
for d in __m1 __r2 __c2 __r3 __c3; do rm -rf "$TREE/demo/$d"; mkdir -p "$TREE/demo/$d"; done
cp -R "$H/app/." "$TREE/demo/__m1/"
cp -R "$H/r2/app/." "$TREE/demo/__r2/"
cp -R "$H/critic2/app/." "$TREE/demo/__c2/"
cp -R "$H/r3/app/." "$TREE/demo/__r3/"
cp -R "$H/critic3/app/." "$TREE/demo/__c3/"
mv "$TREE/demo/main.ts" "$TREE/demo/main.demo.ts"
cat > "$TREE/demo/main.ts" <<'EOT'
// Round 3's critic wrapper (design/m1-ports/harness/critic3/build-c3.sh). ?m1=1, ?r2=1,
// ?c2=1, ?r3=1 and ?c3=1 boot the probe pages; every other URL boots main.demo.ts unchanged.
const params = new URLSearchParams(window.location.search);
const pages: Record<string, () => Promise<{ boot: () => Promise<void> }>> = {
    c3: () => import("./__c3/entry"),
    r3: () => import("./__r3/entry"),
    c2: () => import("./__c2/entry"),
    r2: () => import("./__r2/entry"),
    m1: () => import("./__m1/entry"),
};
const which = Object.keys(pages).find((k) => params.get(k));
if (which) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void pages[which]!().then((m) => m.boot());
} else void import("./main.demo");
EOT
trap 'rm -f "$TREE/demo/main.demo.ts"; git -C "$TREE" checkout -q -f base; rm -rf "$TREE/demo/__m1" "$TREE/demo/__r2" "$TREE/demo/__c2" "$TREE/demo/__r3" "$TREE/demo/__c3"' EXIT
echo "ref $REF @ $(git -C "$TREE" rev-parse --short HEAD)"
cd "$TREE" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --outDir "$TREE/dist-$LABEL" --emptyOutDir --logLevel warn
git -C "$TREE" rev-parse --short HEAD > "$TREE/dist-$LABEL/REF.txt"
echo "built: $TREE/dist-$LABEL"
