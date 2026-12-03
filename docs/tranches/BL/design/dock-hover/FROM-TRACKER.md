# From the wedding tracker: the dock at 11.1.3, as measured (Dec 2, 2026)

The tracker (`~/Documents/wedding-venue-scout/dashboard`, glass-ui 11.1.3) had two notes from its owner on the dock: a
seat's outline is not centred on its icon and word, and a word runs past its pill. Both are the tracker's
composition and are cured there. Nothing in glass-ui was changed. What follows is what was measured, for whoever
works on the dock next, and five things seen on the way that are glass-ui's to weigh.

Every number is from headless Chromium against the built tracker (`http://127.0.0.1:8765/dashboard/dist/`) or
against glass-ui 11.1.3's own `GlassDock` on a small page beside it (`dashboard/proto-search/`, served by the
tracker's dev server). The scripts, frames and numbers:

- `dashboard/scripts/design8-dock.mjs`, `dashboard/shots/design8/dock/` (`dock.json`, `open-*.png`, `hover-*.png`)
- `dashboard/scripts/design8-search.mjs`, `design8-slot.mjs`, `design8-fold.mjs`, `dashboard/shots/design8/search/`
  (`search.json`, `slot.json`, `seats-*.png`, `slot-*.png`, `fold-*.png`)

## 1. The two notes, and whose they are

The tracker put its eight `DockControl shape="tab"` seats directly in the dock's default slot. `run.css`'s
open-seat rule, `.dock-run > [aria-current]`, then gives the current seat `--dock-open-seat` (3 pitches less the
gap, 136px here) whatever its content measures, and the content stays at the left.

| current seat | icon and word | seat | left of the content | right of the content |
| --- | --- | --- | --- | --- |
| Food | 64.83px | 136px | 12px | 59.17px |
| Today | 74.09px | 136px | 12px | 49.91px |
| Photographer | 129.13px | 136px | 12px | -5.12px (the word past the pill) |
| Flowers and decor | 164.08px | 136px | 12px | -40.08px (over the next seat's icon) |

The same at 1440, 1280, 1024 and 768px wide, by day and by night. Frames: `open-food-1440-light.png`,
`open-photographer-1440-light.png`, `open-decor-1440-dark.png`.

glass-ui's own demo (`demo/stories/dock/nav.stage.vue`, and the live site's dock) sets its labelled tabs inside
`<div class="contents" role="group" aria-label="Pages">`, so the rule does not reach them. With that wrapper in the
tracker every seat is its content plus 12px each side, and the run mark sits on the seat:

| current seat | seat | left | right | run mark |
| --- | --- | --- | --- | --- |
| Food | 88.83px | 12px | 12px | 89px wide, at the seat |
| Photographer | 153.13px | 12px | 12px | 153px wide, at the seat |
| Flowers and decor | 188.08px | 12px | 12px | 188px wide, at the seat |

So the tracker takes the demo's composition. Frames: `seats-in-a-group-*.png`.

## 2. Seen on the way (glass-ui's to weigh; nothing asked for 11.1.4)

1. **A tab seat set directly in the run loses its size when it is current.** `DockControl`'s `shape="tab"` reads as
   sized by its content, and it is until it carries `aria-current`: then the open-seat rule fixes it at 136px with
   the content at the left and a longer word painted past the pill (the table above). The demo avoids it with the
   group wrapper; nothing says a consumer must. Either the rule could leave `shape="tab"` seats alone, or the
   wrapper could be written down as the way.
2. **With words on every seat the run scrolls below about 1100px, and the last word shown is cut at the run's
   edge.** At 1024px the tracker's run is 1041px in an 893px port and "Messages" shows as "Mess"; at 768px, 1041px
   in 637px. The tracker goes to icon seats below 1120px.
3. **The `#search` slot** (no demo story uses it, so this is its first reading):
   - Its box is a second row under the run. Authored always, with a field in it, the folded dock grows from
     191.8 x 56 to 511 x 92.
   - Authored only while the search is armed, the dock's height goes from 56 to 92 in one frame on arming and
     from 92 to 56 in one frame on closing (the width glides over about 285 ms). On a phone, 60 to 114.
   - With the seats taken out while the search is armed, the run's 48px row stays, empty, above the field
     (523 x 92), and on closing the width goes from 523 to 1080.7 in one frame.
   - After `disarmSearch()` the dock stays open (1080.7px wide 1.5 s later, the pointer away).
   - The tracker keeps the slot always, shuts its own row to nothing (`inline-size: 0; min-inline-size: 100%`, a
     `grid-template-rows: 0fr` wrapper) and opens it on `--spring-dock`: the folded dock is unchanged
     (191.8 x 56) and the height glides (largest step 2.8px a frame). A slot that did this itself would spare
     each consumer the same wrapper.
4. **`useDockSearch` asks for `dockState`, and a consumer of `<GlassDock>` has none to give.** `useDockState` is not
   exported and the dock makes its own. Passing `{ expand, keepOpen, release }` forwarded from the dock's template
   ref works (arming opened the dock and held it open with the pointer away), with a cast.
