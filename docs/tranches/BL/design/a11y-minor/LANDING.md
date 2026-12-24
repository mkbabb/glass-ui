# Accessibility that removes nothing: landing record, round 4

- Seat: build, round 4, `claude-opus-5-6` (from its own system identity), 2026-12-24, 00:36 to 03:04.
- Base: the tag `v11.4.0` (`380ec2b57`), `docs/` left out. `v11.4.1` isn't tagged. `trees/a`, its own git root, `node_modules` a link to 11.4.0's.
- `cure.patch` (01:46:08 on 2026-12-24) applies to the tag with `git apply --check`. The nine patches in `rows/`, applied in order, give the same tree. `tools/rows-check.sh` applies them one at a time in `trees/m`: after each, both type projects are clean and that row's own tests pass (`readings/rows-check.log`).
- Nothing under `src/components/dock/` is edited. No public name is removed, renamed or given a new meaning. One prop, `unmountOnHide`, is added to four components, and no export.

## Round 4: closed content leaves the page unless a site asks

**The default is 11.4.0's.** `unmountOnHide` is `true` on Collapsible and Accordion, and an AccordionItem follows its Accordion. A closed region leaves the page, a `force-mount` one stays as it was, and glass's own handlers for a find, a failed check and the focus do nothing there. ConfiguratorLayer never took its body out of the page, so there the prop has one value, `false`; unset, the closed body is `inert` and `aria-hidden` as before. The cells read 11.4.0's own values, and each also passes on the tag.

**With `:unmount-on-hide="false"`** (row 4), the two blocking items:

1. **The arrow keys** (`accordion/headers.ts`). reka asks the Accordion's element for every item of any collection inside it. It is now answered with this Accordion's own headers as soon as one item keeps its content. In every other Accordion it gets what it asks for, less what can't be reached, so a Collapsible that keeps a RadioGroup inside a plain Accordion doesn't stop the keys either.
2. **Focus on close** (`_shared/disclosure/found.ts`). As a region starts to close round the focus, focus goes to its trigger. Where there is none, it goes to the nearest box around it that can take it, which is the overlay. Whoever steps into a region while it closes is sent to the trigger too. A site that moves the focus itself in the same turn keeps its choice. Collapsible, Accordion and ConfiguratorLayer share it.

**Every other reader of what is in the page**, each beside a closed region that keeps one of its items:

| reader | verdict | how read |
| --- | --- | --- |
| reka's Accordion, the next header | failed, cured | `rest`, six cells |
| reka's Menu, the next row | failed: Down stayed on the first row. Cured | `rest` |
| reka's Listbox, under Command | failed: it stood on the hidden row, and Enter would have run it. Cured | `rest` |
| reka's RovingFocus, under RadioGroup and ToggleGroup | passes: it tries each item until focus moves | `rest`, on RadioGroup |
| reka's Select list | the arrow keys pass, for the same reason. Typing a hidden row's letter does nothing | `rest`; the typing by reading |
| reka's focus scope, the first focus of an overlay | passes: it tries each control in turn | `rest`, on a Dialog |
| reka's focus scope, the edges for Tab | cured in round 3 (`loopTab`) | `loops` |
| reka's focus scope, a focused element that leaves | never hears of a hidden one: blocking item 2, cured | `rest` |
| reka's Toast viewport and HoverCard | pass: one tries each control in turn, the other only sets `tabindex` | by reading |
| ExpandableContainer, its first focus | passes: it goes to the collapse button. With a site's own chrome and no such button the focus is lost on 11.4.0 already, closed region or not; left alone | `rest`; the second on the tag |
| HandMark, its lines | failed: WebKit has no lines to read in a hidden region, so the mark was never drawn, and Chromium read them at another width. It reads them again as the region opens | `rest` |
| TextMark, SegmentedTabs' marker, DataTable's columns | pass: they measure when seen, or as their box changes | `rest`; `edges` for the tabs |
| Popover's hold on the page, the Escape layers, `useUserInvalidAria` | pass: they act on whole boxes, on open layers, or on fields the form does count | by reading |

**The menu's and the Command's cure** is one rule (`_shared/menu/rowList.ts`): a Collapsible or an Accordion among their rows leaves the page while closed, whatever it is asked. Nobody searches a page inside an open menu, and a Command has a search of its own.

