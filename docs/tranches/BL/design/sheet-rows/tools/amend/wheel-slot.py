# wheel-slot.py <tree>: the shadow-root unit cell reads a list a component scrolls around its
# slotted rows, which the walk up `parentElement` misses even where the test DOM does not
# retarget the event (a row's parent is the host, the scroller is in the host's root).
import sys
tree = sys.argv[1]
rel = "tests/components/sheet/sheet-wheel.test.ts"
p = f"{tree}/{rel}"
s = open(p).read()
pairs = [
("""                        <div data-test-host></div>""",
 """                        <div data-test-host><p data-test-slotted>Row</p></div>"""),
("""    it("leaves a wheel to a list inside a component's shadow root, to its end", async () => {
        // The event reaches the sheet retargeted to the shadow root's host, so a walk up
        // from its target never met the list and cancelled the list's own wheel.
        const wrapper = await mountSheet(props);
        try {
            const root = q("[data-test-host]").attachShadow({ mode: "open" });
            root.innerHTML = '<div style="overflow-y: auto"><p>Row</p></div>';
            const list = root.firstElementChild!;
            size(list, 200, 600, 0);
            expect(wheel(list.firstElementChild!, 120)).toBe(false);
            size(list, 200, 600, 400);
            expect(wheel(list.firstElementChild!, 120)).toBe(true);
        } finally {
            wrapper.unmount();
        }
    });""",
"""    it("leaves a wheel to a list inside a component's shadow root, to its end", async () => {
        // A component scrolls its slotted rows in a box inside its shadow root. A row's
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
            expect(wheel(q("[data-test-slotted]"), 120)).toBe(true);
        } finally {
            wrapper.unmount();
        }
    });"""),
]
for a, b in pairs:
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
open(p, "w").write(s)
print("edited", p)
