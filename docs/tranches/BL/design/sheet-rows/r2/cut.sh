#!/usr/bin/env bash
# cut.sh: commits hs3b, writes the three row patches (each a git diff from the base), and
# builds cure2 on the base: G-HS-3, then G-HF-SCROLL-1, then MB-08 (three-way, the shared
# hunk in onPointerdown). Writes rows/*.patch and cure.patch; logs the apply checks.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/sr"; OUT="$SR/r2/readings/cut.log"
{
if [ "$(t "$P" rev-parse --abbrev-ref HEAD)" = hs3b ] && [ -n "$(t "$P" status --porcelain)" ]; then
    t "$P" add -A; t "$P" commit -q -m "G-HS-3 round 2: a control in a component's open shadow root keeps its press"; fi
t "$P" diff base hs3b > "$SR/rows/g-hs-3.patch"
t "$P" diff base wheel > "$SR/rows/g-hf-scroll-1.patch"
t "$P" diff base mb08b > "$SR/rows/mb-08.patch"
[ -z "$(t "$P" status --porcelain)" ] || { echo "refused: not clean"; exit 9; }
t "$P" checkout -q -B cure2 base
for r in g-hs-3 g-hf-scroll-1; do
    t "$P" apply --check "$SR/rows/$r.patch" && t "$P" apply "$SR/rows/$r.patch" && echo "applied $r plain"
    t "$P" add -A; t "$P" commit -q -m "cure2: $r"
done
if t "$P" apply --check "$SR/rows/mb-08.patch" 2>/dev/null; then t "$P" apply "$SR/rows/mb-08.patch"; echo "applied mb-08 plain"
else { t "$P" apply --check "$SR/rows/mb-08.patch" 2>&1 || true; } | head -3; t "$P" apply -3 "$SR/rows/mb-08.patch" && echo "applied mb-08 three-way"; fi
t "$P" status --short | grep -v '^M \|^A ' || true
[ -z "$(t "$P" diff --name-only --diff-filter=U)" ] || { echo "conflict"; exit 8; }
t "$P" add -A; t "$P" commit -q -m "cure2: mb-08"
t "$P" diff base cure2 > "$SR/cure.patch"
echo "cure2 $(t "$P" rev-parse --short cure2) tree $(t "$P" rev-parse cure2^{tree})"
for f in rows/g-hs-3.patch rows/g-hf-scroll-1.patch rows/mb-08.patch cure.patch; do
    echo "$f $(wc -c < "$SR/$f" | tr -d ' ') $(shasum -a 256 "$SR/$f" | cut -d' ' -f1)"
done
} 2>&1 | tee "$OUT"
