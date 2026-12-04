"""edit.py <tree> <row>: round 3's in-row edits, each an exact replacement that must match
once (rows.sh calls it after applying the row's patch)."""
import sys

tree, row = sys.argv[1], sys.argv[2]


def sub(rel, old, new):
    path = f"{tree}/{rel}"
    text = open(path).read()
    if text.count(old) != 1:
        sys.exit(f"{row}: {rel}: expected one match, found {text.count(old)}")
    open(path, "w").write(text.replace(old, new))


if row == "149":
    sub(
        "src/components/slider/Slider.vue",
        """   more past the point it took the thumb at. The thumb closes that gap on the fast clock
   (`--duration-fast`), easing in and out, rather than in one frame. Until the gap is
   closed the root stops the finger's own moves and hands reka one each frame, at the
   finger's point less the part of the gap still open.""",
        """   more past the point it took the thumb at. The thumb closes that gap on the fast clock
   (`--duration-fast`), an even share each frame, rather than all of it in one: an even
   share is the least the thumb need move past the finger in any frame. Until the gap is
   closed the root stops the finger's own moves and hands reka one each frame, at the
   finger's point less the part of the gap still open.""",
    )
    sub(
        "src/components/slider/Slider.vue",
        "    /** How much of the gap is closed, from 0 to 1, before the easing. */",
        "    /** How much of the gap is closed, from 0 to 1. */",
    )
    sub(
        "src/components/slider/Slider.vue",
        "    const open = 1 - g.k * g.k * (3 - 2 * g.k);",
        "    const open = 1 - g.k;",
    )
elif row == "150":
    sub(
        "src/components/slider/styles.css",
        " * The scrubber's geometry, its affordance, the weight-train and the loupe. The SFC\n"
        " * ships no <style> block: one file authors every slider pixel.",
        " * The scrubber's geometry, its affordance and the loupe. The SFC ships no <style>\n"
        " * block: one file authors every slider pixel.",
    )
elif row == "219":
    sub(
        "src/components/slider/styles.css",
        """   HOVER ONLY, and that is a ruling: the HELD leg's density belongs to the grasp
   register, which sheds the fill's ink to 0.6× while the hand is on it. Two density
   authorities on one channel would multiply (100% × 0.6 = 60%) and the grab would
   read LIGHTER than rest. Touch has no approach, and needs none — the grasp optic is
   its answer. */""",
        """   HOVER ONLY. A mouse that holds the slider is over it, so its held fill keeps this
   strength. A touch has no approach, and its held fill stays at the rest strength. */""",
    )
