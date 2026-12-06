# fill.py <key> <file-with-text>: put a reading into ROOT.md in place of its placeholder.
import sys
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger"
key, src = sys.argv[1], sys.argv[2]
p = L + "/ROOT.md"
s = open(p).read()
t = open(src).read().rstrip("\n")
assert s.count(key) == 1, key
open(p, "w").write(s.replace(key, t))