**Found on the tag, and left as it is, since the default matches 11.4.0:**

- A ConfiguratorLayer that closes round the focus drops it to the page's body, in a Dialog too. So does a Collapsible or an Accordion in a modal Popover, whose reka scope doesn't catch it. The prop cures both.
- In an Accordion, an open item's RadioGroup and nested headers are stops for the arrow keys.
- A required field in a closed ConfiguratorLayer stops the form with nothing shown.

**The notes to settle:** the merge table, the invitation's ref (`notes-1223`, `64bd5ea`, 01:02 today) and `ROOT.md` are put right, and the two long comments are wrapped. Home Assistant's master moved to `d8b4a6495`; none of the files its letter names changed.

**One thing the build caught:** the row-list rule first sat beside the disclosure's ids, and the bundler then split off a `disclosure.css` that no export reaches. It has its own module now, and the stylesheets in `dist/` are the tag's, by name.

## Round 3: the two blocking items

This section and the next were written when closed content stayed in the page by default. What they say of a closed region holds with `:unmount-on-hide="false"`.

**1. Tab was lost at a closed region.** reka's focus scope picks an overlay's first and last stops, and tests only `display` and `visibility`. A control in a closed region passes both and can't take focus.
- **Cure:** `_shared/overlay/tab-loop.ts`. `loopTab` sits on the `keydown` of DialogContent, SheetContent and PopoverContent, and on ExpandableContainer, which uses the same scope. It picks the stops with `checkVisibility()`, which knows a skipped region, and leaves out `inert` and disabled controls. It gives one result whichever of the two handlers runs first. A CommandDialog has it through DialogContent. The regions keep `hidden="until-found"`, so the find is untouched.
- **The tag had a form of this too.** A closed ConfiguratorLayer is `inert` there, and one at the end of a Dialog loses Tab in the same way. The cell is red on the tag.
- **atlas's drawer** is a non-modal Dialog round a SheetContent, which is the `sheet-free` cell. I didn't run atlas itself.
- **Cells:** `loops.mjs`, twelve. Seven walk an overlay both ways: Dialog and Sheet and Popover, each modal and not, and ExpandableContainer. The Popover has a closed region at both ends. Each opens the last region, reads the control inside as a stop, closes it, and reads the edges again. WebKit's own Tab passes over buttons, so there the cell stands on each edge and presses plain Tab. Three open the region inside an overlay by a link.

**2. A field stayed marked once it was valid.** `useFormParticipation` copied `:user-invalid` and had no word of a rule that changed.
- **Cure:** in `_shared/field/participation.ts`. From a field's first check on, it watches the attributes its control is judged by, the `disabled` of each `<fieldset>` around it, and `setCustomValidity`, which the platform reports nowhere, so the element's own method is wrapped until the field unmounts. It also reads again as the form is sent. All eight fields share it.
- **A Select draws a new native control once its options are read**, and the platform's mark goes with the old one. A marked field now stays marked while its control fails, and the new control is watched in its place.
- **Cells:** `marks.mjs`, nine, on Switch, Checkbox, RadioGroup, Select, NumberField, Textarea and Input together. `required` goes, and comes back; the fields are disabled, or their `<fieldset>`; a site's own message is taken back; an attribute is written on the element; a Select is opened and left; a reset; and `checkValidity()` alone.

The critic's own cases, on this cure in Chromium at 1440 light: `dlg`, `sheet` and `pop` go round both ways, walked and with `EDGE=1`. `stale` clears all four fields and their edges as `required` goes, and the form sends.

**The notes to settle**

- value.js's letter has its third place, `PaletteInspector.vue:46`, and asks for `unmount-on-hide` there.
- speedtest's letter names `DashboardMapControls.vue:99`. It also gains a deletion: `AdminLoginView.vue` binds `useUserInvalidAria`, which the Input now does itself.
- A closed region's width is that of its nearest positioned ancestor, or the window's. The comment in `disclosure.css` and the note below say so now.
- The changelog says that a reset can bring back a country and leave its region empty, and that the small Slider's target takes 2 or 3px from what sits 4px away.
- The invitation moved to `2f4d9c9` today. Its folds and its form are as they were.

## Round 2: what the critic found, and the cure

