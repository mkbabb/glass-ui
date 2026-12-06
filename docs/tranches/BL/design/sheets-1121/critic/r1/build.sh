#!/usr/bin/env bash
# build.sh [labels]: builds critic/r1/app from trees/k1 at each branch into trees/k1-dist/<label>.
# The demo entry is wrapped for the build and put back; the tree ends on rel, clean.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121
T=$R/trees/k1; OUT=$R/trees/k1-dist; mkdir -p "$OUT"
test -d "$T/.git" && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
gg() { git -C "$T" "$@"; }
finish() { rm -rf "$T/demo/__c"; [ -f "$T/demo/main.demo.ts" ] && mv -f "$T/demo/main.demo.ts" "$T/demo/main.ts"; gg checkout -q -f rel; gg status --short | head -3; }
trap finish EXIT
for label in ${1//,/ }; do
    [ -z "$(gg status --porcelain -- src tests demo)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
    gg checkout -q "$label"
    mkdir -p "$T/demo/__c"
    cp "$R/critic/r1/app/entry.ts" "$R/critic/r1/app/Page.vue" "$T/demo/__c/"
    mv "$T/demo/main.ts" "$T/demo/main.demo.ts"
    cat > "$T/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("c")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__c/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    start=$(date +%s)
    ( cd "$T" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn ) 2>&1 | { grep -v "IMPORT_IS_UNDEFINED\|didn't resolve at build time\|^\s*$" || true; } | tail -5
    rm -f "$T/demo/main.ts"; mv "$T/demo/main.demo.ts" "$T/demo/main.ts"; rm -rf "$T/demo/__c"
    echo "built $label (tree $(gg rev-parse --short=12 "$label^{tree}")) in $(( $(date +%s) - start )) s"
done
