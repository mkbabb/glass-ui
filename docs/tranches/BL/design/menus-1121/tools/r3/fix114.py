# fix114.py <tree>: round 3's 114 cure (the round-2 critic's nit): the window's release matches the
# press's own pointer, so a second finger lifting does not end the first finger's press.
import sys
T = sys.argv[1]
p = f"{T}/src/composables/motion/spring/useLiquidPress.ts"
s = open(p).read()
def one(old, new):
    global s
    assert s.count(old) == 1, old[:70]
    s = s.replace(old, new)
one("""       anywhere, and a pointerleave whose point is still inside the control's box keeps it.
       A pointer that slides off the control lets it go at once. */""",
"""       anywhere, and a pointerleave whose point is still inside the control's box keeps it.
       A pointer that slides off the control lets it go at once. Only the pressing pointer's
       own release counts: a second finger lifting leaves the first finger's press down. */""")
one("""    const releaseOnUp = (): void => {
        if (!pressed || stopUp) return;
        const end = (): void => release();""",
"""    const releaseOnUp = (event?: PointerEvent): void => {
        if (!pressed || stopUp) return;
        const id = event?.pointerId;
        const end = (up: PointerEvent): void => {
            if (id === undefined || up.pointerId === id) release();
        };""")
one("""            activate();
            releaseOnUp();
        },
        onPointerup: release,""",
"""            activate();
            releaseOnUp(event);
        },
        onPointerup: release,""")
one("""            if ((event.buttons & 1) === 0) return;
            activate();
            releaseOnUp();""",
"""            if ((event.buttons & 1) === 0) return;
            activate();
            releaseOnUp(event);""")
open(p, "w").write(s)
print("114 fixed")
