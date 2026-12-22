# Build seat, round 2: comment wording only, after the readings.
import sys
root = sys.argv[1]
def edit(path, pairs):
    p = f"{root}/{path}"
    s = open(p).read()
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:70])
        s = s.replace(old, new)
    open(p, "w").write(s)

edit("src/components/dock/composables/useDockRun.ts", [
("""// travels. A run that rests on another seat, or on a seat with none current, holds that
// seat the same way. An engine re-snaps""",
"""// travels. A run that rests on a seat other than its current one, or has no current seat,
// holds the seat it rests on the same way. An engine re-snaps"""),
("""     * THE HOLD. The run's geometry changed under a resting run: the current seat comes back
     * to the centre at once, or the seat the run rests on, when it rests on another or on
     * a seat with none current. Not while a glide, a finger or a settle owns the run, and
     * not while it travels. True when it held.""",
"""     * THE HOLD. The run's geometry changed under a resting run: the seat it rests on comes
     * back to the centre at once. Until the run has rested since it last travelled, that is
     * its current seat, unless the reader moved the run away from it. Not while a glide, a
     * finger or a settle owns the run. True when it held."""),
])
edit("src/components/dock/GlassDock.vue", [
("""   once the face is live: its tab stop, where Tab into the face would land, which is the
   current seat or the first.""",
"""   once the face is live: where Tab into the face would land, which on a run of seats is
   its current seat or its first."""),
])
edit("tests-visual/release-10-1-2.spec.ts", [
("""// its end. The current seat stays centred, and the end stays the end. RED on 11.4.0 in
// WebKit 2287, which re-snaps by place and not by seat: the current seat's run came to
// rest on an earlier seat (365 -> 309 at 390), and the end's run moved off its end
// (586 -> 597 at 390, 1456 -> 1464 at 1440). GREEN in Chromium and WebKit 2370.""",
"""// its end. The current seat stays centred, and the end stays the end. RED on 11.4.0 in
// WebKit 2287, which re-snaps by place and not by seat: the current seat's run came to
// rest a seat back (seat 10 -> 9 at 390), and the end's run off its end (1456 -> 1464 at
// 1440). GREEN in Chromium and WebKit 2370."""),
])
print("reworded")
