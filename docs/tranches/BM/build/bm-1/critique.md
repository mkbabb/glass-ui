# BM-1, the critic's record

## Round 1 (2026-12-15 20:15, Opus `claude-opus-5-5`)

**Verdict: holds after fixes.** The face (row 1) and the one-mark rule (row 3) stand. The turn
(row 2) does what its witness reads, but the witness presses with `element.click()` and reads a
page with nothing named and nothing that re-reads its colours. With a real pointer, a glass
part that reads a token, or a named element, the turn takes away things v11.3.0 does. Six
blocking items, each measured on v11.3.0 and on the cure.

### What I ran

My own `git archive` of v11.3.0 without `docs/` (`trees/c1`, now deleted and logged), with the
cure applied; v11.3.0's `src` beside it; and the dock redesign's tip (`c11c4b6e6`) with the cure
stacked. Everything through `guarded`, WebKit under `--exclusive webkit`. Scripts and readings
are in `critic/`.

| Run | Chromium | WebKit |
|---|---|---|
| the lane's witness on v11.3.0 | 60 red, 5 green | 60 red, 5 green |
| the witness and `dock-host` on the cure | 85 of 85 | 85 of 85 |
| the same on the dock redesign's tip with the cure | 85 of 85 | 85 of 85 |
| `critic/r1-probe.mjs` on v11.3.0 and the cure | read | read |
| `critic/r1b-probe.mjs`, `r1c-probe.mjs` on the cure | read | read |

The rows apply in order and together on v11.3.0 and give the same tree as `cure.patch`. The
lane's tree equals `cure.patch`. The contract, dark and spring-authority unit files pass (50 of
50). The records pass the register lint. I did not rerun the whole unit suite, the types or the
byte builds.

### Blocking

**1. The page does not take the pointer during the turn, and a second tap is lost.**
CHANGELOG ("The page stays live and takes the pointer throughout"), the comment at the end of
`view-transition.css`, BM-1.md and row 2's turn back all rest on
`::view-transition { pointer-events: none }`. Both engines skip the live page in hit testing
while the root is captured, so a press lands on `<html>` (`r1-*.json`):

| Real input | v11.3.0 | the cure, Chromium | the cure, WebKit |
|---|---|---|---|
| second press on the toggle 60, 100 or 150 ms after the first, mouse | reaches the glyph; the page ends light | target `HTML`; the page ends dark | target `HTML`; ends dark |
| the same, touch | ends light | target `HTML`; ends dark | no click is sent; ends dark |
| a press on another button 50 ms into the turn | 1 click | 0 clicks | 0 clicks |