| finding | cause | cure | cell |
| --- | --- | --- | --- |
| 1. A closed region with a `required` field stops the form, with nothing shown | the browser focuses the first field that failed, and can't reach one that is hidden | `_shared/disclosure/found.ts`: as a check fails, the region is made reachable; if the browser then puts focus in it, it opens through its model, else it is hidden again in the same frame. `checkValidity()` opens nothing, and of two failing items the first opens. A region its site holds shut shows the field all the same. A closed, disabled region leaves the page, as on 11.4.0. The changelog names the extra fields | `edges`: seven cells |
| 2. A find or a link leaves long text out of view | the browser scrolled to the text, then the region's travel started from 0 | a region opened by a find, a link or a failed check is at its full height from that frame and fades in. Where a single Accordion's open item closes above it, the region is held in place until that travel ends: Chromium's own anchoring lost up to 9px | `edges`: `far`, `farsib`, `farcoll`, `farcfg`, each against a plain `hidden="until-found"` box |
| 3. A reset gives back a value the site replaced | the value sent was kept for good | a change is answered once, at once or late; every value after that is the site's. The Slider uses the same function now, in place of its own copy | `edges`; a unit case for each of the eight fields |
| 4. A Slider's reset jumps | `own` was set before the model came back | the reset paces the write as an outside value is paced: 28 frames from 724 to 164px | `edges` |
| 5. The Table's ink, and the demo's cover for it | `--muted-foreground` on the quiet plate | the caption and the heads take `--muted-foreground-strong`; the stage's override is gone, so axe reads the inks a site gets | `edges`; `routes`, axe over 80 pages |
| 6. A Select's height moves at the usual size | a `min-height`, and a class test that can't see CSS | the height is a height again, in the components layer, and its floor is the value's own box (`min-block-size: fit-content`), whose padding opens only past a 30px line. The class test is gone. 40, 28, 32, 32, 36 and 44px for plain, the small rung, `height: 32px`, `h-8`, `--control-h-sm` and `min-h-[44px]`, each as on the tag; on touch too | `edges`: two cells |
| 7. The rows can't land one at a time | two shared files split by hunk | the split follows the names each row defines, and one shared line has a form of its own until its second row | `tools/rows-check.sh` |
| 8. A rail on a slide goes silent | speakers told apart by count | each speaker gives its count and its step. One seen on another step follows another sequence, and speaks from then on. The quiet rail keeps its empty region, so its first words are read | `edges`; a unit case |

And the notes to settle:

- **A layer holding something always moving** is findable once closed: the close waits on its own row. (`edges`)
- **Tabs in a closed Collapsible.** The strip lay on a line of no width while closed. A closed region now keeps a width, that of its nearest positioned ancestor or the window's, and every painted frame has the marker on the chosen tab. (`edges`)
- **axe is at 0 on every page.** The menu and the hint those two pages open on load are drawn inside `<main>` through reka's `teleportTo`, so the pages look the same, and the witness leaves no page out.
- **The witness page read the wrong stylesheet on two builds.** `witness/app/app.css` named `trees/a`, so round 1's `on-material` page wore this lane's CSS without material-minor's. It follows the tree now, and declares its layer order as a site's page does. Both builds were made and read again.

## What each row did

