# wheel-path.py <tree>: the wheel row's walk follows the event's composed path, so a scroller
# inside a component's open shadow root takes its wheel; and the unit cell for it. Edits
# src/components/sheet/SheetContent.vue and tests/components/sheet/sheet-wheel.test.ts in <tree>.
import sys
tree = sys.argv[1]

def edit(rel, pairs):
    p = f"{tree}/{rel}"
    s = open(p).read()
    for old, new in pairs:
        assert s.count(old) == 1, (rel, old[:60])
        s = s.replace(old, new)
    open(p, "w").write(s)

edit("src/components/sheet/SheetContent.vue", [
    ("""// overflows, and holds nothing outside a list. So the sheet cancels a wheel that no box
// from the one under it up to the sheet can take. A box that can take it scrolls, and a
// pinch (a wheel with ctrl) is the browser's.""",
     """// overflows, and holds nothing outside a list. So the sheet cancels a wheel that no box
// from the one under it up to the sheet can take, walking the event's composed path, so a
// scroller inside a component's open shadow root counts. A box that can take it scrolls,
// and a pinch (a wheel with ctrl) is the browser's."""),
    ("""function keepWheel(event: WheelEvent) {
    const sheet = event.currentTarget as Element;
    if (event.ctrlKey) return;
    for (let el = event.target as Element | null; el; el = el.parentElement) {
        if (scrollsBy(el, event.deltaX, event.deltaY)) return;
        if (el === sheet) break;
    }
    event.preventDefault();
}""",
     """function keepWheel(event: WheelEvent) {
    if (event.ctrlKey) return;
    const sheet = event.currentTarget;
    for (const el of event.composedPath()) {
        if (!(el instanceof Element)) continue;
        if (scrollsBy(el, event.deltaX, event.deltaY)) return;
        if (el === sheet) break;
    }
    event.preventDefault();
}"""),
])

edit("tests/components/sheet/sheet-wheel.test.ts", [
    ("""// scrolls, to its end; a pinch is the browser's; the page's own wheel is its own.""",
     """// scrolls, to its end, inside a component's open shadow root too; a pinch is the
// browser's; the page's own wheel is its own."""),
    ("""                        <DialogFooter data-test-foot>Foot</DialogFooter>""",
     """                        <div data-test-host></div>
                        <DialogFooter data-test-foot>Foot</DialogFooter>"""),
    ("""    const event = new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY });""",
     """    const event = new WheelEvent("wheel", { bubbles: true, cancelable: true, composed: true, deltaY });"""),
    ("""    it("leaves a pinch to the browser and the page's wheel to the page", async () => {""",
     """    it("leaves a wheel to a list inside a component's shadow root, to its end", async () => {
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
    });

    it("leaves a pinch to the browser and the page's wheel to the page", async () => {"""),
])
print("edited", tree)
