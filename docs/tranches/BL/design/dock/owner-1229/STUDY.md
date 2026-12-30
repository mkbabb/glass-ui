# The dock: what draws a square, what draws two rings, and what iOS 27 and Safari offer

2026-12-29, 22:26 to 23:10 by this Mac's clock. Seat: study. Model: claude-opus-5-6, from its own system identity. Nothing in `src/` was changed.

Builds read: **11.4.1** (tag `v11.4.1`, c7432612c, port 5613), **12.0.0** (`release/12.0.0`, 5d01bf65a, port 5611), **the redesign** (`bl/dock/wi8`, ff630cb33, port 5612). `diff -rq` over `src/components/dock` finds one file different between 11.4.1 and 12.0.0 (`useDockState.ts:796`, an attribute name), so a dock line given for 11.4.1 holds for 12.0.0 at the same number. Dock paths below are short for `src/components/dock/`; the stylesheets are in its `styles/`.

Tools, all in `study/`: `cap.mjs` (crops and every painted box), `edges.mjs` (counts outlines and contrast), `shapes.mjs` (corners by shape, and at 390 px), `trace.mjs` (work per frame), `wk.sh` (WebKit crops). Numbers are from Chromium 2x, headless, unless a line says WebKit.

## The findings first

1. **The published dock is already square on a phone.** On 11.4.1 a dock whose buttons run past its width swaps its 28 px ends for 10 px ones as it scrolls. In the middle of the scroll all four corners are 10 px. No `shape` is passed; it is the default capsule.
2. **The published dock already holds square buttons.** The theme toggle and the segmented choices have 6 px corners inside the capsule.
3. **The double ring on 11.4.1 is the button's own blur.** The redesign cures that one and draws another: a 1 px line round a 6 px square, and the keyboard's ring outside it.
4. **Fill alone never reaches 3:1.** The selected fill reads 1.12 to 1.54 against the dock on all three builds. Apple's own pill reads 1.08 and 1.22 in the two pictures measured. Apple tells the state with the icon's and word's colour.
5. **Nothing the dock moves is on Safari's compositor today.** A frame callback writes styles for each frame. The redesign's open lays the page out in 34 of 48 frames where 11.4.1 does in 3 of 30.
6. **`linear()` does not run on the compositor in any shipped Safari.** WebKit's post of 17 December puts it in the Technology Preview only. `motion-canon.md:197-198` and `scheme-spring.css:21` say 27.3 and are wrong.

## Part A. The dock as it is

### A1. Every rule that gives a dock a corner under its capsule

`shapes.mjs` sets each shape on the demo's docks and reads the plate's computed corner. A 56 px capsule needs 28, the 68 px rail 34.

| Case | 11.4.1 and 12.0.0 | Redesign |
|---|---|---|
| `shape="pill"`, one row | 28, rail 34 | 28, rail 34 |
| `shape="rounded"`, open | **10** | **10, and it is the default** |
| `shape="rounded"`, folded, with a button kept beside the face | **16** | **10** |
| `shape="card"`, open | **24** | **10** |
| `shape="card"`, folded | **16** (rail and row) | **10** |
| default shape, 390 px, scroll at start / middle / end | left 30 right **10** / **all 10** / left **10** right 30 | all **10** |

The rules, 11.4.1 (and 12.0.0):

- `useDockShellProps.ts:77` offers `pill`, `rounded` and `card`; `:175` defaults to `pill`.
- `run.css:801` is the capsule: `min(--radius-dock, half the cross size)`. `--radius-dock` is a stadium (`src/styles/theme/radius.css:170`; 12.0.0 `:149`). A site that sets it low gets a square dock: this token is a second way in.
- `run.css:814-816` rounded is `--radius-card`, 10 px, cut end 4. `run.css:819-821` card is 24 px, cut end 10.
- `run.css:802` gives even a capsule a cut corner, `--dock-cap-cut: var(--radius-card)`, 10 px. `run.css:981-1003` runs it on the plate from the run's scroll (`gl-dock-cap-*`, keyframes `:1092-1154`), and `run.css:920-930` runs the matching clip on the buttons (`:1161-1217`). This is finding 1.
- `shell.css:462`, `:474`, `:487`, `:499` repeat rounded and card for each direction. `shell.css:517-519` puts a squircle on card.
- `morph.css:189-190` and `:207-208`: a folded dock that is not a pill is a circle, or 16 px when it keeps a button beside it.