| row | patch | what changed | on 11.4.0 |
| --- | --- | --- | --- |
| W-K.6: titles, Shift+F10 | `rows/1` | `document.title` is "Slider · Forms · Glass UI", from the route, first load and unknown pages included. A context region sends the native `contextmenu` event at the focused element on Shift+F10, and on the menu key on a Mac. | one title on all 80 pages; the key opens nothing |
| W-K.7: one owner for an arrival | `rows/2` | The router's last guard starts the transition for every arrival, Back and Forward included. Focus moves and the title is announced once, after `finished`. An arrival that a later one replaces says nothing, and focus a person moved meanwhile stays. | both happened about 600 ms before the end; three moves and three announcements for three quick turns; no transition on Back |
| W-K.8: form participation | `rows/3` | `_shared/field/participation.ts`, used by Checkbox, Switch, RadioGroup, Select, NumberField, Slider, Input, Textarea and the Labeled fields: reset, a disabled `<fieldset>`, a failed check and the focus it sends, and the mark cleared as soon as the field is valid. | 1 cell of 9 |
| W-K.9: closed content is findable | `rows/4` | `unmountOnHide` on Collapsible, Accordion, AccordionItem and ConfiguratorLayer. Given `false`, closed content rests as `hidden="until-found"` at 0px; a find, a fragment or a link opens it through the model. Unset, it is 11.4.0's. Tab in a Dialog, Sheet, Popover or ExpandableContainer goes round past it. | 2 cells of 11 |
| Carried 1 and 3: the Slider | `rows/5` | 24px targets under a mouse, on the band and each thumb, outside the box; the name on the thumbs alone; the anchor named only while the body floats, which cures a Slider that painted nothing in a `<fieldset>`. | 12px and 20px |
| W-K.10: text said once | `rows/6` | TypewriterText's one text node; a hint's second copy not drawn; one announcer a Carousel or DeckStage; selectable row and Chip text; an inline Command that no longer hides the page, its list named; a NumberField's name on its input. | 3 cells of 8 |
| Carried 2: the 14px floor | `rows/7` | `--type-caption-floor` is 0.875rem; `--dropdown-text-secondary` has the floor of its own. | 12.97 at 768, 13.51 at 1024 |
| Carried 4: the Select at 200% | `rows/8` | The height gives way to the value, which wraps past a 30px line. | 40px, the value cut |
| The gate: axe | `rows/9` | The demo's own faults (heading order, names, two scroll regions, two overlays open on load) and the ink of the Metric cell and of the Table's caption and heads. | ten axe rules broken over 78 of 80 pages, 76 of them the bottom dock's name |

The caption ladder, read on `.text-caption`, a menu's label and shortcut, and a Command's heading and shortcut:

| window | 11.4.0 | cure |
| --- | --- | --- |
| 1440 | 14.38 | 14.38 |
| 1024 | 13.51 | 14 |
| 768 | 12.97 | 14 |
| 390 | 14 | 14 |

The Select, 224px wide with a value longer than its box: at 100% 40px in both. At 200% 11.4.0 stays at 40 and cuts the value; the cure shows all of it. A site's class reaches the button in both. One shape moves at 100%: `h-auto min-h-8` was 42.6px and is 32px, its own floor. No site has it. One doesn't grow: `min-h-[44px]` with no `h-*`, sci-report's five, whose letter gives the class that does.

## What 11.4.0 had already met

- One focus move in and one back, with nothing announced twice, for Dialog, Sheet, Popover and DropdownMenu. The four cells pass on the tag.
- A toast is announced once. reka's own announcer carries `aria-hidden`, so the viewport's `aria-live` is the only voice and stays.
- The caption floor on a phone and on touch (`light-dark.css`), and the Select group label's 14px.

## Readings

Read this round on `cure.patch` of 01:46, except where a cell says otherwise. "The stack" is upkeep-minor's patch, material-minor's and this one.

| script | cells | Chromium: light and dark, 1440 and 390 | the stack, Chromium light 1440, dark 390 | the tag, Chromium light 1440, dark 390 | WebKit 26.5 |
| --- | --- | --- | --- | --- | --- |
| `rest.mjs`, new: 26 at the default, 31 with the prop | 57 | 57 of 57 in all four | 57, 57 | 37, 37: all 26 at the default, 11 of the others | 57 of 57, light 1440 and dark 390; the stack 57, light 1440; the tag's 26 at the default pass |
| `edges.mjs` | 19 | 19 of 19 in all four | 19, 19 | round 2: 4, 5 | 19 of 19, light 1440 and dark 390 |
| `find.mjs` | 11 | 11 of 11 in all four | 11, 11 | round 2: 2, 2 | 11 of 11, light 1440 and dark 390 |
| `loops.mjs` | 12 | 12 of 12 in all four | 12, 12 | round 3: 8, 8 | 12 of 12, light 1440 and dark 390 |
| `marks.mjs` | 9 | 9 of 9 in all four | 9, 9 | round 3: 1, 1 | round 3: 9 of 9, light 1440 and dark 390 |
| `forms.mjs` | 9 | 9 of 9 in all four | 9, 9 | round 2: 1, 1 | 9 of 9, light 1440; round 3: dark 390 |
| `text.mjs` | 8 | 8 of 8 in all four | 8, 8 | round 2: 3, 3 | round 2: 8 of 8 in all four |
| `parts.mjs` | 14 | 14 of 14 in all four | 14, 14 | round 2: 6, 6 | round 2: 14 of 14 in all four |
| `routes.mjs`, with axe over 80 pages | 6 | 6 of 6 in all four, no page left out | 6, light 1440 | round 1: arrivals 0 of 5, the catalogue red | round 2: 6 of 6, dark 390 |

