# The dock: a capsule always, one mark, a seat's colour, and motion the browser plays

2026-12-29, finished at 23:51 by this Mac's clock (`date`); it was written after the study closed at 23:10. Seat: design. Model: claude-fable-5-2, from its own system identity. No browser was launched and nothing in `src/` was changed.

Two scripts were run, both arithmetic: `design/tone.mjs` prints every contrast below (`design/tone.log`), and `design/clock.mjs` every duration (`design/clock.log`). Line counts use the budget's own rule (`wi8/measure/harness/s8/codelines.mjs`), run on `ff630cb33` and `v11.4.1`.

Read: `RULING.md`, `square.png`, `STUDY.md` with its figures and logs, `wi8/OWNER-READ.md`, `RULINGS-14.md`, `verify-15.md`, the three precepts, the dock's source at `ff630cb33` and `v11.4.1`, `design/v1200/PLAN.md` section 3.20, and the motion study the owner ratified on 23 November (BM: `docs/tranches/BM/study/DESIGN.md`, with `waves/BM-2`, `-8`, `-9`, `-11`, `-12`). BM already holds the capsule, a mark with no line round it and a fold with no script per frame. This design joins it to the ruling of 29 December and settles what the two leave open.

Short paths: `wi8:` is `src/components/dock/` at `ff630cb33`, `1141:` the same folder at `v11.4.1`, and a path that starts `../` climbs out of that folder. `12:` is `src/` on `release/12.0.0` at `5d01bf65a`.

## The design in one paragraph

Every dock is glass with capsule ends, and nothing a site passes changes that. The current seat is one filled capsule: the dock's ink, or the seat's own colour at a lightness glass sets, with its icon and word in the card's colour on it. Nothing else marks it: no line round it, no blur of its own, no shrink. A hover is the same capsule, faint, and the keyboard's ring sits on the capsule's own edge. The glass changes width as one capsule seen through another, moved by two `translate`s that the browser plays with no script between the first frame and the last, and the mark moves the same way. The redesign's script that writes the dock's shape on every frame, its three shapes, its seat corners and its line round the current seat are deleted. The shape and the end of the second ring ship in 11.5.x. The mark's contrast, the colour and the fold need 12.0.0's glass, and section 3's arithmetic says why.

## 1. The shape law

