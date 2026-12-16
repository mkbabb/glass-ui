# The rows for 11.4.0, by site (build, round 3)

Each consumer read-only, on 2026-12-15, at the ref named. A site that sees a change gets a
note to send once 11.4.0 is published; the notes name no internal row. Round 1 placed the
home deck in atlas; it is sci-report's (below), and atlas's own line has no Carousel
outside a test. Round 3 reread the invitation at the line it serves (below): its guests'
pages carry glass, and its row and letter are rewritten for them.

| site | read at | glass pin | `--ui-coarse-scale` | Carousel | Selects (files) | Dialog or Sheet ✕ | Cards |
| --- | --- | --- | --- | --- | --- | --- | --- |
| atlas | `~/Programming/atlas` `u/lv-atlas` d581ebb (12-02), its live line | 10.1.0 | not set: 1.5 today, 1.25 with 11.4.0 | only in `src/platform/chrome/DashboardPreview.browser.spec.ts`; `DashboardPreview.vue` reads the slide's `active` through `useSlideContext()`; `useStageDeck.ts` uses the deck core alone, which these rows do not change | 9, three of them in the dock (`DockSectionSelect`, `DockSavedViewsLive`, `DockDashboardSelectLive`) | 6 files (`DataDialog`, `FilterPanel`, `EntityDetail`, `GlossaryDialog`, `DataViewerRoute`, `VizAppendixDock`) | `StoryCard`, `SelectionSetPane`, `SelectionDrilldownPanel` |
| sci-report | `origin/master` bbcbd503 (09-23); its live line `u/lv-sci` 35ec72b3 (12-05) and its newest line `u/o82-int5-sci` 6ad67165 (12-15) | 7.0.0 on master; 11.2.0-rc.3 live; 11.3.0 newest | not set; `dashboards/vite/critical-css.mjs` inlines glass's coarse block into the first paint | none on master; the home deck `dashboards/home/hero/HeroStage.vue` on both lines: `v-model:active`, a caption outside the strip with its own fade, the GlassDock pager, and (newest line) `:settled="!strip.moving.value && i === active"` read from the strip's own `scroll` and `scrollend` | 4 on master, 9 live, 15 newest | through atlas's panels | through atlas's panels |
| value.js | `origin/master` b447e4304 (11-29) | 11.1.0 | 1.25 (`demo/styles/foundation.css:519`) | none | 10 | yes (36 Dialogs) | 4, two read the relay |
| fourier | `fourier-analysis` `origin/master` 8fa4188 (11-28) | 11.1.0 | 1.25 (`web/src/style.css:535`) | the gallery's featured row (`GalleryFeaturedCarousel.vue`, `projection="none"`) | 5 | yes | 14, six read the relay (`EquationView.vue:883` and `VisualizationView.vue:1005` set `--radius-inset: 1px` themselves) |
| keyframes | `keyframes.js` `origin/master` fae4b7c4 (12-04) | 11.1.0 | 1.25 (`demo/styles/layout.css:19`) | none | 7 | yes (28 Sheets; `SheetResetButton.vue` sizes its own glyph beside the ✕) | 9, one reads the relay |
| daraksha | `origin/master` 33b37e7 (12-14) | 11.1.4 | 1.25 (`src/styles.css:25`) | none (the portraits run their own glide) | none | yes | `PageCard`; its ruled frames are its own |
| Home Assistant | `hassio-config` `master` f2a1bf5fd (12-15); `origin/master` is a820751bb (07-05) | 11.2.1 | 1 (`frontend/src/styles/tokens.css:157`, on `:host`) | none (its one-of-N choices are ToggleGroups built with `h()` in `cards/glass-day/hours_form.ts` and beside it) | none in source | yes; its generated `styles/scale.css:31` sets `--ui-glyph: calc(16px * var(--ui-scale))` | 4; publishes `--radius-ctx: var(--radius-card)` on its own plates (`tiles/css/plate.css:20`) |
| the invitation | `~/Programming/wedding` `refine` b170528 (12-11), the line it serves; its newest line `extras-1214` 569f91e (12-14). No remote, so no `origin/master`; its `master` (5f77d43, 12-02) is an older line | 11.2.2 on both lines, pinned exactly | not set, on the guests' pages or the admin; the served stylesheet carries glass's coarse block, `--ui-scale: var(--ui-coarse-scale, 1.5)` | none; the guests' deck runs on the deck core (`useDeck`, `handleDeckKey` in `src/deck/Deck.vue`), which these rows do not change | none | the guests' pages mount none; the admin's two (`RemoveReply`, `ReplyEditor`) | the guests' `Leaf.vue` and `VenuePop.vue` mount glass's Card, but their stylesheet imports glass's tokens, glass, button and dock sheets and not the Card's (the served CSS has no `--card-pad` rule), and each draws its own corner; the admin imports all of glass's styles and has Cards on its two pages, none inside a Dialog |
| gaggle | `origin/master` 648b2b05 (05-03) | none | | none | none | none | none |

