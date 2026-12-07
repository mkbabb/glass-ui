"""edit-row04.py <GlassDock.vue> <GlassDock.press-focus.test.ts>: round 4's change to
row 04 (the round-3 critic's S1 and S2).

S1: an element counts as editable text only when it is (`isContentEditable`), so an
`inherit` or an unknown contenteditable value outside an editing host is no control and
a press on it climbs to the pane, as a `false` span does. A `false` island inside a host
still finds the host. S2: only the primary button's press is held, so a middle press
keeps its default (autoscroll on Windows and Linux).
"""
import sys

vue, test = sys.argv[1], sys.argv[2]
s = open(vue).read()


def sub(src, old, new, count=1):
    n = src.count(old)
    assert n == count, (n, count, old[:80])
    return src.replace(old, new)


s = sub(
    s,
    """/* A PRESS BETWEEN SEATS KEEPS FOCUS WHERE IT WAS. The run's pane and a layer's active
   face carry `tabindex="-1"` so the dock can hand them focus (above, and a face swap),
   and a press whose nearest focusable ancestor is one of them would focus it, so a key
   pressed after drew a ring around the whole run or face. Neither is a control, so the
   press moves no focus; a press on a control focuses it as before. Every editing host
   counts as a control, whatever its `contenteditable` value short of "false", so a
   press on editable text in the run still puts the caret there. */
const PRESS_FOCUS = `${FOCUSABLE_SELECTOR}, [tabindex], [contenteditable]:not([contenteditable="false" i]), iframe, audio[controls], video[controls]`;
function onRootMousedown(event: MouseEvent): void {
    const hit = event.composedPath()[0];
    if (!(hit instanceof Element)) return;
    if (hit.closest(PRESS_FOCUS)?.matches(".dock-layer--full, .dock-face")) {
        event.preventDefault();
    }
}
""",
    """/* A PRESS BETWEEN SEATS KEEPS FOCUS WHERE IT WAS. The run's pane and a layer's active
   face carry `tabindex="-1"` so the dock can hand them focus (above, and a face swap),
   and a press whose nearest focusable ancestor is one of them would focus it, so a key
   pressed after drew a ring around the whole run or face. Neither is a control, so the
   press moves no focus; a press on a control focuses it as before. Editable text counts
   as a control (an element the engine edits, whatever its `contenteditable` value says),
   so a press on it still puts the caret there. Only the main button's press is held: a
   middle press keeps its default, which starts autoscroll on some systems. */
const PRESS_FOCUS = `${FOCUSABLE_SELECTOR}, [tabindex], iframe, audio[controls], video[controls]`;
function pressFocusTarget(hit: EventTarget | undefined): Element | null {
    for (let el = hit instanceof Element ? hit : null; el; el = el.parentElement) {
        if ((el instanceof HTMLElement && el.isContentEditable) || el.matches(PRESS_FOCUS)) return el;
    }
    return null;
}
function onRootMousedown(event: MouseEvent): void {
    if (event.button !== 0) return;
    if (pressFocusTarget(event.composedPath()[0])?.matches(".dock-layer--full, .dock-face")) {
        event.preventDefault();
    }
}
""",
)
open(vue, "w").write(s)

t = open(test).read()
t = sub(
    t,
    """/** Whether a primary mouse press on the element would move focus (its default). */
function pressMovesFocus(el: Element): boolean {
    const e = new MouseEvent("mousedown", { bubbles: true, cancelable: true, composed: true, button: 0 });
    el.dispatchEvent(e);
    return !e.defaultPrevented;
}
""",
    """/** Whether a mouse press on the element keeps its default (moving focus, for the main
 *  button). */
function pressMovesFocus(el: Element, button = 0): boolean {
    const e = new MouseEvent("mousedown", { bubbles: true, cancelable: true, composed: true, button });
    el.dispatchEvent(e);
    return !e.defaultPrevented;
}
""",
)
t = sub(
    t,
    """    expect(pressMovesFocus(root.querySelector("[aria-label=Bold]")!), "a seat").toBe(true);
    w.unmount();
});

it("a press on editable text in the run focuses it, whatever its contenteditable value", async () => {""",
    """    expect(pressMovesFocus(root.querySelector("[aria-label=Bold]")!), "a seat").toBe(true);
    expect(pressMovesFocus(pane, 1), "a middle press keeps its default").toBe(true);
    w.unmount();
});

// happy-dom reads contenteditable="" as "inherit" (its getter), where the browser reads an
// editing host, so that form is read in the browser cells only.
it("a press on editable text in the run focuses it; one on text that is not editable does not", async () => {""",
)
t = sub(
    t,
    """                h("span", { contenteditable: "plaintext-only", class: "pto" }, "plain"),
                h("span", { contenteditable: "", class: "empty" }, [h("b", { class: "inner" }, "bold")]),
                h("span", { contenteditable: "true", class: "truthy" }, "true"),
                h("span", { contenteditable: "TRUE", class: "upper" }, "upper"),
                h("span", { contenteditable: "false", class: "off" }, "off"),
                h("input", { type: "text", class: "field" }),""",
    """                h("span", { contenteditable: "plaintext-only", class: "pto" }, "plain"),
                h("span", { contenteditable: "true", class: "truthy" }, [
                    h("b", { class: "inner" }, "bold"),
                    h("span", { contenteditable: "false", class: "island" }, "island"),
                    h("span", { contenteditable: "inherit", class: "within" }, "within"),
                ]),
                h("span", { contenteditable: "TRUE", class: "upper" }, "upper"),
                h("span", { contenteditable: "false", class: "off" }, "off"),
                h("span", { contenteditable: "inherit", class: "inh" }, "inherit"),
                h("span", { contenteditable: "yes", class: "nokey" }, "no keyword"),
                h("input", { type: "text", class: "field" }),""",
)
t = sub(
    t,
    """    for (const name of ["pto", "empty", "inner", "truthy", "upper", "field"]) {
        expect(pressMovesFocus(root.querySelector(`.${name}`)!), name).toBe(true);
    }
    expect(pressMovesFocus(root.querySelector(".off")!), "contenteditable=false").toBe(false);""",
    """    for (const name of ["pto", "truthy", "inner", "island", "within", "upper", "field"]) {
        expect(pressMovesFocus(root.querySelector(`.${name}`)!), name).toBe(true);
    }
    for (const name of ["off", "inh", "nokey"]) {
        expect(pressMovesFocus(root.querySelector(`.${name}`)!), name).toBe(false);
    }""",
)
open(test, "w").write(t)
print("row 04 edited")
