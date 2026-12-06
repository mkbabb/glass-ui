# resolve108.py <tree>: 108 over round 2's 192, resolving the two conflict hunks.
import sys
T = sys.argv[1]
def sub(path, pairs):
    p = f"{T}/{path}"
    s = open(p).read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:70])
        s = s.replace(old, new)
    assert "<<<<<<<" not in s and ">>>>>>>" not in s, path
    open(p, "w").write(s)
sub("src/components/select/SelectContent.vue", [
("""<<<<<<< HEAD
const EDGE = 16;
const seat = shallowRef<{ seated: boolean; padTop: number } | null>(null);
=======
const seat = shallowRef<{ seated: boolean; padTop: number; name: string } | null>(null);
>>>>>>> 4c51154 (108: a Select's phone sheet names the field it sets)
""", """const EDGE = 16;
const seat = shallowRef<{ seated: boolean; padTop: number; name: string } | null>(null);
"""),
("""<<<<<<< HEAD
            padTop: shown && !seated ? Math.max(EDGE, trigger.bottom + SHEET_GAP) : EDGE,
=======
            padTop: trigger && !seated ? trigger.bottom + SHEET_GAP : 16,
            name: fieldName(selectRoot?.triggerElement.value),
>>>>>>> 4c51154 (108: a Select's phone sheet names the field it sets)
""", """            padTop: shown && !seated ? Math.max(EDGE, trigger.bottom + SHEET_GAP) : EDGE,
            name: fieldName(selectRoot?.triggerElement.value),
"""),
])
sub("src/styles/glass/overlay-plate.css", [
("""<<<<<<< HEAD
    [data-slot="select-content"][data-form="sheet"][data-seated] {
        inline-size: var(--reka-popper-anchor-width);
=======
    /* The sheet's line naming its field sits over the rows' text. */
    [data-slot="select-name"] {
        padding-block: 0.5rem 0.125rem;
        padding-inline: calc(var(--overlay-viewport-inset) + 1.75rem)
            calc(var(--overlay-viewport-inset) + 0.5rem);
>>>>>>> 4c51154 (108: a Select's phone sheet names the field it sets)
    }
""", """    [data-slot="select-content"][data-form="sheet"][data-seated] {
        inline-size: var(--reka-popper-anchor-width);
    }
    /* The sheet's line naming its field sits over the rows' text. */
    [data-slot="select-name"] {
        padding-block: 0.5rem 0.125rem;
        padding-inline: calc(var(--overlay-viewport-inset) + 1.75rem)
            calc(var(--overlay-viewport-inset) + 0.5rem);
    }
"""),
])
print("108 resolved")