What each row reaches:

- **The Carousel rows** (the lift, `moving`, the reduced fade) reach sci-report's home deck
  and fourier's featured row. `<DeckStage register="snap">` and `useDeckSnap()` change the
  same way; no site mounts either (atlas `u/lv-atlas`, sci-report's three refs, value.js,
  keyframes, fourier, daraksha, Home Assistant `master` and the invitation were read).
- **The touch scale at 1.25** reaches atlas, sci-report and the invitation (its guests'
  pages and its admin), which set no `--ui-coarse-scale`. value.js, fourier, keyframes and
  daraksha already set 1.25, and Home Assistant sets 1, so nothing changes for them. On a
  touch screen a 16 px glyph draws 20 px instead of 24 and a Button's side padding narrows
  by about a fifth. The 44 px touch floor holds every control; the readings are in LANDING.
- **The ✕** reads `--ui-glyph` everywhere a Dialog or Sheet opens: 16 px with a mouse; on
  a touch screen 20 px at the 1.25 scale (atlas, sci-report, the invitation's admin,
  value.js, fourier, keyframes, daraksha) and 16 px under Home Assistant's scale of 1, where
  it was 14 px at its 14 px root. The invitation's guests' pages open no Dialog or Sheet.
- **A short Select opens at its field on a phone** wherever a list has seven options or
  fewer: atlas and sci-report, value.js, fourier and keyframes.
- **Cards publish their corner**: every site that loads glass's Card stylesheet; what reads
  `--radius-ctx` inside a Card now follows the Card. The invitation's guests' pages mount
  glass's Card without that stylesheet and draw their own corners, so they see nothing; its
  admin loads it, and its Cards sit on the page, where the relay read inside them is 16 px
  before and after.
- **No trailing ".0"**: nothing changes; the Metric counts on the invitation's admin and
  fourier's Metrics already print whole numbers whole.

gaggle takes no glass, and sci-report's `origin/master` takes none of these parts as it
stands, so neither gets a note of its own; sci-report's lines are in the atlas notes.

## atlas

> Subject: glass-ui 11.4.0, your sheets, selects and touch sizes
>
> 11.4.0 reaches atlas's platform in four places once you move up from 10.1.0.
>
> The ✕ on a Sheet or a Dialog now takes the size of a Button's icons: 16 px with a mouse
> and 20 px on a phone. Your filter panel, the entity sheet, the glossary and the data
> dialog all carry one.
>
> On a touch screen glass now grows controls by 1.25 instead of 1.5. Icons go from 24 px to
> 20 px, a Button's side padding narrows a little, and every control keeps its 44 px touch
> target. If you would rather keep the larger size, `--ui-coarse-scale: 1.5` on `:root` keeps
> it for the whole site; glass reads the scale there only, so set on one panel it changes
> nothing.
>
> On a phone, a Select with seven options or fewer now opens beside its field instead of
> rising as a sheet; a longer list still rises as one. Three of your Selects open from the
> dock (the section, saved views and dashboard pickers), so a short list there now opens
> just above the dock. Could you open one of them on a phone and tell me if it sits well
> above the dock?
>
> Every Card now publishes its own corner (`--radius-ctx`, with its padding as
> `--radius-inset`), so inside a Card in one of your sheets, anything that reads the relay
> follows the Card's 16 px rather than the sheet's 24.
>
> Thanks,
> Mike

