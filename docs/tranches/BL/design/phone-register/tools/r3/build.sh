#!/usr/bin/env bash
# build.sh <label>...: round 3's page build. For each tree under trees/ (base, r2, cure), copies
# the page into demo/__c/, wraps the demo entry so ?c=1 boots it, builds the demo under
# /<label>/ into trees/dist3/<label>, and puts the tree's demo back as committed.
#   guarded --timeout 20 -- tools/r3/build.sh base r2 cure
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/tools/lib.sh"
HERE="$PR/tools/r3"
OUT="$TREES/dist3"; mkdir -p "$OUT"
for label in "$@"; do
    case "$label" in base|r2|cure) ;; *) echo "refused: $label" >&2; exit 9 ;; esac
    P="$TREES/$label"
    t "$P" rev-parse --short HEAD > /dev/null
    restore() { rm -rf "$P/demo/__c"; [ -f "$P/demo/main.demo.ts" ] && mv -f "$P/demo/main.demo.ts" "$P/demo/main.ts"; t "$P" status --porcelain demo; }
    trap restore EXIT
    mkdir -p "$P/demo/__c"
    cp "$HERE/app/entry.ts" "$HERE/app/Page.vue" "$P/demo/__c/"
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
    ( cd "$P" && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn )
    echo "$label @ $(t "$P" rev-parse --short HEAD)" > "$OUT/$label/REF.txt"
    restore; trap - EXIT
    echo "built $label in $(( $(date +%s) - start )) s"
done
