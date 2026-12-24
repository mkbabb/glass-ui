# Critique

## Round 1

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-23, 18:29 to 19:20.
- Tree: `trees/c`, a git archive of `v11.4.0` without `docs/`. The nine row patches in order give the same tree as `trees/a`; `cure.patch` passes `--check` on the tag, and on material-minor's patch of 18:11.
  I deleted it once the readings were taken. `critic1/build.sh cure` now builds from `trees/a`, and `node critic1/run.mjs cure chromium <case>` under `guarded` runs a case.
- My page, its driver and the colour read: `critic1/app`, `critic1/run.mjs`, `critic1/ink.mjs`. Each case ran on the tag and on the cure in Chromium at 1440 light, and on the cure at 390 dark, except where a line says otherwise. The Table and the plain `hidden` box ran in light at 1440, the box at 390 dark too.
- **WebKit: none of my cases ran.** The run waited from 18:36 to 19:19 for the lock, and I stopped it.
- The lane's own cells, re-run by me in Chromium at 390 dark: forms 9 of 9, find 11 of 11, text 8 of 8, parts 14 of 14 on the cure; forms 1, find 1, parts 6 on the tag. `routes.mjs` and the unit suite I read and did not re-run.

**Verdict: does not hold yet.** The rows are the right ones and most cells bite. Eight things block.

### Blocking

1. **A closed Collapsible can now stop a form from being sent, with nothing shown.** A form holds a closed Collapsible with a `required` Input in it. On 11.4.0 Send submits `{name: "x"}`. On the cure Send does nothing: no submit, the region stays shut, focus stays on the button, and Chromium logs "An invalid form control with name='email' is not focusable". The same after one open and close. Closed fields that aren't required will also be sent, where they were left out (by reading: they are now in the form). Neither is in the changelog, a letter or a cell. Open the region and focus the field when its check fails, add the cell, and name the extra fields in the changelog. (`run.mjs req`, `reqOpenClose`)
2. **A find or a link opens a long section and leaves the reader away from the words.** An Accordion item of about 100 lines, 1400px down a page, needle on line 61. By text fragment the item opens and the needle rests at 1926px in a 900px window. By `#needle` it rests at -1550px. A plain `hidden="until-found"` box with the same content puts it at 447px and at 0px. The browser scrolls to the text and then the region's opening travel moves it. The lane's "in view" cells hold one short line, so they can't see this. Keep the text in view once the opening has finished, and test with a long section. (`run.mjs far`, `farHash`, `ctl`, `ctlHash`)
3. **A reset can give back a value the site has replaced.** `useGivenValue` keeps `sent` for good and ignores any later site value equal to it. A Switch starts on, a person turns it off, the site then loads one record that is on and another that is off. Reset turns it on. The site's last value was off. A yes or no field meets this easily. Text, number, select and radio fields share the code. Clear `sent` once it has been answered. (`run.mjs bool`; `_shared/field/participation.ts`, `useGivenValue`)
4. **A Slider's reset jumps.** The thumb goes from 724 to 164px with no frame between; a value the site writes glides over 25 frames or more. The reset sets `own` before the model comes back, so the watch that calls `paceWrite()` sees no change. Nothing changes instantly is the owner's law. (`run.mjs slide`; `Slider.vue`, the `reset` option)
5. **The Table's muted ink fails, and the demo covers it.** `StoryStage.vue` sets `--muted-foreground` to the strong ink for every stage, so axe no longer reads the ink a site gets. With that line undone, `/data/table` fails at 4.11:1 in light, on its caption and heads. A Table on a plain page, no stage, reads 4.30:1 on its own quiet plate. The Metric's cell got its cure in the library; the Table needs the same. Then drop the demo's override, or keep it to words that are the demo's own. Dark is clean. (`ink.mjs light`, `ink.mjs dark`; `run.mjs table`, the same on the tag)
6. **A Select's height moves at the usual text size, and the letters say it doesn't.** The trigger only sees a height given as an `h-*` or `size-*` class. A site that sets it in CSS (`height: 32px`) goes from 32 to 40px. fourier's `MorphPhaseConfig.vue:222` sets `--control-h-md: var(--control-h-xs)`; the same rule on my page goes from 28 to 34.6px. fourier's letter says it needs no change, and the changelog says 40px at the usual sizes, as before. Let the small rungs keep their height at 100%, and name the CSS case with its old and new value.
7. **The row patches can't land one at a time.** After rows 1 to 3 `vue-tsc` fails: `SelectTrigger.vue` uses `partElement`, imported in row 8, and `Slider.vue` binds `mergeProps(forwarded, rootAttrs)`, both defined in row 5. PLACEMENT's rule is one commit a row, so that a lane lands part of its list at a cut. Move those lines.
8. **A rail of dots goes silent when its count matches the stage's.** Three photos with their own PagerDots, inside a three-slide DeckStage. On 11.4.0 the photos' rail has its own live region; on the cure it has none, so a change of photo has no voice. The roll tells speakers apart by count alone. Use the sequence itself, or give a rail with a model of its own its own voice. (`run.mjs deck`)

