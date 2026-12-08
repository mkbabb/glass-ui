import sys
T = sys.argv[1]
def edit(rel, pairs):
    p = f"{T}/{rel}"; s = open(p).read()
    for a, b in pairs:
        assert s.count(a) == 1, (rel, a[:60])
        s = s.replace(a, b, 1)
    open(p, "w").write(s)
edit("src/components/sheet/styles.css", [
('''     * `[data-slot="dialog-close"]` rule in `dialog/styles.css`); a sheet seats it on its
     * inner corner nearest the top and the start. A bottom sheet keeps the plate's
     * top-start corner; a top sheet's inner corners are below it; a side sheet's inner
     * corners are on its inner edge, and the top one touches the screen's edge, so the
     * chip comes down until its disc is whole. A detented sheet clips its paint
     * (`contain: paint`, above), so its chip sits inside, centred on the grip's row. */
    :where([data-slot="sheet-content"][data-side="top"]) > [data-slot="dialog-close"] {
        inset-block-start: auto;
        inset-block-end: var(--_close-seat);
    }''',
'''     * `[data-slot="dialog-close"]` rule in `dialog/styles.css`); a sheet seats it on its
     * inner corner nearest the top and the start. A bottom sheet's inner corners are on
     * its top edge and a top sheet's on its bottom edge; a side sheet's are on its inner
     * edge. Each sheet spans the screen one way, so that corner touches the screen's edge,
     * and the chip comes in along the edge until its disc is whole. A detented sheet clips
     * its paint (`contain: paint`, above), so its chip sits inside, centred on the grip's
     * row. */
    :where([data-slot="sheet-content"][data-side="bottom"]) > [data-slot="dialog-close"] {
        inset-inline-start: 0;
    }
    :where([data-slot="sheet-content"][data-side="top"]) > [data-slot="dialog-close"] {
        inset-block-start: auto;
        inset-block-end: var(--_close-seat);
        inset-inline-start: 0;
    }'''),
])
edit("tests/components/sheet/sheet-reach.test.ts", [
('''        // Each side's seat: a top sheet's chip below, a side sheet's on its inner edge, and
        // a detented sheet's inside (its plate clips its paint).''',
'''        // Each side's seat: a bottom sheet's chip on its top edge and a top sheet's below,
        // each brought in from the screen's edge; a side sheet's on its inner edge, brought
        // down; a detented sheet's inside (its plate clips its paint).'''),
('''        expect(seat("top")).toMatch(/inset-block-end:\\s*var\\(--_close-seat\\)/);''',
'''        expect(seat("bottom")).toMatch(/inset-inline-start:\\s*0/);
        expect(seat("top")).toMatch(/inset-block-end:\\s*var\\(--_close-seat\\)/);
        expect(seat("top")).toMatch(/inset-inline-start:\\s*0/);'''),
])
edit("src/components/dialog/README.md", [
('''The close control is a 24 px glass disc perched on the surface's corner, about two thirds
outside it, as a notification's close sits on macOS. Its centre is on the corner curve's
apex: 0.2929 of the corner radius in from each edge (7 px on the 24 px room corner). It''',
'''The close control is a 24 px glass disc perched on the surface's corner, about half of it
outside, as a notification's close sits on macOS. Its centre is on the corner's curve:
0.2929 of the corner radius in from each edge (about 8 px from the plate's outer edge on
the 24 px room corner). It'''),
('''| bottom sheet | top-start |
| top sheet | bottom-start |''',
'''| bottom sheet | the start of its top edge, brought in from the screen's edge until the disc is whole |
| top sheet | the start of its bottom edge, the same way |'''),
])