The redesign:

- `useDockShellProps.ts:171` defaults to `rounded`.
- `run.css:746-751`, `shell.css:342`, `:347`, `:357`, `:362` give 10 px. Card reads `--radius-dock-card`, now 10 px too (`radius.css:176`), so two of the three shapes draw one thing.
- The scroll swap of the plate is gone. `run.css:979-1023` still rounds the buttons' clip from the scroll.
- `composables/useDockBody.ts:1085-1090` eases the corner between two rests for rounded and card, and holds a capsule in every frame for a pill.

**A taller dock, the other way.** `run.css:801` takes half the *measured* height on 11.4.1, so a two-row pill becomes a taller stadium and not a one-row end. `RULING.md` asks for the one-row end. The redesign separates the two cases (`run.css:729`, `:736`). Atlas was told on 11.4.1 to pin `--radius-dock: 28px` for this; a cure at the root makes the pin unneeded and leaves it harmless.

![11.4.1 on the left, the redesign on the right, 390 px wide, scrolled to the start, the middle and the end](study/fig-phone-ends.png)

### A2. Every rule that gives a seat a corner under its capsule

A 40 px seat needs 20.

| Seat | 11.4.1 | 12.0.0 | Redesign |
|---|---|---|---|
| icon, tab, trigger buttons | 20 (`controls/icon-button.css:57`, `tab-button.css:51`, `triggers.css:56`) | 20 | **6** by `--_dock-seat-corner` (`dock.css:290-295`, read at `icon-button.css:59`, `tab-button.css:52`, `triggers.css:58`, `:96`, `dock.css:329`) |
| the gliding mark | takes the seat's corner less its inset (`useDockRunMark.ts:143-156`) | same | **6** |
| segmented choice and its indicator | **6** (`src/components/tabs/styles/segmented.css:52`, `:228`, `:241`, used at `:275`, `:374`) | **6** (`:51`, `:234`) | **6** |
| theme toggle: hover plate and focus ring | **6** (`dark-mode-toggle.css:13`) | **6** (`:13`) | **6** (`:15`, `:32`) |
| layer switcher's tabs and indicator | **4** (`layer-group.css:240`, `:351`) | **4** | **4** (`:146`, `:242`) |
| a glass Button or Select placed in a dock | **6** (`button/styles.css:82`, `control-surfaces.css:43`) | **6** | **6** for the select |

`--dock-control-radius` is a third way in: any site may set it.

![Square seats in the capsule: the theme toggle pressed and focused on 11.4.1 and 12.0.0, then the segmented choice on 11.4.1 and on the redesign](study/fig-square-seats.png)

### A3. Every case where one seat paints two outlines

`edges.mjs` walks out from the seat on 24 to 28 lines and lists each place the colour turns. One shape gives one. A 1 px line gives two (its two sides), a focus ring adds two.

| Case | Where | What draws the second outline |
|---|---|---|
| Selected icon button, 11.4.1 and 12.0.0: a disc in a disc | turns at -4 and 0 px (12.0.0 light is opaque, so the outer one shows only when pressed) | `src/styles/glass/glass-capsule.css:61` gives the button `backdrop-filter: blur(20px) saturate(1.5)` over all 40 px. `:147` clips the fill to 32 px, with `:150`'s 4 px padding. 12.0.0: `:67`, `:157`, `:160`. `study/cause.log`: without the filter the band equals the dock |
| Selected seat, redesign: a frame round the fill | -1 and 0 px on icon, tab, segment and mark | `--_dock-current-edge`, `dock.css:273`, painted at `:284`, `:341` and `run.css:642`, `:666` |
| Selected segment, 11.4.1 and 12.0.0: a frame round the fill | -1 and 0 px | `segmented.css:290-293` in a dock, `:316-328` elsewhere |
| Focus on a selected seat, all builds: a ring round a disc, or round a framed square | adds 2 to 4 px outside | `styles/index.css:338-339` (redesign `:268-269`), 2 px line at 2 px offset. On the redesign that makes three nested outlines |
| Focus on the theme toggle | a rounded square ring in a capsule | `dark-mode-toggle.css:36-37` (redesign `:50-51`) |
| Focus on the current pager dot | a circle round a disc | `src/components/pager-dots/PagerDots.vue:752` |
| A framed icon in a framed seat (Grid, Table) | drawn by the icon | redesign: icons are nine tenths of the seat (`src/styles/tokens/sizing.css:184`), so the icon's own square sits just inside the frame |
| Status dot in the folded face: a ring in a disc | 9 px mark | `src/components/status-dot/StatusDot.vue:112-120`, `:221-222`; it is a dock item in the owner's picture |
| `data-tier="secondary"` seats | border and shadow together | `tab-button.css:166-167`, hover `:178` (redesign `:152-153`, `:164`) |