### To settle in the same round

- **A ConfiguratorLayer that holds something always moving is never findable once closed.** The close waits on every animation inside, and a shimmer or a spinner never finishes, so the body stays `inert`. It is safe, but the find the row promises is missing. Wait on the row's own transition. (`run.mjs cfg`)
- **A part that measures itself opens a step off.** SegmentedTabs in a closed Collapsible draws its marker 29px to the left of the chosen tab, then jumps to it. On the tag it starts in place. (`run.mjs meas`)
- **The base form page was older than its script.** On `out-base` at 390 dark, "a record that loads after mount" fails with `__load is not defined`, so that red compares nothing. LANDING names two find cells like this and not this one. Rebuild the base page and read it again.
- **Three WebKit readings are older than the code.** Forms, text and parts in light at 1440 were taken 16:31 to 16:36. `NumberField`, `ConfiguratorLayer` and `CommandInput` changed at 17:04 and 17:05, Metric at 17:25. Read them again, with the two settings LANDING lists as unread.
- **axe isn't at 0.** Two pages still break `region`, and the witness drops them by name. Not opening the menu and the hint on load clears both.
- **defaults-minor's patch is newer (18:38)** than the one LANDING unions with (16:54). It lands behind this one, so its own lane must check again.

### Tried, and it held

- `force-mount` at 0px when closed is W-K.9's own order (its section 3 row 2, section 7), and the changelog names it.
- The Command's page hiding: reka's watcher gets an object that never changes, so it hides nothing, and its other readers of the element still work.
- sci-report's select heights set `min-block-size` too, so they hold. No site's selector reads a Slider's name off its root.
- An arrival that is replaced or refused still ends its transition, by reading; each path resolves its `landed` promise.
- No public name is removed. `unmountOnHide` is the one new prop, and W-K.9 asks for it.

## Round 2

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-23, 21:21 to 22:10.
- Tree: `trees/c`, a git archive of `v11.4.0` without `docs/`. The nine row patches in order and `cure.patch` (21:21) give one tree, the same files as `trees/a`. No file under `src/components/dock/` changes.
- My page and its driver: `critic2/app`, `critic2/build.sh`, `critic2/run.mjs`. Each case ran on the tag and on the cure in Chromium, light at 1440. The dialog cases also ran on both at 390 dark under reduced motion; `stale`, `nest`, `nestHash` and `nestreq` ran there on the cure alone.
- I ran round 1's own cases again too, on a page built from `trees/a`: all 13 at 1440 light and nine of them at 390 dark.
- Round 1's `deck` page bound `active-index`, which PagerDots doesn't have (its model is `active`), so its photo never moved. I corrected the page and read the cure step by step with `critic2/deck.mjs`: the photos' rail speaks from its first change on, and the stage keeps its own voice. Finding 8's cure holds on that and on the lane's own cell. Round 1's reading for finding 8 on the tag came from the wrong page.
- **WebKit: none of my cases ran.** The run waited from 21:27 to 22:05 with ten others waiting or running, and I stopped it. The lane's WebKit files are there with the counts LANDING gives; I read them and did not take them again.
- `routes.mjs`, axe over the catalogue and the unit suite I read and did not re-run. The unit logs name the same failing tests on the tag and on the cure.

