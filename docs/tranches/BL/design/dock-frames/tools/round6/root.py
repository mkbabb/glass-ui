"""root.py: round 6's pointers in ROOT.md. It puts a pointer into each earlier passage the round
changes; the round's section itself was written in place. Each replacement asserts that its
text is found once, so a second run stops at the first."""
import os, sys

REC = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ROOT = os.path.join(REC, "ROOT.md")


def swap(text, old, new):
    n = text.count(old)
    if n != 1:
        sys.exit(f"expected 1 of: {old[:90]!r}, found {n}")
    return text.replace(old, new)


r = open(ROOT).read()

# Pointers in the earlier sections.
r = swap(r, "Read at atlas's live line (`.u-build/lv-atlas`, da0528f).\n",
         "Read at atlas's live line (`.u-build/lv-atlas`, da0528f). (Round 6 reads the live line again at 0adfdff: "
         "`PlateDial.vue:70` now waits on an exit clock and needs nothing, and the period play's lines are `:89`, `:98` "
         "and `:142`: *Second challenge, round 6*, D1.)\n")
r = swap(r, "and at landing it should read one 30 Hz frame.",
         "and at landing it should read one 30 Hz frame (the line for the landing is in *Second challenge, round 6*, "
         "minor 1).")
r = swap(r, "`run.sh` reruns any cell on trees built as *Files* says.",
         "~~`run.sh` reruns any cell on trees built as *Files* says.~~ It did not: the slim build copied two files from "
         "a folder the reset removed. Round 6 points the build at copies this record holds and takes the round-5 "
         "critic's readings as this patch's browser witness (*Second challenge, round 6*, D3).")
r = swap(r, "Read against v11.1.1's latest landing, it holds in Chromium at 60 Hz (a 14 ms callback) and in WebKit",
         "Read against v11.1.1's latest landing, it holds ~~in Chromium at 60 Hz (a 14 ms callback) and~~ (in the "
         "round-5 critic's run that row lands 2.0 frames past: *Second challenge, round 6*, D2) in WebKit")
r = swap(r, "Over 0.4 on this patch (the step; the frame it was read in, that frame's interval and, where the reader kept "
            "it, the one before):",
         "Over 0.4 on this patch in this run (the step; the frame it was read in, that frame's interval and, where the "
         "reader kept it, the one before; the round-5 critic's run is in *Second challenge, round 6*, minor 2):")
r = swap(r, "- **An exit on a steady page at 30 Hz or faster, in a browser.** Read by the unit cases; the browser's exits "
            "run on the 80 ms lane and with one 80 ms frame on a 120 Hz page.",
         "- ~~**An exit on a steady page at 30 Hz or faster, in a browser.** Read by the unit cases; the browser's exits "
         "run on the 80 ms lane and with one 80 ms frame on a 120 Hz page.~~ The round-5 critic read it (`exitsteady`), "
         "and round 6 takes it into the witness (*Second challenge, round 6*, minor 5).")
r = swap(r, "atlas's live line da0528f and Home Assistant's hassos/master 0185da0d7.",
         "atlas's live line da0528f and Home Assistant's hassos/master 0185da0d7. (atlas's live line had moved to "
         "0adfdff at 12:09; round 6 reads it there: *Second challenge, round 6*, D1.)")
r = swap(r, "so the line for phone-scroll's notes is here, for that lane or the orchestrator to place:",
         "so the line for phone-scroll's notes is here, for that lane or the orchestrator to place (round 6 gives it "
         "with both runs' figures: *Second challenge, round 6*, *The release train*):")
r = swap(r, "- Over release/11.1.2's head: it applies alone, and before and after phone-scroll's, the same way.",
         "- Over release/11.1.2's head: it applies alone, and before and after phone-scroll's, the same way. (Round 6 "
         "reads it over the moved head, 980ecba68, with repin-leave's release variant as well: *Second challenge, "
         "round 6*, *The stack*.)")

r = swap(r, "(`PlateDock.vue:343`, `ChartFrame.css:441-473`): hold it until glass's morph has landed.",
         "(`PlateDock.vue:343`, `ChartFrame.css:441-473`): hold it until glass's morph has landed (atlas has since "
         "done this: *Second challenge, round 6*, D1).")

open(ROOT, "w").write(r)
print("ROOT.md: round 6 pointers placed")
