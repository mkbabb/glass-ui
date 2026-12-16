# One-off edit for the R-7 row: a hint that takes the pointer owns the gap to its trigger,
# so a pointer crossing the gap is never on another trigger the gap leaves showing.
import sys
t = sys.argv[1]
def edit(path, old, new):
    p = f"{t}/{path}"
    s = open(p).read()
    assert old in s, (path, old[:50])
    open(p, "w").write(s.replace(old, new, 1))
edit("src/components/tooltip/TooltipContent.vue",
'''    const wrapper = plate.parentElement;
    if (wrapper && typeof MutationObserver !== "undefined") {''',
'''    const wrapper = plate.parentElement;
    // The gap a hint that takes the pointer bridges to its trigger (overlay-plate.css).
    wrapper?.style.setProperty("--hint-gap", `${props.sideOffset}px`);
    if (wrapper && typeof MutationObserver !== "undefined") {''')
edit("src/components/tooltip/TooltipContent.vue",
'''   neither. Two hints take the pointer (`data-hoverable`), as every hint did before:''',
'''   neither. Two hints take the pointer (`data-hoverable`), with the gap to their trigger:''')
edit("src/styles/glass/overlay-plate.css",
'''        pointer-events: none !important;
    }
''',
'''        pointer-events: none !important;
    }

    /* A hint that takes the pointer owns the gap to its trigger (`--hint-gap`, its
       `sideOffset`, written by TooltipContent), so a pointer crossing the gap toward it
       never lands on another trigger the gap leaves showing: in a column of rows closer
       than the gap, the next row's edge. The bridge is the popper wrapper's, which reka
       counts as the hint. */
    [data-reka-popper-content-wrapper]:has(
            > .glass-overlay-plate[data-reveal="tooltip"][data-hoverable]
        )::before {
        content: "";
        position: absolute;
        inset: 0;
    }
    [data-reka-popper-content-wrapper]:has(
            > .glass-overlay-plate[data-reveal="tooltip"][data-hoverable][data-side="top"]
        )::before {
        inset-block: 100% auto;
        block-size: var(--hint-gap, 0px);
    }
    [data-reka-popper-content-wrapper]:has(
            > .glass-overlay-plate[data-reveal="tooltip"][data-hoverable][data-side="bottom"]
        )::before {
        inset-block: auto 100%;
        block-size: var(--hint-gap, 0px);
    }
    [data-reka-popper-content-wrapper]:has(
            > .glass-overlay-plate[data-reveal="tooltip"][data-hoverable][data-side="left"]
        )::before {
        inset-inline: 100% auto;
        inline-size: var(--hint-gap, 0px);
    }
    [data-reka-popper-content-wrapper]:has(
            > .glass-overlay-plate[data-reveal="tooltip"][data-hoverable][data-side="right"]
        )::before {
        inset-inline: auto 100%;
        inline-size: var(--hint-gap, 0px);
    }
''')
print("bridged")