**Verdict: does not hold yet.** Round 1's eight are cured. I measured seven again; the eighth, the rows one at a time, I took from `rows-check.log` and from the tree they sum to. Two new faults block, both regressions on 11.4.0, and each has its cause in the shared code.

### Blocking

1. **A closed region breaks the Tab loop of the Dialog, Sheet or Popover it stands in.** Take a Dialog with two buttons and a closed Collapsible last, a button inside it.
   - On 11.4.0 Tab goes from the last trigger to the Close button, and Shift+Tab goes back.
   - On the cure Tab from the last trigger leaves the Dialog for the page's body, then returns to that trigger, and never reaches the others. Shift+Tab from the first control does nothing at all.
   - In a modal Popover both ends are dead: a person tabbing forward stays on the trigger for good.
   - The Sheet, with an Accordion in it, fails the same way.
   - Cause: reka's focus scope looks for the last control that can take Tab, and tests only `display` and `visibility`. What a closed region holds is now in the page and skipped by `content-visibility`, so the scope picks a control nobody can reach and its `focus()` does nothing. The scope loops for a non-modal Dialog too.
   - Who meets it: any Dialog, Sheet or Popover whose first or last control is in a closed region. atlas's filter drawer (`FilterPanel.vue`, a `SheetContent`) holds `FilterRow` and `SelectionSetPane`, both Collapsibles; I read that and did not run it. No cell puts a closed region inside an overlay.
   - Cure it where the scope's edges are chosen, for all three overlays, and keep the find. Add a cell for each overlay, both directions. In WebKit stand on each edge and press plain Tab: the scope ignores Alt+Tab. (`run.mjs dlg`, `sheet`, `pop`; `EDGE=1` for the edge form)
2. **A field stays marked invalid after it has become valid.** A blocked submit marks a required Switch, Checkbox, Select and Input. The site then drops `required` (another answer made them optional).
   - `form.checkValidity()` is true and the form sends. The Checkbox, the Select and the Input still carry `aria-invalid="true"`, and the Select and the Input keep the red edge.
   - All four stay marked until something asks again. After the send only the Switch had cleared.
   - On 11.4.0 the Input's red edge goes at once, since the sheet reads `:user-invalid`, and the other three were never marked. So a plain Input is worse than before, and a reader is told a sent form is wrong.
   - Cause: `useFormParticipation` keeps a copy of `:user-invalid` and reads it again only on a new value, a blur, a reset or a failed check. A change of `required`, of a rule, of `disabled` or of `setCustomValidity` reaches none of these.
   - Read it again when the control's own constraints change and when the form is sent. RadioGroup and NumberField share the code. Add the cell. (`run.mjs stale`)

### To settle in the same round

