"""Rows 68 and 203: python3 edit-r68-r203.py <tree> <row>, row is 68 or 203."""
import sys

T, ROW = sys.argv[1], sys.argv[2]


def sub(path, old, new, count=1):
    p = f"{T}/{path}"
    s = open(p).read()
    if s.count(old) != count:
        raise SystemExit(f"{path}: expected {count} of {old[:70]!r}, found {s.count(old)}")
    open(p, "w").write(s.replace(old, new))


if ROW == "68":
    # The anchored corners: a plate rung rounds all four (`border-radius: var(--radius-ctx)`,
    # a class), which outranks the sheet's `:where()` corners; these outrank the class.
    sub("src/components/sheet/styles.css",
        """    :where([data-slot="sheet-content"][data-side="right"]) {
        border-start-start-radius: var(--radius-3xl);
        border-end-start-radius: var(--radius-3xl);
    }
}""",
        """    :where([data-slot="sheet-content"][data-side="right"]) {
        border-start-start-radius: var(--radius-3xl);
        border-end-start-radius: var(--radius-3xl);
    }

    /* The anchored edge is flush with the viewport, so its two corners are square. A plate
     * rung rounds all four corners with a class, so these rules carry the attribute pair's
     * weight rather than `:where()`'s. */
    [data-slot="sheet-content"][data-side="top"] {
        border-start-start-radius: 0;
        border-start-end-radius: 0;
    }
    [data-slot="sheet-content"][data-side="bottom"] {
        border-end-start-radius: 0;
        border-end-end-radius: 0;
        /* The home bar: the last row clears the bottom safe-area inset (0 where there is none). */
        padding-block-end: calc(var(--space-family) + env(safe-area-inset-bottom, 0px));
    }
    [data-slot="sheet-content"][data-side="left"] {
        border-start-start-radius: 0;
        border-end-start-radius: 0;
    }
    [data-slot="sheet-content"][data-side="right"] {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }
}""")
elif ROW == "203":
    sub("src/components/sheet/detents/use.ts",
        'import { computed, onScopeDispose, ref, watch, type Ref } from "vue";\n',
        'import { computed, nextTick, onScopeDispose, ref, watch, type Ref } from "vue";\n')
    sub("src/components/sheet/detents/use.ts",
        """        if (target === 0) {
            requestClose();
            leave();
            return;
        }""",
        """        if (target === 0) {
            // The host answers the close: kept, the open edge runs the leave; refused, the
            // sheet springs back from where the finger left it to the rung it left.
            requestClose();
            if (open.value)
                void nextTick(() => {
                    if (open.value && !dragging.value) settle(seatedRung(), "rung");
                });
            return;
        }""")
print("ok")