## sci-report

> Subject: glass-ui 11.4.0, the home deck
>
> The home deck in `dashboards/home/hero/HeroStage.vue` runs on glass's Carousel, so three
> changes in 11.4.0 reach it.
>
> While a finger drags the deck, the caption and the dots no longer change as the drag
> passes the middle of a dashboard. They change when the finger lifts, to the dashboard
> under it. A flick that coasts on after the lift, a trackpad and a wheel still change
> them as the cards pass the middle of one.
>
> Each slide's slot now passes `moving` beside `active`. Your newest line reads the same
> thing from the strip's own `scroll` and `scrollend` (`strip.moving` beside
> `:settled="!strip.moving.value && i === active"`); `v-slot="{ active, moving }"` on each
> `CarouselItem` gives you `active && !moving` with nothing to measure, if you would like
> to drop your own. One difference to know: `moving` reads false after 150 ms with no
> scroll, so a finger held still on the deck counts as rest.
>
> With Reduce Motion on, a press on Next, Previous or a dot now fades the cards out over
> 100 ms, puts the new one in place while they are hidden, and fades them back in, where it
> used to cut. Your caption changes at the press and keeps its own 120 ms cross-fade, so
> the two overlap rather than end together; that reads fine to me, but say if you would
> rather time them as one.
>
> The touch scale and the short Selects in atlas's note apply here as well, and your
> critical CSS picks up glass's new coarse block as it is (`var(--ui-coarse-scale, 1.25)`).
>
> Could you drag the deck on a phone once you are on 11.4.0 and tell me if the caption's
> change at the lift reads late to you? A short screen recording is plenty.
>
> Thanks,
> Mike

## fourier

> Subject: glass-ui 11.4.0, the featured row, your selects and cards
>
> Your gallery's featured row is a Carousel, so three changes reach it in 11.4.0.
>
> A drag across the row no longer moves the pager's count as it passes the middle of a
> card; the count changes when the finger lifts. A trackpad stroke and a wheel move it as
> before.
>
> With Reduce Motion on, Next and Previous fade the row out over 100 ms, set it on the next
> card while it is hidden, and fade it back in. Nothing slides. A finger on the row or a new
> trackpad stroke during the fade-out cancels the press.
>
> Each card's slot also passes `moving`. If a featured card ever plays something heavy,
> `active && !moving` runs it only while the row is still.
>
> On a phone, a Select with seven options or fewer now opens beside its field rather than
> as a sheet.
>
> Every Card now publishes its own corner on the radius relay (`--radius-ctx`, with its
> padding as `--radius-inset`), as a Dialog and a Sheet do. Inside a Card that sits in a
> Dialog or a Sheet, whatever reads `--radius-ctx` now reads the Card's 16 px rather than
> the Dialog's 24. `EquationView.vue` and `VisualizationView.vue` derive a corner that
> way; could you look at the equation card and the visualization shell inside their
> sheets once you are on 11.4.0 and tell me whether either corner moved?
>
> The ✕ on your Dialogs now takes a Button icon's size: 16 px with a mouse, 20 px on a
> phone at your 1.25 scale.
>
> Thanks,
> Mike

## value.js

> Subject: glass-ui 11.4.0, selects, cards in dialogs and the ✕
>
> Three changes in 11.4.0 reach value.js.
>
> On a phone, a Select with seven options or fewer now opens beside its field rather than
> rising as a sheet; a longer list still rises as one.
>
> Every Card now publishes its own corner on the radius relay (`--radius-ctx`, and its
> padding as `--radius-inset`), as a Dialog and a Sheet already do. A Card inside one of
> your Dialogs used to pass the Dialog's 24 px on to what sits in it, so a rule or a row
> inside the Card that reads the relay now follows the Card's 16 px instead. If any of your
> panels inside a Dialog draws an inner frame from `--radius-ctx`, it gets rounder or
> squarer by that step; a look at your two relay readers after the update is enough.
>
> The ✕ on a Dialog or a Sheet now reads `--ui-glyph`, the size your Button icons read:
> 16 px with a mouse, 20 px on a phone at the 1.25 scale you already set. Glass's own
> default scale is 1.25 now too, so that line in `foundation.css` is optional from here.
>
> Thanks,
> Mike

