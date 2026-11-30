"""notes.py: round 6's edits to SITES.md and STUDY.md. Three sentences are the same in all eight
notes (the load figures, the steady figures and the exit figures); each now gives the range over
round 5's run and the round-5 critic's (tools/critique6/readings/), with the plate's figure beside
the face's where 11.1.1 reads less. atlas's note is re-read at its live line (0adfdff). Each
replacement asserts how many times its text is found, so a second run stops at the first."""
import os, sys

REC = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def swap(text, old, new, count):
    n = text.count(old)
    if n != count:
        sys.exit(f"expected {count} of: {old[:90]!r}, found {n}")
    return text.replace(old, new)


SITES = os.path.join(REC, "SITES.md")
s = open(SITES).read()

s = swap(s, "Its third to fifth rounds corrected the earlier blocks in place",
         "Its third to sixth rounds corrected the earlier blocks in place", 1)

s = swap(s, (
    "where 11.1.1 read 0.34 to 0.88. With an 80 ms task as a motion starts, in its first frame or in its second, it was "
    "0.29 to 0.41 in Chromium and 0.29 to 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike, where "
    "11.1.1 read up to 1 in both (0.17 to 0.19 in Chromium where the task came before the motion's first frame, which 11.1.1 "
    "starts a fixed 17 ms in). The same task in a motion's fourth frame changes a face by up to 0.49 in that frame (11.1.1: "
    "up to 0.62): about what a page painting at 30 Hz shows in every frame."), (
    "where 11.1.1 read 0.18 to 0.88. With an 80 ms task as a motion starts, in its first frame or in its second, it was "
    "0.29 to 0.42 in Chromium and 0.29 to 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike, where "
    "11.1.1 read up to 1 in both. Where the task came before the motion's first frame, 11.1.1 read less in Chromium, 0.17 "
    "to 0.19, since it starts the motion a fixed 17 ms in. There 11.1.2's first frame covers 33 ms, so a face changes by "
    "0.29 to 0.33 and the plate moves 0.16 of its travel in one of its first three frames, where 11.1.1 moves it 0.05 to "
    "0.06. In WebKit that placement reads 0.29 to 0.39, the plate 0.16 to 0.21 (11.1.1: 0.30 to 0.51, the plate 0.06 to "
    "0.20). The same task in a motion's fourth frame changes a face by up to 0.50 in that frame (11.1.1: up to 0.62): "
    "about what a page painting at 30 Hz shows in every frame."), 8)

s = swap(s, (
    "in Chromium at 30 Hz in 308 to 351 ms (11.1.1: 300 to 308), at about 45 Hz, where a 120 Hz screen shows frames 17 and "
    "25 ms apart in turn, in 292 to 308 (266 to 274), at 60 Hz in 283 to 292 (258 to 275) and at 120 Hz in 275 (258); in "
    "WebKit, whose frames come 17 ms apart with no load, at about 28 Hz in 312 to 332 (278 to 295), at about 45 Hz in 294 "
    "to 315 (278 to 288) and at 55 to 60 Hz in 281 to 304 (262 to 281)."), (
    "in Chromium at 30 Hz in 308 to 351 ms (11.1.1: 300 to 309), at about 45 Hz, where a 120 Hz screen shows frames 17 and "
    "25 ms apart in turn, in 292 to 325 (266 to 292), at 60 Hz in 283 to 309 (258 to 276) and at 120 Hz in 275 (258); in "
    "WebKit, whose frames come 17 ms apart with no load, at about 28 Hz in 312 to 332 (278 to 313), at about 45 Hz in 289 "
    "to 315 (276 to 292) and at 55 to 60 Hz in 281 to 304 (262 to 281)."), 8)

s = swap(s, (
    "the Dialog leaves 551 to 559 ms after its close and the Sheet 712 to 713 ms in Chromium (560 to 567 and 723 to 728 ms "
    "in WebKit)"), (
    "the Dialog leaves 550 to 559 ms after its close and the Sheet 708 to 716 ms in Chromium (560 to 572 and 723 to 733 ms "
    "in WebKit)"), 8)

# atlas: re-read at its live line (.u-build/lv-atlas, u/lv-atlas at 0adfdff).
s = swap(s, (
    "- **The wrap at 390.** A closing figure dock gives its row the open tray's width until glass's motion ends, because the "
    "lift out of the row stops when the close starts (`charts/frame/PlateDock.vue:343`; `charts/frame/ChartFrame.css:441-473`; "
    "`editorial/StoryCard.vue:351-357`). At 390 that wraps the row and drops the figure 64 px for about half a second. Keep "
    "the dock lifted until the motion has ended: key the lift on the dock's `data-morphing` as well as on `data-expanded`."), (
    "- **The wrap at 390.** A closing figure dock gave its row the open tray's width until glass's motion ended, because the "
    "lift out of the row stopped when the close started; at 390 that wrapped the row and dropped the figure 64 px for about "
    "half a second. Your live line now holds the lift while glass's dock morphs as well as while it is open "
    "(`charts/frame/ChartFrame.css:438-476`, `editorial/StoryCard.vue:352`), so this needs nothing more."), 1)

