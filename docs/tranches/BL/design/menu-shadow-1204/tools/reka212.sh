#!/usr/bin/env bash
# reka212.sh <tree> <unpacked reka-ui 2.12.0 package dir>: copies reka-ui 2.12.0 (npm pack,
# never installed) into trees/<tree>/vendor212/node_modules/reka-ui, so its imports resolve
# through the tree's linked node_modules, and writes a scratch copy of the trigger-press
# test that builds against it, @floating-ui/vue 2.0.1 taken from gregg's install (read
# only), Vue deduped. Not part of the patch.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
T="$L/trees/$1"; PKG="$2"
test -d "$T/.git"
grep -q '"version": "2.12.0"' "$PKG/package.json"
mkdir -p "$T/vendor212/node_modules" && cp -R "$PKG" "$T/vendor212/node_modules/reka-ui"
FV=/Users/mkbabb/Programming/gregg/node_modules/@floating-ui/vue/dist/floating-ui.vue.mjs
grep -q '"version": "2.0.1"' /Users/mkbabb/Programming/gregg/node_modules/@floating-ui/vue/package.json
D="$T/tests/components/_shared"
sed "s#resolve: { alias: { \"@glass\": at(\"../../../src\") } },#resolve: { alias: [{ find: \"@glass\", replacement: at(\"../../../src\") }, { find: /^reka-ui\$/, replacement: \"$T/vendor212/node_modules/reka-ui/dist/index.js\" }, { find: /^@floating-ui\\\\/vue\$/, replacement: \"$FV\" }], dedupe: [\"vue\"] },#" \
  "$D/trigger-press.browser.test.ts" > "$D/trigger-press-reka212.browser.test.ts"
sed -i '' 's#    browser = await engine.launch();#    if (!bundle.includes("isTriggerPressInFlight")) throw new Error("the bundle is not reka-ui 2.12.0");\n    browser = await engine.launch();#' "$D/trigger-press-reka212.browser.test.ts"
grep -c -e "vendor212" -e "not reka-ui 2.12.0" -e "floating-ui.vue.mjs" "$D/trigger-press-reka212.browser.test.ts"
