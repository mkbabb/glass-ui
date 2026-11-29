# rep.py <file> <old-file> <new-file>: replace the one occurrence of old with new; fail otherwise.
import sys
f, o, n = sys.argv[1:4]
src = open(f, encoding="utf-8").read()
old = open(o, encoding="utf-8").read()
new = open(n, encoding="utf-8").read()
c = src.count(old)
if c != 1:
    sys.exit(f"{f}: old occurs {c} times")
open(f, "w", encoding="utf-8").write(src.replace(old, new))
print(f"ok {f}")
