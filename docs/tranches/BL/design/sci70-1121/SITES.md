# Reply to sci-report and atlas, on the /svf docks (11.2.1)

This goes to sci-report as written below; atlas reads the same note.

## sci-report and atlas

Hi,

Thanks for the careful report on /svf. Here is where each of the six points stands. The fixes below are in the 11.2.1 patch release, which is not out yet. If 11.2.1 ships before they land, they go in 11.2.2 unchanged.

**The tabs' text under 640 px.** 11.2.0 keeps both floors. The caption step floors at 14 px under 768 px whatever the pointer, and at every width on a touch screen. At 390 px a SegmentedTabs label reads 14 px under a mouse and 14 px under a finger, and a new test holds both. The 12.18 px you measured comes from the critical slice. It inlines the token blocks and the coarse-pointer block after the linked sheet, but not the `@media (width < 768px)` block in the same file. So on a narrow mouse window the slice's base floor (0.75rem) comes last and wins, and the label reads 12.18 px; on a phone the slice's coarse block puts it back to 14 px. That width block holds this one token and nothing else, so carrying it in the slice next to the coarse block costs nothing and brings the narrow mouse window back to 14 px. Our answer on a fine pointer under 640 px is the same 14 px floor.

**The second veil in a static dock.** You were right, and the comment in `adaptive-legibility.css` was wrong. The plate colours, the control rest fill and the blurs were set once at the page root, so the dock's own level never reached them. A segmented track or a Select trigger painted glass's veil on top of the plate, and the trigger blurred what was behind it. In 11.2.1 a static dock sets them again at its own level. Every rest fill inside it is the card under the dock's ink, and nothing in it blurs a backdrop. With your paper ink, the tracks and the trigger read as the paper itself: 1.01:1 on the plate where they read 1.21:1 in our test page. Hovers and the thin top and bottom rims keep glass's values, so a hover still shows. Switches, Slider tracks and quiet Buttons are unchanged. One thing to look at once it lands: on paper, the selected segment now stands out mainly by its full-strength label, its lifted shape and its shadow. Its fill is 1.05:1 on the track in light and 1.08:1 in dark, and its lower edge reads 1.2:1 in light and does not show in dark. A clear edge for that segment on a paper plate is part of the dock work in 11.3.0 (below). Your interim rule keeps working unchanged, and once 11.2.1 is in, the line in your comment about the wells keeping glass's veil can go.

**A named paper option for static docks.** It adds a public name, so it goes in 11.3.0 with the dock redesign. Until then your `--glass-veil-ink: var(--dock-paper)` rule is the right way to get the paper.

**Stadium controls by default, and the selected segment's edge on paper.** This changes a default, so it also goes in 11.3.0 with the dock redesign. The dock trigger's `background-clip: content-box` is intended: it is the gap between a control's plate and the dock's edge. Its corner is half the control's cell, so the trigger itself is already a stadium. A Select or SegmentedTabs set inside a dock reads `--radius-pill` (1rem), which your `--radius-pill: 9999px` on the dock already overrides.

**A token for the Slider's fill colour.** It adds a public name, so it goes in 11.3.0.

**The three Slider and Escape items on /svf:**
- The focus ring. In 11.2.1 the Slider draws its ring as a full-strength outline in `--focus-ring-color`, like every other glass control. A single slider rings its track, and a range rings the end that has focus. It reads about 10:1 and up in light and 3.8:1 and up in dark, where the old 6 % shadow read about 2:1. Nothing is needed on your side.
- The thumb under a finger. On a touch screen every thumb now has a 44 px target, as wide as the touch floor and as tall as the slider, and its painted disc stays 20 px. That holds at both ends of the travel too, which is where your NSLP range rests. When the two ends of a range sit within a finger's width of each other, a tap goes to the nearer end.
- One Escape closing a Select and the sheet under it. glass's layers closed themselves from a window listener added when they opened, and they never marked the key, so PlaceSheet's listener, added earlier, ran first and found it unmarked. In 11.2.1 a Select, Popover, menu or Command list takes the key before any window listener, marks it (`preventDefault()`) and closes. PlaceSheet already checks `defaultPrevented`, so it will stay open. The `onKey` listener in ToolDocks does not check it, so a Select's Escape will still close the docks you opened over the page. Adding `!e.defaultPrevented` there makes one Escape close one thing. A glass Sheet or Dialog does not mark its own Escape yet, so a page listener under one of those still hears it.

**The notes you sent for information:**
- Thanks for confirming that the glass half of the tool check is fixed in 11.2.0-rc.3.
- rc.4 paints your static plates as rc.3 does, as you saw. 11.2.1 does not change the plate either; it changes only what sits inside it.
- `.glass-dock { margin: 0 auto }` centres a dock in its own box. In a wrapped row of docks, resetting it as you do is the right fix.
- SelectTrigger's `w-full` fills its container, so in a wrapping flex row it takes a whole line. Giving it a size as you do is right.

Thanks,
Mike