## keyframes

> Subject: glass-ui 11.4.0, the ✕ on your sheets, and short selects
>
> The ✕ on a Sheet and a Dialog now takes the size your Button icons take, `--ui-glyph`:
> 16 px with a mouse and 20 px on a phone at your 1.25 scale. `SheetResetButton.vue` sizes
> its own glyph beside it, so the two may now differ on a phone; could you look at the
> instrument pane's header at 390 once you are on 11.4.0?
>
> On a phone a Select with seven options or fewer now opens beside its field instead of as
> a sheet.
>
> Every Card also publishes its own corner on the radius relay now, so a Card in one of
> your sheets passes on its 16 px rather than the sheet's to what reads `--radius-ctx`
> inside it. Glass's default touch scale is now the 1.25 you set in `layout.css`.
>
> Thanks,
> Mike

## daraksha

> Subject: glass-ui 11.4.0, rounded inner rules
>
> You asked for every framed surface to be rounded, inner rules included. In 11.4.0 every
> glass Card publishes its corner and its padding (`--radius-ctx` and `--radius-inset`),
> and the Card's README now has a ruled Card: an inner rule on the Card's `::after`, a few
> pixels in, whose corner is the Card's less that inset, so it stays concentric at either
> size and inside a Dialog or a Sheet:
>
> ```css
> .ruled::after {
>     content: "";
>     position: absolute;
>     inset: 6px;
>     border: 1px solid color-mix(in oklab, var(--foreground) 30%, transparent);
>     border-radius: max(var(--radius-floor), calc(var(--radius-ctx) - 6px));
>     pointer-events: none;
> }
> ```
>
> Your portraits' ruled plates are your own frames, so they change only if you move them
> onto that rule. If you do, I would like to see a portrait with its frame at 390.
>
> The ✕ on a Dialog or a Sheet also now takes a Button icon's size: 16 px with a mouse,
> 20 px on a phone at your 1.25 scale, which is now glass's default as well.
>
> Thanks,
> Mike

## Home Assistant

> Subject: glass-ui 11.4.0, the room card, manual toggle groups and the ✕
>
> Three of your asks land in 11.4.0.
>
> A one-of-N ToggleGroup takes `activation="manual"`: an arrow key moves focus and leaves
> the choice alone, and Enter or Space makes it. Home's part of the day and the Schedule's
> phases can take it, so a keyboard reaches the third phase without a confirm sheet
> opening for the second, and a screen reader no longer hears a dialog open on each arrow.
>
> A room Card (`corner="room"`) now pads one step under its 24 px corner: 20 px on a wide
> screen and 12 px on a narrow one (12 px and 8 px at `size="sm"`). A row inside it that
> takes the relay's concentric corner draws 4 px on a wide screen and 12 px on a narrow
> one. Every Card also publishes its own corner and padding on the relay now, which is what
> `tiles/css/plate.css:20` does for your plates; once you are on 11.4.0 that line can go for
> any plate that is a glass Card.
>
> The ✕ on a Dialog and a Sheet now reads `--ui-glyph`, the size your Button icons read.
> Your generated `scale.css` sets it to `calc(16px * var(--ui-scale))`, and your touch
> scale is 1, so the ✕ draws 16 px with a mouse and on a phone, beside your other icons,
> where it drew 14 px under your 14 px root.
>
> Glass's default touch scale moves from 1.5 to 1.25 in 11.4.0. You set your own (1), so
> nothing changes for you, and your codegen's sizes are untouched.
>
> The rest of your round 12 and 13 list (the span bar and the rings, the equal-width
> toggle group, the avatar's rim mark, the row part, the switch rows, the thumb rung and
> the dark switch) is still to come and not in this part of 11.4.0.
>
> Thanks,
> Mike

