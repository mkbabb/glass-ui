# One-off edit for the R-7 row: the bridge's comment says why reka keeps the hint open
# over it.
import sys
p = f"{sys.argv[1]}/src/styles/glass/overlay-plate.css"
s = open(p).read()
old = '''       than the gap, the next row's edge. The bridge is the popper wrapper's, which reka
       counts as the hint. */'''
new = '''       than the gap, the next row's edge. The bridge is the popper wrapper's: over it the
       pointer is on no trigger and inside reka's grace area, so the hint stays open. */'''
assert old in s
open(p, "w").write(s.replace(old, new, 1))
print("noted")