- **value.js's letter misses a third place.** It says two Collapsibles need the attribute and the rest need nothing. `demo/palettes/inspector/PaletteInspector.vue:46` is a Collapsible too, one a palette card in `BrowsePane` and `PalettesPane`, and its closed band holds that palette's swatches, each with a popover. It is in the lane's own `readings/sites/disclosure.txt`. Say whether it takes `unmount-on-hide`.
- **speedtest's letter doesn't mention its closed region**, `DashboardMapControls.vue:99`.
- **LANDING says a closed region has "the width of the room it stands in".** In a 260px column with no positioned ancestor it measured 1440px, the window. The tabs still opened with the marker in place and the page got no sideways scroll, so nothing showed. Correct the sentence and the comment in `disclosure.css`, or make it true.
- **A reset can give back half a record.** Country is "us" and Region is "NC". A person picks "uk" and the site clears Region in answer. Reset gives "us" and an empty Region. This follows from ruling 2, since the site wrote the empty value. The changelog should say it, since a native form would give back "NC". (`run.mjs dep`)
- **The small Slider's wider target takes 2 or 3px of what sits 4px from it.** The changelog says "Nothing moves", which is true, but a button there loses that strip. One clause covers it. (`run.mjs near`)
- **defaults-minor's patch is newer again (21:20)** than the one LANDING read (18:57). It lands behind this lane, so its own seat checks it.

### Tried, and it held

- A find and a link into an Accordion item inside a closed Collapsible, with 40 lines above the words at each level: both open, at 448px and 0px. At 390 under reduced motion, the same.
- A required field in a closed ConfiguratorLayer inside a closed Collapsible: both open and the field takes focus.
- `unmount-on-hide` on an Accordion with one item that says no: only that item stays in the page.
- A field that keeps its own value, a Switch its site holds, and an empty NumberField all reset to what they began with.
- TypewriterText keeps its box while it types, on one line and on two.
- The patch passes `--check` on material-minor's of 20:36, and tile-minor's passes over both.
- No export is added or removed, and `unmountOnHide` is still the one new prop. W-K.9 orders its default, and value.js's and Home Assistant's lines are named, so I don't block on that.
- The register lint is clean on the four records and on the patch's added lines.

### What this seat leaves on disk

`trees/c`, `trees/out-critic-cure`, `trees/out-critic2-base`, `trees/out-critic2-cure`, `trees/out-critic2b-base` and `trees/out-critic2b-cure`. The permission check refused their removal, so they stand until the lane closes; `ROOT.md` doesn't list them yet. The lane may take `trees/c` (its HEAD is the cure, the commit before it the tag) in place of a new tree. Keep `critic2/`.

## Round 3

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-24, 00:10 to 00:37.
- Tree: `trees/c`, branch `critic3`: the tag without `docs/`, then `cure.patch` (22:34:59). The nine row patches in order give the same tree object. The only file under a dock folder that changes is demo code.
- My page, its driver and its WebKit log: `critic3/app`, `critic3/run.mjs`, `critic3/webkit.log`. Every case ran on the tag and the cure in Chromium, light at 1440. The two blocking cases also ran at 390 dark under reduced motion.
- **WebKit ran this time.** `arrow`, `last` and `shadow` ran on the tag and the cure; `lastNm`, `server`, `scroll` and `first` on the cure. `arrow` and `last` ran on the cure at 390 dark under reduced motion too.
- The lane's own cells, run by me on its page in Chromium at 390 dark: loops 12 of 12, marks 9, edges 19, forms 9, find 11, text 8, parts 14. `routes`, with axe over 80 pages, is 6 of 6 at 1440 light. The unit files for these rows pass, 167 tests. I did not run the whole unit suite.

**Verdict: does not hold yet.** Round 2's two are cured. Two more regressions on 11.4.0 block, each red in both engines. Both come from closed content now staying in the page, as round 2's first did.

### Blocking

1. **The arrow keys stop at an Accordion header whose closed item holds a RadioGroup or another Accordion.** Four items: the first and last hold a RadioGroup, the second a nested Accordion, the third plain text. All are closed.
   - On 11.4.0 Down goes 1, 2, 3, 4, 1. Up goes 4, 3, 2, 1. End goes to 4.
   - On the cure Down stays on 1 for good. Up stops at 3. End from 1 does nothing. Home works.
   - The same in Chromium and WebKit, at 390 dark, and on the stack with upkeep-minor's and material-minor's patches (Chromium).
   - Cause: reka's `AccordionItem` moves among every `[data-reka-collection-item]` in the Accordion. A closed item's radios and nested triggers are in the page now, so the next one is hidden and its `focus()` does nothing. `useArrowNavigation` skips only `disabled`.
   - Any part inside that carries that attribute does this. I ran the two above. I found none in value.js's or the invitation's accordions, and did not read every site for it.
   - Cure it where the Accordion picks its next header, so that what a closed item holds isn't a stop. Add a cell with both parts inside, for Down, Up, Home and End. (`run.mjs arrow`)
