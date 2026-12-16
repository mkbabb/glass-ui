# One-off edit for the R-7 row: the README names the bridge over the gap.
import sys
p = f"{sys.argv[1]}/src/components/tooltip/README.md"
s = open(p).read()
old = '''Glass reads this each time the hint is placed,'''
new = '''A hint that takes the pointer also owns the gap between it and its trigger, so a pointer
crossing the gap reaches the hint and not a trigger the gap leaves showing.

Glass reads this each time the hint is placed,'''
assert old in s
open(p, "w").write(s.replace(old, new, 1))
print("readme")
