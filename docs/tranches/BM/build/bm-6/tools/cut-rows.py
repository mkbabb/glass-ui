#!/usr/bin/env python3
"""Cuts the cure in the lane's tree into one patch per row, in stack order, and the combined
cure.patch. Each row's patch is the diff from the state before it (v11.3.0 and the rows ahead
of it) to the state after it. reveal.css carries two rows; its middle state is the final file
with the seed's hunks put back. Usage: cut-rows.py (from anywhere)."""
import pathlib, subprocess, sys

L = pathlib.Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-6")
T = L / "trees/base"
STAGE = L / "work/stage"

def base(path):
    r = subprocess.run(["git", "-C", str(T), "show", f"HEAD:{path}"], capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else None

def final(path):
    p = T / path
    return p.read_text() if p.exists() else None

H = "tests/components/presentations/"
REVEAL = "src/styles/glass/reveal.css"
DC = "src/components/dialog/DialogContent.vue"

def reveal_without_seed(text):
    seed_new = '''        /* The strip the grow starts from: at least one row's height, so a menu never grows
           from nothing. The anchor's height is not known on the first frame (the popper
           measures it after the mount), and a menu opened at a point (a context menu) has
           an anchor with no height. */
        --menu-grow-from: max(var(--reka-popper-anchor-height, 0px), var(--touch-target, 2.75rem));
'''
    assert text.count(seed_new) == 1
    text = text.replace(seed_new, "")
    assert text.count("calc(100% - var(--menu-grow-from))") == 2
    return text.replace("calc(100% - var(--menu-grow-from))", "calc(100% - var(--reka-popper-anchor-height, 0px))")

ROWS = [
    ("00-harness", [H + "harness.ts", H + "presentations.fixture.ts", H + "presentations.fixture.css"]),
    ("01-exits-fade-in-place", [REVEAL, H + "exits.browser.test.ts"]),
    ("02-menu-grow-seed", [REVEAL, H + "grow-seed.browser.test.ts"]),
    ("03-dialog-leaves-in-place", [DC, "src/components/dialog/Dialog.vue", "src/components/dialog/origin.ts",
                                   "src/components/_shared/overlay/origin.ts", H + "dialog-leave.browser.test.ts"]),
    ("04-one-blur-under-a-dialog", [DC, "src/components/dialog/ModalOverlay.vue",
                                    "src/components/dialog/styles.css", H + "veil.browser.test.ts"]),
    ("05-chrome-in-panel", ["src/components/expandable-container/ExpandableContainer.vue",
                            "src/components/expandable-container/README.md",
                            "src/components/expandable-container/styles.css", H + "chrome-in-panel.browser.test.ts"]),
    ("06-presence-witness", [H + "presence.browser.test.ts"]),
]

def between(text, start, end):
    """The span of `text` from `start` up to (not including) `end`; each must occur once."""
    assert text.count(start) == 1 and text.count(end) == 1, (start, end)
    i = text.index(start)
    return text[i:text.index(end, i)]

def dialog_content_row03(final):
    """DialogContent carries rows 03 (the frame that fades where it stands) and 04 (the
    resting box for every plate, handed to the veil; the origin mark; the motion count).
    Row 03's state is the final file with row 04's pieces put back as v11.3.0 has them."""
    b = base(DC)
    t = final
    swaps = [
        ("""//
// THE RESTING BOX is read for every plate, origin or not: the focus veil under a modal
// plate centres and sizes its frost on it, so the one blur covers the whole plate wherever
// it is seated (the command palette hangs from a fixed top).
""", ""),
        (between(t, "/** The plate's own box", "const contentAnchorEl"),
         between(b, "/** The plate's own box", "const contentAnchorEl")),
        ("        rest.value = el ? restRect(el) : null;\n",
         "        rest.value = from.value && el ? restRect(el) : null;\n"),
        ("        if (!open || rest.value) return;\n",
         "        if (!open || !from.value || rest.value) return;\n"),
        (between(t, "// The resting box follows the plate's size", "// THE REBUFF."),
         between(b, "// Content that arrives after the open", "// THE REBUFF.")),
        (between(t, "        <!-- `veil` is passed HERE", "            :weight="),
         between(b, "        <!-- `veil` is passed HERE", "            :weight=")),
        ("""            :data-origin="from ? '' : undefined"
            :data-motion-count="motionCount"
""", ""),
        (between(t, "// What a live open and a live leave run", "// Geometry is authored ONCE"), ""),
    ]
    for old, new in swaps:
        assert t.count(old) == 1, old[:60]
        t = t.replace(old, new)
    return t

state = {}
def before(path):
    return state.get(path, base(path))

def after(row, path):
    f = final(path)
    if path == REVEAL and row == "01-exits-fade-in-place":
        return reveal_without_seed(f)
    if path == DC and row == "03-dialog-leaves-in-place":
        return dialog_content_row03(f)
    return f

def udiff(path, a, b):
    sa, sb = STAGE / "a" / path, STAGE / "b" / path
    for p, t in ((sa, a), (sb, b)):
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(t if t is not None else "")
    args = ["git", "diff", "--no-index", "--no-prefix", "--full-index"]
    r = subprocess.run(args + [f"a/{path}", f"b/{path}"], cwd=STAGE, capture_output=True, text=True)
    out = r.stdout
    if a is None:
        out = out.replace(f"--- a/{path}", "--- /dev/null").replace(f"diff --git a/{path} b/{path}\n", f"diff --git a/{path} b/{path}\nnew file mode 100644\n", 1)
    return out

(L / "rows").mkdir(exist_ok=True)
combined = []
for row, paths in ROWS:
    parts = []
    for path in paths:
        a, b = before(path), after(row, path)
        if a == b:
            continue
        parts.append(udiff(path, a, b))
        state[path] = b
    text = "".join(parts)
    (L / "rows" / f"{row}.patch").write_text(text)
    print(row, len(text.splitlines()), "lines")
# The combined patch: v11.3.0 to the final tree, over every file any row touches.
paths = sorted({p for _, ps in ROWS for p in ps})
(L / "cure.patch").write_text("".join(udiff(p, base(p), final(p)) for p in paths if base(p) != final(p)))
print("cure.patch", len((L / "cure.patch").read_text().splitlines()), "lines")
