"""Resolves the two re-cut conflicts on b3939cbb8 (the landed wheel listener beside rows 85
and 68): row 85 keeps the wheel line and adds its outside handlers; row 68 keeps the wheel
block and takes its own gap comment in place of the old one."""
import re, sys
L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112/trees"
def fix(path, resolve):
    s = open(path).read()
    m = re.search(r"<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n", s, re.S)
    assert m and s.count("<<<<<<<") == 1, path
    s = s[: m.start()] + resolve(m.group(1), m.group(2)) + s[m.end():]
    open(path, "w").write(s)
def r85(ours, theirs):
    assert '@wheel="keepWheel"' in ours
    return '                @wheel="keepWheel"\n' + theirs
def r68(ours, theirs):
    cut = ours.index("// THE GAP TO THE EDGE.")
    return ours[:cut] + theirs
fix(f"{L}/r85-3/src/components/sheet/SheetContent.vue", r85)
fix(f"{L}/r68-3/src/components/sheet/SheetContent.vue", r68)
print("resolved")
