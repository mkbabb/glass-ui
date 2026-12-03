# wheel-inroot.py <tree>: puts back the shadow-root unit cell's first form (a list inside the
# root). happy-dom neither retargets a composed event nor follows slots in its composed path,
# so neither form tells the composed walk from the walk up `parentElement` there; the
# browser witness (`sideshadow`) does. The first form reads the case a site has.
import sys
p = f"{sys.argv[1]}/tests/components/sheet/sheet-wheel.test.ts"
s = open(p).read()
pairs = [
("""                        <div data-test-host><p data-test-slotted>Row</p></div>""",
 """                        <div data-test-host></div>"""),
("""        // A component scrolls its slotted rows in a box inside its shadow root. A row's
        // parent is the component, not that box, so a walk up from the row never met the
        // box and cancelled its wheel. (In a browser a wheel on a row inside the root
        // reaches the sheet retargeted to the component, with the same result.)
        const wrapper = await mountSheet(props);
        try {
            const root = q("[data-test-host]").attachShadow({ mode: "open" });
            root.innerHTML = '<div style="overflow-y: auto"><slot></slot></div>';
            const list = root.firstElementChild!;
            size(list, 200, 600, 0);
            expect(wheel(q("[data-test-slotted]"), 120)).toBe(false);
            size(list, 200, 600, 400);
            expect(wheel(q("[data-test-slotted]"), 120)).toBe(true);""",
 """        // In a browser the wheel reaches the sheet retargeted to the shadow root's host, so
        // a walk up from its target never met the list. The sheet walks the composed path.
        const wrapper = await mountSheet(props);
        try {
            const root = q("[data-test-host]").attachShadow({ mode: "open" });
            root.innerHTML = '<div style="overflow-y: auto"><p>Row</p></div>';
            const list = root.firstElementChild!;
            size(list, 200, 600, 0);
            expect(wheel(list.firstElementChild!, 120)).toBe(false);
            size(list, 200, 600, 400);
            expect(wheel(list.firstElementChild!, 120)).toBe(true);"""),
]
for a, b in pairs:
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
open(p, "w").write(s)
print("edited", p)
