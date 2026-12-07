#!/usr/bin/env bash
# build-pages.sh: the four witness pages (tools/pages: cpage the capsule's, rw the rings', cw the
# Chip flood's, sw the sci70 lane's) built over the scratch tree's commits, each commit checked out
# in turn (then back to land3f), into <tree>/<page>-dist-<label> (cpage: cpage-<label>-dist). Each
# build under guarded and this seat's lock; log in ~/.dev-logs/glass-1121/land3/pages/.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/tools
L=/Users/mkbabb/.dev-logs/glass-1121/land3/pages
LK=$T/seatlock.py
G=/Users/mkbabb/.claude/guard/guarded
mkdir -p "$L"
[ -d "$S/.git" ] || exit 1
cd "$S" || exit 1
build() { # label rev pages...
  local label=$1 rev=$2; shift 2
  git -C "$S" checkout -q "$rev" || exit 1
  for pg in "$@"; do
    rm -rf "$S/$pg-src"; cp -R "$T/pages/$pg" "$S/$pg-src"
    local cfg out
    if [ "$pg" = cpage ]; then cfg="$pg-src/vite.page.config.ts"; out="cpage-$label-dist"; else cfg="$pg-src/vite.w.config.ts"; out="$pg-dist-$label"; fi
    python3 "$LK" $G --timeout 15 -- env PAGE_OUT="$out" W_OUT="$out" node node_modules/vite/bin/vite.js build --config "$cfg" --logLevel warn > "$L/$pg-$label.log" 2>&1
    echo "$(date +%T) $pg $label $(git -C "$S" rev-parse --short HEAD) rc=$?" | tee -a "$L/pages.txt"
  done
}
build base land2r3 cpage rw cw sw
build chiprow land3-chiprow cw
build escrow land3-escrow sw
build head land3f cpage rw cw sw
git -C "$S" checkout -q land3f
