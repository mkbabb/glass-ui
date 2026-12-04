"""cells.py <test file>: inserts the round-7 critic's two cells after round 6's native-drag cell
in sheet-travel.test.ts: a native drag or a context menu the page cancels keeps the press's
release, so it does not end the hold; the release does."""
import sys
from pathlib import Path
p = Path(sys.argv[1])
s = p.read_text()
anchor = '''            el.querySelector("[data-test-clear]")!.dispatchEvent(new DragEvent("dragstart", { bubbles: true }));
            await frame();
            expect([first.cancelled, slides().length]).toEqual([true, 2]);
            const on = slides()[1]!;
            expect(px(on.frames[on.frames.length - 1]!)).toBe(0);
        } finally {
            wrapper.unmount();
        }
    });
'''
assert s.count(anchor) == 1
cells = '''
    // The round-7 critic's: a page that cancels the drag (or the menu) keeps the pointer
    // stream, so the press's release and its click still come to the page.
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
'''
s = s.replace(anchor, anchor + cells)
p.write_text(s)