Two smaller faults show in the same crops. Hovering a selected seat makes it **weaker** (1.38 to 1.29 in light, 1.22 to 1.13 in dark, 11.4.1). A press squashes the disc to 40.1 by 38.1 px, an ellipse (`DockControl.vue:137-138`, a stretch of 1.03 with a 0.04 shrink; redesign `:133-134`).

![One selected seat. Columns: rest, hover, press, focus. Rows: 11.4.1, 12.0.0, the redesign in light, then the same in dark](study/fig-selected-seat.png)

**Contrast of the current seat against the dock** (fill / strongest mark):

| | 11.4.1 light, dark | 12.0.0 light, dark | Redesign light, dark |
|---|---|---|---|
| nav tab | 1.37, 1.24 / the same | 1.39, 1.24 / the same | 1.24, 1.14 / 2.89, 3.01 |
| dials segment | 1.26, 1.41 / 3.68, 2.12 | 1.02, 1.41 / 3.83, 2.12 | 1.24, 1.14 / 6.47, 5.06 |
| action row | 1.34, 1.30 / the same | 1.39, 1.30 / the same | 1.22, 1.15 / 6.14, 5.76 |

The gliding mark reads lower than the same line elsewhere because it lands between pixels: its two sides sit at half a pixel. The keyboard's ring in dark on 11.4.1 and 12.0.0 reads 2.27 to 2.38 against the nav dock, under 3:1.

**WebKit.** Playwright's build draws no band on 11.4.1: it draws the dock's glass without its blur. So whether Safari on an iPhone shows the double disc is unread here; the source says it will. The square corners and the frame are the same in WebKit. Tab does not reach a button in that build, so the WebKit focus crops show no ring.

![WebKit, 11.4.1 light and dark, then the redesign light and dark, at rest above and after the focus step below](study/fig-webkit.png)

All eleven dock pages (ten in the sheets; the rail is in `shots/`), five states each: `study/sheet-v1141-light.png`, `sheet-v1141-dark.png`, `sheet-v12-light.png`, `sheet-v12-dark.png`, `sheet-wi8-light.png`, `sheet-wi8-dark.png`. Rows: canvas tools, nav, pager, transport, figure tools, chrome, capsule, dials, corner controls, action row. Columns: rest, open, hover, press, focus.

### A4. What runs per frame

One take each, Chromium's software lane: read the counts, not the milliseconds.

| Motion | 11.4.1 | 12.0.0 | Redesign |
|---|---|---|---|
| **Open** (canvas tools): frames with work | 30 | 33 | 48 |
| with layout / with paint | 3 / 29 | 3 / 33 | **34 / 34** |
| elements restyled, mean per frame | 70 | 71 | 46 |
| script in frame callbacks, mean per frame | 2.3 ms | 2.8 ms | 0.2 ms |
| **Fold**: with layout / with paint | 3 / 64 | 2 / 59 | **56 / 72** |
| **Moving mark** (nav): frames with work | 48 | 68 | 49 |
| with layout / with paint | **45 / 46** | **65 / 66** | **32 / 32** |
| elements restyled, mean per frame | 95 | 94 | 90 |
| **At rest** | 0 | 0 | 0 |

The fold's other means are left out: the tool's wait for the fold asks for frames of its own.

- **11.4.1's fold and open.** `useDockMorph.ts:104-107` writes `--dock-morph-t` on the root for each frame. It is registered to inherit (`styles/index.css:109-111`), so the dock's subtree is restyled, and `shape.css:104-154` turns it into scales. The plate's corner is undone by hand for the scale (`run.css:951-957`). Layout is spared, paint is not.
- **The redesign's.** `useDockBody.ts:1141-1204` steps its own spring in a frame callback; `write()` (`:1213`) sets `inset` and `border-radius` on the plate (`:1255-1256`, `:1270-1271`), `clip-path` on each region (`:1305`), `translate` on regions and seats, and `--dock-expand-t` on the root (`:1210`). `inset` on a positioned box is layout.
- **The mark, all three.** `useDockRunMark.ts:191-195` (11.4.1 `:182-186`) sets five custom properties on the run for each frame, which restyles every seat, and `run.css:633-640` spends them on `inset`, `width` and `height`. `layoutBoxOf` (`:123-130`) reads the seat's box and styles again in every frame, after the last frame's write: 0.24 to 0.63 forced layouts a frame.
- **The scroll.** `border-radius` driven by the run's scroll. WebKit does not run that property on its compositor.

