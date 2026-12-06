# fix192.py <tree>: round 2's 192 cure (B2 and S3) over 192's or 108's SelectContent.vue and
# overlay-plate.css. Each replacement must match once.
import sys
T = sys.argv[1]
def sub(path, pairs):
    p = f"{T}/{path}"
    s = open(p).read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:60])
        s = s.replace(old, new)
    open(p, "w").write(s)

sub("src/components/select/SelectContent.vue", [
("""/* THE SHEET NEVER COVERS ITS TRIGGER. Read once as it opens, and kept through its exit as
 * the form is: a trigger in the upper half of the screen keeps the sheet below it (the
 * sheet rises from the foot and stops 8 px short of the trigger), and a trigger in the
 * lower half has the sheet stand 8 px above it, a dock's trigger at the foot included.
 * Either way a long list scrolls inside the room that is left. */
const SHEET_GAP = 8;
""", """/* THE SHEET NEVER COVERS ITS TRIGGER. Read once as it opens, and kept through its exit as
 * the form is: a trigger in the upper half of the screen keeps the sheet below it (the
 * sheet rises from the foot and stops 8 px short of the trigger), and a trigger in the
 * lower half has the sheet stand 8 px above it as a card, 16 px in from each side, a
 * dock's trigger at the foot included. Either way a long list scrolls inside the room
 * that is left. Only the part of the trigger on screen counts: a list opened while its
 * trigger is scrolled away rises from the foot as the plain sheet, and the sheet never
 * leaves the screen. */
const SHEET_GAP = 8;
const EDGE = 16;
"""),
("""        const trigger = restingTrigger()?.getBoundingClientRect();
        const seated = !!trigger && trigger.bottom > window.innerHeight / 2;
""", """        const trigger = restingTrigger()?.getBoundingClientRect();
        const height = window.innerHeight;
        const shown = !!trigger && trigger.bottom > 0 && trigger.top < height;
        const seated = shown && Math.min(trigger.bottom, height) > height / 2;
"""),
("""            padTop: trigger && !seated ? trigger.bottom + SHEET_GAP : 16,
""", """            padTop: shown && !seated ? Math.max(EDGE, trigger.bottom + SHEET_GAP) : EDGE,
"""),
("""const viewportFoot = {
    getBoundingClientRect: () => {
        const trigger = seat.value?.seated ? restingTrigger()?.getBoundingClientRect() : null;
        const top = trigger ? trigger.top - SHEET_GAP : window.innerHeight;
        return new DOMRect(0, top, document.documentElement.clientWidth, 0);
    },
};""", """const viewportFoot = {
    getBoundingClientRect: () => {
        const width = document.documentElement.clientWidth;
        const height = window.innerHeight;
        const trigger = seat.value?.seated ? restingTrigger()?.getBoundingClientRect() : null;
        if (!trigger) return new DOMRect(0, height, width, 0);
        const top = Math.min(Math.max(trigger.top - SHEET_GAP, EDGE), height);
        return new DOMRect(EDGE, top, width - 2 * EDGE, 0);
    },
};"""),
("""collisionPadding: { top: seat.value?.padTop ?? 16, right: 0, bottom: 0, left: 0 },""",
 """collisionPadding: { top: seat.value?.padTop ?? EDGE, right: 0, bottom: 0, left: 0 },"""),
])
sub("src/styles/glass/overlay-plate.css", [
("""       meets the screen edge. A sheet that stands above its trigger (`data-seated`,
       SelectContent.vue) keeps all four corners and its bottom edge. */""",
 """       meets the screen edge. A sheet that stands above its trigger (`data-seated`,
       SelectContent.vue) is a card: all four corners, its bottom edge, and the width
       of its reference, the screen less a 16 px gutter each side. */"""),
("""    [data-slot="select-content"][data-form="sheet"]:not([data-seated]) {
        border-end-start-radius: 0;
        border-end-end-radius: 0;
        border-block-end: 0;
    }
""", """    [data-slot="select-content"][data-form="sheet"]:not([data-seated]) {
        border-end-start-radius: 0;
        border-end-end-radius: 0;
        border-block-end: 0;
    }
    [data-slot="select-content"][data-form="sheet"][data-seated] {
        inline-size: var(--reka-popper-anchor-width);
    }
"""),
])
print("fix192 applied")
