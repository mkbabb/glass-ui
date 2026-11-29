"""notes.py: round 5's edits to SITES.md and STUDY.md. Each note's three clock bullets are the
same text in all eight notes; this replaces them, the keyframes paragraph and atlas's two
bullets, and STUDY's item 1 and keyframes passages. WebKit's figures go in as <wk:...> slots,
which fill.py fills once WebKit's runs are read."""
import os, sys

REC = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def swap(text, old, new, count=None):
    n = text.count(old)
    if n == 0 or (count is not None and n != count):
        sys.exit(f"expected {count or 'some'} of: {old[:90]!r}, found {n}")
    return text.replace(old, new)


def line_starting(text, start):
    hits = [l for l in text.split("\n") if l.startswith(start)]
    if len(set(hits)) != 1:
        sys.exit(f"{len(set(hits))} distinct lines start {start[:60]!r}")
    return hits[0], len(hits)


SITES = os.path.join(REC, "SITES.md")
s = open(SITES).read()

old, n = line_starting(s, "- A long frame at the start of a dock's motion no longer turns into one large step. Each frame now moves")
s = swap(s, old, (
    "- A long frame at the start of a dock's motion no longer turns into one large step. Each frame now moves the dock's spring "
    "by the time since the frame before, held to one 30 Hz frame (33 ms). Nothing is kept from one frame to the next, so a slow "
    "stretch that has ended hands nothing to the next motion, and a page that paints at 30 Hz or faster runs every motion on its "
    "own clock. A lone long frame moves the motion 33 ms and delays the rest by what it overran past that. On a copy of fourier's "
    "dock at 1440, under a 4x CPU throttle in Chromium, the largest change of either face in one frame was 0.13 to 0.27 over 6 "
    "opens and 6 closes, where 11.1.1 read 0.34 to 0.88. With an 80 ms task as a motion starts or in its second frame it was 0.29 "
    "to 0.39 in Chromium and <wk:long> in WebKit, on a fresh page and after a stretch at 80 ms frames alike, where 11.1.1 read 0.75 "
    "to 1 in Chromium and <wk:longbase> in WebKit. The same task in a motion's fourth frame changes a face by up to 0.49 in that "
    "frame, as on 11.1.1: about what a page painting at 30 Hz shows in every frame."), n)

old, n = line_starting(s, "- A page that paints steadily slower than 60 Hz runs the dock at its own speed")
s = swap(s, old, (
    "- A page that paints at 30 Hz or faster runs the dock on the wall clock from its first frame, after a rest or not. The plate "
    "lands within 11.1.1's time, 17 ms and one of the page's frames: in Chromium at 30 Hz in 308 to 351 ms (11.1.1: 300 to 308), "
    "at about 45 Hz, where a 120 Hz screen shows frames 17 and 25 ms apart in turn, in 292 to 308 (266 to 274), at 60 Hz in 283 "
    "to 292 (258 to 275) and at 120 Hz in 275 (258); in WebKit <wk:steady>. The 17 ms is the first frame, which now shows where "
    "the motion starts instead of a fixed 17 ms into it. A page slower than 30 Hz runs the dock slower by its frame over 33 ms: "
    "at 80 ms frames, 2.4 times as long."), n)

old, n = line_starting(s, "- glass's own exits, a Dialog's and a Sheet's, take the same pace.")
s = swap(s, old, (
    "- glass's own exits, a Dialog's and a Sheet's, take the same clock. They moved at most one 60 Hz frame of the exit per frame, "
    "from a first frame of 0, so on a page painting every 80 ms a Dialog's 0.18 s exit left the page about 870 ms after its close, "
    "and a side Sheet's 0.25 s exit about 1.27 s (Chromium; 0.88 and 1.29 s in WebKit). From 11.1.2 each frame moves an exit by "
    "the time since the frame before, held to 33 ms, and its first frame by the time since the close. On a page painting at 30 Hz "
    "or faster an exit's last frame then comes within its length and one frame of the close, and the surface leaves on the frame "
    "after, once its end has shown. On the page painting every 80 ms an exit runs 2.4 times its length: the Dialog leaves 551 to "
    "559 ms after its close and the Sheet 712 to 713 ms in Chromium (<wk:ship> in WebKit), under reduced motion too. A lone long "
    "frame delays an exit by what it overran past 33 ms."), n)

s = swap(s, "Its third and fourth rounds corrected the earlier blocks in place", "Its third to fifth rounds corrected the earlier blocks in place", 1)

