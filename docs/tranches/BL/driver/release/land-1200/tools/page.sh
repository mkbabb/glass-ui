#!/bin/bash
# page.sh <lane> <label>: that lane's witness page over the tree as it stands, in w/<lane>/trees/dist-<label>. The tree is put back after it.
source "$(dirname "$0")/env.sh"; [ -z "${TREE:-}" ] || T=$TREE; l=$1; n=$2; S=$L/w/$l; H=$T/demo/__$l
if [ "$l" = overlay ]; then (cd "$S/witness" && "$GD" --light --timeout 10 -- node lib.mjs "$n" && cp "$T/scripts/lib/part-sheets.mjs" "$S/trees/out/part-sheets.mjs" && node parts.mjs "$n"); exit; fi
cp "$T/demo/main.ts" "$L/trees/x/main.ts"
back() { cp "$L/trees/x/main.ts" "$T/demo/main.ts"; rm -f "$T/demo/main.demo.ts"; [ ! -d "$H" ] || rm -r "$H"; }; trap back EXIT
mkdir -p "$H"
case $l in names) cp -R "$S/tools/harness/common/." "$H/"; mkdir -p "$H/side"; cp -R "$S/tools/harness/${SIDE:-cure}/." "$H/side/" ;; *) cp -R "$S/tools/harness/." "$H/" ;; esac
{ cat "$L/trees/x/main.ts"; echo 'export const demo = true;'; } > "$T/demo/main.demo.ts"
cat > "$T/demo/main.ts" <<TS
import "./demo.css";
const params = new URLSearchParams(window.location.search); const c = params.get("c");
const sheet = document.querySelector('body > link[rel="stylesheet"]');
const styled = new Promise<void>((r) => { if (!sheet) return r(); sheet.addEventListener("load", () => r(), { once: true }); document.head.append(sheet); });
if (c) void styled.then(() => import("./__$l/entry")).then((m: any) => $([ "$l" = corners ] && echo 'm.boot(params)' || echo 'm.boot(c, params)'));
else void import("./main.demo").then((m) => document.documentElement.toggleAttribute("data-demo", m.demo));
TS
cd "$T"; "$GD" --light --timeout 15 -- node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts --logLevel warn --outDir "$S/trees/dist-$n" --emptyOutDir > "$L/readings/$l/page-$n.log" 2>&1 || { tail -20 "$L/readings/$l/page-$n.log"; exit 1; }
g rev-parse HEAD > "$S/trees/dist-$n/tree.txt"; echo "$l page $n $(date +%T)"
