# SegmentedTabs — the unified spring-slider tab family

`<SegmentedTabs>` is glass-ui's ONE tab/toggle-strip primitive: a single
component with a two-value material axis, an independent semantic axis, and ONE
shared gliding indicator. It subsumed the former `BouncyToggle` / `BouncyTabs` /
`UnderlineTabs` / `ResponsiveTabs` quartet (a clean break, no alias). This README
is the SOURCE OF TRUTH for the material/semantic axes, the indicator mechanism,
the ARIA contract, and the colocation map — so a consumer reaches for the right
shape and does not re-invent the indicator.

All tabs surfaces reach consumers via `@mkbabb/glass-ui/tabs`.

---

## Material and semantics

ONE component, two materials:

- **`pill`** (DEFAULT) — the iOS segmented control: a glass track whose selected
  segment is a glass capsule.
- **`underline`** — panel-navigation tabs with an underline indicator: the same
  measured node, drawn as its edge instead of filled.

`semantics="toggle"` is a radio group: `role="radiogroup"`, and `role="radio"` with
`aria-checked` on each option. `semantics="tabs"` is a tablist (`role="tablist"`,
`role="tab"`, `aria-selected`, `aria-controls`) once every option names its panel in
`controls`; a strip with no panels has no tabs, so without them it is a radio group too.
Unset, `pill` is `toggle` and `underline` is `tabs`. The material is independent, so
`variant="pill" semantics="tabs"` is the glass-pill panel-navigation form.

`activation="automatic"` (default) selects as roving focus moves.
`activation="manual"` moves focus independently and selects only on Enter,
Space, or click. The active indicator always follows selection, never focus.

With `responsive`, a horizontal strip whose own box is narrower than its tabs on one line is a
`<Select>`, in the same place and with the same model, and a strip again once the box is that
wide. The window's width has no say, so a strip in a narrow panel of a wide window folds. The
change is made before anything is drawn, and the form that arrives fades in. Without
`responsive` the strip pans its tabs (below), and so does a vertical one, which never folds.

The two forms stand in one box, `.segmented-tabs__seat`, whose size is the strip's own in either
form, so a fold moves nothing round it. Your `class` and `style` go on that box, and every other
attribute on the form in it. In a flex row the strip gives way first and folds before the row
runs past its box. Beside text longer than the row it would always be a Select: give the text
`flex-1 min-w-0`. A box sized by its content (`max-content`, a grid track of that size, a
box of yours in a dock, an `absolute` box with no width) gives the strip all it asks for, so
nothing folds there until the strip has a `max-inline-size`. A strip straight in a dock folds
with the dock's own room.

The box is a grid, and its columns are where its width comes from. A class of yours that sets
`display` (`flex`, `inline-flex`, `block`) takes the width away and the control is always a
Select, lying over what stands beside it. `min-w-0` lets it go under the Select's 80px and do the
same. Leave both off the strip. `hidden` is fine: to hide the strip at some widths write
`max-md:hidden`, not `hidden md:flex`.

A Select whose list is open waits for it to close. One that is folded doesn't read its tabs, so
after the page's text size changes it goes by the old width until its options change, a font
lands or the page loads again.
`:responsive="{ desktopOptions, ariaLabel, triggerClass }"` gives the strip fewer options than
the Select, and names and classes the Select's trigger. The strip shows wherever it fits, on a
phone too, and an option only the Select has can't be reached there: where one must go with the
window's width, change `options` by your own query. With `semantics="tabs"` the Select has no
tablist, so your panels show without one while it is folded. The Select shows each option's
`label`, not the `option` slot, and takes the strip's `aria-label` or `aria-labelledby`.

### ARIA semantics (load-bearing)

The role follows what the strip does, not its look:

- **It shows a panel**: `semantics="tabs"`, with the panel's `id` in each option's
  `controls`. Options that share one panel name the same `id`. Its arrows are its axis's
  two, with Home and End.

  ```vue
  <SegmentedTabs v-model="page" :options="[
      { label: 'Account', value: 'account', controls: 'settings' },
      { label: 'Alerts', value: 'alerts', controls: 'settings' },
  ]" semantics="tabs" aria-label="Settings" />
  <div id="settings" role="tabpanel" aria-label="Settings">…</div>
  ```

- **It chooses a value**: a sort order, a unit, a filter. A radio group, announced with
  its place in the set ("Day, radio button, 1 of 4"). Every arrow moves, as in any radio
  group. Give it an `aria-label`.

---

## The indicator mechanism

ONE indicator engine, ONE indicator NODE. Both materials measure through the same
JS writer, so there is no engine branch and no second element to keep in sync.

A selection answers a click, so the motion shows which tab is now selected and
nothing else. One object moves, the indicator. It glides straight to its new tab and
stops; everything else changes state without moving.

