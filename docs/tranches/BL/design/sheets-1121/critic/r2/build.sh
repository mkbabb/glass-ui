#!/usr/bin/env bash
# build.sh <labels,comma>: builds critic/r2/app from trees/k2 at each branch into trees/k2-dist/<label>
# under /<label>/. The demo entry is wrapped for the build and put back; the tree ends on rel.
#   guarded --timeout 20 -- bash critic/r2/build.sh rel,handover,three,cure
set -euo pipefail
. /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/critic/r2/lib.sh
OUT="$TREES/k2-dist"; mkdir -p "$OUT"
finish() { rm -rf "$K/demo/__c"; [ -f "$K/demo/main.demo.ts" ] && mv -f "$K/demo/main.demo.ts" "$K/demo/main.ts"; k "$K" checkout -q -f rel; k "$K" status --short | head -3; }
trap finish EXIT
for label in ${1//,/ }; do
    [ -z "$(k "$K" status --porcelain)" ] || { echo "refused: $K is not clean" >&2; exit 9; }
    k "$K" checkout -q "$label"
    mkdir -p "$K/demo/__c"
    cp "$CR/app/entry.ts" "$CR/app/Page.vue" "$K/demo/__c/"
    mv "$K/demo/main.ts" "$K/demo/main.demo.ts"
    cat > "$K/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("c")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__c/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    start=$(date +%s)
    ( cd "$K" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn ) 2>&1 | { grep -v "IMPORT_IS_UNDEFINED\|didn't resolve at build time\|^\s*$" || true; } | tail -5
    rm -f "$K/demo/main.ts"; mv "$K/demo/main.demo.ts" "$K/demo/main.ts"; rm -rf "$K/demo/__c"
    echo "built $label (tree $(k "$K" rev-parse --short=12 "$label^{tree}")) in $(( $(date +%s) - start )) s"
done