**One length.** The dock's end radius is half of one row's height (a vertical dock's width), taken from the density tokens the row is laid out by (`--dock-cross`, `wi8:styles/run.css:722`, `:743`). It is 28 px on the 56 px dock and 34 px on the 68 px rail (`study/shapes.log`). Nothing measures it and nothing animates it: it is the same number folded, open and in every frame between.

| The dock | Its outline |
|---|---|
| one row, open or folded | a capsule |
| folded to one seat | a circle |
| folded to a face with words | a capsule as wide as its words |
| taller than one row | a rounded rectangle whose corner is the one-row end radius |
| vertical | the same, turned |
| scrolled, at any position | unchanged. The glass does not change as its seats scroll |

**Seats.** A seat's corner is half its own height: a circle for an icon, a capsule for a tab, a trigger, a segment, the theme toggle, a layer tab, a Select's trigger or a glass Button set in a dock. A seat centred in the dock's padding is then concentric with the dock's end by arithmetic (28 less 8 is the 40 px seat's 20), which is Apple's rule for nested shapes (`STUDY.md`, part B). The mark takes its seat's shape.

**No way in to a square.** Today there are four (`STUDY.md` A1, A2):

| Way in | Where | Under the law |
|---|---|---|
| `shape="rounded"` and `shape="card"` | `1141:composables/useDockShellProps.ts:77`; the redesign makes `rounded` the default, `wi8:composables/useDockShellProps.ts:171` | every value draws the law in 11.5.x; the prop is removed in 12.0.0 |
| `--radius-dock` set low by a site | `1141:styles/run.css:801` bounds the corner by it | the dock stops reading it. It stays a theme token for a site's own parts |
| `--dock-card-radius`, `--dock-cap-cut` | `1141:styles/run.css:802`, `:814-821` | unread in 11.5.x, deleted in 12.0.0 |
| `--dock-control-radius`, `--dock-layer-tab-radius`, `--_dock-seat-corner` | `1141:styles/controls/icon-button.css:57`, `1141:styles/layer-group.css:240`, `wi8:styles/dock.css:290-295` | the same |

Atlas's two instructions of 29 December hold: a dock with no `shape` is a capsule, and `--radius-dock: 28px` on a two-row dock is harmless, because the taller dock takes the one-row end by itself (today `1141:styles/run.css:791` reads the measured height, which makes a taller stadium).

**The end of a row that scrolls.** The cut corner told a reader that more seats follow. With it gone, 11.5.x keeps the sign the published row already has, a seat cut by the glass's own arc, and 12.0.0 shows whole seats with no cue, as question 16's default stands (`wi8/OWNER-READ.md:128`). Nothing is added for it.

## 2. The one mark

A seat has two fills and never an outline.

- **The plate** answers the pointer. It is the seat's capsule in the dock's ink, drawn at two strengths by `opacity`, so no colour is animated: 6.5 % in light and 5 % in dark for a hover, 10 % for a press. These are the strengths the owner ratified (BM-2). On 12.0.0's glass a hover stands 1.14 off it and a press 1.22 to 1.32 (`design/tone.log`).
- **The mark** says where you are. It is the same capsule at full strength: the ink, or the seat's colour (section 3). The seat's icon and word turn to the card's colour on it. Its edge is the fill's own boundary, and nothing is drawn on that boundary.

A hover and a press are answers that pass. The states that last (current, on, selected) are the ones held to 3:1.

| State | What a person sees | How it changes, or why |
|---|---|---|
| rest | the icon or word on the glass | |
| hover | the plate fades in as it grows from four fifths (a round seat) or as a fill alone (a wide one) | `opacity` and `scale`, 120 ms on `--ease-standard`, the same way out |
| press | the plate at 10 %. Nothing shrinks or stretches | `opacity`, about 100 ms each way |
| current, on, selected | the mark, with the icon and word in the card's colour | section 4, the moving mark |
| hover or press on the current seat | nothing more | in light a veil of the card over a coloured mark would take its word to 4.44 and 4.18, under the floor, and a veil of the ink cannot be seen on the ink (`design/tone.log`) |
| keyboard focus | a 2 px line in the ink on the seat's own edge, with the plate at its hover strength inside | `outline-color`, 100 ms |
| focus on the current seat | the same line, touching the mark, so the mark reads 2 px larger all round and no gap is drawn | the same |

**Why a full fill.** No faint fill tells a state at 3:1. The three builds read 1.12 to 1.54, and Apple's own pill 1.08 and 1.22 (`STUDY.md`, finding 4). Apple tells the state with a tinted, filled icon, and glass cannot ask every site's icons for a filled twin. A dimmer ink for the other seats does not fit in dark: the ink reads 9.49 on the glass, so a second ink that keeps 4.5 for words stands only 2.1 from the first, and question 10's cure already draws nothing in a dock dimmer to rank it (`wi8/OWNER-READ.md:104`). That leaves a line or a fill, and the owner ruled out the line.

**What it reads**, on 12.0.0's glass over the witnesses' grounds, for every palette colour and every hue up to the chroma cap (`design/tone.log`):

| | Light | Dark | Floor |
|---|---|---|---|
| the mark against the glass, uncoloured | 16.11 | 9.49 | 3 |
| the mark against the glass, coloured, lowest | 4.86 | 4.44 | 3 |
| the word on the mark, uncoloured | 16.48 | 11.21 | 4.5 |
| the word on the mark, coloured, lowest | 4.97 | 5.25 | 4.5 |
| the focus ring against the glass | 16.11 | 9.49 | 3 |

The mark is opaque, so the word's reading is the same on every backdrop: it is a property of two colours and not of the page. On the flat extremes no witness uses (white under a dark dock, black under a light one) the coloured mark still reads 3.51 and 3.89 against the glass.

**The focus ring.** One line, at offset 0. On a seat that is not current it is the one ring. On the current seat it touches the fill and adds no second outline. The pixels of its 2 px band change from the glass to the ink, 9.49 to 1 at the least, and that change over a 2 px band is how WCAG 2.2 sizes a focus indicator (2.4.13). Today's ring reads 2.27 to 2.38 against the dark nav dock and stands 2 px off (`STUDY.md` A3; `1141:styles/index.css:260`). The theme toggle's ring (`wi8:../dark-mode-toggle/dark-mode-toggle.css:50-51`) and the pager dot's (`STUDY.md` A3) take the same rule.

**Under forced colours** the mark is `Highlight` with `HighlightText` on it. Under more contrast nothing is added: the mark already passes.

**What the mark replaces.** The seat's own blur and its inset fill, which drew the owner's second ring (`1141:../../styles/glass/glass-capsule.css:61`, `:146-151`); the redesign's 1 px line (`wi8:styles/dock.css:273`, drawn at `:283-285`, `:341` and `wi8:styles/run.css:642`); the selected segment's frame (`1141:../tabs/styles/segmented.css:290-293`); the press that squashes a disc to 40.1 by 38.1 px (`1141:DockControl.vue:137-138`); the hover that weakens a selected seat (`study/edges.log`, 1.38 to 1.29). Questions 18, 21 and 23 of `OWNER-READ.md` close: a hover no longer sits 1.06 to 1.13 from the current seat, and in dark the two no longer share a fill.

## 3. A seat's colour

**Its name is `--seat-tone`.** A site sets it on a seat, or on the dock for every seat, to any colour. BM-2 called it `--plate-tone` and drew the hover in it too. No build ever shipped that name (`git grep` on the three builds), and here the hover stays the ink, so the new name says where the colour goes. It is one name added, and section 6 removes ten.

**One per page.** Only the mark draws it, so one seat in a dock is coloured at a time: the current one. Apple gives the same advice: "When every element is tinted, nothing stands out" (`STUDY.md`, part B).

**Glass sets the lightness and caps the chroma; the hue is the site's.** The mark is `--seat-tone` at lightness 0.47 in light and 0.76 in dark, with chroma let through up to 0.2. The theme toggle already draws its sun and its night this way (`wi8:../dark-mode-toggle/dark-mode-toggle.css:75`, `:80`). At those figures the word reads 4.97 or more in light and 5.25 or more in dark for every hue, and the palette's ten section colours, at their light or their dark values, read 5.3 to 7.1 (`design/tone.log`). Without the cap a saturated green in light would fall to 3.92, so the cap is part of the rule.

**It eases.** When the current seat changes, the mark's colour turns from the old seat's to the new one's over 200 ms on `--ease-standard`, starting with the mark's travel.

**Which Safari.** The rule is one relative colour with a `min()` in it, first run by Safari 18.0 (`STUDY.md`, part C). It sits in `@supports` for that exact form. An older Safari draws the uncoloured mark, which meets the same floors.

**Why this waits for 12.0.0's glass.** The same marks against the glass of the builds read today, over the warm figure page (`design/tone.log`, last block):

| Glass | The ink against it | A coloured mark against it, lowest |
|---|---|---|
| v11.4.1, light | 11.60 | 4.20 |
| v11.4.1, dark | 2.81 | 1.32 |
| the redesign, dark | 4.61 | 2.17 |
| 12.0.0's, dark | 9.49 | 4.44 |

The published dark dock is too light for its own white icons, which is what question 10 found. No fill can tell a state at 3:1 on it. The mark's contrast comes with the firm glass 12.0.0 already rules: the card at 0.892 in light, as `v12.json` reads it, and 0.872 in dark.

## 4. Motion

### The one device

The motion study's capsule window (`docs/tranches/BM/study/DESIGN.md` section 3), kept whole:

```
the window: the part's own element, which clips         ╭──────────────────────╮
the glass: its ::before, the same capsule, slid    ╭──────────────────────╮
what shows: a capsule, shorter by the slide             ╭─────────────────╮
```

Each end is set by one `translate`: the near end by the window's, the far end by the glass's. A capsule seen through a capsule of the same height is a capsule at every width down to the circle. No node is added, and nothing is scaled or resized. It carries the dock's glass, the mark, and a seat wider than a disc.

**One axis at a time.** Two translates can hold four round corners only while one axis rests. A dock taller than one row that must change both (two rows folding to a disc) sheds its rows first and folds second, and opens the other way round. Each leg is the same motion on the same clock.

**The hairline.** The study's sketch draws none. The glass's hairline is its own border. At the window's end the same border is drawn by the window's `::after`, a half capsule, in the place the grain leaves when 12.0.0 removes it (`PLAN.md` 3.20, the plate grain). The shadow is section 9's.

### The four motions

**The clock.** Every travel rides the dock's spring (response 0.30 s, damping 0.88; `12:composables/motion/spring/springPresets.ts:85-87`). Glass's keyframe player (`12:composables/motion/spring/playSpring.ts`) samples that spring once and hands the keyframes to `element.animate()`. A turn-round starts from where the part is drawn and at the speed it has. Every travel reaches 90 % at 159 ms and draws at most 0.137 of its distance in one 60 Hz frame. Its stop depends on its distance (`design/clock.log`), and no frame passes the rest. Fades ride `cubic-bezier(0.4, 0, 0.6, 1)`, and reduced fades `--exit-curve`.

| Motion | Start | Travel | Stop | Reduce Motion |
|---|---|---|---|---|
| **Fold** | 2.4 s after a hover leaves, 6 s after a press (`wi8:constants.ts:61`, `:65`) | the glass's far end comes in on the window's two translates. The seats stand still and the glass's edge cuts each as it passes. When the fold is half done the first seat and the folded face trade places: one fades out over 90 ms, the other fades in from 45 ms over 120 ms | within half a pixel at 339 ms for a 184 px fold, 407 ms for 429 px. The row then takes `inert` | the two faces cross in place inside 150 ms and the glass's ends ease on the same clock. Nothing else travels |
| **Open** | at once on a press or focus, 60 ms after a pointer settles (`wi8:constants.ts:46`) | the fold run backward. The trade starts at once | the same clocks | the same |
| **Capsule parting** | with the open, on its clock | the seat's glass starts inside the dock's end and slides out by its width and the gap. It keeps its own size, so one translate moves it. The two pieces are the solid card inside one layer whose `opacity` is the glass's strength, so where they overlap nothing is drawn twice and they read as one piece of glass dividing | with the dock's end | the seat fades in where it rests, 150 ms, after the glass's ends have eased |
| **The moving mark** | on the press that chooses | the mark slides to the chosen seat, through the seats between. Where two seats differ in width it is a window too. The leaving seat's icon turns back to the ink at once, and the arriving seat's turns to the card's colour when the mark's edge reaches its centre, each over 120 ms | 231 ms for one 48 px step, 383 ms for 300 px | the mark fades across in 150 ms and the two icons trade on the same clock. A keyed choice does the same |

A press on a seat while the mark glides sends it to the new seat from where it is. A seat that arrives in or leaves an open dock uses the same parts: the glass makes room on the window, the seats that shift ride one `translate` each, and the arriving or leaving seat fades where it stands in 120 ms.

The one layer is the node `restraint.md:246-248` already allows a dock with a seat beside it. The goo, the filter that fillets the two pieces as they part, stays as the study planned it (BM-12): on only if its own gates hold, a neck on five frames and no frame gap the filter adds. The parting above needs no filter and is what ships if they do not.

### What runs per frame

Counts are main-thread work in Chromium between the first moved frame and the last. Today's are `STUDY.md` A4.

| Motion | Today, v11.4.1 | Today, the redesign | This design |
|---|---|---|---|
| open: frames with layout / with script | 3 of 30 / 30, 2.3 ms each | 34 of 48 / 48, 0.2 ms each | 0 / 0 |
| open: elements restyled per frame | 70 | 46 | 0 |
| the moving mark: frames with layout | 45 of 48 | 32 of 49 | 0 |
| the moving mark: elements restyled per frame | 95 | 90 | 2 seats, for the icons' 120 ms |
| at rest | 0 | 0 | 0, and no `will-change` left on |

Each change costs one layout and one batch of writes on its first frame (the root takes its new box; six `animate()` calls at most), and one write when it lands. The only page-thread work during a travel is colour: two icons for 120 ms, and the mark's own colour for 200 ms when a tone changes. `motion-canon.md` P5 allows a colour of 200 ms or less.

### Facilities, each with its first Safari on iOS

Glass's floor is Safari 16.4 (`vite.targets.ts:8`). Versions are `STUDY.md` part C's unless marked.

| Facility | First Safari | Used for |
|---|---|---|
| `translate`, `scale` | 14.5 | every travel, the plate's growth |
| `opacity` | before 16.4 | every fade, the plate's strengths, the glass's strength |
| `element.animate()` with sampled keyframes | 13.4 | the keyframe player. `STUDY.md` part C: keyframes with ordinary easing between them run on WebKit's compositor on every supported version |
| `cubic-bezier()` transitions | before 16.4 | hover, press, the trade |
| `overflow: clip` | 16.0 (my figure, not the study's) | the window |
| an outline that follows `border-radius` | 16.4 (my figure) | the focus ring on a capsule |
| `oklch()` | 15.4 | the mark's colour |
| a relative colour with `min()` | 18.0 | `--seat-tone`, behind `@supports` |
| `filter: drop-shadow()` | before 16.4. Whether WebKit keeps it off the page's thread here is unread | the shadow, section 9 |

Left out, with the reason: `linear()` curves (no shipped Safari runs one on its compositor, `STUDY.md` finding 6); view transitions (page-wide, and Safari has no `Element.startViewTransition`); scroll-driven animation (the fold is a state, not a scrub); anchor positioning (it would lay the page out for each frame of the mark); `corner-shape` (no capsule needs it); `backdrop-filter` on anything inside a dock.

## 5. Glass items outside the dock

The same three clauses: the shape is the part's own, one mark with one edge, and a ring that hugs. Corners on a page stay as the order of 15 December left them; `RULING.md` keeps that order for items on a page.

| Item | What ships | Under the law |
|---|---|---|
| a segmented strip | the selected option is a fill with a 1 px frame round it (`1141:../tabs/styles/segmented.css:316-328`), so one option reads two edges (`STUDY.md` A3) | the frame goes. The option is the mark: a full fill, the word in the card's colour, moved by `translate`, an option's colour through `--seat-tone`. Its corner is the control's on a page and a capsule in a dock |
| a glass Button | its own blur, two rims and a shadow (`1141:../../styles/glass/glass-capsule.css:61`, `:70-73`). Set on a Popover or a dock it keeps all four: glass on glass, the root of the owner's second ring | seated on another part's glass (`[data-seats]`, `.glass-dock`) it draws no blur, rim or lift of its own. One rule beside the track's, `12:styles/glass/glass-capsule.css:112` |
| a Popover | its content already seats its controls (`12:components/popover/PopoverContent.vue:202`) | its corner stays the surface's: a capsule is for a one-row part. Opened from a seat it stands clear of the dock's glass (BM section 6.3). Nothing new |
| the focus ring, seated | 2 px off the control (`12:styles/tokens/scale-paper.css:45`) | offset 0 wherever a control sits on another part's glass. On a bare page it keeps its 2 px |

## 6. What is deleted

Code lines by the budget's rule, counted on the redesign.

| Deleted | Where | Lines |
|---|---|---|
| the three shapes and their corners | `wi8:styles/shell.css:342-381`, `styles/shape.css:12-14`, `styles/run.css:727-753`; the `shape` prop, `composables/useDockShellProps.ts:75`, `:171` | 38 |
| the seat corner and the line round the current seat | `wi8:styles/dock.css:269-295`, `:340-342` | 19 |
| the row's corner animation and its four keyframe sets | `wi8:styles/run.css:796-925`, `:979-1025` | 126 |
| the mark's writer and its rules: five custom properties a frame, a layout read a frame | `wi8:composables/useDockRunMark.ts`, `styles/run.css:633-668` | 241, less the two small tests of what is a seat (`:59`, `:64`), which stay |
| the script that writes `inset`, `border-radius` and `clip-path` on every frame | `wi8:composables/useDockBody.ts` | 1,289. The study's fold already removes it (BM-11) |
| the capsule's bud and neck, written per frame | `wi8:styles/capsule.css`, in part | 148 in the file |
| already planned for removal, and needed here: the grain, the press spring, the layer switcher, the call-to-action seat, the luminance clamp | `PLAN.md` 3.20; BM-9 | 28, a few, 135, 25, 59 |

Added: the window's rules, the mark's two colours, `--seat-tone`'s rule, the ring's scope, and the script that starts a travel. **A ceiling, held as gate 13: under 400 code lines for all of it.** Past it the build stops and comes back to design.

The dock is 6,719 lines today. With these rows it lands near 5,150: 6,719 less 424 for this design's own rows, less 1,289, less about 250 already planned, plus the 400 at most. That is under the 6,952 of the dock the owner has today and still over 11.1.0's 4,741, so question 26 stays his.

Names: one added (`--seat-tone`). Ten removed in 12.0.0: `shape`, `--dock-card-radius`, `--dock-control-radius`, `--dock-layer-tab-radius`, `--dock-active-shadow`, and the dock's five fill tokens (`--dock-control-hover-bg`, `--dock-control-active-bg`, `--dock-control-press-bg`, `--dock-layer-switcher-active`, `--dock-active-bg`). `PLAN.md` 3.20 left those five open, and this design answers it: the plate reads the library's two strengths and the mark reads the ink or `--seat-tone`, so no site sets a fill.

## 7. What each site changes

Sources: `STUDY.md` A5 for what each passes today, `RULINGS-14.md`'s drafts for the lines. The drafts told every site its round ends would become a 10 px corner. That is reversed, and each draft loses that paragraph.

| Site | In 11.5.x | By 12.0.0 |
|---|---|---|
| atlas | nothing breaks. Its `card` and `rounded` docks draw capsule ends, and its 6 px seat corners stop applying (`recipes/containers.css:49-50`, `DockPlate.vue:170`) | delete `shape` from its docks and the two corner tokens; the 28 px pin can go |
| fourier | its `card` stage controls take 28 px corners for 24 (`AnimationControls.vue:392`) | delete both `shape` attributes |
| speedtest | its result strip stops being square: the dock no longer reads `--radius-dock` (`SurveyResultDock.vue:259`) | delete that line and `shape` |
| Home Assistant, gaggle, gregg, parkway, the invitation | no change of look: each asks for the capsule already | delete `shape="pill"` |
| daraksha, keyframes.js, value.js, slides, words, muster, bbnf-lang, dns-analysis | nothing. Each passes no `shape`, and each would have turned square on the redesign's default | nothing for shape |
| daraksha | | its ring round the selected page (`SiteDock.vue:520-530`) goes with `--dock-active-shadow` |
| gregg, gaggle, atlas | | their own current and hover fills go with the fill tokens (`RULINGS-14.md`, the gregg, gaggle and atlas drafts) |
| the invitation | | its seats draw their own edge (`.home-seat::before`, `styles.css:3096-3104`): a second outline of the site's making, to delete |
| Home Assistant | the house can colour the current tab today through `--dock-control-active-bg` (`1141:styles/controls/icon-button.css:218-219`, `1141:styles/controls/tab-button.css:124`) | one `--seat-tone` a tab, the room's colour |

The house's other two lines are not the dock's glass. An aurora behind each page is the aurora lane's. "Scrolling sometimes expands the dock and jitters the page" is unread here: the redesign already stops a page scrolling under a still pointer from opening a dock (`wi8/OWNER-READ.md:16`), and whether that is the house's case needs one look at its dock.

## 8. The rows, by release

**11.5.x, on v11.4.1's dock. No name is removed.**

1. The glass keeps its capsule at every scroll position: the cut corner, its keyframes and the buttons' matching clip go (`1141:styles/run.css:802`, `:920-1003`, `:1092-1217`; 160 lines).
2. Every `shape` value draws the law, and a taller dock takes the one-row end (`1141:styles/run.css:791`, `:801`, `:814-821`; `styles/shell.css:462-519`; `styles/morph.css:189-208`; 34 lines).
3. Seats are capsules: the theme toggle, a segment in a dock, a layer tab, a Select's trigger and a glass Button in a dock (`STUDY.md` A2's rows).
4. The selected icon seat is one shape: no blur of its own, the fill to its edge (`1141:../../styles/glass/glass-capsule.css:61`, `:146-151`), no weaker hover, and a press that keeps a disc round.
5. The focus ring hugs its seat (`1141:styles/index.css:260`).
6. The mark moves by `translate` on the keyframe player, which v11.4.1 already carries (`1141:composables/useDockRunMark.ts:182-186` and `1141:styles/run.css:670-677` go).

The segment's 1 px frame stays in 11.5.x: it is that seat's only 3:1 until the full mark arrives.

**12.0.0, in the lanes `PLAN.md` already has.**

| Lane | Rows |
|---|---|
| dock-names | `shape`, the corner tokens, the fill tokens and `--dock-active-shadow` removed. When the redesign merges, its `rounded` default, its seat corner and its line do not survive |
| dock-plate | the mark at full strength with the card's colour on it; `--seat-tone`; the ring in the ink at offset 0; the strip's frame out, in a dock and on a page |
| dock-fold | the window, the hairline's two pieces, the four motions, the per-frame script out, the ceiling |
| goo | the two pieces as one layer at one strength; the filter only on BM-12's gates |

Two precept lines change with it. The plate's "full strength, held" for on and current becomes the mark (`affordance-map.md:71`, `:80-84`). And `motion-canon.md:197-198` names Safari 27.3 for `linear()`, where the study found no shipped Safari.

## 9. Where the evidence cannot decide: the shadow

A window clips its glass's shadow, and a shadow on the window's own box is the wrong shape. Two forms:

- **A, chosen.** One `filter: drop-shadow()` on the glass layer. It follows whatever shows, the parted capsule included, and it is one paint where the redesign's glass has a shadow and two rims (`wi8:styles/dock.css:96-98`). It is possible only because 12.0.0's dock samples no backdrop. Unread: whether WebKit applies it on its compositor while the layer's children move. The simulator's Safari can show it (section 10).
- **B, the retreat.** No cast shadow on a dock. In light the hairline and the fill carry it. In dark the published shadow is 12 % of near-black on a dark page already (`v12.json`).

Gate 9 decides between them on the build. Nothing else in this design waits on it.

## 10. Gates

Each is read in headless Chromium and in Playwright WebKit unless it says otherwise, light and dark, at 390 and 1440, on the eleven dock pages of the demo. Gates 1 to 4 and 11 are read again in the iOS 26.5 simulator's Safari, as `RULING.md` sets out: it shows Safari's behaviour, and no frame time is taken from it. Once 12.0.0's dock samples no backdrop (BM's gate G-6), Playwright WebKit, which draws no blur, shows the same glass Chromium does. Gates 1 to 4, the mark's rows of 9 and 10, and 14 hold for 11.5.x; all fourteen for 12.0.0.

| # | Reads | Passes when | Must fail on |
|---|---|---|---|
| 1 | the glass's computed corner, folded and open, with `shape="rounded"`, `shape="card"`, `--radius-dock: 4px` and `--dock-card-radius: 2px` each set (`study/shapes.mjs`) | every reading is half the one-row height, within 0.5 px | v11.4.1: 10, 16 and 24 |
| 2 | the glass's painted outline on every frame of a fold, an open, a parting, and a 390 px row scrolled end to end | each frame lies within 0.75 px of a rounded rectangle at the end radius | the redesign at `ff630cb33`; v11.4.1 at 390 |
| 3 | every seat's and the mark's computed corner in a dock | half the seat's height or more | v11.4.1's toggle, segment and layer tab: 6, 6 and 4 |
| 4 | outlines per seat at rest, hover, press and focus (`study/edges.mjs`), and computed `backdrop-filter` on every seat in a dock | one edge per seat; under focus one more, at 0 to 2 px, with none between; `none` on every seat | v11.4.1: edges at -4 and 0. The redesign: -1 and 0 |
| 5 | the current seat's fill against the glass, in pixels, on every witness ground, with no tone and with each of the ten section colours | 3 or more | every build today: 1.12 to 1.54 |
| 6 | the word and the icon on the mark, in pixels; and `node design/tone.mjs` | 4.5 or more for a word, 3 for an icon; the script's last line prints 3 and 4.5 or more | the cap taken out: 3.92 |
| 7 | the focus ring's 2 px band, focused against unfocused, on a current seat and on another | 3 or more over the whole band | v11.4.1 in dark: 2.27 |
| 8 | seats painting a tone at any frame, across a move of the mark | one at most | a build that tints the hover |
| 9 | Chromium's trace over a fold, an open, a parting and a move of the mark (`study/trace.mjs`) | after the first frame: 0 frames with layout, 0 with script, and no paint but the two icons' and a tone's. With form A's shadow on, the same | the redesign: 34 of 48 with layout |
| 10 | in both engines, during the same four motions: the properties `document.getAnimations()` lists, the `requestAnimationFrame` callbacks the dock registers, and style writes on the dock's nodes | only `translate`, `opacity` and the two colours; 0 callbacks; 0 writes between the first frame and the landing | the redesign: a callback a frame |
| 11 | frames of each motion and of hover, press, focus and a tone change, both ways, and again under Reduce Motion | no leg draws more than two fifths of its change in one 60 Hz frame, none is shorter than five frames, the first and last frames are the rests; reduced, nothing translates but the glass's ends and no fade passes 150 ms | a build with the trade's fades removed |
| 12 | the dock's sheets and script, by `git grep` | no `linear(`, `animation-timeline`, `corner-shape`, `anchor(` or `backdrop-filter` under `.glass-dock`; one `@supports`, the tone's; no `shape` prop | the redesign: `wi8:styles/run.css:847` |
| 13 | `codelines.mjs` and the names counter on the dock folder | the added lines under 400; the total under the lane's starting count; fewer names than today's 79 | |
| 14 | each site's build against the packed tarball, and a grep of each for `shape=` on a dock and the removed tokens | every build passes; 0 hits at 12.0.0 | |

Gate 9's shadow is read once more in the simulator's Safari, with Web Inspector's layers open on it: whether the shadow's layer repaints as the glass moves. That reading can move form A to B and holds nothing else.

## Questions for the owner

Each has a default, and the work goes on with it.

1. **The mark outside a dock.** A segmented strip on a page takes the same full mark, and loses the thin frame 11.3.1 gave it. Default: yes, one mark everywhere.
2. **A site's own square until 12.0.0.** In 11.5.x `shape="card"`, a low `--radius-dock` and atlas's 6 px seat corners stop drawing, though the names stay. Default: yes, by "never ever".
3. **The goo.** It paints on the page's thread while it runs, by your order of 12 November. "Highly performant always" may end that licence. Default: the parting ships without the filter, and the filter joins it only if BM-12's gates hold.
4. **The status dot.** The green dot in your picture is a disc with a ring in it. Its seven outlines tell seven states without colour (`1141:../status-dot/StatusDot.vue:105-124`), so this design leaves it. Default: left alone.
5. **A frosted dock.** 12.0.0's dock samples nothing, by your word of 11 November (O-260). If "glass-like" asks for the blur back on the dock, the window first needs one reading the study never got: that a blurred glass keeps its blur inside a moving window (BM section 3). The simulator's Safari can give it. Default: no blur, as ruled.

## Not read

- Anything in a browser. Every figure here is arithmetic or the study's.
- Safari, in the simulator or on a phone, for the compositor claims and for form A's shadow.
- The house's dock, for the jitter.
- Each site at its ref of the day: section 7 stands on the study's reading and on the drafts of 24 December.
- The 400-line ceiling is a bound this design sets, not a count of code that exists.
