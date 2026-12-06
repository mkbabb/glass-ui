# fix192.py <tree>: round 3's 192 cure (the critic's B1) over 192's SelectContent.vue. The seat is
# read once as the list opens and held while it is open: the seated card's foot is the trigger's top
# less 8 at the open, not the trigger read again on every floating-ui update, so a page that scrolls
# under an open list moves the trigger and not the card. Each replacement must match once.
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
 * lower half has the sheet stand 8 px above it as a card, 16 px in from each side, a
 * dock's trigger at the foot included. Either way a long list scrolls inside the room
 * that is left. Only the part of the trigger on screen counts: a list opened while its
 * trigger is scrolled away rises from the foot as the plain sheet, and the sheet never
 * leaves the screen. */
const SHEET_GAP = 8;
const EDGE = 16;
const seat = shallowRef<{ seated: boolean; padTop: number } | null>(null);
""", """/* THE SHEET OPENS CLEAR OF ITS TRIGGER. Its seat is read once as it opens and held while
 * it is open and through its exit, as the form is: a trigger in the upper half of the
 * screen keeps the sheet below it (the sheet rises from the foot and stops 8 px short of
 * the trigger), and a trigger in the lower half has the sheet stand 8 px above it as a
 * card, 16 px in from each side, a dock's trigger at the foot included. Either way a long
 * list scrolls inside the room that is left. Only the part of the trigger on screen
 * counts: a list opened while its trigger is scrolled away rises from the foot as the
 * plain sheet, and the sheet never leaves the screen. The seat is a place on the screen,
 * as the foot is for the plain sheet: a page that scrolls under an open list moves the
 * trigger, never the sheet. */
const SHEET_GAP = 8;
const EDGE = 16;
const seat = shallowRef<{ seated: boolean; padTop: number; foot: number } | null>(null);
"""),
("""            padTop: shown && !seated ? Math.max(EDGE, trigger.bottom + SHEET_GAP) : EDGE,
        };
""", """            padTop: shown && !seated ? Math.max(EDGE, trigger.bottom + SHEET_GAP) : EDGE,
            foot: seated ? Math.max(EDGE, trigger.top - SHEET_GAP) : height,
        };
"""),
("""const viewportFoot = {
    getBoundingClientRect: () => {
        const width = document.documentElement.clientWidth;
        const height = window.innerHeight;
        const trigger = seat.value?.seated ? restingTrigger()?.getBoundingClientRect() : null;
        if (!trigger) return new DOMRect(0, height, width, 0);
        const top = Math.min(Math.max(trigger.top - SHEET_GAP, EDGE), height);
        return new DOMRect(EDGE, top, width - 2 * EDGE, 0);
    },
};""", """const viewportFoot = {
    getBoundingClientRect: () => {
        const width = document.documentElement.clientWidth;
        const height = window.innerHeight;
        if (!seat.value?.seated) return new DOMRect(0, height, width, 0);
        return new DOMRect(EDGE, Math.min(seat.value.foot, height), width - 2 * EDGE, 0);
    },
};"""),
])
print("192 fixed")