old, _ = line_starting(s, "**What keyframes.js should change.** For the dock, nothing")
s = swap(s, old, (
    "**What keyframes.js should change.** For the dock, nothing: from 11.1.2 glass drives its dock springs on its own clock "
    "(below). The earlier ask here, a first step of 0, would not have done what it said. A long frame at a motion's start falls on "
    "the spring's second frame, and with a first step of 0 the leaving face's step across a 25, 36, 50, 80 or 92 ms frame is 0.18, "
    "0.33, 0.54, 0.98 or 1.00, against 0.33, 0.49, 0.70, 0.91 and 0.91 today. The step is bounded by holding what one frame may "
    "cover to one 30 Hz frame, 33 ms, with nothing kept from frame to frame: after a 60 Hz first frame the step across those "
    "frames is then 0.33, 0.45, 0.45, 0.45 and 0.45, and a page that paints at 30 Hz or faster keeps the wall clock. A 60 Hz frame "
    "would bound the step more tightly but run every motion at half speed on a page that paints at 30 Hz, and a bound read from "
    "the page's own recent frames lets one long frame pass for the page's pace. keyframes.js's managed loop "
    "(`src/animation/physics/playback.ts:242`) still covers the whole time since the last frame, so every other spring on it, "
    "yours and glass's outside the dock, still jumps after a long frame; the same bound in `drive` would hold them all. glass's is "
    "three lines, `frameStep` in `src/composables/motion/spring/exitClock.ts`: `Math.min(Math.max(0, now - last), 1000 / 30)`."), 1)

s = swap(s, "Under load a motion now lasts longer by what a long frame overran, and the flag lasts with it",
         "Under load a motion now lasts longer by what a long frame overran past 33 ms, and the flag lasts with it", 1)
s = swap(s, "from 11.1.2 its 40 to 177 ms frame holds the close for that long, where the plate covered 39 to 99 px in one step.",
         "from 11.1.2 its 40 to 177 ms frame moves the close by at most 33 ms of its spring and delays the rest by what it overran, where the plate covered 39 to 99 px in one step.", 1)
open(SITES, "w").write(s)

STUDY = os.path.join(REC, "STUDY.md")
t = open(STUDY).read()
old, _ = line_starting(t, "- glass 11.1.2: each frame moves the dock's spring by at most the page's own frame")
t = swap(t, old, (
    "- glass 11.1.2: each frame moves the dock's spring by the time since the frame before, held to one 30 Hz frame (33 ms), and "
    "nothing is kept from one frame to the next. A page painting at 30 Hz or faster runs the motion on the wall clock from its "
    "first frame, a lone long frame covers 33 ms of it and delays the rest by what it overran, and a page slower than 30 Hz "
    "stretches the motion by its frame over 33 ms. glass's Dialog and Sheet exits take the same clock (second challenge, rounds 2 "
    "to 5)."), 1)
a = "Before the capped clock, a long second frame still made one step jump"
i = t.index(a); j = t.index("\n", i)
t = t[:i] + (
    "Before the capped clock, a long second frame still made one step jump (0.45 to 0.91 on the fourier repro's first hover open "
    "after the page loads at 1440, after a 25 to 66 ms frame). With it, under a 4x CPU throttle in Chromium, no face steps more "
    "than 0.27 in a frame over 6 opens and 6 closes (11.1.1: 0.34 to 0.88), and with an 80 ms task as a motion starts or in its "
    "second frame no more than 0.39 in Chromium and <wk:longmax> in WebKit, on a fresh page and after a stretch at 80 ms frames "
    "alike (11.1.1: up to 1 in both). The same task in the fourth frame steps a face up to 0.49 on both trees, and engine-free a "
    "long second frame after a full 60 Hz first frame steps the old face 0.45: about what a page painting at 30 Hz shows in every "
    "frame. A motion with a long frame ends later by what the frame overran past 33 ms. On steady frames from 30 to 120 Hz the "
    "plate lands within 11.1.1's time, 17 ms and one of the page's frames, in both engines: the first frame now shows where the "
    "motion starts instead of a fixed 17 ms into it. A cap of one 60 Hz frame (round 2) ran the motion at half speed on a page "
    "painting at 30 Hz, and the caps read from the page's own frame intervals (rounds 3 and 4) each let a slow stretch that had "
    "ended, or a lone long frame, set what the next frame may cover, so a face again stepped up to 1 in one frame (second "
    "challenge, round 5).") + t[j:]
t = swap(t, "from 11.1.2 glass's dock springs run on glass's own clock, paced at the page's frame.",
         "from 11.1.2 glass's dock springs run on glass's own clock, which moves each frame by its interval held to one 30 Hz frame.", 1)
t = swap(t, "the same pace there would bound them without slowing a page that paints below 60 Hz",
         "the same bound there would hold them without slowing a page that paints at 30 Hz or faster", 1)
open(STUDY, "w").write(t)
print("ok")
