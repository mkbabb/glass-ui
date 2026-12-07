# edit-row08.py <tree>: round 2's two should-fix notes on row 08. The blur reads the
# focused element through open shadow roots (deepActive), so a frame inside a shadow root
# folds the dock; and a press dock, which has no leave to fold on, reads the blur after a
# mouse press too.
import sys
t = sys.argv[1]
p = f"{t}/src/components/dock/composables/useDockState.ts"
s = open(p).read()
old_c = """       one. A mouse dock folds on its leave, so the blur is read only after a touch (or,
       before any press, on a coarse main pointer), and a blur that leaves focus where it
       was (switching apps) folds nothing. */
    function onWindowBlur() {
        if (!lastPressTouch) return;
        setTimeout(() => {
            const at = document.activeElement;"""
new_c = """       one. A hover dock folds on the mouse's leave, so there the blur is read only after a
       touch (or, before any press, on a coarse main pointer); a press dock has no leave
       and reads it after a mouse press too. A frame inside a shadow root is read through
       it. A blur that leaves focus where it was (switching apps) folds nothing. */
    function onWindowBlur() {
        if (!lastPressTouch && !pressOnly()) return;
        setTimeout(() => {
            const at = deepActive();"""
assert old_c in s, "comment/gate"
s = s.replace(old_c, new_c)
open(p, "w").write(s)

p = f"{t}/tests/components/custom/dock/GlassDock.frame-tap.test.ts"
s = open(p).read()
s = s.replace("""// the press, so this document never sees it; the window's blur does, with the frame as
// the page's active element. After a mouse press, and on a blur that leaves focus where
// it was, nothing folds.""", """// the press, so this document never sees it; the window's blur does, with the frame as
// the page's active element (through a shadow root, when the frame is in one). After a
// mouse press on a hover dock, and on a blur that leaves focus where it was, nothing
// folds; a press dock, which has no leave, folds after a mouse press too.""")
s = s.replace("""function mount(inside = false) {
    const container = document.createElement("div");
    document.body.append(container);
    const page = document.createElement("iframe");
    page.setAttribute("title", "map");
    document.body.append(page);
    const Host = defineComponent(() => () =>
        h(GlassDock, { collapse: "open" }, {""", """function mount(inside = false, props: Record<string, unknown> = { collapse: "open" }) {
    const container = document.createElement("div");
    document.body.append(container);
    const page = document.createElement("iframe");
    page.setAttribute("title", "map");
    document.body.append(page);
    const Host = defineComponent(() => () =>
        h(GlassDock, props, {""")
s = s.rstrip()
assert s.endswith("});")
s = s[:-3] + """
    it("folds an open dock when the frame sits inside a shadow root", async () => {
        const { dock, seat } = mount();
        const host = document.createElement("div");
        document.body.append(host);
        const inner = document.createElement("iframe");
        inner.setAttribute("title", "inner");
        host.attachShadow({ mode: "open" }).append(inner);
        await frame();
        press(seat, "touch");
        tapInto(inner);
        await frame();
        expect(document.activeElement, "the page sees the host").toBe(host);
        expect(dock.classList.contains("collapsed"), "the frame is outside the dock").toBe(true);
    });

    it("folds a press dock after a mouse press", async () => {
        const { dock, seat, page } = mount(false, { expandOn: "press", collapsedLabel: "Dock" });
        dock.querySelector<HTMLElement>(".dock-layer--summary")!.click();
        await frame();
        expect(dock.classList.contains("expanded")).toBe(true);
        press(seat, "mouse");
        tapInto(page);
        await frame();
        expect(dock.classList.contains("collapsed"), "a press dock has no leave to fold on").toBe(true);
    });
});
"""
open(p, "w").write(s)