2. **A region that closes with focus inside it drops the reader out of a modal Dialog.** A Dialog ends in a Collapsible, open, with a Done button in it that closes it. Press Done.
   - On 11.4.0 the region leaves the page, reka sees that and puts focus on the Dialog. In Chromium, Tab then goes to Close and round the Dialog.
   - On the cure focus falls to the page's `body`. In Chromium the next Tab lands on a button behind the Dialog, on a page the Dialog has hidden from a screen reader. With a control after the region, Tab goes to that control instead, but focus is still lost first.
   - In WebKit focus falls to `body` the same way, where the tag keeps it on the Dialog. Its Tab passes over buttons, so my walk there says nothing about where Tab lands.
   - Cause: reka's focus scope hears a focused element leave the page, and nothing leaves it now. The focused control is only hidden.
   - A Sheet and a modal Popover use the same scope; I read that and did not run them. In a non-modal Dialog focus falls to `body` on the tag as well.
   - When a region closes round the focus, put the focus somewhere that can be reached: its trigger, or the overlay as on 11.4.0. Do it for Collapsible and Accordion, and read ConfiguratorLayer too, which I did not. Add a cell for each overlay, with the region last. (`run.mjs last`, `selfclose`)

Both have the same root, and so did round 2's first: code that lists what is in the page now meets controls nobody can reach. Before the next round, list every reader of that kind (reka's collections, its focus scope, glass's own queries) and give each a cell. Ruling 1's other default, `unmountOnHide` true, would remove the whole class from this minor. That is the orchestrator's to choose, since W-K.9 orders the present one.

### To settle in the same round

- **LANDING's merge table is out of date.** upkeep-minor has a patch now (00:12:16). Theirs, material-minor's of 23:10:47 and this one apply in that order with nothing to resolve, and `vue-tsc` is clean on the three. I left out `docs/` and `scripts/perf/`, which my tree doesn't hold. Re-run the witnesses there, as the brief asks.
- **parts-minor's patch is newer (00:03:15)** than the one LANDING read. It lands behind this lane.
- **The invitation moved again**, to `7b61aea` (23:02). None of the files that changed is one the letter names; put the ref right.
- **`disclosure.css:159` has a comment line about 150 characters long**, and `CarouselPager.vue`'s counter comment runs on too. Wrap them.

### Tried, and it held

- A closed region with a shadow, a ring, a glass plate, a border and padding, or an outline: the page's picture in Chromium is the same, byte for byte, as the tag's.
- A closed region inside a scroller with padding, aligned to the end, right to left, or with no positioned ancestor: no scroll is added either way.
- A site's own message set after a form was sent marks the Input at once, stays while the person types, and goes when it is taken back. A `required` that comes back marks the Select. A reset clears both.
- A Dialog that opens with a closed layer first puts focus on the first control that can take it, and a text editor that keeps Tab for itself is treated as on 11.4.0.
- `loopTab` against reka's own scope, by reading: whichever runs first, focus moves once.
- speedtest's sign-in does use glass's Input and `useUserInvalidAria`, as its letter says.
- No public name is removed. The register lint is clean on the four records and on the patch's added lines.

### What this seat leaves on disk

