# Resolve the chip conflict: take the row's side (the scale rule removed).
import re, sys
p = sys.argv[1]
s = open(p).read()
s2 = re.sub(r"<<<<<<< HEAD\n.*?=======\n(.*?)>>>>>>> [^\n]*\n", r"\1", s, flags=re.S)
assert "<<<<<<<" not in s2 and s2 != s
open(p, "w").write(s2)
