#!/usr/bin/env bash
# build-rl.sh [labels]: repin-leave's leave pages (its critic7/build.sh: its page as /?rl=1)
# from trees/sr3 at each branch (default rel,mb3) into trees/sr3-rl/<label>. The demo entry
# that build wraps is put back after each build; the tree ends on mb3, clean.
#   guarded --timeout 30 -- bash r3/seat.sh bash r3/build-rl.sh rel,mb3
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3/lib.sh"
OUT="$TREES/sr3-rl"; C7="$BL/design/repin-leave/critic7"; mkdir -p "$OUT"
restore() {
    rm -rf "$T/demo/__rl" "$T/demo/__c3"
    if [ -f "$T/demo/main.demo.ts" ]; then rm -f "$T/demo/main.ts"; mv "$T/demo/main.demo.ts" "$T/demo/main.ts"; fi
}
finish() { restore; t "$T" checkout -q mb3; t "$T" status --short | head -3; }
trap finish EXIT
L="${1:-rel,mb3}"
for label in ${L//,/ }; do
    [ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
    t "$T" checkout -q "$label"
    start=$(date +%s)
    bash "$C7/build.sh" "$T" "$OUT/$label" 2>&1 | { grep -v "IMPORT_IS_UNDEFINED\|didn't resolve at build time\|^\s*$" || true; } | tail -2
    restore
    echo "built $label at $(t "$T" rev-parse --short "$label") in $(( $(date +%s) - start )) s"
done