So every press in the 200 ms after a turn is lost, where v11.3.0 took it, and the turn back
cannot be reached with a pointer. Two sites already record this: atlas
(`src/platform/chrome/dock/site-transition.ts:16-21`, "a tap on the dock in that window did
nothing") and the invitation (`src/theme.ts`, "the browser sends every press to the root"); both
hand the press on themselves. The lane's SITES read both files and neither note is in its
record. *Needed:* a press during the turn reaches the control under it (a press on the toggle
turns the turn round; a press elsewhere is given to its control), a witness with
`page.mouse` and `page.touchscreen` in both engines, and the CHANGELOG, the CSS comment and
BM-1's claim made true.

**2. The toggle's own plate drops out and grows back on every mouse press.** The pointer rests
on the toggle; the turn takes `:hover` away and gives it back. On v11.3.0 the fill holds at 1
throughout. On the cure the plate goes from 1 to 0 and from full size to four fifths, then
returns after the pictures go: gone by 290 ms and back by 390 ms in Chromium, back by about
580 ms in WebKit (`plate through a press`). Under Reduce Motion it drops to 0 in Chromium and
holds in WebKit. That is a second motion on every press that nobody asked for, on the part this
wave is about. The hover cell in the witness never presses. *Needed:* the plate holds through
the turn, with a cell that presses with the mouse and reads the plate each frame.

**3. After a system or stored change, `isDark` turns before the class, so code that reads
colours on it reads the old theme.** A toggle writes the mode inside the update; a system or
another tab's change moves `isDark` at once and the class a frame later. `installDarkModeSync`,
a public export whose contract is that its callback "can safely re-read theme tokens", reads the
old theme after both (both engines):

| Change | v11.3.0 | the cure |
|---|---|---|
| system scheme | `oklch(0.813 …)`, class dark | `oklch(0.53 …)`, class light, `isDark` true |
| another tab | dark | old theme, class light |

It fires once, so a canvas keeps the old theme's colours until the next turn. fourier's resting
drawing has the same shape (`web/src/components/visualization/RestDrawing.vue:711-719`:
`watch(isDark)`, one frame, `readInks()`), and SITES lists nothing for it. *Root:* `isDark`
should turn with the class on every path, for example by reading a ref that the one apply writes
after the class and `color-scheme`. That also meets BM-1.md's "a part that reads `isDark` is
caught in the old picture too", which a system change breaks today.

**4. `FourierField` keeps the old theme's colour after every turn.** It resolves its `color`
token in a watcher on `isDark`, before Vue's post flush. v11.3.0 had already written
`color-scheme` there, so a `light-dark()` token read fresh. Row 2 moves that write into the
apply, so for `color="var(--section-color-5)"` the field reads `oklch(0.53 …)` on a turn to dark
where v11.3.0 read `oklch(0.813 …)`, after a tap, a system change and a stored change, in both
engines (`reads after …`, the `field` rows). Nothing reads it again. The root fix of item 3
covers this if the ref is written after the class. Any site watcher on `isDark` that reads a
`light-dark()` token takes the same loss. *Needed:* a cell on a glass part that reads a token on
the turn.

**5. In WebKit every named element vanishes for the turn and then pops in, and four letters say
otherwise.** Departure 1 measured that Playwright's WebKit paints no named element's new
picture, and un-named the glyph for it. The lane did not carry that to the sites. A box named
`hero`, through the cure's turn in WebKit: the old picture fades into the ground, the box equals
the ground at 190 ms (11, 10, 10), and it is (233, 230, 226) once the pictures go. Chromium
crosses it. These are named at all times: atlas's dock, which holds the toggle just pressed
(`Dock.css:325`); fourier's header (`AppDock.vue:917`); daraksha's dock
(`SiteDock.vue:758`) and grounds; gaggle's hero (`Hero.vue:40`). The gaggle letter says "Your
named hero crosses with the page"; fourier's says the header crosses. *A cure I tried:*
`:root[data-glass-theme-turn="view"] * { view-transition-name: none !important }` in the
components layer. The mark is set before the capture, so every named element rides the page's
picture: the same box then crosses frame for frame with the page in both engines, with and
without Reduce Motion (`r1c-*-unnamed.json`). It also ends the engine's skip when two elements
share a name, and takes atlas's dock group and daraksha's named groups out of reach of their own
unscoped rules, so part of those asks falls away. Rewrite the letters from the result.

**6. A turn back is lost when the engine ends the transition early.** `end()` clears the turn
without looking at where it was headed. Measured in both engines (`r1b-*.json`): a turn, a turn
back at 80 ms, then a site's own transition at 110 ms leaves the page dark; two turns in one
task on a page with two elements of one name leave it dark. v11.3.0 ends light in each, since
each write lands. *Needed:* when a turn ends with its target not the theme on the page, write
the target; with a cell.

### To fix in the same pass, not blocking alone

- **A stuck mark.** A turn made in the frame the old theme is written back finds the transition
  still active, so it lands at once, and the first turn's `end()` then leaves
  `data-glass-theme-turn="view"` on `<html>` for good (forced in both engines; a sweep of 16
  timings from 180 to 225 ms did not hit it). Every later transition of the site would run on
  the theme's clock and rules.
- **"Lands in that transition, as before" needs an engine that can say one is running.** With
  `:active-view-transition` and `activeViewTransition` taken away, glass starts a second
  transition inside the site's update and the site's is skipped (it lasted 11 ms in Chromium
  and 2 ms in WebKit). Glass's floor is Chrome 120. From memory, not read here, the selector
  came later than that and later than Safari 18.0. Narrow the CHANGELOG sentence or keep
  glass's own note of it.
- **Owner question 3 leaves out that the page cuts.** A turn pressed while a site's transition
  animates moves the ground from 251 to 83 in two frames and stays there. v11.3.0 cut there
  too, so it is no regression, but the question should say so.
- **Home Assistant's letter is unread.** It says the whole page crosses. Home Assistant puts its
  own theme on the page itself; whether that lands before glass's watcher runs, so that only
  glass's parts cross, was not read. Read it or say less.
- **`tests-visual/atlas-flip.spec.ts:59,117`** still looks for `.toggle-sun`, which row 1
  deletes. CI does not run it; update or delete it with row 1.
- **Stacking.** `bl/dock/wi8` has moved from `56e443d95` to `c11c4b6e6`. The stacking note
  still holds there: only `dark-mode-toggle.css` conflicts, and row 1's file with the plate's
  `background` on `--dock-control-hover-bg` passes every cell. `sheet-flip.browser.test.ts` is
  not on that branch yet, so row 2's test hunk waits for the merge onto 11.3.0.

### What held

- The witness bites: the same 60 cells are red on v11.3.0 and green on the cure in both engines.
- The face reads as designed in stills of the open dock (`critic/shot-*.png`). In light the
  palette's amber reads as a dark ochre; the dark crescent is about half the width of the
  sun. Both follow the ratified section 9 and are the owner's to see.
- 11.2.2's leave the pointer did not make stays green on the cure and on the redesign's tip.
- Under Reduce Motion the glyph's change sits under the 150 ms crossfade and nothing moves.
- The new public names, `--toggle-tone` and `data-glyph-mark`, are the ones BM-1.md allows.
- Rows 107, 189 and 191 are BM-2's, as LANDING says.

### What remains on disk

`critic/` (604 KB: the probes, readings, logs and stills). My tree is deleted and logged.

## Round 2 (2026-12-16 00:38, Opus `claude-opus-5-5`)

**Verdict: holds after fixes.** Round 1's six items are cured as their cells read them, in both
engines. One item blocks: in Chromium a press made in the frame or so the engine takes the old
picture loses its `pointerdown`, `mousedown` and focus, and only a synthetic click goes on, while
the CHANGELOG and two letters say every press reaches its control. The rest are record fixes and
small code edges.

### What I ran

My own `git archive` of v11.3.0 (`f4f316d1d`) without `docs/`, as its own git root, at
`trees/c2`, `node_modules` a link. Every run went through `guarded`, WebKit under
`--exclusive webkit`. Scripts and readings are in `critic/r2/`.

- Each row applies alone on v11.3.0; the four in order give the same tree as `cure.patch`, and
  that tree equals the lane's `trees/t`.
- The lane's witness: Chromium, the cure 89 of 89 and v11.3.0 78 red and 11 green; WebKit the
  same, 89 of 89 and 78 and 11 (`critic/r2/witness/`).
- `dock-host` and `sheet-flip` on the cure: 26 of 26 in each engine (`critic/r2/dockhost/`).
- The colour form's four cells six more times in Chromium: 24 of 24, the words at most 0.125 off
  the ground (`critic/r2/colour/`).
- Unit: `useGlobalDark`, the toggle's contract, `spring-authority`, `prm-no-resurrection`,
  `g-dock-seat-rule`, `darkModeSyncScript`: green. `public-surface`'s built-artifact arms need a
  `dist/` and were not run. `vue-tsc` is clean over `src`; the tests arm reds on
  `FourierField.smoke.test.ts`'s `@mkbabb/glass-ui/fourier-math`, which needs a build and which
  no row touches.
- `critic/r2/probe.mjs`, on v11.3.0 and the cure: a real mouse pressing, 0, 16 and 40 ms after the
  toggle, a button that answers `pointerdown` and a text field (CPU at 1 and 4 in Chromium); two
  Vue apps on one page, each with the toggle, light and dark; how long a second press waits on a
  page of 1,500 glass panels.
- The rows on `bl/dock/wi8` (`804f6829c`, still its tip): rows 0 and 3 apply, row 1's
  `dark-mode-toggle.css` does not, and row 2 applies but for `sheet-flip`'s test, which that
  branch lacks. LANDING's stacking note holds.
- The sites, read at the refs SITES names, for `::view-transition` rules, `isDark` writes and
  `toggleDark()` calls.

### Blocking

**1. A press in the capture's frame loses its pointer half, and the record says it does not.**
`critic/r2/probe/{cure,base}-chromium.json`, Chromium at full speed, the second press 0 ms after
the toggle's:

| | v11.3.0 | the cure |
|---|---|---|
| `pointerdown`, `mousedown` | the button | `<html>` |
| the button's `pointerdown` handler | ran once | never ran |
| focus | the button | `<body>` |
| `click` | the button, trusted | `<html>`, then the button, untrusted (handed on) |

The lane's own slowed probe (`readings/probe/plate-slow-cure.json`) has the same `<html>`
targets for presses up to 40 ms after the first at 4x and 60 ms at 8x. In WebKit none is lost
(`critic/r2/probe/*-press-webkit.json`), as LANDING says. So in Chromium a control that acts on
`pointerdown` or `mousedown` (reka's menu and Select triggers, Tabs, a Slider's thumb, a drag
handle) or a text field that needs focus loses a press made in that window, where v11.3.0 gave
it. The witness cannot see it: its "another control" counts clicks. CHANGELOG ("a press during
the turn reaches the control under it"), gaggle's letter ("a press during the turn reaches what it
was aimed at") and atlas's ("needs no such help here") claim more than that. *Needed*, either of:
hand on the press whole (its `pointerdown` and `mousedown`, focus, then its click) with a cell on a
`pointerdown` button and a text field in Chromium at 1x and slowed; or say what happens (in
Chromium, a press made in the first frame of a turn, longer on a slow device, reaches its control
as a click alone) in the CHANGELOG, LANDING and both letters, and put it to the owner with a
default.

### To fix in the same pass, not blocking alone

- **The glyph is crossed with its old self, and LANDING says its motion shows through.** BM-1.md
  asks for the opposite ("so its glyph tweens over the crossfade and is not crossed with its old
  self"). In the lane's WebKit film (`readings/r2-film/`), frame 4 (67 ms) shows the old sun's
  full rays at about half strength over the drawn-in rays, and their ghost is still faint at
  frame 8. Departure 1 has a reason (a captured new page takes no pointer), but the owner should
  see the strip: make it an owner question with the frames and a default, and amend departure 1's
  wording.
- **The colour form's cell, red once on the redesign's tip, enters the tag gate on an
  inference.** `scripts/release.sh` runs `test:browser`, in Chromium. LANDING reads the 0.452
  as "the capture of a paused transition's first frame, not the page" without a reading that
  shows it. On v11.3.0 it held in my 28 runs of the cell (0.125 at most). Read the cause on the
  redesign's tip, where the tag is cut, before the cell goes into the gate.
- **Two Vue apps on one page share mask ids, and in Chromium the second loses its crescent.**
  `useId` counts per app, so both apps' toggles get `v-0-night` and `v-1-night`. With the first
  app's toggle hidden (`display: none`), the second app's dark glyph is a full indigo disc: centre
  and bite read (136, 161, 232) where they should show the ground (11, 10, 9)
  (`critic/r2/probe/cure-apps-chromium.json`). WebKit draws it right. No site mounts two apps on
  one page today (each site's `createApp` read), so this is a hazard, not a site's fault: give the
  README a line on `app.config.idPrefix`, or make the id not depend on the app.
- **`handOn` can leave a click listener behind.** A `pointerdown` on `<html>` in the window that
  is never followed by a click (a cancelled touch) leaves the `once` capture listener on
  `window`. The next click whose target is `<html>` (any press in a later view transition of the
  site's own) is stopped and dispatched again, untrusted. Drop the listener at `pointerup`,
  `pointercancel` or the turn's end.
- **`steer` finishes every pending CSS transition in the document** at the reversal, not only the
  glyph's: a hover or a dock motion that starts in that frame jumps to its end. Scope it to what
  carries `data-allow-motion`.
- **CHANGELOG precision.** In the colour form `disableTransitions` does not still the page
  (LANDING, departure 4), and `isDark` turns at once there and inside a site's own transition; the
  CHANGELOG states both without that limit.
- **Owner question 3 misses the other order.** The page is now live during a turn, so a link
  pressed in its 200 ms starts the site's own transition, which skips glass's: the rest of the
  fade cuts. Add it to the question.
- **daraksha's letter.** `ThemeControl` awaits its slices before `toggleDark()`
  (`src/shell/ThemeControl.vue:27-30`), so a second press turns the running turn back only if the
  slices answer inside it; otherwise it starts a new turn. Say so.
- **The brief's first step is not recorded.** The re-read of 9cbb5a314 (the toggle's name) and
  0f76cef5b (the dock) on v11.3.0 has no line. The name holds (the contract test and the witness
  read "Dark mode"), and the seat's ring is unchanged (the outline stays; `dock-host` green), so
  one line in LANDING closes it.

### What held

- The witness bites as LANDING says: 78 red and 11 green on v11.3.0 in both engines, all 89 green
  on the cure in both.
- Round 1's items, on my runs: real mouse and touch presses in the crossfade reach their controls
  and the toggle's second press turns the turn back; the plate holds through a press; a watcher,
  `installDarkModeSync` and a FourierField read the new theme on a tap, a system change and a
  stored one; a named box and two boxes of one name cross in one picture in WebKit; a turn ended
  early lands on the theme asked for; no stuck mark.
- A second press on a long page is not slower: on 1,500 panels it is handled 171 to 182 ms after
  the first on the cure against 176 to 189 on v11.3.0, and 72 to 79 against 53 to 68 with
  `disableTransitions` (the name search's cost).
- 11.2.2's leave the pointer did not make stays green in both engines.
- The sites as SITES reads them: atlas's guard is set by a `sync` watcher on `isDark`, which
  still runs before its palette sees the class; Home Assistant hoists only `@property` rules to
  the document (`frontend/src/core/sheet.ts`), so `--_theme-turn` is absent there and the theme
  lands at once; the invitation's unscoped `::view-transition-old(*)` rule gives the theme's old
  picture `plus-lighter` inside an isolated pair, which draws nothing different; daraksha's
  `!important` rule in an earlier layer is scoped to its veil swap. The embeds' own transitions
  carry a host's flip, and under Reduce Motion glass crosses it, as the letters say.
- The new public names are the two BM-1.md allows; `useId` sits inside the `vue ^3.5` peer.
  Rows 107, 189 and 191 are BM-2's (RELEASE-TRAIN :204, :281, :284, :487).
- The register lint is clean over the records and over the cure's added lines; no ids in `src`
  comments.

### What remains on disk

`critic/r2/` (about 700 KB: the scripts, the probe, the witness logs and readings). `trees/c2/`
(30 MB, my archive with the cure applied): the permission check refused its removal, so it stays
for the orchestrator or the owner to remove, with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

## Round 3 (2026-12-16 03:59, Opus `claude-opus-5-5`)

**Verdict: holds after fixes.** Round 2's blocking item is cured for the presses its cells
make. A press Chromium gives to `<html>` in the capture's frame now reaches a button that acts on
its down, and a text field, whole, in my runs as in the lane's. One item blocks. The hand-on gives
each part of a held press to whatever lies under that part's own point, and that is not where the
engine sends them. A press dragged off its control clicks whatever it is released over, and a
link there is followed. A control in a shadow root or an iframe loses the press. A right press
loses the page's own context menu. v11.3.0 loses none of these. The CHANGELOG, two letters and
owner question 6 say a held press reaches its control. A six-line cure I tried reads like rest in
four of the five cases. The iframe stays lost, and the record needs to say so.

### What I ran

Round 2's tree, `trees/c2`, reused: v11.3.0 (`f4f316d1d`) as `git archive` without `docs/`, its
own git root, its base checked blob for blob against `git ls-tree v11.3.0` without `docs/`. I
reset it to that base with `git -C` and laid the cure on it. Each row applies alone on v11.3.0.
The four in order give the same tree as `cure.patch`, and that tree equals the lane's `trees/t`.
Every run went through `guarded`, and the WebKit runs under `--exclusive webkit`. Scripts, logs
and readings are in `critic/r3/`.

| Run | Chromium | WebKit |
|---|---|---|
| the witness on v11.3.0 | 78 red, 22 green | 78 red, 17 green, 1 skipped |
| the witness on the cure, with `sheet-flip` (and `dock-host` in Chromium) | 126 of 126 | 101 of 101, 1 skipped (Chromium's alone) |
| `dock-host`, `sheet-flip` and my probe on the cure | in the line above, and the probe below | 32 of 32 |
| my probe (`critic-r3.browser.test.ts`) on v11.3.0 and on the cure | read | read on the cure |
| my probe and the witness on the cure with my trial cure | 106 of 106 | not run |
| the whole browser suite on the cure | 377 of 377 in 16 files (371 the repository's, 6 my probe's) | not run |

- The redesign's branch, `bl/dock/wi8`, is at `c92788531`. Nothing outside `docs/` has changed on
  it since `804f6829c`, where the lane laid its stack, so the stacking note stands. I did not lay
  the cure on it again, nor on BM-3's.
- The sites, read only at the refs SITES names. Every site imports glass's `styles` entry, so the
  theme's clock token reaches each page. I searched each site's own source for iframes, shadow
  roots and context menus, and for rules on the toggle's removed parts (`.toggle-sun`,
  `.toggle-circle`, `data-press-armed`). None reads the removed parts. value.js re-points only the
  toggle's ring colour, which row 1 leaves alone.
- The register lint is clean over LANDING, SITES, CHANGELOG and ROOT, and over the cure's added
  lines. There are no ids in `src` comments.
- Not run by me: the bytes build, the unit suite, the types, Safari, a finger in the capture's
  frame, and the stacks.

### Blocking

**1. A held press is given part by part, each part to what lies under its own point.** So a
dragged press clicks the control it is released over, and a control in a shadow root or an iframe
loses the press. My probe, `critic/r3/critic-r3.browser.test.ts`, uses the witness's page and
timing. Each case presses at rest, then again 20 ms after the toggle's press, on the page whose
click work runs 120 ms. In Chromium every press in the turn met `<html>` on its first try
(`probe/cure/run-chromium-032515.log`; v11.3.0 in `probe/base/run-chromium-032551.log`):

| A press in the capture's frame | at rest, and on v11.3.0 | the cure |
|---|---|---|
| down on a button, slid onto a second button, up there | the first hears its down; nothing is clicked | the second takes a click |
| down on a button, slid onto a link, up there | nothing follows | the link is followed (`#landed`) |
| a button in an open shadow root | its down and click | nothing: both go to the host |
| a button in an iframe | its down and click | nothing |
| a right press on a box with its own `contextmenu` | its menu opens | nothing: `contextmenu` is not held, and goes to `<html>` |
| glass's Slider, dragged 120 px from 20 | 60 | 60 |

The engine sends a click to the nearest element that holds both the down's target and the up's.
`give` sends it to `elementFromPoint` at the click's point, which is the release's.
`document.elementFromPoint` stops at a shadow host, and an event dispatched at the host never
reaches the control inside. In WebKit no press met `<html>`, so all six read as at rest
(`hosts/cure/run-webkit-033143.log`).

Of the sites, daraksha draws its slices in iframes on its motion and palette pages
(`src/embed/EmbedSlice.vue:126`, mounted at `MotionPage.vue:151` and `PickerDrawer.vue:100`), and
its scripture page has a context menu of its own (`ScripturePage.vue:1496`). No other site's own
source holds a shadow root, an iframe or a context menu at the refs read. The record says more
than holds:

- CHANGELOG: "Glass holds such a press and gives it to the control under it".
- gaggle's letter: "a press during the turn reaches what it was aimed at".
- atlas's letter: "gives the whole of it to the control under it".
- Owner question 6 names only a native `<select>` and range among what a given press does not do.

*A cure I tried* (`critic/r3/trial-handon.py`; its diff is `trial-handon.diff`, six lines on the
cure's `useGlobalDark.ts`):

- `give` looks into open shadow roots, calling `shadowRoot.elementFromPoint` until it stops
  descending.
- It keeps the element the down went to, and sends a click to the nearest ancestor of the
  release's element that contains it.
- `contextmenu` joins the held events, and its default is prevented, as the mousedown's is.

On that tree my probe reads like rest in every case but the iframe, and the witness stays 100 of
100 in Chromium (`trial/cure/run-chromium-034347.log`). A press over an iframe cannot be handed
into it, since a page cannot dispatch into another origin's frame, so that press stays lost.

*Needed:*

- The click goes to the common ancestor of the down's target and the up's.
- The target is found through open shadow roots.
- A right press's context menu is held and given.
- A cell for each case.
- The iframe is stated in the CHANGELOG, LANDING, owner question 6 and daraksha's letter, with the
  slices named.

### To fix in the same pass, not blocking alone

- **Owner question 6** should carry what the probe reads, beside the native select and range.
- **Safari is the reading that decides the phones.** The hand-on holds a press only until
  `ready`. If Safari's engine sends presses to `<html>` while the old picture fades, as
  Playwright's WebKit does not, every press in the 200 ms is lost there with nothing to hold it.
  The lane lists Safari as not run. Put it to the owner as a check on his phone before the tag,
  with the default "tag as built" only if his phone's presses land.

### What held

- The witness bites as LANDING says. On v11.3.0 it is 78 red in both engines (22 green in
  Chromium, 17 in WebKit), and all green on the cure (100 and 95).
- The press cells met `<html>` on their first try in my Chromium run: at full speed and slowed
  4 times on the busy page, and by key. The 4-times "at once" cases never met it, as in the lane's
  final run. The press with no click leaves the later press on the ground trusted.
- The whole browser suite passes on round 3's cure in Chromium (`suite/cure/run-chromium-034804.log`).
- `dock-host` and `sheet-flip`: 26 of 26 in each engine. 11.2.2's leave the pointer did not make
  stays green.
- Round 2's other items, each read in the patch as LANDING's table says:
  - `steer` finishes only the pending transitions inside `[data-allow-motion]`.
  - The hand-on's listeners go at the press's end.
  - The CHANGELOG states its limits.
  - Owner question 3 has both orders.
  - daraksha's letter says how its slices order a second press.
  - LANDING has the re-read line for 9cbb5a314 and 0f76cef5b.
  - The README has the `idPrefix` line.
  - Owner question 5 cites its frames. Frame 4 shows the old sun's full rays at half strength
    over the glyph drawing in.
- atlas's reader-act latch is a capture listener on `window`, installed before any turn, so it
  arms on the real press, as SITES says.
- The new public names are `--toggle-tone` and `data-glyph-mark`, the two BM-1.md allows. Every
  token row 1 reads exists on v11.3.0.
- Rows 107, 189 and 191 are BM-2's.

### What remains on disk

- `critic/r3/` (about 800 KB): the runner, the chain and its log, my probe and its fixture, the
  trial and its diff, and every run's log and readings.
- `trees/c2/` (30 MB): round 2's tree, reused. It now holds v11.3.0 with the cure laid on it,
  checked equal to `cure.patch` after the trial was taken off, with my two probe files untracked.
  It goes with the lane's trees, with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- Deleted and logged: two scratch copies of `useGlobalDark.ts` (44 KB in all).
