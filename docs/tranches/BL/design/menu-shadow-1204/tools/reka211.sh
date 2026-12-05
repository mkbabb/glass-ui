#!/usr/bin/env bash
# reka211.sh <tree>: writes a scratch copy of the trigger-press test into trees/<tree> whose
# build takes reka-ui 2.11.0 from Home Assistant's install (read only), Vue deduped to the
# tree's. Not part of the patch.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
D="$L/trees/$1/tests/components/_shared"
test -f "$D/trigger-press.browser.test.ts"
REKA=/Users/mkbabb/Programming/hassio-config/frontend/node_modules/reka-ui/dist/index.js
grep -q '"version": "2.11.0"' /Users/mkbabb/Programming/hassio-config/frontend/node_modules/reka-ui/package.json
sed "s#resolve: { alias: { \"@glass\": at(\"../../../src\") } },#resolve: { alias: [{ find: \"@glass\", replacement: at(\"../../../src\") }, { find: /^reka-ui\$/, replacement: \"$REKA\" }], dedupe: [\"vue\"] },#" \
  "$D/trigger-press.browser.test.ts" > "$D/trigger-press-reka211.browser.test.ts"
sed -i '' 's#    browser = await engine.launch();#    if (!bundle.includes("omitEntryFocusListener")) throw new Error("the bundle is not reka-ui 2.11.0");\n    browser = await engine.launch();#' "$D/trigger-press-reka211.browser.test.ts"
grep -c -e "$REKA" -e "not reka-ui 2.11.0" "$D/trigger-press-reka211.browser.test.ts"
