#!/usr/bin/env bash
# build-sr.sh [labels]: builds the lane's witness page (harness/app) from trees/sr at the
# named branches (base, hs3, wheel, mb08, cure; default all but mb08), each into
# trees/dist-sr/<label> under /<label>/. The tree's demo entry is wrapped for the build and
# put back, and the tree ends on the cure branch as committed.
#   guarded --timeout 30 -- tools/build-sr.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; APP="$SR/harness/app"; OUT="$TREES/dist-sr"
LABELS="${1:-base,hs3,wheel,cure}"
mkdir -p "$OUT"
finish() { rm -rf "$P/demo/__c"; [ -f "$P/demo/main.demo.ts" ] && mv -f "$P/demo/main.demo.ts" "$P/demo/main.ts"; t "$P" checkout -q cure; t "$P" status --short | head -3; }
trap finish EXIT
for label in ${LABELS//,/ }; do
    [ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
    t "$P" checkout -q "$label"
    mkdir -p "$P/demo/__c"
    cp "$APP/entry.ts" "$APP/Page.vue" "$P/demo/__c/"
    mv "$P/demo/main.ts" "$P/demo/main.demo.ts"
    cat > "$P/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("c")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__c/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    start=$(date +%s)
    ( cd "$P" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn ) 2>&1 | { grep -v "IMPORT_IS_UNDEFINED\|didn't resolve at build time\|^\s*$" || true; } | tail -3
    rm -f "$P/demo/main.ts"; mv "$P/demo/main.demo.ts" "$P/demo/main.ts"; rm -rf "$P/demo/__c"
    echo "built $label at $(t "$P" rev-parse --short "$label") in $(( $(date +%s) - start )) s"
done
