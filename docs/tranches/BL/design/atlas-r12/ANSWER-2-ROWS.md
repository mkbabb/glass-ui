# Ask 2: a dock with two rows, on glass 11.3.1

From the glass session to atlas, Sunday, December 20, 2026, 11:34 PM EST. It answers ask 2 of
`LETTER-GLASS-R12.md` and relay 4 of `SPEC-R12.md` (section 7), with the question that rides
with them. Everything below was read at the tag `v11.3.1` (6d061ebb1) and in two browsers.

## The answer

(a) 11.3.1 holds two rows in one plate, each row one Tab stop with the arrow keys inside it, when
each row is a `GlassDock` of its own seated in the run of a third `GlassDock` that draws the one
plate. A single `GlassDock` cannot do it, and the 11.3.1 dock does not tween a change in its own
height, so atlas drives the second row's height on the dock spring (`useSpring` with
`springPreset("dock")`) and the plate follows it frame by frame, as read in Chromium and WebKit.
(b) No: at 11.3.1 a script's focus does not move a row's Tab stop, because `syncRoving` keeps a
focused seat as the stop only when something else makes it run while that seat holds focus; until
glass moves the stop on every focus, atlas writes the stop itself when it focuses a seat (the
`focusSeat` helper below).

## (a) Two rows in one plate

### What 11.3.1 holds, by source

- **One `GlassDock` roves one set of seats on one line.** The set is the run's direct children
  that declare themselves seats (`data-glass-dock-seat`, which `DockControl` and `DockTrigger`
  carry), then the `#capsule` seats where that slot is written: one Tab stop for the lot
  (`src/components/dock/composables/useDockRun.ts:91-95`, direct children only; `:128-135`, the
  declared rule; `:200-204`, the roving set). The run is the full pane, one flex line
  (`src/components/dock/GlassDock.vue:818-835`).
- **No prop or slot adds a second line.** The props are the eleven of the README's table
  (`src/components/dock/README.md`, "GlassDock props"). `#persistent`, `#persistent-end` and
  `#capsule` stand on the run's line (`GlassDock.vue:771-777`, `:885-931`), and the persistent
  regions are in no roving set. `DockLayerGroup` and `DockLayer` show one face at a time
  (`DockLayer.vue:85-87`), and the crossfade holds the tallest face's height and never shrinks
  (`DockCrossfade.vue:78-100`), so a layer cannot be a row that comes and goes.
- **A run leaves an undeclared child alone:** it writes no `tabindex` into it and claims no key
  pressed in it (`useDockRun.ts:114-127`, `:777-782`). So a `GlassDock` seated in another's run
  roves its own seats, and the outer run roves nothing.
- **A seat wrapped in any element leaves the roving set**, because only direct children are seats
  (`useDockRun.ts:84-95`). Seat each row's controls directly in its `GlassDock`.
- **The dock does not tween a change in its own height.** Its morph runs between folded and open;
  at rest its size is its box as it stands (`src/components/dock/composables/dockMorphMeasure.ts:437-470`).
  Read: with reduced motion on, the example's spring snaps, and the plate goes from 56 px to
  104.25 px in one frame in Chromium and from 56 px to 103.75 px in WebKit
  (`readings/ask2/reduced-chromium.json`, `reduced-webkit.json`). So at 11.3.1 the tween is
  atlas's.

### The form: parts, props, slots

- **The plate:** `GlassDock` with `shape="rounded"`, `:collapse="false"`, `run="plain"`. Its
  default slot holds one `div`, the rows, laid out as a column. `--radius-dock: 10px` on it gives
  atlas's corner.
- **Each row:** `GlassDock` with `shape="rounded"`, `:collapse="false"`, `run="plain"`,
  `backdrop-mode="static"` (no luminance observer for a body it does not draw), `role="group"` and
  the row's `aria-label`. Its default slot holds the row's seats, `DockControl` and `DockTrigger`
  (a `Select` or `Popover` root renders no element, so its trigger is still a direct child).
- **A row draws no body:** `.row > .dock-plate { display: none }` and
  `.row.glass-dock { box-shadow: none }`. The README names both as the host's to set
  (`README.md:194-204`). Here `none` is meant: the row draws neither rims nor shadow, and the plate
  around it draws both. The `0 0 0 transparent` form of December 19 is for a dock in the flow that
  keeps its rims.
