# fix113.py <tree>: round 3's 113 cure (the round-2 critic's S1) over 113's useElementMorph.ts. The
# record of a plate at rest lasts while the plate shows: a ResizeObserver on it drops the record when
# its box goes to nothing (a host's `v-show` or `display: none` without a conceal), so the next reveal
# blooms from its trigger at once instead of leaving from a rest the reader no longer sees.
import sys
T = sys.argv[1]
p = f"{T}/src/composables/motion/morph/useElementMorph.ts"
s = open(p).read()

def one(old, new):
    global s
    assert s.count(old) == 1, old[:70]
    s = s.replace(old, new)

one("""       and blooms from the trigger once it has gone. A reveal from the same trigger while the
       plate is still arriving carries on from the frame on screen. */
    const reveals = opacityOn && options.source !== "self" && options.destination === "self";
    let episodeSource: Element | null = null;
    let shownEl: HTMLElement | null = null;
    let stopLeave: (() => void) | null = null;
""", """       and blooms from the trigger once it has gone. A reveal from the same trigger while the
       plate is still arriving carries on from the frame on screen. The plate at rest counts
       as on screen while it shows: a host that hides it without a conceal (`v-show`,
       `display: none`) takes it off, and its next reveal blooms from the trigger at once. */
    const reveals = opacityOn && options.source !== "self" && options.destination === "self";
    let episodeSource: Element | null = null;
    let shownEl: HTMLElement | null = null;
    let shownObserver: ResizeObserver | null = null;
    let stopLeave: (() => void) | null = null;

    function keepShown(el: HTMLElement | null): void {
        shownObserver?.disconnect();
        shownObserver = null;
        shownEl = el;
        if (!el || typeof ResizeObserver !== "function") return;
        shownObserver = new ResizeObserver(([entry]) => {
            const box = entry?.contentRect;
            if (box && box.width === 0 && box.height === 0) keepShown(null);
        });
        shownObserver.observe(el);
    }
""")
# every other write of the record goes through keepShown
n_null = s.count("shownEl = null;")
s = s.replace("        shownEl = null;\n", "        keepShown(null);\n")
assert s.count("shownEl = null;") == 0, s.count("shownEl = null;")
one("""        if (reveals && terminal && terminal.opacity > 0) shownEl = el;""",
    """        if (reveals && terminal && terminal.opacity > 0) keepShown(el);""")
open(p, "w").write(s)
print(f"113 fixed ({n_null} clears routed through keepShown)")
