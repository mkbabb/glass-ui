#!/usr/bin/env python3
"""Puts one fault the round-2 critic named back into the lane's tree, or takes it out again.
Usage: plant.py veil-order|column-all on|off. `on` keeps a copy of the file in work/plant-r3/
and writes the fault; `off` restores the copy and checks it."""
import pathlib, shutil, sys

L = pathlib.Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-6")
T = L / "trees/base"
KEEP = L / "work/plant-r3"
FILES = {"veil-order": "src/components/dialog/ModalOverlay.vue",
         "column-all": "src/components/expandable-container/styles.css"}
VEIL = """    <span
        v-if="root.modal.value && props.veil && (props.forceMount || root.open.value)"
        class="glass-focus-veil"
        data-engaged
        aria-hidden="true"
        :style="veilStyle"
    />
"""

def fault(name, s):
    if name == "veil-order":
        # Round 2's form: the veil ahead of the scrim, on its own rung under it at layer 0.
        assert s.count(VEIL) == 1
        s = s.replace(VEIL, "")
        s = s.replace("<template>\n", "<template>\n" + VEIL, 1)
        old = "    zIndex: scrimZ(props.layer),\n"
        assert s.count(old) == 1
        return s.replace(old, "    ...(props.layer === 0 ? {} : { zIndex: scrimZ(props.layer) }),\n")
    old = '\n        > [data-part="panel"]:has(> .expandable-container__chrome > :not([data-part="trigger"])) {'
    assert s.count(old) == 1
    return s.replace(old, ' > [data-part="panel"] {')

name, mode = sys.argv[1], sys.argv[2]
src, keep = T / FILES[name], KEEP / pathlib.Path(FILES[name]).name
if mode == "on":
    KEEP.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src, keep)
    src.write_text(fault(name, src.read_text()))
    print("planted", name)
else:
    shutil.copyfile(keep, src)
    assert src.read_text() == keep.read_text()
    keep.unlink()
    print("restored", name)
