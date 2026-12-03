#!/usr/bin/env bash
# build.sh <tree> <branch:label>...: in the critic's tree, checks each branch out, copies
# the critic page into demo/__pt/, wraps the demo entry so ?pt=1 boots the page, and
# builds the demo under /<label>/ into trees/critic-r2-dist/<label>, with a cacheDir
# inside the tree. Puts the tree back on base. Run under the guard.
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
P="$TREES/$1"; shift
OUT="$TREES/critic-r2-dist"; mkdir -p "$OUT"
cat > "$P/.cr-vite.config.ts" <<'EOT'
import { mergeConfig, type UserConfig } from "vite";
import base from "./demo/vite.demo-dist.config";
const own: UserConfig = { cacheDir: ".vite-cache", optimizeDeps: { entries: ["index.html"] } };
export default typeof base === "function"
    ? (env: Parameters<typeof base>[0]) => mergeConfig(base(env), own)
    : mergeConfig(base, own);
EOT
grep -q '^.cr-vite.config.ts$' "$P/.git/info/exclude" || printf '.cr-vite.config.ts\n' >> "$P/.git/info/exclude"
restore() { rm -rf "$P/demo/__pt"; [ -f "$P/demo/main.demo.ts" ] && mv -f "$P/demo/main.demo.ts" "$P/demo/main.ts"; t "$P" checkout -q -f base; }
trap restore EXIT
for pair in "$@"; do
    rev="${pair%%:*}"; label="${pair##*:}"
    t "$P" checkout -q -f "$rev"
    rm -rf "$P/demo/__pt"; mkdir -p "$P/demo/__pt"
    cp "$R2/harness/app/entry.ts" "$P/demo/__pt/entry.ts"
    cp "$HERE/app/Page.vue" "$P/demo/__pt/Page.vue"
    mv "$P/demo/main.ts" "$P/demo/main.demo.ts"
    cat > "$P/demo/main.ts" <<'EOT'
const params = new URLSearchParams(window.location.search);
if (params.get("pt")) {
    const order = document.createElement("style");
    order.textContent = "@layer properties, theme, base, components, utilities, reduced-motion;";
    document.head.prepend(order);
    void import("./__pt/entry").then((m) => m.boot());
} else void import("./main.demo");
EOT
    start=$(date +%s)
    ( cd "$P" && node node_modules/vite/bin/vite.js build --config .cr-vite.config.ts --base "/$label/" --outDir "$OUT/$label" --emptyOutDir --logLevel warn )
    echo "$rev @ $(t "$P" rev-parse --short HEAD) in trees/$(basename "$P")" > "$OUT/$label/REF.txt"
    rm -f "$P/demo/main.ts"; mv "$P/demo/main.demo.ts" "$P/demo/main.ts"; rm -rf "$P/demo/__pt"
    echo "built $label ($rev) in $(( $(date +%s) - start )) s"
done
