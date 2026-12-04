"""s1.py <tree>: round 9's change over round 6's cut, the round-7 critic's S1. A context menu or a
native drag ends the hold's presses only when the page has not cancelled it, read once the
event's dispatch is over (the critic's sketch, critic7/readings/sketch.diff). A page that cancels
either keeps the press's release (and in WebKit after a cancelled menu its click), which end the
press as any release does. Adds the critic's two unit cells (critic7/cells.py), with the comment
above them in the file's own words."""
import sys
from pathlib import Path

tree = Path(sys.argv[1])


def swap(path: Path, old: str, new: str) -> None:
    s = path.read_text()
    assert s.count(old) == 1, (path, old[:60])
    path.write_text(s.replace(old, new))


use = tree / "src/components/sheet/detents/use.ts"
swap(
    use,
    """     *  sees first. A context menu or a native drag keeps both from the page, so either
     *  ends every press of the hold. A mouse's or a pen's press on a native select is not
     *  held: its menu opens on the press and keeps the release, and the choice is made in
     *  the menu, not in the box. */""",
    """     *  sees first. A context menu or a native drag keeps both from the page, so either
     *  ends every press of the hold, unless the page cancels it: then neither opens, and
     *  the release and the click still come. A mouse's or a pen's press on a native
     *  select is not held: its menu opens on the press and keeps the release, and the
     *  choice is made in the menu, not in the box. */""",
)
swap(
    use,
    """    /** A context menu or a native drag has opened: the page sees neither the release nor
     *  the click of the press it came from, and an engine may name no pointer on it, so
     *  every press ends. */
    function endPresses() {
        pressing.clear();
        if (!resume) resume = requestAnimationFrame(runOn);
    }""",
    """    /** A context menu or a native drag has opened: the page sees neither the release nor
     *  the click of the press it came from, and an engine may name no pointer on it, so
     *  every press ends. A page that cancels the event keeps the menu or the drag from
     *  opening, and the press's release still comes, so the event is read once its
     *  dispatch is over, after the page's own handlers. */
    function endPresses(event: Event) {
        const mine = holding;
        setTimeout(() => {
            if (event.defaultPrevented || !mine || holding !== mine) return;
            pressing.clear();
            if (!resume) resume = requestAnimationFrame(runOn);
        }, 0);
    }""",
)

test = tree / "tests/components/sheet/sheet-travel.test.ts"
anchor = """            el.querySelector("[data-test-clear]")!.dispatchEvent(new DragEvent("dragstart", { bubbles: true }));
            await frame();
            expect([first.cancelled, slides().length]).toEqual([true, 2]);
            const on = slides()[1]!;
            expect(px(on.frames[on.frames.length - 1]!)).toBe(0);
        } finally {
            wrapper.unmount();
        }
    });
"""
cells = """
    // A page that cancels the drag or the menu keeps the pointer stream, so the press's
    // release and its click still come to the page, and the hold waits for them.
    for (const [kind, make] of [
        ["native drag", () => new DragEvent("dragstart", { bubbles: true, cancelable: true })],
        ["context menu", () => new MouseEvent("contextmenu", { bubbles: true, cancelable: true })],
    ] as const) {
        it(`keeps the hold under a ${kind} the page cancels, until the press's release`, async () => {
            const { wrapper, el, first, down, up, frame } = await heldOpen();
            const cancel = (e: Event) => e.preventDefault();
            document.addEventListener(make().type, cancel);
            try {
                down("[data-test-clear]", 5);
                expect(first.paused).toBe(true);
                el.querySelector("[data-test-clear]")!.dispatchEvent(make());
                await frame();
                expect([first.paused, first.cancelled, slides().length]).toEqual([true, false, 1]);
                up(5);
                await frame();
                expect([first.cancelled, slides().length]).toEqual([true, 2]);
            } finally {
                document.removeEventListener(make().type, cancel);
                wrapper.unmount();
            }
        });
    }
"""
swap(test, anchor, anchor + cells)
print("s1: use.ts and sheet-travel.test.ts changed")
