# To atlas: where each piece of your glass line lands

Ready to send.

---

I went through all 75 commits on the glass branch you run, one at a time, against glass 11.1.1 (master's library code is the same). I read code and history only, with no builds or browsers. Three are already upstream: the copy of 11.1.0's dock, the stadium radius row, and the repairs to the pager worm, the rail morph and the run's wheel, which shipped in 11.0.2. Three are done another way in 11.x. 29 carry something glass takes. The other 40 are merges, ratchet rebinds, changelog and test commits, and four small source commits that only served pieces glass isn't taking. The full list, one line per commit with the files and the atlas code that uses each piece, is the classification file in glass's repo, CLASSIFY.md, beside this note.

**In 11.1.2, the next patch.** Most of these are the commits from your fix branch on 11.1.0, which we'd already accepted one per fix. The deck commit on that branch is the exception: the carousel fix rewrites the same code and takes its parts, so it isn't applied on its own.
- A closed Select inside an open sheet or popover keeps its chevron pointing down.
- Select triggers and the command field reach 44 px on a touch screen.
- A two-thumb range names its ends ("Funding years, from" and "to"), and from this patch it also rings the end that has keyboard focus, not just the track. On 11.1.1 only the track rings, so in RangeFacet and the four sci filters you can't see which end you're moving.
- The tab indicator lands in place on first paint and measures true pixels inside a scaling entrance. The scale-based resize stays out.
- Collapsible and Accordion animate only on a change after mount (`data-armed`).
- In the phone filter sheet, a slider keeps its drag and a tap on an option picks it.
- Command leaves your search term alone after a pick.
- The dock's cut corners run only where the browser has scroll timelines, so Firefox stops painting the 4 px corners.
- Chips and thumbs stop bouncing past the panel spring. A selected ToggleGroupItem fills at 20 % with a 55 % border, and its check measures that it reaches 4.5 to 1. On a touch screen it gets a 44 px hit area that paints nothing and adds no sideways scroll.
- A static dock keeps its own hairline. A pager inside a dock is never treated as the current seat, and the home page's ring-off pager keeps its end dot whole.
- The sheet's close button takes a press anywhere on its face.
- The 1440 filter sheet opens whole from past its edge and leaves nothing behind. Glass fixes this in the sheet itself, so `--sheet-travel` should become unnecessary; if you still need to set it after that, tell me and it joins the next minor's API.
- HandMark reads `--hm-ink`. It stays until 12.0.0, when TextMark's `--mark-ink` takes its place.

I also found a few fixes on your line that nobody had placed yet, and I'm adding them to 11.1.2: the compact dock doors (Filters, Search) get the 44 px touch area, the command field shows a keyboard focus ring (11.1.1 draws none, and your global ring skips it), tooltips wrap at 16rem, the home pager names each dot in a tooltip (with the work on pager names by touch), and the dock stops rewriting unchanged sizes. A few more get a measurement first. A glass sheet on 11.1.1 samples the page twice, once for its plate and once for its edge halo, and that's my first suspect for the 1440 side sheet's frame rate. I'll check the dark selected tab against its track, and whether your hover notes need glass's Tab path into the card or your own note machine already covers it. And by the source, an 11.1.1 dock folds under a resting pointer about 7 s after a menu or popover inside it closes; your line doesn't, and if a test confirms it, the fix goes in.

**In the first minor after 11.1.2, the release you adopt.** StillConstellation and StillPoint (with `degree`), GlassDock `run="plain"` and the `hoverIntent` prop, and ExpandableContainer `origin`, `@settle` and `data-phase`. The same minor takes your single field style for the inline finder and the palette seated high on the screen, with the dialog holding its height as results narrow.

`hoverIntent` there is the wait before a hover opens a collapsed dock, counted from the moment the pointer enters, as 11.1.1 counts it. Your line's other two dock timings aren't in this minor: starting that wait on the first pointer move, and folding after half the dwell (400 to 2,400 ms). Both change every dock's default, and the dock redesign is setting those, so it takes your curve as an input. Earlier this month I asked for two things here: that a dock linger a while and follow how long the reader dwelt, which is where your curve came from, and a longer window, which is why 11.0.2 moved it to 6 s. The redesign sets the floor and the ceiling with both in view.

**Later.** The dock redesign takes your two-axis growth, the cut corner on the dock box, the strip-less tabs in a dock and the two timings above as inputs, and it either keeps `run` and `hoverIntent` or names what replaces them. The Slider rebuild takes your quiet look for an untouched range and a finger-size target on each end of a range, grown inside the slider's own box so a list of sliders never scrolls sideways. TextMark arrives in its own minor. The low-blur register becomes glass's default in 12.0.0. I still owe you a decision on paper for menus, hover cards and popovers.

**What changes for you until those land.**
- Your figure docks fold 6 s after the reader leaves, not after half the dwell, and since the 120 ms counts from the pointer's entry, a page scrolled under a still pointer can open one. PlateDock's header comment describes your line's timing. Please don't add a fold timer of your own to get the shorter linger back; the redesign will set it.
- RangeFacet on a phone has one target, the track, 24 px tall, and none on either end, so a finger on the track moves the nearer end. Your line's slop goes, and with it the 12 px sideways scroll in the Filters body.
- Your marks draw 11.x's HandMark stroke, and three motions your line removed come back: a 200 ms fade as each mark draws, a lag of up to 1.5 px behind the word while the page scrolls, and a redraw of the stroke's last third on hover, press and focus (your title marks inside a Term redraw on every hover). All three are off under reduced motion. Glass is leaving HandMark as it is until 12.0.0 removes it, so they go when you move to TextMark.

**The clean breaks on your side.** When the minor ships, please move the pin and peer to it and retire the branch whole, with no carried patches. You don't need to move your line onto 11.1.2 first: the minor carries everything 11.1.2 does. Earlier I suggested keeping your carousel autoplay commit on the line until a later minor; nothing of yours mounts the autoplay, so that advice no longer holds, and the commit retires with the branch.
1. Until 12.0.0, set the blur ladder on your own `:root` (the block in your repin notes, plus `--liquid-fill-blur: none` for the slider's fill). Write the zeroed rungs as `none`, since a zero radius still makes a backdrop layer. Delete the block when 12.0.0 lands.
2. If you're keeping the filter sheet as paper, give it `surface="opaque"` at every width. That also ends the double sampling.
3. For the 18 % dock rim in both postures, set `--dock-plate-expanded-border` and `--dock-plate-collapsed-border`, as Dock.css already does for one posture. For the 126 ms tab settle, set `--tab-indicator-duration: var(--spring-dock-exit-duration)`.
4. RangeFacet already holds its draft, so it can set `--slider-range-bg` while both ends sit at their bounds, until the Slider rebuild does this for you.
5. When TextMark lands, rename `HandMark` to `TextMark` and `--hm-ink` to `--mark-ink`, and replace InkStroke's `handLine`, `handRing` and `strokeRibbon` before 12.0.0. The rule-and-band version isn't coming over.
6. PlateTable keeps its own edge fades on the table container. If the bars must stay hidden, put your figure-scroller recipe on that container. The sticky header and the level pan arrive with the minor's DataTable.
7. In sci, rewrite the terms spec that matches the disclosure arm to whatever selector 11.1.2 ships.
8. These go with nothing to change at your end: Carousel autoplay, Metric `2xl`/`align`/`fit`, FadingScroll on both axes, the aurora fallback's `raster` option and SheetContent `bare` (nothing mounts them), the gripless side sheet (none of your sheets has side detents), and the note's Escape window (your note machine already returns focus). The phone Select now sits at the foot of the screen. Could you film it over your foot bar on 11.1.2 so I can tell whether it needs to stand on the bar?

If anything I've marked as dropped is something you rely on, send me the file and line and I'll look again.

Thanks,
Mike
