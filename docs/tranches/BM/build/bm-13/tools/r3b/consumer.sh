#!/usr/bin/env bash
# consumer.sh: pack trees b4 and c4 into trees/pkg4/<tree>, unpack each tarball (and the
# fourier tarball) into trees/pkg4/consumer-<tree>/node_modules, then build one import of
# FourierField raw and minified with vite. Run under guarded.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
P="$L/trees/pkg4"
for t in b4 c4; do
  test -d "$L/trees/$t"
  mkdir -p "$P/$t" "$P/consumer-$t/node_modules/@mkbabb/glass-ui" "$P/consumer-$t/node_modules/@mkbabb/fourier"
  (cd "$L/trees/$t" && npm pack --ignore-scripts --pack-destination "$P/$t" > /dev/null)
  tar -xzf "$P/$t"/mkbabb-glass-ui-*.tgz -C "$P/consumer-$t/node_modules/@mkbabb/glass-ui" --strip-components=1
  tar -xzf "$L/trees/pkg/mkbabb-fourier-0.2.0.tgz" -C "$P/consumer-$t/node_modules/@mkbabb/fourier" --strip-components=1
  printf '{"name":"consumer-%s","private":true,"type":"module"}\n' "$t" > "$P/consumer-$t/package.json"
  printf 'export { FourierField } from "@mkbabb/glass-ui/fourier-field";\n' > "$P/consumer-$t/entry.js"
  for m in 0 1; do
    (cd "$L/trees/c4" && CONSUMER=$t MINIFY=$m node node_modules/vite/bin/vite.js build --config "$L/tools/r3b/vite.consumer.config.mjs")
  done
done
node "$L/tools/r3b/consumer-bytes.mjs"
