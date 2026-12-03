# One-off: adds the over-ports 11.1.2 cuts of 152 and 150 to patches.sh, and their check.
import sys
p = sys.argv[1]
s = open(p).read()
old = 'ls -1 "$D/patches" >> "$OUT"'
new = '''# 11.1.2 over ports' 11.1.x order: 52a shares the chip rule, the release rule and its
# own test's count with 152 and 150, so those two have their own cut there.
T12P=$D/trees/b12
[ "$(git -C "$T12P" rev-parse --show-toplevel)" = "$T12P" ]
[ "$(git -C "$T12P" branch --show-current)" = cure12p ]
n12p="For release/11.1.2 at 7d760cd54 with the ports lane's 11.1.x order applied before it (its 52a shares this row's hunks). Apply with git apply from the repo root."
write "$T12P" 1112-over-ports "$n12p" 152 cross-axis-floor-and-chip >/dev/null
write "$T12P" 1112-over-ports "$n12p" 150 held-fill-shape >/dev/null
ls -1 "$D/patches" >> "$OUT"'''
assert s.count(old) == 1
s = s.replace(old, new)
old2 = 'check "$T12" 07e9585 1112-over-ports-and-146'
new2 = '''check12p() {
    export GIT_INDEX_FILE=$S/idx-1112p
    git -C "$T12" read-tree 07e9585
    echo "== 1112-over-ports, with the over-ports cuts of 152 and 150" >> "$OUT"
    for p in $order12; do git -C "$T12" apply --cached "$P/$p.patch"; done
    for m in 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports 148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112; do
        if git -C "$T12" apply --cached "$D/patches/$m.patch" 2>/dev/null; then echo "  $m: applies" >> "$OUT"; else echo "  $m: DOES NOT APPLY" >> "$OUT"; fi
    done
    local tree; tree=$(git -C "$T12" write-tree)
    if git -C "$T12" diff --quiet "$tree" cure12p; then echo "  the result is the tree the over-ports units ran on (cure12p)" >> "$OUT"; else echo "  the result DIFFERS from cure12p" >> "$OUT"; fi
    unset GIT_INDEX_FILE
}
check12p
check "$T12" 07e9585 1112-over-ports-and-146'''
assert s.count(old2) == 1
s = s.replace(old2, new2)
open(p, "w").write(s)
