#!/usr/bin/env bash
# r2/build-rl.sh (round 2, from r2/build-rl.sh) ["label label"]: builds repin-leave's leave pages (critic7/build.sh: its page as
# /?rl=1) from trees/sr at the named branches (default base,cure2) into trees/dist-rl/<label>,
# for the slide's leave cells. The demo entry critic7/build.sh wraps is put back after each
# build, and the tree ends on the cure branch, clean.
#   guarded --timeout 30 -- tools/seat.sh r2/build-rl.sh
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; OUT="$TREES/dist-rl"; C7="$BL/design/repin-leave/critic7"
mkdir -p "$OUT"
restore() {
    rm -rf "$P/demo/__rl" "$P/demo/__c3"
    if [ -f "$P/demo/main.demo.ts" ]; then rm -f "$P/demo/main.ts"; mv "$P/demo/main.demo.ts" "$P/demo/main.ts"; fi
}
finish() { restore; t "$P" checkout -q "${HOME_BRANCH:-cure2}"; t "$P" status --short | head -3; }
trap finish EXIT
for label in ${1:-base cure2}; do
    [ -z "$(t "$P" status --porcelain)" ] || { echo "refused: $P is not clean" >&2; exit 9; }
    t "$P" checkout -q "$label"
    start=$(date +%s)
    bash "$C7/build.sh" "$P" "$OUT/$label" 2>&1 | { grep -v "IMPORT_IS_UNDEFINED\|didn't resolve at build time\|^\s*$" || true; } | tail -2
    restore
    echo "built $label at $(t "$P" rev-parse --short "$label") in $(( $(date +%s) - start )) s"
done
