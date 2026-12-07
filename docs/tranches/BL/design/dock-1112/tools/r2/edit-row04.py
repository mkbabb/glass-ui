# edit-row04.py <tree>: round 2's row 04. Takes round 1's ring rule and its census line
# back to the stack's, and cures at the press: a pointer press whose nearest focusable
# ancestor is the run's pane or a layer's face keeps focus where it was.
import subprocess, sys
t = sys.argv[1]
for f in ["src/components/dock/styles/layers.css", "tests/components/custom/dock/g-dock-lattice.test.ts"]:
    open(f"{t}/{f}", "w").write(subprocess.run(["git", "-C", t, "show", f"stack2:{f}"], capture_output=True, text=True, check=True).stdout)

p = f"{t}/src/components/dock/GlassDock.vue"
s = open(p).read()
anchor = """async function focusFirstSeat(): Promise<void> {
    await nextTick();
    (
        fullEl.value?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ?? fullEl.value
    )?.focus({
        preventScroll: true,
    });
}
"""
assert anchor in s
s = s.replace(anchor, anchor + """
/* A PRESS BETWEEN SEATS KEEPS FOCUS WHERE IT WAS. The run's pane and a layer's active
   face carry `tabindex="-1"` so the dock can hand them focus (above, and a face swap),
   and a press whose nearest focusable ancestor is one of them would focus it, so a key
   pressed after drew a ring around the whole run or face. Neither is a control, so the
   press moves no focus; a press on a control focuses it as before. */
const PRESS_FOCUS = `${FOCUSABLE_SELECTOR}, [tabindex], iframe, audio[controls], video[controls]`;
function onRootMousedown(event: MouseEvent): void {
    const hit = event.composedPath()[0];
    if (!(hit instanceof Element)) return;
    if (hit.closest(PRESS_FOCUS)?.matches(".dock-layer--full, .dock-face")) {
        event.preventDefault();
    }
}
""", 1)
a2 = """        @pointerdown.capture="onPointerDownCapture"
"""
assert s.count(a2) == 1
s = s.replace(a2, a2.replace("@pointerdown.capture", "@mousedown=\"onRootMousedown\"\n        @pointerdown.capture"), 1)
open(p, "w").write(s)