## The invitation

**The line it serves.** The invitation has no remote. The page served at wedding.babb.dev,
read at 18:03 on 2026-12-15 (one GET of the page and its app script), loads
`assets/app-B_FA8BBu.js`, the build in the repository's `refine` worktree (`dist/`, b170528,
12-11); a `ship-b170528-deploy` folder beside it holds the same file. Its routes are Home and
the menu, with the RSVP card on Home. The newest line, `extras-1214` (569f91e, 12-14), adds
an Extras page and turns the RSVP part off; it is not served yet. Both pin glass 11.2.2
exactly, so nothing below reaches a guest until the invitation moves its pin.

**What reaches the guests' pages.** They import Button, Card, the dock, Input,
LabeledField, Popover, Textarea, ToggleGroup and the deck core, and set no
`--ui-coarse-scale`; the served stylesheet carries glass's coarse block. So the touch scale
reaches every guest on a phone. By glass's tokens at a 16 px root, with readings from
glass's own pages where named:

- glass's icon size, `--ui-glyph`: 24 px to 20;
- a medium Button's side padding: 26 px to 21, its height 44 px in both (LANDING's coarse
  cell);
- a ToggleGroup item, the RSVP form's choices: 60 px tall to 50, its width and words
  unchanged (`readings/{red,green}-sizes.*.json`, glass's own page under a touch pointer);
- the RSVP form's fields: its large text fields 66 px tall to 55, their side padding 18 px
  to 15, and the one-line note 6 px shorter (`.field-control` in the served
  `RsvpForm-DF7hgTrt.css` reads `--ui-scale` for each);
- the dock declines the scale (its coarse block sets `--dock-scale` to the dock's own), so
  its seats keep their size.

Every control stays at 44 px or more. The deck runs on the deck core, which these rows do
not change; the guests' pages open no Dialog or Sheet, so the ✕ does not reach them; and the
Card rows do not reach the guests' Cards: `src/styles.css` imports glass's tokens, radius,
bridges, dark, glass, base, button and dock sheets and not the Card's, the served CSS has no
`--card-pad` rule, and each plate draws its own corner (`.deck-leaf` at `--r`,
`.pictures-plate` at 1.25rem).

**What reaches the admin.** It imports all of glass's styles (`admin/style.css`) and sets no
scale. The touch scale reaches it as above; the ✕ on its two Dialogs (`RemoveReply`,
`ReplyEditor`) goes from 16 px to 20 on a phone and stays 16 px with a mouse; its Cards sit
on its two pages, none in a Dialog, so what reads the relay inside them reads 16 px before
and after; its Metric counts already print whole numbers.

> Subject: glass-ui 11.4.0, the invitation on a phone
>
> The invitation pins glass 11.2.2, so none of this reaches a guest until you move it up.
> When you do, one change in 11.4.0 reaches the guests' pages, and the admin sees two.
>
> On a touch screen glass now grows its controls by 1.25 instead of 1.5. The invitation sets
> no scale of its own, so on a phone the guests' controls come out a little smaller: glass's
> icons go from 24 px to 20, a Button's side padding from 26 px to 21, the RSVP choices from
> 60 px tall to 50, and the form's text fields from 66 px to 55, with their side padding from
> 18 px to 15 and the note a few pixels shorter. Every control keeps at least its 44 px touch target,
> and the dock keeps its own sizes. If you would rather keep today's sizes,
> `--ui-coarse-scale: 1.5` on `:root` holds them for the whole site.
>
> The release's changes to glass's cards leave yours as they are, since they draw their own
> corners and rules, and the deck runs on glass's deck core, which this release leaves
> alone.
>
> In the admin, the ✕ on the remove and edit dialogs now takes the size of a Button's icons:
> 16 px with a mouse, as now, and 20 px on a phone.
>
> Could you open Home on a phone once you are on 11.4.0 and tell me if the buttons and the
> RSVP card's choices still sit well? On the Extras line, the viewer's buttons are the ones
> to look at.
>
> Thanks,
> Mike