The stack's `rest`, `loops`, `edges` and `find` are on upkeep-minor's patch of 02:24:33, the others on its 00:58:17.

```
cd witness
./build.sh cure4; TREE=m ./build.sh base; TREE=m ./build.sh on-stack   # trees/m at the tag, then after ../tools/stack.sh
./all.sh cure4 rest edges find loops marks forms text parts routes      # Chromium, four settings
./go.sh chromium base rest loops marks edges forms find text parts      # red on the tag
~/.claude/guard/guarded --exclusive webkit --timeout 25 -- ./wk.sh wk-k.txt   # and wk-l, wk-m: one lock, a list of runs
```

- **The pages for `edges`, `find` and `loops` give the prop**, so their cells are the opt-in's. `rest` reads both: its `default` cells pass nothing.
- **`rest` on round 3's patch**, the build the critic refused, passes 19 of 57 (`readings/rest-round3-chromium-light-1440.json`). Four of the red ones, the marks and the table, compare nothing: that build's page is from before they were written.
- **Round 2: on light 390 one `edges` cell first read 18 of 19:** the text under a layer opened by a link stood a fraction of a pixel above the window's top. The cell now allows one pixel, as a plain hidden box needs too, and it passed when read again.
- **On the tag, seven cells have nothing to compare.** In `edges`, `far`, `farsib` and `farcoll` stop because the text isn't in the page; in `find`, so do four of the finds. They are red for the missing form. "A record that loads after mount" now runs on a page of its own age, and fails on its values.
- **A find.** `window.find` doesn't open `hidden="until-found"` in either engine, a site's own panel included (`control.mjs`), so the cells drive a text fragment and a link, which run the browser's own reveal. No one has typed Ctrl+F in a headed browser.
- **WebKit's accessibility tree** isn't readable from Playwright, so the closed-region cell asks `checkVisibility()` there. That shows the text isn't drawn. It doesn't show what VoiceOver says, which nobody has listened to.
- **The validation bubble** isn't drawn in a headless browser. The cells read the focus and the field in view.
- **After `loops` found it, one line changed** (22:34): `loopTab` also counts a focusable mark in an SVG, as reka's does, or Shift+Tab would have passed over a chart at the end of a Dialog. `loops`, the unit cases and the row check are from after it. The other scripts on the cure are from before it, and hold no such mark.
- **Types:** both projects clean, after each row and on the stack. **Units:** 3,529 pass and 30 fail (`readings/units-4.log`, taken at 01:43 on a tree that differs from `cure.patch` by two lines of ExpandableContainer, since taken back). The same 30 fail on the tag's own tree (`readings/units-2-base.log`): they open files under `docs/`, a built demo or the gate register, which these trees leave out. On the stack `tests/components` has 2,297 passing and one failing, which is among the 30.
- **Bytes** of `dist/` against the tag's (`tools/bytes.sh`): JS +21,025 (+8,517 gzipped, 2.1%), CSS +3,202 (+522 gzipped).
- **Round 2: WebKit found two faults that Chromium did not**, both in finding 1's and 2's cures, and both are cured: it asks whether a field can take focus of the last layout it made, so the region is laid out as it is made reachable; and it scrolls to a link before the next render, so a ConfiguratorLayer takes its full height in the event itself. After that change (20:54) `edges` and `find` were read again in every setting of both engines; Chromium's `forms`, `text`, `parts` and `routes` and WebKit's `forms`, light at 1440, are from before it and cover none of what it touched.
- **WebKit not read this round:** `marks`, `text`, `parts` and `routes`, which read nothing this round changed; dark 1440 and light 390 for the rest; and `rest`'s five wider cells on the tag, but for the marks, the table and the first focus, which were read there.
- **WebKit's Tab passes over buttons**, so `rest` walks with Alt+Tab there, and presses plain Tab only at an overlay's edge, where glass answers it.

## The merge order

