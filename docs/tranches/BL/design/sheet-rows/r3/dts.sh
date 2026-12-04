#!/usr/bin/env bash
# dts.sh <label...>: the package's declarations (vue-tsc on tsconfig.build.json, as the
# publish build runs it) at each branch of trees/sr3 into trees/sr3-dts/<label>; then what
# the ./sheet subpath's entry reaches (components/sheet/index.d.ts and the modules it
# re-exports) compared between the first label and each other. The tree ends on mb3.
#   guarded --timeout 20 -- bash r3/dts.sh rel mb3
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3/lib.sh"
OUT="$TREES/sr3-dts"; mkdir -p "$OUT"
trap 't "$T" checkout -q mb3' EXIT
for label in "$@"; do
    [ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
    t "$T" checkout -q "$label"
    rm -rf "$OUT/$label"
    ( cd "$T" && node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.build.json --outDir "$OUT/$label" ) > "$R3/readings/dts-$label.log" 2>&1 || echo "$label: vue-tsc exit $?"
    echo "$label: $(find "$OUT/$label" -name '*.d.ts' | wc -l | tr -d ' ') declaration files"
done
first="$1"; shift
for label in "$@"; do
    echo "== ./sheet's modules, $first against $label"
    for f in components/sheet/index.d.ts components/sheet/motion.d.ts components/sheet/detents/projection.d.ts components/sheet/detents/use.d.ts components/sheet/SheetContent.vue.d.ts; do
        if diff -q "$OUT/$first/$f" "$OUT/$label/$f" >/dev/null 2>&1; then echo "same: $f"; else echo "differs: $f"; diff "$OUT/$first/$f" "$OUT/$label/$f" | head -60; fi
    done
done
