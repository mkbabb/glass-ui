#!/usr/bin/env bash
# build.sh [labels]: builds r2/app from trees/sr at each branch into trees/dist-r2/<label>
# under /<label>/. The demo entry is wrapped for the build and put back; the tree must be
# clean, and ends on the branch it stood on.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; R2="$SR/r2"
OUT="${OUT:-$TREES/dist-r2}"; mkdir -p "$OUT"
LABELS="${1:-base,cure2}"
[ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
HOME_BRANCH=$(t "$P" rev-parse --abbrev-ref HEAD)
finish() { rm -rf "$P/demo/__c"; [ -f "$P/demo/main.demo.ts" ] && mv -f "$P/demo/main.demo.ts" "$P/demo/main.ts"; t "$P" checkout -q "$HOME_BRANCH"; t "$P" status --short | head -3; }
trap finish EXIT
for label in ${LABELS//,/ }; do
    [ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
    t "$P" checkout -q "$label"
    mkdir -p "$P/demo/__c"
    cp "$R2/app/entry.ts" "$R2/app/Page.vue" "$P/demo/__c/"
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
    ( cd "$P" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn ) 2>&1 | { grep -v "IMPORT_IS_UNDEFINED\|didn't resolve at build time\|^\s*$" || true; } | tail -5
    rm -f "$P/demo/main.ts"; mv "$P/demo/main.demo.ts" "$P/demo/main.ts"; rm -rf "$P/demo/__c"
    echo "built $label at $(t "$P" rev-parse --short "$label") in $(( $(date +%s) - start )) s"
done
