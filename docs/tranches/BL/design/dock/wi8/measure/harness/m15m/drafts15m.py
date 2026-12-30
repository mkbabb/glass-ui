# drafts15m.py <RULINGS-14.md>: MEASURE-15 part M, M7. RULINGS-14's step-10 drafts with this measure's figures, printed as markdown.
# Each edit must match its draft once; a miss stops the run.
import sys
t = open(sys.argv[1]).read(); i = t.index("#### atlas\n", t.index("## The step-10 messages")); j = t.find("\n## ", i); t = t[i:] if j < 0 else t[i:j]
def r(a, b, n=1):
    global t
    assert t.count(a) == n, (t.count(a), a[:90]); t = t.replace(a, b)
# atlas
r("*Written from `be90b8da`; every line is re-read at atlas's ref of the day. The bullet on the plate of rows and the seat arriving folded take their figures from the fifteenth's two atlas cells (RU-435), and go only with them.*",
  "*Read again at `be90b8da` (29 December). atlas's newer branch `u/r13-l-atlas` (`0727a5bb`) moves the lift two lines, to `ChartFrame.css:475-512`; re-read every line at the ref atlas takes the release on.*")
r("in my last test they settled in 117 to 127 ms, and the current button's edge faded in and out over 117 to 123 ms on a tab and on a select trigger.",
  "in my last test they settled in 119 to 132 ms, and the current button's edge faded in and out over 120 to 126 ms on an icon button and on a tab, in both browsers I test.")
r("your lift is what keeps the title and the legend still. I tried", "your lift is what keeps the title and the legend still. One thing on a phone: at 390 px, when the Table button leaves the folded dock, your title unwraps and the header moves 60 px in one frame. It's the page's own line break, and your docks do the same today, so I left it. I tried")
r("- **`data-morphing` means a little more now.** It stays the signal to key on, with one empty value for every travel: a fold, an open, and also a change of the dock's buttons. The separate `\"resize\"` value you were expecting isn't coming. So a folded figure dock whose Table button arrives with the data now matches your lift for as long as the glass glides. I'm reading that on a copy of your header and will tell you if a rule needs to change.",
  "- **`data-morphing` means what it does today.** It's on the dock for a fold or an open, with one empty value, and not for a change of the dock's buttons, so your lift and your plate's width rules need no change. The separate `\"resize\"` value you were expecting isn't coming. I read a folded figure dock on a copy of your header while its Table button arrived with the data: the glass glided and nothing jumped, at 1440 and at 390.")
r("the glass moved the same with your code in or out. So please delete", "the glass folded and opened the same with your width and inset rides in or out. As a row came or went, it glided without `useRailResize` and jumped 46 to 59 px in one frame with it. So please delete")
r("With your spring on the second row running as well, the glass may trail your content. I'm reading it with your spring in and out, on a desk and on a phone, and will tell you whether the spring can go.",
  "Please keep your spring on the second row: in my last test the glass and the rows moved together with it, at 1440 and at 390, and in an earlier test without it the row arrived whole and its words jumped 49 px.")
r("and expect an error reporter to log that ResizeObserver notice up to twice a page load, as on 11.3.1.", "and keep any filter you have for that ResizeObserver notice. My last test raised none, on five page loads each of the new build and of 11.4.0, but the dock can still raise one.")
# Home Assistant
r("19 to 53 px narrower than 11.2.2's", "9 to 53 px narrower than 11.2.2's")
# gregg
r("With both running, the title beside the dock moved about 14 px at desktop width and 4 px at 390 in my last test, and the glass itself went the wrong way and jumped back.",
  "With both running, in my last test the title beside the dock held still, but the glass itself went the wrong way and jumped back: 98 px and then 120 in single frames at desktop width, and 36 and 42 px at 390.")
r("the title moved 0 px at 1440 and at 390, in both browsers I test.", "the title moved 0 px at 1440 and at 390 and the glass eased the whole way, in both browsers I test.")
# sizes
r("loaded 113,023 bytes compressed: 8,726 more than on 11.1.0 and 3,640 fewer than on 11.3.0 and 11.3.1. A packed build of that test is ready (`glass-ui-dock14.tgz`)",
  "loaded 113,325 bytes compressed: 9,028 more than on 11.1.0, and 5,208 fewer than on 11.4.0. A packed build of that test is ready (`glass-ui-dock15.tgz`)")
r("the dock is 8,726 bytes over 11.1.0's and 3,640 under 11.3.0's.", "the dock is 9,028 bytes over 11.1.0's and 5,208 under 11.4.0's.")
r("On my last test page the dock loads about 3.6 KB less than 11.3.0's, compressed.", "On my last test page the dock loads about 5.2 KB less than 11.4.0's, compressed.")
# gaggle
r("*The search bullet is sent only once RU-469's cell holds, with that cell's own steps. If the slot comes back instead, the bullet becomes one sentence: \"The `#search` slot stays, so your search bar needs no change.\"*",
  "*The search bullet carries the cell's two steps. The cell's glass is inside the clause but for the rows M1 lists, so the ruling on them comes before this one is sent.*")
r("  - Your capsule button that turns into a close, the page's hold on the dock and Escape stay as they are.",
  "  - Mount the bar before its first opening rather than with the lazy import, or the day's title re-centres in one frame (about 210 px on a desktop and 147 on a phone).\n  - Keep the theme button in the capsule while the search is up. When it leaves, the capsule changes length in the middle of the opening.\n  - Your capsule button that turns into a close, the page's hold on the dock and Escape stay as they are.\n  - Under Reduce Motion the words beside the bar still move about 10 px in one frame as it opens and closes. That one is glass's.")
print(t.rstrip())