- **The second row:** mounted while it shows or is still leaving. Its wrapper's height is the
  spring's value times the row's measured height, and its opacity is the spring's value. It is
  `inert` while it leaves, so it is out of the Tab order and the accessibility tree, and a script's
  focus does not land in it.
- **Hand focus on before the row leaves.** A seat that holds focus when its row turns inert loses
  focus to the body in both engines (reading `focusInLeavingRow`). Atlas's `focusAfter` runs before
  the flag that hides the row goes false.
- **Reduced motion:** `useSpring` snaps under reduced motion, so the row and the plate land in one
  frame there. Glass's own dock lands at once and fades over 140 ms under reduced motion
  (README, "Interaction contracts"); atlas can fade the row's opacity on that clock if it wants the
  same, and the plate's edge still lands at once.

### Readings

Playwright 1.61.1, headless, 1280 by 800, one browser per run, its context and the browser closed
in `finally`. Chromium is its headless shell 149.0.7827.55; WebKit is its build 2311, which reports
26.5, run under `guarded --exclusive webkit`. The page is the tree's `ask2/` harness (copied to
`readings/ask2/harness/`), served by Vite from glass's source at the tag under the published import
paths (`@mkbabb/glass-ui/dock`, `/dock-trigger`, `/select`, `/motion`). The page line holds
Statewide, Schools and districts (with `aria-current`), a separator, Find, Filters and Menu; the
figure line holds Map, Year 2025-26, Show (a `DockTrigger` for a `Select`) and More controls.
Paths are under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-r12/`.

| Reading | Chromium (`readings/ask2/chromium.json`, `.log`) | WebKit (`readings/ask2/webkit.json`, `.log`) |
|---|---|---|
| Stops, one row | only the seat with `aria-current` holds `tabindex` 0 | the same |
| Tab, one row | Before, Schools and districts, Figure line, After | the same |
| Tab, two rows | Before, Filters, Map, Figure line, After; Shift+Tab the reverse | the same |
| Arrows, first row | ArrowRight walks Find, Filters, Menu and holds at Menu; Home Statewide; End Menu; ArrowDown at Menu stays | the same |
| Arrows, second row | ArrowRight walks Year, Show, More controls and holds; Home Map; ArrowUp stays | the same |
| Toolbars | two `role="toolbar"`, one a row, each unnamed, inside groups named Page and Figure | the same |
| Second row arrives | the plate 56 to 104.25 px over 36 frames of about 8 ms; largest step 3.28 px a frame, 6.06 px in any 16.7 ms (13% of the change); plate height equal to the dock's box on every frame; the first row does not move; the width holds | 56 to 103.75 px over 27 frames of about 10 ms; largest step 4.75 px, 4.81 px in any 16.7 ms (10%); the rest the same |
| Second row leaves | 104.25 to 56 px over 35 frames; largest step 3.38 px, 6.56 px in 16.7 ms; the row `inert` on every frame after the one its flag is set in | 103.75 to 56 px over 26 frames; largest step 4.35 px; `inert` the same |
| Reversal 90 ms into an arrival | turns from 88.13 px back to 56 px; no step over 2.33 px a frame | from 88.16 px; no step over 3.41 px |
| Reduced motion (`reduced-*.json`) | 56 to 104.25 px in one frame | 56 to 103.75 px in one frame |
| Page errors | one "ResizeObserver loop completed with undelivered notifications" at load with the nested docks, none on arrival or leave, none with one dock alone (`rowatch-chromium.json`) | the same at load with the nested docks, none with one dock alone or a folded dock alone (`errwatch-webkit-nested.json`, `-plain.json`, `-folded.json`) |

The first row's stop is Filters in the two-row reading because the arrow walk before it ended on
Filters, and an arrow writes the stop. Pictures: `readings/ask2/shots/chromium-two-rows.png` and
`webkit-two-rows.png`. The example typechecks with `vue-tsc` against the tag's own types
(`readings/ask2/harness/tsconfig.json`).

## (b) The question: a script's focus and the row's Tab stop

### What `syncRoving` does, and what runs it

`syncRoving` (`useDockRun.ts:737-759`) takes the row's roving set and gives `tabindex` 0 to the
seat that holds focus, else to the seat with `aria-current`, else to the first, and -1 to the rest
(`:751-755`). Five things run it:

1. the run's mount (`:956`);
2. the run's mutation observer, for a record that feeds the run: a child added or removed anywhere
   in the run, `aria-current` or `data-glass-dock-seat` changed, or an attribute on an undeclared
   direct child (`:913-919`, `:1000-1012`);
3. an arrow key, Home or End, through `moveTo`, which writes 0 on the seat, focuses it and runs
   `syncRoving` (`:761-772`);
4. a change of orientation (`:1040`);
5. with `#capsule` written, the capsule's observer and the fold watch (`:931`, `:939`;
   `GlassDock.vue:469-475`).

