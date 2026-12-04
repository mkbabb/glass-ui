#!/usr/bin/env bash
# build-rl.sh [labels]: repin-leave's leave pages (its critic7/build.sh) from trees/critic2 at
# each branch into trees/critic2-rl/<label>. The demo entry is put back; the tree ends on base.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2/lib.sh"
OUT="$TREES/critic2-rl"; C7="$BL/design/repin-leave/critic7"; mkdir -p "$OUT"
restore() {
    rm -rf "$T/demo/__rl" "$T/demo/__c3"
    if [ -f "$T/demo/main.demo.ts" ]; then rm -f "$T/demo/main.ts"; mv "$T/demo/main.demo.ts" "$T/demo/main.ts"; fi
}
finish() { restore; t "$T" checkout -q base; t "$T" status --short | head -3; }
trap finish EXIT
for label in ${1:-base cure}; do
    [ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
    t "$T" checkout -q "$label"
    bash "$C7/build.sh" "$T" "$OUT/$label" 2>&1 | { grep -v "IMPORT_IS_UNDEFINED\|didn't resolve at build time\|^\s*$" || true; } | tail -2
    restore
    echo "built $label at $(t "$T" rev-parse --short "$label")"
done