`trees/out-critic3-base`, `trees/out-critic3-cure`, `trees/out-critic3-stack`, and in `trees/c` the branches `critic3` (the cure) and `stack3` (the three patches). Keep `critic3/`. To rebuild the page, stand `trees/c` at the code and run `TREE=c critic3/build.sh <name>`. `ROOT.md` needs these lines.

## Round 4

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-24, 03:04 to 03:30. Scope: round 3's two blocking items under the ruling, the default, and what the cures cause.
- Tree: `trees/c`, branch `critic4`: the tag without `docs/`, then `cure.patch` (01:46:08). Branch `stack4`: upkeep-minor's patch (02:56:40), material-minor's (00:57:59) and this one.
- My page and its driver: `critic4/app`, `critic4/run.mjs`. `critic4/rest.mjs` is the lane's own file, with a switch for reduced motion. WebKit's log is `critic4/webkit.log`.

**Verdict: holds after one fix.** The default is 11.4.0's, and both of round 3's blocking items are cured, in both engines. The focus cure brings one new fault, only with `:unmount-on-hide="false"`.

### Blocking

1. **A link to a field in a region the person has closed before puts focus on the header.** A Collapsible with the prop set to `false`, holding an Input with `id="email"`. Open it, close it, then follow a link to `#email`.
   - The region opens and the field comes into view, but focus is on the trigger and stays there. Before the first close, the same link puts focus on the field.
   - The same for an Accordion. A ConfiguratorLayer is right both ways. Read in Chromium and WebKit, light at 1440, in Chromium at 390 dark under reduced motion, and on the stack.
   - Round 3's patch gives focus to the field every time, so this round's cure brought it.
   - Cause: `found.ts` keeps its `focusin` listener on a closed region until the region opens. The browser focuses the field right after `beforematch`, and reka opens the region a frame later, so the listener is still there and sends the focus back. `onInvalid` already ends the listener for this reason; `onBeforematch` doesn't.
   - Cure: `closing?.abort()` in `onBeforematch` where the region itself is the one found. With that line all six link cases are right in Chromium (`critic4/link-focus.fix`). I ran no other cell on it.
   - The lane's link cells miss it: their target takes no focus. Add a cell for a link to a field, after an open and a close, for the three parts. (`run.mjs link`)

### To settle in the same change

- `ROOT.md` needs lines for `critic4/` and for `trees/out-critic4*`.
- LANDING gives `readings/stack-4.log` the time 03:05; the log says 03:04:15.

### Tried, and it held

- **The default against the tag.** I compared the page's markup for Collapsible, Accordion and ConfiguratorLayer, plain, force-mounted and disabled, at rest, opened and closed again. In both engines the one difference is the layer's body, now named by its label, which the changelog gives. The arrow keys, End, Home and Tab stop at the same places.
- **`rest`, run by me**: 57 of 57 on the cure in Chromium, light at 1440, and dark at 390 under reduced motion; 57 of 57 on the cure in WebKit, light at 1440; 57 on the stack in Chromium, dark at 390. The 26 default cells pass on the tag in Chromium.
- **Focus on close**, with the prop: a Done button that shuts the region and its Dialog together gives focus back to the Dialog's own opener. Two nested regions that close together give it to the outer trigger. A trigger given its own `id`, and one disabled as the region closes, are both handled. Chromium and WebKit.
- **Types** are clean on the stack. The unit files for the disclosures, the tab loop, menu, command and handmark pass, 111 tests. I did not run the whole suite.
- **No site passes the prop already**, so none changes by the prop's now being heard: atlas, sci-report, value.js, keyframes.js, fourier, Home Assistant, the invitation, daraksha and speedtest at the refs in `SITES.md`. I did not read the others for it.
- The merge table's first three rows, the invitation's ref and the two comments are right. The register lint is clean on the four records.

### Not read by this seat

WebKit at dark or 390, and WebKit on the stack. The lane's readings cover both for `rest`. `edges`, `find`, `loops`, `marks`, `forms`, `text`, `parts` and `routes` I took from its record this round.