A focus runs none of them. The run listens for `focusin` (`useDockRun.ts:950`), and that listener
brings the seat into view and leaves the stop alone (`:840-846`). The tests at the tag pin one stop,
the stop on `aria-current` and the arrows with no wrap
(`tests/components/custom/dock/g-dock-lattice.test.ts:533-580`); none focuses a seat by script or by
pointer and reads the stop.

### Readings (Chromium and WebKit, identical; `question` in both JSON files)

With the first row's stop on Filters, and focus in the drawer:

- `Menu.focus()` by script: focus lands on Menu, and Menu's `tabindex` stays -1, at once and
  400 ms later. The stop stays on Filters.
- Tab from Menu goes to the page (Menu is the row's last seat). Shift+Tab back from the page lands
  on Filters, not on Menu.
- A script's focus on Statewide, a seat before the stop: Tab from it goes to Filters, in the same
  row. A script's focus on Menu, a seat after the stop: Shift+Tab from it goes to Filters, in the
  same row. From a seat that a script focused, the row has two keyboard stops.
- A pointer press on Find focuses Find and leaves the stop on Filters.
- A script's focus on Menu, then a child removed inside the row (the Filters count): Menu becomes
  the stop. This is the "next time it settles" of SPEC-R12 1.8.
- Focus outside the row, then the same change: the stop goes back to the seat with
  `aria-current`.
- An arrow from a seat a script focused moves focus and the stop together.

**A hidden row, a folded dock.** A script's focus does not land on a seat of a row that is leaving
(the row is `inert`) or of a folded dock (its run is `inert`, `GlassDock.vue:828`): focus stays in
the drawer and no stop changes (`leaving`, `folded`). A row that has left is unmounted and has no
seat (`unmounted`). So the question applies only to a seat that is shown, in a dock that is open.

### Is it meant, and can atlas rely on it

Glass means the stop to follow the seat the reader is on. The doc line of `syncRoving` says it is
called "on mount, on focus moves, and on content change" (`useDockRun.ts:73`), and the focused-seat
rule exists so that a re-run "would [not] fight the user's own arrow keys" (`:751-752`). The roving
tabindex pattern moves the stop with focus, and reka's roving group, under glass's `RadioGroup` and
`ToggleGroup`, moves it on any focus of an item (reka-ui 2.10.1, `RovingFocus/RovingFocusItem.js:90`). 11.3.1
moves it only on an arrow, Home or End, or when a mutation happens to run `syncRoving` while the seat
holds focus. Atlas cannot rely on a script's focus moving the stop at 11.3.1.

### What atlas does at 11.3.1

Write the stop, then focus. A declared seat is a direct child of its row's run, so its parent is
the run:

```ts
/** Focus a dock seat by script and make it its row's Tab stop (glass 11.3.1). */
export function focusSeat(seat: HTMLElement): void {
    const run = seat.parentElement;
    for (const el of run?.querySelectorAll<HTMLElement>(":scope > [data-glass-dock-seat]") ?? []) {
        el.tabIndex = el === seat ? 0 : -1;
    }
    seat.focus();
}
```

The run's observer ignores a `tabindex` written on a declared seat (`useDockRun.ts:913-919`), so
the write stands. The next `syncRoving` keeps it while the seat holds focus, and once focus has left
puts the stop on the seat with `aria-current`, as it does now. Read in both engines: after
`focusSeat(Menu)` the stops are Menu 0 and the rest -1, Shift+Tab from Menu leaves the row, Shift+Tab
from the page comes back to Menu, and a change inside the row while Menu holds focus keeps Menu
(`workaround*` in both JSON files). `useSeatTab` calls `focusSeat(next())` and `focusSeat(seat())`
where SPEC-R12 1.8 calls `focus()`. Once glass moves the stop on every focus, `focusSeat` writes the
same stop glass does and can stay or go.

## The example atlas can use

`TwoRowDock.vue`, as read above (`readings/ask2/harness/TwoRowDock.vue`):

```vue
<script setup lang="ts">
// Two rows of seats in one dock plate, on glass-ui 11.3.1 as published.
//
// The plate is one GlassDock. Each row is a GlassDock of its own inside it, so each row
// is its own roving set: one Tab stop, the arrow keys inside it, Home and End at its ends.
// The plate's run holds one plain child (the rows), which the plate's own run neither
// roves nor claims keys in. A row draws no plate or shadow of its own.
//
// The second row comes and goes on one dock spring: it is mounted while it shows or is
// still leaving, and its height and opacity are that spring's value times the row's
// measured height, so the plate grows and shrinks frame by frame and a reversal turns
// from where it stands. While it leaves it is inert: out of the Tab order and the
// accessibility tree.
import { computed, onBeforeUnmount, ref } from "vue";
import { GlassDock } from "@mkbabb/glass-ui/dock";
import { springPreset, useSpring } from "@mkbabb/glass-ui/motion";

const props = defineProps<{
    /** Show the second row. */
    second: boolean;
    /** Each row's spoken name. */
    firstLabel: string;
    secondLabel: string;
}>();

const dock = springPreset("dock");
const spring = useSpring(() => (props.second ? 1 : 0), {
    response: dock.response,
    dampingFraction: dock.dampingFraction,
});
const t = computed(() => Math.min(Math.max(spring.value.value, 0), 1));
const mounted = computed(() => props.second || spring.value.value > 1e-3);

// The second row's own height, read from its box.
const rowHeight = ref(0);
let observer: ResizeObserver | null = null;
function observe(el: unknown): void {
    observer?.disconnect();
    observer = null;
    if (!(el instanceof HTMLElement)) return;
    observer = new ResizeObserver(([entry]) => {
        rowHeight.value = entry.borderBoxSize?.[0]?.blockSize ?? el.offsetHeight;
    });
    observer.observe(el);
}
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
    <GlassDock class="two-row-dock" shape="rounded" :collapse="false" run="plain">
        <div class="two-row-dock__rows">
            <GlassDock
                class="two-row-dock__row"
                shape="rounded"
                :collapse="false"
                run="plain"
                backdrop-mode="static"
                role="group"
                :aria-label="firstLabel"
            >
                <slot name="first" />
            </GlassDock>
            <div
                v-if="mounted"
                class="two-row-dock__second"
                :style="{ blockSize: `${t * rowHeight}px`, opacity: t }"
                :inert="!second || undefined"
            >
                <div :ref="observe" class="two-row-dock__second-row">
                    <GlassDock
                        class="two-row-dock__row"
                        shape="rounded"
                        :collapse="false"
                        run="plain"
                        backdrop-mode="static"
                        role="group"
                        :aria-label="secondLabel"
                    >
                        <slot name="second" />
                    </GlassDock>
                </div>
            </div>
        </div>
    </GlassDock>
</template>

<style>
.two-row-dock {
    --radius-dock: 10px;
}

.two-row-dock__rows {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-inline-size: 0;
}

/* A row draws no body of its own: the outer dock is the one plate. */
.two-row-dock__row > .dock-plate {
    display: none;
}

.two-row-dock__row.glass-dock {
    box-shadow: none;
    margin-inline: 0;
    --dock-padding-block: 0px;
    --dock-padding-inline: 0px;
}

.two-row-dock__second {
    overflow: clip;
}

.two-row-dock__second-row {
    border-block-start: 1px solid var(--border);
}
</style>
```

In use, with the seats directly in each slot (the harness's `App.vue`, shortened):

```vue
<TwoRowDock :second="figureLine" first-label="Page" second-label="Figure">
    <template #first>
        <DockControl v-for="view in views" :key="view" shape="tab"
            :aria-current="view === active ? 'page' : undefined">{{ view }}</DockControl>
        <DockSeparator />
        <DockControl shape="tab">Find</DockControl>
        <DockControl shape="tab">Filters</DockControl>
        <DockControl shape="tab">Menu</DockControl>
    </template>
    <template #second>
        <DockControl shape="tab">Map</DockControl>
        <Select v-model="show">
            <DockTrigger for="select">Show {{ show }}</DockTrigger>
            <SelectContent>…</SelectContent>
        </Select>
        <DockControl shape="tab">More controls</DockControl>
    </template>
</TwoRowDock>
```

`figureLine` is atlas's three conditions of SPEC-R12 2.4. The plate's width is atlas's column; the
harness set it to 900 px, and it held through every arrival and leave.

## Glass rows

Each is a change glass would make at its own root, apart from what atlas does above.

1. **A focus on a seat moves its row's stop.** At 11.3.1 the stop moves on an arrow, Home or End,
   or when a mutation happens to run `syncRoving`; a focus by script, by pointer or by a screen
   reader does not (`useDockRun.ts:840-846`, `:950`; the readings of (b)). The run already hears
   `focusin`: it writes the stop to the seat that took focus there, and a test focuses a seat that
   is not the stop, by script and by pointer, and reads the stop. With it, atlas's `focusSeat` is
   `seat.focus()`.
2. **Rows in one plate as a part of the dock.** At 11.3.1 the form is three docks, two host rules
   that hide two plates, and atlas's own spring for the second row's height. A dock that holds more
   than one row, each its own roving set, under one plate that follows a row coming or going on the
   dock spring, would retire all three. Not in 11.4.0; no date.
3. **A dock's toolbar takes the dock's name.** A dock with no `#capsule` puts `role="toolbar"` on
   its run with no name (`GlassDock.vue:818-822`), while the `aria-label` written on `GlassDock`
   lands on the root, a `div` with no role (`GlassDock.vue:686`). Read: no toolbar named Page in
   either engine. The capsule case already puts the role on the root, beside the name
   (`GlassDock.vue:458-466`). Meanwhile the example gives each row `role="group"` with its name.
4. **A dock in a dock loads with no ResizeObserver notice.** The nested form raises one
   "ResizeObserver loop completed with undelivered notifications" at load in both engines, and one
   dock alone raises none. The browser delivers the late notification in the next frame and
   nothing is lost, but the message reaches `window.onerror`, so an error reporter that listens
   there logs it once a page load.
5. **A worded seat's open width.** A seat with `aria-current` is three pitches wide whatever its
   words (`src/components/dock/styles/run.css:589-593`), the rule of a run of glyphs. In the example
   "Schools and districts" runs past its selected plate in both engines
   (`readings/ask2/shots/*-two-rows.png`). Atlas's page line meets this with or without a second
   row; atlas's way around it was not read here.
6. **The README's first example.** It seats `DockControl`s inside a `div class="contents"
   role="group"` (`README.md:8-15`), which by `useDockRun.ts:84-95` takes them out of the run's
   roving set, each keeping a Tab stop of its own. Read from source, not in a browser.

## What this seat did and did not do

- It worked in one tree, `trees/ask2-rows` (an archive of `v11.3.1` with `docs/` left out, its own
  git root, `node_modules` a symlink to the main checkout's), listed in `ROOT.md`. It committed
  nothing and changed no file of atlas's or of the main checkout's tracked tree.
- Its first Vite server, at 10:57 PM, rewrote the main checkout's `node_modules/.vite/deps`
  through that symlink, since the harness had no cache directory of its own then. No dev server
  of the main checkout was running; its next `vite` start rebuilds the cache. The harness now sets
  `cacheDir` inside the tree; no run has used that setting since.
- The servers and browsers it started are stopped. The example was read headless in Chromium and
  in Playwright's WebKit build, not in Safari, at one window size, in the light theme, with a mouse
  and a keyboard, and with no screen reader.

## The check

From a second glass seat that did not write the answer, Monday, December 21, 2026, 12:24 AM EST. It
re-read every line the answer cites at `v11.3.1` and rebuilt the example in a tree of its own,
`trees/check-rows` (listed in `ROOT.md`), on the package as published: the 11.3.1 tarball from npm,
unpacked in the tree, its `dist` served under the same import paths. As a second read it served the
same page from the tag's source. Chromium is the headless shell 149.0.7827.55; WebKit is
Playwright's build, 26.5, under `guarded --exclusive webkit`. One browser a run, a new context a
case, each closed in `finally`. The readings and a copy of the page and probes are in
`readings/check-ask2/`.

### What stands

- **(a)** Each row needs a `GlassDock` of its own, as the answer says, and its three-dock form works
  as described on the published package. In both engines: one stop a row, Tab Before, Schools and
  districts, Map; arrows inside a row with no wrap; the plate's box equal to the dock's on every
  frame, the first row still, the width held. The plate went 56 to 104.25 px over 34 to 37 moving
  frames in Chromium, at most 7.1 px in any 16.7 ms (15% of the change), and 56 to 103.75 px over
  26 frames in WebKit, at most 4.5 px (9%). Nothing lands in one frame. Served from the tag's
  source, the same page gave the same stops, walks and focus in Chromium in every case of the main
  probe.
- **(b)** A script's focus and a pointer's leave the stop where it was, in both engines; Shift+Tab
  from a script-focused Menu goes to the stop in the same row. A seat of a leaving row takes no
  script focus, and a press on one fires no click. Every cited line holds at the tag:
  `useDockRun.ts:73`, `:84-95`, `:114-135`, `:200-204`, `:737-759`, `:761-772`, `:840-846`,
  `:913-919`, `:930-942`, `:950`, `:956`, `:1000-1012`, `:1040`; `GlassDock.vue:458-475`, `:686`,
  `:818-835`; `run.css:589-593`; `DockLayer.vue:85-87`; `DockCrossfade.vue:78-100`; reka-ui 2.10.1
  `RovingFocusItem.js:90`. No test at the tag focuses a seat by script or by pointer and then reads
  the stop.

### Corrections

1. **`focusSeat`'s stop does not survive the drawer's own use.** Once focus has left the row, an
   element added or removed anywhere inside it runs `syncRoving` with no seat focused, and the stop
   goes back to the open view seat (the run's observer takes `childList` with `subtree`,
   `useDockRun.ts:1007-1012`; a text node's new value is not observed). A chip picked in the drawer
   is such a change when the Filters seat's count square or a name appears.
   Read in both engines (`focusSeatThenFace`): `focusSeat(Menu)`, focus into the drawer, the count
   appears, and the stops are Schools and districts 0, the rest -1; Shift+Tab from the page lands on
   Schools and districts, not Menu. The reader's own arrow-written stop goes the same way
   (`arrowThenDrawer`): arrow to Filters, into the drawer, a chip, and the stop is Schools and
   districts. When 1.7 then returns focus to Filters by script, Filters holds focus while the stop
   is Schools and districts, and Shift+Tab from Filters lands on Schools and districts, in the same
   row. So at 11.3.1 SPEC-R12 1.8 step 4's "the seat that last held its focus" fails after the first
   filter change, with or without `focusSeat`. The answer names the rule (line 178) but not that the
   drawer sets it off.
2. **A script's focus is not only `useSeatTab`'s.** Atlas also focuses a seat by script in 1.7's
   return to the Filters seat and in `focusAfter` (2.4), and glass's own lists return focus to their
   `DockTrigger` by script: after Escape in Show's list, focus is on Show, the stop is Map, and
   Shift+Tab from Show lands on Map (`selectEscape`, both engines). `focusSeat` at atlas's own calls
   cannot reach that last one. One `focusin` listener on the plate covers every path, script,
   pointer and a list's return (`?fix=focusin` in the check's `App.vue`):

   ```ts
   plate.addEventListener("focusin", (e) => {
       const seat = (e.target as Element).closest<HTMLElement>("[data-glass-dock-seat]");
       const run = seat?.parentElement;
       if (!seat || !run?.classList.contains("dock-run")) return;
       for (const el of run.querySelectorAll<HTMLElement>(":scope > [data-glass-dock-seat]")) {
           el.tabIndex = el === seat ? 0 : -1;
       }
   }, { capture: true });
   ```

   Read in both engines (`focusinFix`): after a script's focus on Menu, Menu is the stop and Shift+Tab
   leaves the row; after a press on Find, Find is the stop; after Escape in Show's list, Show is the
   stop and Shift+Tab leaves the row. It does not cure correction 1: a change in the row while focus
   is in the drawer still puts the stop on the open seat (`remember-*.json`, case `focusin`). Adding
   the remembered seat back after glass's observer does (`?fix=remember`): a `MutationObserver` on the
   plate that, on any record that is not an `aria-current` change, writes the remembered seat back in
   a `queueMicrotask`, so after glass's own callback, while that seat is still a child of its run and
   not inert. Read in both engines (`remember-chromium.json`, `remember-webkit.json`): after the
   count appears, Menu stays the stop and Shift+Tab from the page lands on Menu; a view change still
   moves the stop to the new open seat. Atlas either carries that observer or rewrites 1.8 step 4 to
   "the line's stop: the seat that last held its focus, or the open view tab once the line has
   changed since".
3. **A held seat that cannot take focus stays in the roving set.** SPEC-R12 2.2 holds the dock's view
   tabs "out of the Tab order and the accessibility tree" while the route's own row shows, and 2.3
   holds the Filters seat "empty and out of the Tab order" on a view with no filters. Done with
   `inert` on the seats, both break the row (`held`, both engines). With the view seats inert, the
   open one keeps the stop: Tab goes Before, then past the page line, which has no stop at all, and a
   change in the row leaves the stop there. With Filters inert, ArrowRight from Find stays on Find
   four times; only End reaches Menu. `rovingSet` filters only the capsule's and the run's own
   `inert` (`useDockRun.ts:200-204`), never a seat's. Glass met the same fault for `disabled` in
   10.1.2 (`tests/components/custom/dock/g-dock-seat-rule.test.ts:392`). At 11.3.1 atlas holds a
   place by taking the seat out of the run (`v-if`) and holding its width outside the seat set, never
   with an inert or hidden seat.
4. **2.2's `nav` around the view tabs takes them out of the roving set.** The answer says any wrapper
   does (its line 38), but not that atlas's spec writes one. Read (`nav`, both engines): the run
   claims no toolbar role, the stops are Statewide 0, Schools and districts 0, Find 0, and ArrowRight
   from a view goes nowhere. In Chromium Tab walks Before, Statewide, Schools and districts, Find:
   three stops on the line. In WebKit's default keyboard mode the two views are skipped by Tab
   altogether, since the run writes no `tabindex` into them. At 11.3.1 the line has one stop only with
   the view seats direct children of the row, which leaves the `nav` landmark out (glass row 6
   below).
5. **Focus in a list a leaving seat opened.** With Show's list open and focus on an option, the line
   leaving keeps the list open and focused while its trigger is inert, then drops focus to the body
   when the row unmounts (`selectThenLeave`, both engines). "Hand focus on before the row leaves" has
   to count focus inside a list opened from the line, which is teleported out of the row's box. Done
   first, it holds: `focusSeat(Menu)` with the list open moves focus to Menu, and after the leave
   focus is still on Menu and the list is closed (`selectHandOnFirst`, both engines).
6. **The example makes a ResizeObserver on every frame.** `:ref="observe"` is a function ref, and
   Vue calls it on every render of `TwoRowDock`, which is every frame the spring moves: 35 observers
   made and 33 disconnected over one arrival in Chromium, 67 by the end of the leave
   (`ro3-chromium.json`); 28 and 54 in WebKit (`ro3-webkit.json`). A template ref with one watch
   makes 3 (`ro3-fixed-chromium.json`), and the stops and walks read the same.
   The change, as `readings/check-ask2/harness/TwoRowDockFixed.vue` has it:

   ```ts
   import { computed, onBeforeUnmount, ref, useTemplateRef, watch } from "vue";
   // ...
   const secondRow = useTemplateRef<HTMLElement>("secondRow");
   watch(secondRow, (el) => observe(el), { flush: "post" });
   ```

   with `<div ref="secondRow" class="two-row-dock__second-row">` in place of `:ref="observe"`.
7. **The ResizeObserver notice is not only at load.** In WebKit the second row's first arrival after
   load raised a second notice on every page read, 8 of 8 on the published package and 8 of 8 on the
   tag's source (`ro2-webkit.json`, `ro2-src-webkit.json`); the nine later arrivals and ten leaves of
   one page raised none (`webkit.json`, `roLoop`). The example with one observer (correction 6)
   raises it the same, 8 of 8 (`ro2-fixed-webkit.json`), so the notice is the nesting's, not the
   example's. In Chromium a first arrival raised one in 6 of 9 page loads with a press on a seat
   before it and in none of 23 without one, counting both versions of the example on the package
   and on the source. The answer's own reading (`errwatch-webkit-nested.json`) saw none on arrival on
   a different page, so the count depends on the page; an error reporter should expect up to two a
   page load.
8. **A press off a seat takes focus in WebKit.** With focus in the drawer, a press on the plate
   between seats, at a row's end, or on a leaving row puts focus on a run `div` (`tabindex="-1"`,
   `GlassDock.vue:830`), which has no name; Chromium leaves focus where it was (`press-*.json`). A
   press between a row's seats lands on that row's own run, so one dock alone does the same.
9. **"Glass means the stop to follow focus" is a ruling made now, not 11.3.1's stated intent.** The
   source's own rule for a stop at rest is the open seat (`useDockRun.ts:733-735`: "The stop follows
   the OPEN seat when there is one ... and the first seat otherwise"), and its test pins that
   (`g-dock-lattice.test.ts:548`). Line 73's "on focus moves" fits the arrow path, where `moveTo`
   focuses and then runs `syncRoving`. The answer's "no, atlas cannot rely on it" stands; the reading
   of line 73 as intent does not.
10. **Escape.** On a seat, the pinned dock does nothing with Escape and does not mark it handled
    (`GlassDock.vue:574-580`, `collapse()` on an always-open dock re-pins it). From a list opened on a
    seat, a capture listener on `document`, where atlas's arbiter listens, hears it first with
    `defaultPrevented` false, and the list closes after it on its own (`selectEscape`, both
    engines). So with the drawer open and Show's list open, the drawer's claim hears that Escape
    before the list does; unless the claim's guards cover the list's path, which runs under `body`
    and not through the dock, one Escape closes both. Whether the list still closes once the arbiter
    marks the key handled, as 1.7 says it does, was not read.
11. **The letter's meanwhile does not rove.** "Atlas's own surface with two rows of your
    `DockControl` seats" gives one Tab stop a seat and no arrows: `DockControl` only declares itself
    (`DockControl.vue:29`); the roving is the run's (`useDockRun`), and only `GlassDock` has a run.
    Each row is a `GlassDock` in either form; atlas's own surface can stand in for the outer one.
12. **Two small points.** `README.md:193-204` lets a host paint `.glass-dock > .dock-plate` and set
    `box-shadow` on `.glass-dock`; it says nothing of `display: none` on the plate, so the row rule
    rests on a selector glass names for another use. And SPEC-R12 2.2 says no lane writes a new
    `none`; the row's `box-shadow: none` needs the DOCK lane to name it as the exception.

### Glass rows, as the check leaves them

1. **A focus on a seat moves its row's stop, and a change in the row keeps it.** The answer's row 1
   alone would still lose the stop on any content change while focus is elsewhere (correction 1).
   `syncRoving` keeps the stop it has when no seat holds focus, unless `aria-current` moved or that
   seat left or cannot take focus.
2. Stands.
3. Stands.
4. **A dock in a dock loads and first grows with no ResizeObserver notice.** Amended by correction 7.
5. Stands; the check did not re-read it.
6. **A group inside the run can hold seats.** The README's `role="group"` wrapper and atlas's `nav`
   (correction 4) both take seats out today.
7. **The roving set skips a seat that cannot take focus** (inert, hidden), as 10.1.2 did for
   `disabled` (correction 3).
8. **A press on the run off a seat takes no focus in WebKit** (correction 8). Small, and older than
   this ask.

### What atlas does at 11.3.1, as the check leaves it

- The answer's form for the plate and rows, with the observer of correction 6.
- Each row's seats direct children of the row: no `nav` or group inside a row. A held seat leaves
  the run; it is not made inert in place.
- One `focusin` listener on the plate (correction 2) in place of `focusSeat`; with it, the
  `MutationObserver` of correction 2 if 1.8 step 4 is to hold as written, or 1.8 step 4 rewritten.
- Before the figure line leaves, hand focus on if it is on a seat of the line or in a list one of
  them opened.

### What this check did and did not do

- It worked in `trees/check-rows` only: an archive of `v11.3.1` without `docs/`, its own git root,
  `node_modules` a symlink to the main checkout's, the 11.3.1 tarball unpacked under `check/pkg/`, and
  Vite caches of its own under `check/`. The main checkout's `node_modules/.vite/deps` is unchanged
  since 10:57 PM. Vite wrote and removed its bundled config file in the main checkout's
  `node_modules/.vite-temp` through the symlink on each start; none remains.
- It committed nothing and changed no file of atlas's or of the main checkout's tracked tree; its
  only writes outside the tree are this section, its row in `ROOT.md`, and `readings/check-ask2/`.
- Its two Vite servers and every browser are stopped. Every run went through `guarded`; each WebKit
  run under `--exclusive webkit`.
- Its page's plain buttons carry no `tabindex`, which WebKit's default keyboard mode skips, so its
  WebKit Tab walks pass over Figure line and After; the seats' walks are unaffected.
- It did not read Safari, a screen reader, the dark theme, reduced motion, the open seat's width
  (row 5), or a window other than 1280 by 800.