s = swap(s, "- Aurora (`platform/chrome/background/Atmosphere.vue:137`) fades in from clear on mount,",
         "- Aurora (`platform/chrome/background/Aurora.vue:154`) fades in from clear on mount,", 1)

s = swap(s, (
    "the length each clock had on 11.1.1: press 0.12 s (`--duration-control`), present 0.20 s (`--duration-fast`), dock 0.21 s "
    "and bloom 0.37 s, each times `--motion-tempo`. Yours want the same:"), (
    "the length each clock had on 11.1.1: press 0.12 s (`--duration-control`), present 0.20 s (`--duration-fast`), dock 0.21 s "
    "and bloom 0.37 s, each times `--motion-tempo`. Yours want the same. The lines below are read on your live line as it "
    "stands on 29 November, after the dropdown work merged:"), 1)

s = swap(s, (
    "  - The period play's step and its cap, `charts/scene/PeriodControl.vue:88`, `:97` and `:140`, on the bloom clock: 0.37 s. "
    "On 11.1.2's clock the play would rest 0.58 s between steps.\n"
    "  - The hover intent before a seat unfolds, `charts/frame/PlateDial.vue:70`, on the press clock: 0.12 s, where it would "
    "wait 0.28 s.\n"), (
    "  - The period play's step and its cap, `charts/scene/PeriodControl.vue:89`, `:98` and `:142`, on the bloom clock: 0.37 s. "
    "On 11.1.2's clock the play would rest 0.58 s between steps.\n"), 1)

s = swap(s, (
    "  - The landing wait, `Dock.vue:384`, waits on the plate's own spring and gives up after three dock clocks. It reads that "
    "spring's clock for that spring, so it needs nothing; the wait still ends when the plate lands.\n"), (
    "  - The landing wait, `Dock.vue:384`, waits on the plate's own spring and gives up after three dock clocks. It reads that "
    "spring's clock for that spring, so it needs nothing; the wait still ends when the plate lands.\n"
    "  - The export's wait, `charts/frame/reading-export.ts:76`, gives the charts two frames and one chart-change clock to "
    "repaint at the printed width before an export. It needs nothing either: on 11.1.2's clock it waits 0.58 s where it "
    "waited 0.37 s, so the export starts that much later, and nothing on the page moves by it.\n"
    "  - A dial's pick, `charts/frame/PlateDial.vue:70`, holds the figure's change until its list has left, on the popover's "
    "exit clock (`outMs`). The exit clocks keep their lengths, 0.12 s here, so it needs nothing, and the figure still "
    "changes once the list is gone. The same holds for the other waits on an exit clock, `Dock.vue:375` and "
    "`platform/chrome/dock/components/DockSearchPalette.vue:37`.\n"), 1)

open(SITES, "w").write(s)

STUDY = os.path.join(REC, "STUDY.md")
t = open(STUDY).read()

t = swap(t, "no face steps more than 0.27 in a frame over 6 opens and 6 closes (11.1.1: 0.34 to 0.88)",
         "no face steps more than 0.27 in a frame over 6 opens and 6 closes (11.1.1: 0.18 to 0.88)", 1)
t = swap(t, "no more than 0.41 in Chromium and 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike",
         "no more than 0.42 in Chromium and 0.47 in WebKit, on a fresh page and after a stretch at 80 ms frames alike", 1)
t = swap(t, "The same task in the fourth frame steps a face up to 0.49 (11.1.1: up to 0.62)",
         "The same task in the fourth frame steps a face up to 0.50 (11.1.1: up to 0.62)", 1)
t = swap(t, (
    "- Keep a closing figure dock out of its row's flow until glass's motion has ended, not only while it is open "
    "(`charts/frame/PlateDock.vue:343`, `charts/frame/ChartFrame.css:441-473`, `editorial/StoryCard.vue:351-357`). That takes "
    "away the wrap and the 64 px drop on any glass version.\n"), (
    "- ~~Keep a closing figure dock out of its row's flow until glass's motion has ended, not only while it is open "
    "(`charts/frame/PlateDock.vue:343`, `charts/frame/ChartFrame.css:441-473`, `editorial/StoryCard.vue:351-357`). That takes "
    "away the wrap and the 64 px drop on any glass version.~~ Done on atlas's live line: the lift holds while glass's dock "
    "morphs (`charts/frame/ChartFrame.css:438-476`, `editorial/StoryCard.vue:352`).\n"), 1)

open(STUDY, "w").write(t)
print("notes: SITES.md and STUDY.md updated")