In Safari each of these runs on the page's thread. WebKit's post says that thread updates at 60 Hz, while an accelerated animation may run at 120 and keeps going when the page is busy.

### A5. Sites that pass a square shape

`git grep` on each checkout's `origin/master`, as last fetched; nothing was fetched here.

| Site | Reading |
|---|---|
| **atlas** (origin/master e46ec711, 2026-07-16) | `shape="card"` on the vertical dock, `src/platform/chrome/dock/Dock.vue:214`; `Dock.css:61` pins its corner to 28 px. Its newer pushed branch `origin/release/8.0.0-rc.1` passes `card` twice, rail and phone bar (`Dock.vue:324`, `:392`) |
| **fourier-analysis** (origin/master 8fa4188, 2026-11-28) | `shape="card"` on the stage controls, `web/src/components/visualization/AnimationControls.vue:392`. Its app dock passes `pill` (`AppDock.vue:616`) |
| **speedtest** (origin/master 70b66790) | No square shape prop. `src/components/survey/SurveyResultDock.vue:259` sets `--radius-dock: var(--radius-card)`, which is a square dock by token |
| `shape="rounded"` | nobody, on any `origin/master` read |
| no `shape` at all | daraksha (5 docks), dns-analysis (6), keyframes.js, value.js, bbnf-lang, muster, slides, words. Each would turn square on the redesign's default |
| `pill` | hassio-config (`frontend/src/tiles/shell_dock.ts:304`) and gaggle-site, at their local HEAD |

parkway has no `origin` remote; its local branch passes `pill`. gregg is not a git checkout; its files on disk pass `pill` (`src/components/PageDock.vue:540`, `Figure.vue:1297`).

## Part B. The reference: iOS 27

What Apple says, with its date. The WWDC lines are from the transcripts on Apple's pages; no video was watched.