5. **The search engine over the tracker's 265 things** (venues, dishes, decor, photographers, tasks, messages):
   - `./dock` exports `useDockSearch` by name; `useFuzzySearch`, `fuzzyMatch`, `buildIndex` and `searchIndex` are
     in the bundle but not exported, and `onSearch` returns items that the matcher scores again, so a consumer
     cannot supply its own ranking.
   - There is no floor. "1,413" returns "Landon Estate" at -62.7 and "Curate Studio" at -125.7.
   - Letters scattered through a title outrank a word's start. "cake": two venues' messages (291.6, 290.4) above
     "The cake, Asali Desserts" (288). "arch": "Asali confirms the cake has no nuts" first (310.8). "linens":
     "LifeEventLens Photography" first (397.2). "knot": "Know the cleanup rules" first (434.4).
   - Every word typed must be found in one field. "ingres raleigh" does not find The Ingress, whose town is in
     its text.
   - A dropped letter is forgiven ("igress", "kunfa"); a swapped or a wrong letter finds nothing ("ingerss",
     "kanafa").
   - `matchIndices` cover the label only, and are empty when the match was in the text or the type.
   - `autocompleteText` is empty for "ing" against "The Ingress".
   The tracker gates the items by word starts before the engine sees them and draws its own marks. An engine
   mode that matched from word starts, a floor, and `fuzzyMatch` exported would let it drop both.

## 3. Not the dock, the same sweep

- The primary `Button` (`glass-capsule glass-deep glass-capsule-hover`) on the tracker's burgundy fill shows no
  change under the pointer: the frame at rest and 450 ms into a hover are the same, byte for byte
  (`dashboard/shots/design8/hover/check-choose-rest.png`, `check-choose-hover.png`). The tracker sets
  `--primary`; whether the hover step should follow that token is glass-ui's to say.

## 4. As built (the tracker's pass 8, Dec 2)

- **The seats in the group.** `dashboard/scripts/pass8-dock.mjs`, `dashboard/shots/pass-8/dock/dock.json`: at 1440,
  1280 and 1120px, by day and by night, on Today, Decor, Food and Photographer (24 cells), every seat's content sits
  12px from each edge, nothing scrolls inside a seat, and the run mark is the current seat's box within 1px (Food
  88.83 / 89px, Photographer 153.13 / 153px). Frames: `open-*.png`.
- **The search, with the tracker's gate in front of 11.1.3's engine.** `dashboard/scripts/pass8-look.mjs`
  (`PARTS=search`), `dashboard/shots/pass-8/look-search-header.json`, frames `search-*.png`. The gate takes a row only
  when every typed word starts a word somewhere in it (one dropped letter forgiven from four letters up) and keeps a
  thousands comma out of the way; the engine then ranks what is left.
  - "ingres raleigh": The Ingress (the town is in its text, so the engine's one-field rule no longer drops it).
  - "1,413": the Ingress invoice message, then The Ingress; no other venue.
  - "igress", "kunfa": The Ingress, Kunafa.
  - "ingerss" (two letters swapped): nothing found. "kanafa" (a wrong letter): nothing found. Neither the gate nor
    the engine forgives these; the tracker says "Nothing found" and changes nothing in glass-ui.
  - "cake": a gold cake stand (Decor) first, then "The cake, Asali Desserts"; both are word starts now, so the
    order is the engine's label weight, not scattered letters.
- **Escape.** `fuzzy.onKeydown`'s Escape clears the query and keeps the dock held; the tracker handles Escape itself
  (disarm, clear, `collapse()` when the pointer is away). Measured: armed false, the dock folded, the plate gone,
  1.4 s after Escape.

## 5. From the tracker's design pass 9 (Dec 2, 17:40): two things 11.1.3's dock does not have

The owner, Dec 2, 17:03, of the tracker's dock: "the dock should be fissioned with search and darkmode too, and the
icons should be coloured, too, and expanded by default". Read against 11.1.3 (`dist/components/dock/*.d.ts`):

- **No detached end.** `GlassDock`'s slots are `persistent`, the default, `collapsed`, `search` and
  `persistent-end`. There is no `#actions` slot and no detached mode on the dock (those names are the
  Configurator's), and the `#split` slot is gone. The tracker will set a second `GlassDock :collapse="false"
  fit-content` beside the first, 8px away, holding the search seat and `DarkModeToggle`; the search field still
  opens in the first dock's `#search` slot. What a dock of its own would give that two docks do not: one toolbar
  and one name for the pair, the second capsule holding its place while the first folds or opens (in a centred
  flex row it rides the first dock's edge), and the 11.1.4 rule (a folded dock stays folded under its persistent
  end) carried to a capsule that is no longer inside it.
- **A dock that mounts open and stays open until it is told to fold.** `collapse="open"` arms the idle window at
  mount (`useDockState.ts`, "A dock that mounts open ... arms the one idle window at mount"), so it folds 6 s after
  load with nothing on it. `collapse={false}` never folds and has no folded face. The owner's "expanded by
  default" may mean the middle: open at rest, foldable by a press. There is no value for that.

Nothing in glass-ui was changed. The design is `~/Documents/wedding-venue-scout/dashboard/DESIGN-PASS-9.md`,
section 2.

## 6. From the tracker's build of design pass 9 (Dec 2, 20:15): a tap on the second capsule folds the first

Measured on 11.1.3 at 390x844 with touch (`scripts/build1703-switch-probe.mjs` in the tracker): the pages' dock with
`collapse="open"` and `expand-on="press"`, open at rest (238px wide), and the second `GlassDock :collapse="false"`
beside it holding the search seat and `DarkModeToggle`. A tap on the switch, 1.2 s after load, folded the pages' dock
to 119.9px within 400 ms, and the capsule, riding its edge in the centred row, slid from x 258 to 198.8. The tap is
a press outside the first dock, so its press-outside rule folds it. The owner's rule is that the switch never
shrinks or moves the dock. A detached end inside the dock (section 5) would make the switch a press inside. Until
then the tracker keeps the pages' dock at `:collapse="false"` at every width, phone included; measured after, the
same taps left both boxes as they were (238 and 120px, x 12 and 258).

Nothing in glass-ui was changed.
