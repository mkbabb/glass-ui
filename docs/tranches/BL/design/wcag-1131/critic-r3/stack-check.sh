#!/usr/bin/env bash
# Round 3 critic: does cure.patch stack where VEHICLES §4 puts 11.3.1's rows in the 11.4.0
# stack (v11.3.0, rows-1140, BM-3 without carousel/styles.css, BM-5, BM-6, then the mix-crash
# row and the colour rows), and do the 11.4.0 lanes that edit the same files apply over it?
# Index-only: a scratch index file inside the tree's own git; no worktree file is touched.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches
C=$D/BL/design/wcag-1131/trees/c1
OUT=$D/BL/design/wcag-1131/critic-r3/logs/stack-check.txt
test -d "$C/.git"
export GIT_INDEX_FILE="$C/.git/index-c3-stack"
rm -f "$GIT_INDEX_FILE"
g() { git -C "$C" "$@"; }
BASE=$(GIT_INDEX_FILE="$C/.git/index" git -C "$C" write-tree)
g read-tree "$BASE"
echo "$(date '+%F %T') base tree $BASE (v11.3.0)" > "$OUT"
step() { local name="$1"; shift; if g apply --cached "$@" >>"$OUT" 2>&1; then echo "applied  $name" >> "$OUT"; else echo "FAILED   $name" >> "$OUT"; return 1; fi; }
step rows-1140 "$D/BL/design/rows-1140/cure.patch"
step "bm-3 (carousel excluded)" --exclude=src/components/carousel/styles.css "$D/BM/build/bm-3/cure.patch"
step bm-5 "$D/BM/build/bm-5/cure.patch"
step bm-6 "$D/BM/build/bm-6/cure.patch"
step mix-crash "$D/BL/design/mix-crash-1131/rows/01-dock-edge-mix-warning.patch"
S0=$(g write-tree)
if g apply --cached --check "$D/BL/design/wcag-1131/cure.patch" >>"$OUT" 2>&1; then echo "wcag cure --check on the 11.4.0 stack: ok" >> "$OUT"; else echo "wcag cure --check on the 11.4.0 stack: FAIL" >> "$OUT"; fi
if g apply --cached --3way "$D/BL/design/wcag-1131/cure.patch" >>"$OUT" 2>&1; then echo "wcag cure --3way on the 11.4.0 stack: ok" >> "$OUT"; else echo "wcag cure --3way on the 11.4.0 stack: FAIL or conflict" >> "$OUT"; fi
g ls-files -u | cut -f2 | sort -u | sed 's/^/unmerged: /' >> "$OUT" || true
S1=$(g write-tree 2>/dev/null || echo none)
echo "stack+cure tree: $S1" >> "$OUT"
# the 11.4.0 lanes that edit the cure's files, each alone over the stack with the cure, and over it without
for lane in shape-1140 hint-strip-1140 latch-1140 glide-1140; do
  P="$D/BL/design/$lane/cure.patch"; [ -f "$P" ] || continue
  for t in with:"$S1" without:"$S0"; do
    k=${t%%:*}; tree=${t#*:}; [ "$tree" = none ] && continue
    g read-tree "$tree"
    if g apply --cached --check "$P" >/dev/null 2>"$OUT.$lane.$k.err"; then echo "$lane over the stack $k the colour rows: --check ok ($(ls -lT "$P" | awk '{print $6, $7, $8}'))" >> "$OUT"; else echo "$lane over the stack $k the colour rows: --check FAIL ($(head -c 300 "$OUT.$lane.$k.err" | tr '\n' ' '))" >> "$OUT"; fi
  done
done
rm -f "$GIT_INDEX_FILE"
echo "$(date '+%F %T') done; scratch index removed" >> "$OUT"