| Channel | Behaviour |
|---|---|
| Indicator position and size | `translate` and `width` (`height` on the vertical axis) on `--spring-dock` over `--tab-indicator-duration` (zero overshoot). Its `scale` is 1 on every frame. |
| Indicator paint | One flat share of the warm tint, 20% in light and 13% in dark, a step deeper under a pointer and a press. No rim but under `prefers-contrast: more`. |
| Track | Static. Its background never changes. |
| Labels | The leaving label fades to the muted ink and the arriving label to `--foreground`, a stroke heavier in the same width, on `--duration-fast` with `--ease-standard` and no delay. |
| Hover (inactive tab) | Colour only: the label goes to `--foreground`. No scale, no lift. |
| Press | No squish. An inactive tab's label takes `--foreground` in full, and the indicator starts to move. |
| Focus | The house focus ring, instant. |
| Reduced motion | The indicator snaps in one frame; the label colour fade stays. |
| Folded (`responsive`) | The `<Select>` form. Each form fades in on `--duration-fast` as it takes the other's place, not on the first paint and not under reduced motion. |
| Shape | On one row the track, each tab and the indicator are capsules (`--radius-control`), at every width and pointer. A vertical strip bounds the control corner at the pill (`--radius-pill`, 16px), as a field does, with the track that corner plus its trim. |

The writer is `useSelectionIndicator`, the library's ONE traveling-indicator writer,
reached through `useSelectionGroup`. It writes geometry only; nothing in the engine
deforms the indicator.

State is `[data-active]`, presence-gated, in both roles. `[aria-checked]` and
`[aria-selected]` are two spellings of one fact, and a paint rule that picks one is
dead on the other.

---

## A strip that pans

A strip with no `responsive` is no wider than its container. Past it, the strip scrolls its tabs and keeps
the selected one in view. Its edge feathers on each side that hides tabs, and only
there: at the start only the end feathers, midway both, at the end only the start. A
side's feather widens over 120 ms when that side starts to hide tabs and narrows when
it stops, also when the strip widens until its tabs fit. Where the strip runs right to
left, by a `dir` attribute or a CSS `direction`, the start is the right.
`--fade-scroll-width` (1rem) sets its width; `0` gives a hard edge.

The strip is two boxes. The outer one (`.segmented-tabs`) keeps the role, the ARIA,
your class and attributes, draws the track and scrolls; its `scrollWidth` is still the
width the tabs need. The inner one (`.segmented-tabs__port`) holds the indicator and the
tabs and carries the feather, so the track's fill and rim stay whole at both ends. The
port is not positioned: the indicator and the tabs are placed and measured against the
strip, and no tab moves when the strip starts to scroll. A mark drawn on the selected
tab belongs in the port, where it scrolls with its tab.

The feather needs scroll-driven animation (Chrome 115, Safari 26). Elsewhere the edge
is hard.

---

## A strip of your own: `useStripOverflow`

`useStripOverflow(scroller, members, selected?)`, on `@mkbabb/glass-ui/motion-core`, is
the reading SegmentedTabs makes of its own strip. It returns:

- `overflow`: `""` while the members run past the scroller, else `undefined`. Bind it to
  `data-overflow` and make the scroller scroll only under it.
- `start` and `end`: whether members are hidden past that end. They are the inline
  start and end, so where the scroller runs right to left (a `dir` attribute or a CSS
  `direction`) the start is the right. An IntersectionObserver on
  the first and last member reads them, with a pixel of slack, so no scroll listener
  runs, and each changes only when its end flips.
- `pan(n)`: brings the member n places past the first one wholly in view to the start
  (n < 0 goes back), in either direction, on the scroller's own `scroll-behavior`.

`selected`, a function returning the selected member's index, keeps that member in view
as the strip resizes or the choice changes. The scroller is the members' offset parent
(`position: relative`).

End buttons are your own glass icon Buttons, out of the tab order (arrow keys already
reach every member), shown while their end hides members:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { useStripOverflow } from "@mkbabb/glass-ui/motion-core";
import { Button } from "@mkbabb/glass-ui/button";

defineProps<{ items: { id: string; title: string }[] }>();
const rail = ref<HTMLElement | null>(null);
const cards = ref<HTMLElement[]>([]);
const { overflow, start, end, pan } = useStripOverflow(rail, cards);
</script>

<template>
    <Transition name="fade">
        <Button v-if="start" icon-only emphasis="quiet" tabindex="-1" aria-label="Earlier" @click="pan(-3)">‹</Button>
    </Transition>
    <div ref="rail" class="rail" :data-overflow="overflow">
        <article v-for="(c, i) in items" :key="c.id" :ref="(el) => { if (el) cards[i] = el as HTMLElement; }">{{ c.title }}</article>
    </div>
    <Transition name="fade">
        <Button v-if="end" icon-only emphasis="quiet" tabindex="-1" aria-label="Later" @click="pan(3)">›</Button>
    </Transition>
</template>

