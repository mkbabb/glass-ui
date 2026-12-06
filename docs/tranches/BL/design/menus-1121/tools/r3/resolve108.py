# resolve108.py <tree>: 108 over round 3's 192, resolving the two conflict hunks (the seat's type and
# its fields: 192's held foot and 108's name, both kept).
import sys
T = sys.argv[1]
p = f"{T}/src/components/select/SelectContent.vue"
s = open(p).read()
pairs = [
("""<<<<<<< HEAD
const seat = shallowRef<{ seated: boolean; padTop: number; foot: number } | null>(null);
=======
const seat = shallowRef<{ seated: boolean; padTop: number; name: string } | null>(null);
>>>>>>> 5f25958 (108: a Select's phone sheet names the field it sets)
""", """const seat = shallowRef<{ seated: boolean; padTop: number; foot: number; name: string } | null>(
    null,
);
"""),
("""<<<<<<< HEAD
            foot: seated ? Math.max(EDGE, trigger.top - SHEET_GAP) : height,
=======
            name: fieldName(selectRoot?.triggerElement.value),
>>>>>>> 5f25958 (108: a Select's phone sheet names the field it sets)
""", """            foot: seated ? Math.max(EDGE, trigger.top - SHEET_GAP) : height,
            name: fieldName(selectRoot?.triggerElement.value),
"""),
]
for old, new in pairs:
    assert s.count(old) == 1, old[:70]
    s = s.replace(old, new)
assert "<<<<<<<" not in s and ">>>>>>>" not in s
open(p, "w").write(s)
print("108 resolved")