`tools/stack.sh` lands them in `trees/m` and prints this table's facts (`readings/stack-4.log`, 03:05 on 2026-12-24). `docs/` and `scripts/perf/` are left out, which these trees don't hold.

| lane | its patch | against this one |
| --- | --- | --- |
| upkeep-minor (ahead) | 12-24 02:56:40 | passes `--check` on the tag |
| material-minor (ahead) | 12-24 00:57:59 | doesn't pass `--check` over upkeep-minor's; `--3way` lands it with nothing to resolve |
| **this one** | 12-24 01:46:08 | passes `--check` over both. Types are clean and the scripts pass there |
| defaults-minor (behind) | 12-23 21:20:47 | `--3way`, six files want both sides: `ConfiguratorLayer`, `NumberField` and its `context.ts`, `RadioGroup`, `SelectLabel`, `SelectTrigger`. In `SelectTrigger` the height left the class list for `control-surfaces.css`; keep that side |
| tile-minor (behind) | 12-23 19:55:27 | `--3way`, one file, `accessibility.css`. This lane doesn't touch it: that is tile-minor's against upkeep-minor's |
| parts-minor (behind) | 12-24 01:39:23 | `--3way`, eight files want both sides: `RadioGroup`, `Select`, `SelectTrigger`, `Slider`, `TableHead`, `control-surfaces.css`, `light-dark.css`, `sizing.css`. In the two token files the lanes write different lines side by side: this one the caption's floor, that one the micro floor beside it. Keep both |

## Rulings this seat made, for the critic and the orchestrator

1. **Closed content leaves the page by default** (the orchestrator's ruling, 2026-12-24). This seat read "exactly as on v11.4.0" to the letter, so three of the tag's own faults stay at the default; they are listed under round 4.
2. **A reset gives back the last value the site gave**, not only the one at mount, so a record that loads late is what a reset returns to. A value that only echoes the person's change doesn't count.
3. **ConfiguratorLayer takes `false` alone.** Its body never leaves the page, so `true` would name something it doesn't do. A `true` is a type error.
4. **The mouse targets are placed by insets, not `translate`.** sci-report and value.js both write to the thumb's `::after`, and a `translate` they don't know of would have moved theirs.
5. **The two caption arms for touch and narrow windows stay**, though the base now says the same. sci-report's critical-CSS test looks for the block, and a site that lowers the base keeps 14px on a phone.
6. **An inline Command's page hiding is cured here**, though no row names it: reka marks everything outside an open list `aria-hidden`, and an inline list is always open. It sets the context's element to one reka's watcher ignores; a11y-1200's Command row should replace it.

## Sent to 12.0.0

- **Findable by default** (W-K.9's own order), with the three faults the tag's default keeps: a layer's lost focus and its silent form check, and an Accordion's arrow keys over an open item's controls. a11y-1200. `rest`'s `default` cells hold the values to change.
- `startViewTransition`'s wrapper swallows a rejection in `finished` and returns `transitioned`; making `finished` honest changes what a public name means: a11y-1200 (plan 3.18).
- `useUserInvalidAria` does for a form what each glass field now does for itself. Only speedtest uses it. Removing it is a public name's removal: a11y-1200.
- `.interactive-item` sets `user-select: none` as part of a published utility: names-1200 (plan 3.8).
- The Accordion header is always an `h3`. A `heading` level is an addition and could ride a minor; no lane holds it. Default: a11y-1200.

## Not built, and why

- **Off-screen Carousel and Deck members, and a dock's idle layers** (W-K.9's third row). They're `inert` because they're off screen, not closed. Letting a find reach them also lets a reader walk every slide. Default: leave them; the dock is outside this lane.
- **From W-K.8:** a browser's autofill into the hidden control, Enter submitting from a glass field that isn't an input, and NumberField's commit while a character is being composed. None is part of reset or a disabled fieldset. Default: a11y-1200.
- **Scroll position on Back** in the demo. It started at the top before and still does.
- ToggleGroup, SegmentedTabs and EasingPicker have no form name, and their native buttons already obey a disabled `<fieldset>`.

## Open

- `tests/components/typewriter.contract.test.ts` and `TypewriterText.contract.test.ts` read the typed part from `data-typed` now, since it is no longer text. `.tw-tail` and `.tw-cursor` are gone; no site names them.
