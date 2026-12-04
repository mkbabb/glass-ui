#!/usr/bin/env bash
# build.sh [labels]: builds r9/app (the round-7 critic's critic7/app, copied whole) from
# trees/sr9 at each branch into trees/sr9-dist/<label> under /<label>/. The demo entry is wrapped
# for the build and put back; the tree ends on mb9, clean.
#   guarded --timeout 30 -- bash r9/build.sh rel,mb,mb9
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9/lib.sh"
OUT="$TREES/sr9-dist"; mkdir -p "$OUT"
LABELS="${1:-rel,mb,mb9}"
finish() { rm -rf "$T/demo/__c"; [ -f "$T/demo/main.demo.ts" ] && mv -f "$T/demo/main.demo.ts" "$T/demo/main.ts"; t "$T" checkout -q mb9; t "$T" status --short | head -3; }
trap finish EXIT
for label in ${LABELS//,/ }; do
    [ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
    t "$T" checkout -q "$label"
    mkdir -p "$T/demo/__c"
    cp "$R9/app/entry.ts" "$R9/app/Page.vue" "$T/demo/__c/"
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
    echo "built $label at $(t "$T" rev-parse --short "$label") (tree $(t "$T" rev-parse --short "$label^{tree}")) in $(( $(date +%s) - start )) s"
    echo "  defaultPrevented mentions in assets: $(grep -o 'defaultPrevented' -r "$OUT/$label/assets" | wc -l | tr -d ' ')"
done