**The bar and its shape**
- A tab bar floats at the bottom, its items on one piece of glass. *Human Interface Guidelines, Tab bars*, changed 8 June 2026 ([source](https://developer.apple.com/design/human-interface-guidelines/tab-bars)).
- Glass takes a capsule by default; a rounded rectangle is for larger pieces "that would look odd as a Capsule or Circle". *Applying Liquid Glass to custom views* ([source](https://developer.apple.com/documentation/swiftui/applying-liquid-glass-to-custom-views)).
- "Capsules use a radius that's half the height of the container. And concentric shapes calculate their radius by subtracting padding from the parent's." *WWDC25 356*, June 2025 ([source](https://developer.apple.com/videos/play/wwdc2025/356/)).

**The selected item**
- In Apple's June 2026 pictures it is one capsule, inside the bar, with no line round it. Measured in the Music picture: the bar is 84 px tall, the pill 72, the gap 6 on each side, so the pill is about 86 % of the bar and shares its centre line.
- Its fill is faint: 1.08 against the bar. The icon and word turn from black to the app's red, 5.4 between the two inks, and the icon is a filled drawing.
- On a phone running iOS 27 (MacStories' review, September 2026, Music over red) the pill reads 1.22 against the bar, where iOS 26's reads 1.59. The review calls the selected tab "drastically more readable than last year's" ([source](https://www.macstories.net/stories/ios-and-ipados-27-review/2/)).
- **Icons with a circle round them are marked wrong.** "Borders (like outlined circle symbols) aren't necessary because the section provides a visible container." *HIG, Toolbars*, changed 16 December 2025 ([source](https://developer.apple.com/design/human-interface-guidelines/toolbars)). This is the owner's second rule in Apple's words.

![Apple's own pictures: the tab bar open, folded on scroll, its parts, and at the bottom the circled icons it marks wrong beside the bare ones it marks right](study/ref-apple-hig-2026.png)

**Shrinking on scroll**
- A site opts in, scrolling down shrinks the bar, and scrolling back or tapping a tab opens it. The bar folds into the current tab alone, a circle, with the accessory sliding in beside it. *HIG, Tab bars*; *Adopting Liquid Glass* ([source](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)).
- New in iOS 27: any tab may be named prominent and "is always visible, even when the tab bar collapses during scrolling"; navigation bars shrink on scroll too, by the system's own rule unless told otherwise. *WWDC26 278*, June 2026 ([source](https://developer.apple.com/videos/play/wwdc2026/278/)).
- Search is back inside the bar in iOS 27 (MacStories; Apple's open Music picture agrees).

**Merging and parting**
- Pieces of glass in one container blend when they come nearer than the container's spacing and part as they leave it. Each keeps an identity, so one shape changes into the next. *Applying Liquid Glass to custom views*; "like water droplets", *WWDC25 284* ([source](https://developer.apple.com/videos/play/wwdc2025/284/)).
- "Always avoid glass on glass." *WWDC25 219* ([source](https://developer.apple.com/videos/play/wwdc2025/219/)). 11.4.1's selected seat is glass on glass, and that is what draws its second ring.

**The answer to a press**
- "Instantly flexing and energizing with light"; a glow starts under the finger, spreads through the piece and onto glass near it (*WWDC25 219*). A button "scales and bounces" (*WWDC25 284*). Glass that appears does so by its bending of light, not by a fade (*219*).
- This meets two owner rulings of 9 November in `affordance-map.md`: no light that follows the pointer (C-2) and no press indent (C-39). The ruling of 29 December asks for iOS 27 in motion and glass. Which holds for a press is for the owner; a tone that eases across the one shape breaks neither.

**The glass, new in iOS 27**
- It scatters busy content more, has "a darkened edge along with brighter specular highlights", and a slider from ultra clear to fully tinted. *WWDC26 102*, State of the Union ([source](https://developer.apple.com/videos/play/wwdc2026/102/)); *MacRumors*, 10 June 2026 ([source](https://www.macrumors.com/2026/06/10/how-liquid-glass-is-changing-in-ios-27/)). The edge belongs to the bar, not to the seat.
- Colour: "Avoid tinting all your elements. When every element is tinted, nothing stands out" (*WWDC25 219*). The owner's one colour per page, on the current seat only, agrees with it.

**What I could not see.** iOS 27 on a device. Any video, so no duration, curve or overshoot is given here: Apple publishes none in the pages read. How the pill travels between tabs, and its look under a finger. The two contrast readings from MacStories are single points in a compressed picture.

## Part C. The platform

First versions are Safari on iOS from MDN's compatibility data 8.1.14 (17 December 2026), checked against Apple's release notes where a note exists. "Compositor" means WebKit runs it off the page's thread. Glass's build targets Safari 16.4 (`vite.targets.ts:8`). Apple's last count, 7 June 2026: 79 % of iPhones on iOS 26 ([source](https://developer.apple.com/support/app-store/)); there is no count for 27 yet.

| Facility | First Safari on iOS | On WebKit's compositor | Known faults and limits |
|---|---|---|---|
| `translate`, `scale`, `rotate` | 14.5 | Yes | A scaled capsule's ends distort. Counter-scaling them needs `border-radius`, which is page thread |
| `opacity` | long before 16.4 | Yes | - |
| `filter` | long before 16.4 | Yes | Costs with area |
| `backdrop-filter` | 18; `-webkit-` from 9 | Its animation, yes | One inside another draws twice, as 11.4.1's seat does. With 27.3's new system a blur did not animate right; fixed in Technology Preview 257, not named in 27.3's notes |
| `clip-path`, `inset()` with `round` | 10.3 | **No** | Corner rendering at some sizes fixed in 27.0; wrong arcs fixed in 27.3 |
| `clip-path: shape()` | 18.4 | No | Page thread |
| Web Animations, `element.animate()` | 13.4 | For the properties above | A `playbackRate` other than 1 is page thread until 27.3 |
| `composite: "add"`, `animation-composition` | 16 | **From 27.3** | Page thread before |
| `cubic-bezier()` outside 0 to 1 (a bounce) | long before 16.4 | **From 27.3** | Page thread before. Two keyframed legs of ordinary curves do it on every version |
| `linear()` springs | 17.2 | **No shipped version** | Technology Preview only (WebKit, 17 December 2026) |
| `@property` | 16.4 | No | An animated custom property restyles all that inherits it |
| `@starting-style`, `allow-discrete` | 17.5, 17.4 | By the property moved | Ran only on the first entry until 26.4 |
| View transitions, same page | 18 | Fades and transforms; a group's `width` and `height` are not (my reading of the rule above) | Page-wide: `Element.startViewTransition` is not in Safari. Old positions could be captured until 27.0 |
| Scroll-driven animation | 26 | From **26.4**, compositor properties only | Zero-length ranges fixed in 27.3. Long style stalls with shared timeline names fixed in 27.3 |
| `corner-shape` | 27.3 | No | Needed for no capsule. A layer with it can lose its shadow, fixed in Technology Preview 259 |
| `content-visibility` | 18 | n/a | Saves off-screen work. A dock is always on screen, so nothing to gain |
| Anchor positioning | 26 | No | Many fixes through 27.3 |
| `color-mix()`, `oklch()`, relative colour | 16.2, 15.4, 18 (`oklab` and `lab` forms 16.4) | No (paint) | A colour under 200 ms is allowed by `motion-canon.md` P5 |
| `contrast-color()` | 26 | n/a | Answers black or white; it does not promise 4.5:1 for a chosen hue |
| `overflow-anchor` (scroll anchoring) | 27 | n/a | Bears on the house's report that scrolling "jitters the page" when a dock grows in flow |
| `interpolate-size`, `calc-size()` | Not shipped | No | In Technology Preview 254. Layout in every frame anyway |
| `animation-trigger`, scroll-state queries, `border-shape` | Not shipped | - | Chromium only |
| `prefers-reduced-transparency` | Not in Safari on iOS | n/a | A site cannot read the iPhone's setting this way. `prefers-contrast` works from 14.5 |

Sources: [Threaded Animations in Safari 27.3](https://webkit.org/blog/18684/threaded-animations-in-safari-27-3/) (17 December 2026); release notes for Safari [26.0](https://developer.apple.com/documentation/safari-release-notes/safari-26-release-notes), [26.4](https://developer.apple.com/documentation/safari-release-notes/safari-26_4-release-notes), [27.0](https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes), [27.3](https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes) (14 December 2026); [MDN's data](https://github.com/mdn/browser-compat-data).

**What is safe on every Safari glass supports:** `translate`, `scale` and `opacity`, moved by a CSS transition or `element.animate()`, with an ordinary `cubic-bezier()` or keyframes. A spring with overshoot is keyframes with plain easing between them.

## What the design seat can take from this

Facts to build on, not a design.

- **What can go.** The `shape` prop's `rounded` and `card` (11.4.1 `run.css:814-821`, `shell.css:462-519`, `morph.css:189-208`), the cut corner and its four keyframe sets (`run.css:802`, `:981-1003`, `:1092-1217`), and on the redesign `--_dock-seat-corner` and `--_dock-current-edge`. Two sites pass `card`, and both docks are taller than one row, where the ruling's one-row end applies.
- **The seat's corner** is half its height, for the theme toggle, the segments and the layer tabs as well. In a 56 px capsule with 8 px padding a 40 px seat at 20 px is exactly concentric.
- **One shape:** no `backdrop-filter` on a seat inside a dock. The plate has blurred already.
- **3:1 without a ring** cannot come from a faint fill. It can come from the ink of the icon and word against the other seats' ink, as Apple does, or from a fill strong enough to read 3:1 itself. Colour as the only sign fails WCAG 1.4.1, so a filled icon, weight or the fill's shape must go with it.
- **Focus on a selected seat** needs one line that replaces the seat's edge, at zero offset, and 3:1 in dark, where today's reads 2.27.
- **The mark** can glide as one element with `translate` and a transition. Its width is the hard part: `scale` bends a capsule's ends, so either three pieces (two ends and a middle) move by transform, or the two pills cross-fade in place.
- **The run's end** still needs a sign that more buttons follow, once the 10 px cut goes. A soft fade of the last seat is one way; the plate stays a capsule.

## Not read

- Safari on a real iPhone, for the double ring, for any frame rate and for the compositor claims, which rest on WebKit's own text.
- The rail's current seat in `edges.mjs` (the rail was folded, so the seat was hidden). Its crops are in `shots/`.
- Frames between folded and open for the capsule's outline: `wi8/OWNER-READ.md` reports a true stadium within 0.75 px on an older build; not repeated here.
- A second take of the trace.