<style>
.rail {
    position: relative;
    display: flex;
    gap: 8px;
}
.rail[data-overflow] {
    overflow-x: auto;
}
/* The pan glides, unless the reader asks for less motion. */
@media (prefers-reduced-motion: no-preference) {
    .rail {
        scroll-behavior: smooth;
    }
}
</style>
```

---

## Colocation map

The feature-dir convention (see `docs/precepts/design-idioms.md` §7):

```
src/components/tabs/
├── SegmentedTabs.vue          # the single component shell (variant axis, strip or Select)
├── composables/
│   ├── useStripFold.ts        # when the strip is its Select, by its own box
│   ├── useTabResponsive.ts    # what `:responsive` says of the strip and its Select
│   ├── useTabRovingFocus.ts   # the WAI-ARIA roving-tabindex keyboard machine
│   ├── useStripOverflow.ts    # overflow, each end, the pan (on /motion-core)
│   ├── useTabLens.ts          # the lens a hand lifts: `lens`, on by default
│   └── stripStage.ts          # the room a lens has on a strip that pans
├── styles/
│   ├── segmented.css          # the material grammar, the glide and the rest paint
│   └── lens.css               # the lens itself (motion/morph/lens.ts)
└── index.ts                   # the package barrel
```

~~`constants.ts` — the elastic-indicator travel-squish magic-number home;
`composables/useTabIndicator.ts` — the gliding + squishing elastic-indicator
engine.~~ [2026-08-08 · BK #32: both struck from the map — NEITHER FILE EXISTS, and
neither did when the map was written. The engine is the library-wide
`useSelectionIndicator`, not a tabs-local leaf. The `styles/` pair was on disk and
absent from the map, so the map understated the dir in both directions.]

The SFC is the carved shell: the fold, roving-focus and overflow concerns
live in their colocated `composables/` leaves, which the SFC IMPORTS back — it does
not inline them.

The indicator's clock (`--tab-indicator-duration`, the spring register) and the hover
weight (`--hover-ink-mix`) are tokens (`styles/tokens/`, reached through
`styles/tokens.css`); a consumer retunes them by overriding the token, no library
edit. A consumer row that wants the same colour-only hover writes
`color: color-mix(in oklab, var(--muted-foreground), var(--foreground) var(--hover-ink-mix))`.

---

## Composables (do not re-invent)

- `useSelectionGroup` / `useSelectionIndicator`
  (`src/composables/motion/morph/`) — the library's ONE selection engine and its ONE
  traveling-indicator writer, shared with the dock, the toggle row and the pager. The
  indicator is ONE element on `--spring-dock`; do not stack a second indicator, do not
  hand-roll a per-segment highlight, and do not fork the writer per material. ~~`useTabIndicator` — the active-indicator position + the
  volume-preserving squish.~~ [2026-08-08 · BK #32: struck, phantom — see the
  colocation map.]
- `useStripFold` — the fold to a `<Select>` by the strip's own box.
- `useTabLens`: a press on the selected tab, or a slide of 6 px from any tab, lifts the pill's mark:
  it stands 6 px past the strip, shows its words 1.15 times larger, follows the hand and lands on the
  nearest tab. In a strip that pans, the selected tab alone gives it. `:lens="false"` leaves a strip
  that is pressed and takes no drag.
- `useTabRovingFocus` — the WAI-ARIA tablist/toolbar roving-tabindex machine
  (exactly one `tabindex="0"`, axis-derived arrows, Home/End, disabled-skip). Do
  not hand-roll a second keyboard handler.

A tab is chosen by a press, by the arrow keys or by the lens. A swipe over a strip that
overflows pans it, but for one that starts on the selected tab.

---

## Gates (the falsifiable contract)

- **`G-TABS-SEAM`** — the family's own seat, executable at
  `tests/gates/tabs-seam.test.ts`. Five arms, each convicting a defect rather than
  describing what shipped: `[data-active]` is the state on all four
  material×semantic combinations (a) and no styles partial may key an ARIA
  attribute as a state selector again (b); exactly ONE `.segmented-indicator` node
  per mount, with the responsive collapse carved because zero is correct there (c);
  no anchor-positioning engine survives in the tabs sheets (d); the glide carries no
  deform, press scale, capsule hover, label delay or wake (e). Bite: restore the
  `::before` underline engine, key `aria-checked` in a sheet, or put a `scale` leg
  back on the indicator transition → RED. The motion itself is sampled per frame in
  a browser by `tests-visual/SegmentedTabs.glide.spec.ts`.
- ~~`proof:tabs-unified` · `proof:no-god-module` · `proof:colocation`~~
  [2026-08-08 · BK #32: struck — no `proof:*` script exists in `package.json` (count
  0), and the gate roster is the 60 named seats. Of the three claims they carried:
  the unified family contract is live in `G-TABS-SEAM` above; the colocation map is
  reconciled to disk by this edit; the ≤500-line bound has NO executable anywhere in
  `tests/` and is stated here as a measurement, not a gate — SFC **419**, leaves 215
  / 172 / 135, sheets 397 / 98.]
