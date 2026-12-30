# Letters

One a site, for the press, the hover, the light, the entrances and the folds in glass 12.0.0. Every file and line below was read at the commit named, and nothing was written in a site's own repository.

---

## atlas

Hi,

In glass 12.0.0 a press is a deeper tint and nothing shrinks. Glass draws it in a layer of its own over whatever ground a part has, so your drawer's presets, the palette's rows and the verbs on a reading answer a finger with nothing for you to write. I read `u/o95-r13-latch-atlas` at 7020b750, which has `u/r13-k3-atlas` in it.

Start here, because it stops the page from loading. `press` is no longer one of glass's spring presets, so `springPreset("press")` throws, and two files call it as they load: `src/motion/motion-director.ts` (304) and `src/motion/variant-registers.ts` (62). `--spring-press` and its clocks stay in the stylesheet, so all you need is the pair in your own code. In `src/motion/springClock.ts`, under the imports:

```ts
/** The pair behind glass's `--spring-press`. */
const PRESS = { response: 0.2, dampingFraction: 0.8, settleBand: 0.02 } as const;
export type SpringName = SpringPresetName | "press";
export const springRow = (name: SpringName) => (name === "press" ? PRESS : springPreset(name));
```

- In the same file, call `springRow` at (67), (123) and (137), and take `SpringName` for `SpringPresetName` at (37), (41), (66), (110), (122) and (136).
- `src/motion/rule.ts` (27): `MOTION_RULE` holds `SpringName`, imported from `./springClock.js` at (10) in place of glass's type at (9).
- `src/motion/motion-director.ts` (298, 299) and `src/motion/variant-registers.ts` (57, 58): `row` takes `SpringName` and calls `springRow`. The imports at (23) and (15) become `import { springRow, type SpringName } from "./springClock.js";`.
- `tests/unit/laws/motion-presets-census.spec.ts` (35, 36): the same type and the same call.

I made those edits on copies of the four files and loaded them over the new release. Both stop before the change and load after it. Nothing moves differently.

Then `tap-squish`, which no longer exists. Your rows already wear a fill of their own, so this is mostly a matter of taking a word out of a class:

- `src/charts/frame/PlateDial.vue` (102)
- `src/charts/frame/PlateDock.vue` (495), the handle
- `src/platform/chrome/dock/components/DockGlossary.vue` (63)
- `src/platform/chrome/dock/components/DockRoster.vue` (36), and the note at (57) that calls the press glass's
- `src/platform/chrome/dock/components/DockSavedViews.vue` (39)
- `src/platform/chrome/dock/components/DockSavedViewsLive.vue` (59)
- `src/platform/chrome/dock/components/DockSearch.vue` (252)
- `src/platform/provenance/ProvenanceBar.vue` (175), (189) and (228)

Those are your own elements, so they'd then show nothing under a finger. Give each an `:active` fill one step past its hover. The dial, the handle and the three provenance links need it most, since the dock's rows at least sit on a plate.

`src/platform/chrome/dock/components/DockCrest.vue` (83) also wears `glass-specular-track`. The light that followed the pointer is gone, so the class can go too.

Four specs read the old class: `Dock.move.browser.spec.ts` (421, 445, 470), `Dock.roster-hover.browser.spec.ts` (25) and `dp2-case.spec.ts` (216 to 218). The dock's own seats still give a little under the finger, so what `Dock.move` allows for there is unchanged.

Your three folds (`SelectionSetPane.vue` (296), `FilterRow.vue` (150), `SelectionDrilldownPanel.vue` (475)) need nothing. `.filter-view__body` at `SelectionSetPane.vue` (454) lands on a box inside the region now; your scoped rule still finds it there, and its padding is what it was. One thing gets better: click a row while it's still opening and it turns round where it is.

Thanks,
Mike

---

## sci-report

Hi,

Three edits, and one of them you'd see at once. I read `u/school-grades-sci` at 69fd8cf1b and `u/school-grades-p3` at 8c4c10c1d, and the lines are the same in both.

A press no longer shrinks a button. Glass draws it as a thin layer in the colour of the words, over whatever ground the button has. So your quiet buttons, the seats, the select's buttons, the place chips, EddieDiff's doors and the herbarium's mounts all deepen under a finger, on your own colours, and there's nothing to write for them.

- **The check on a chosen chip needs to move.** That layer is the chip's `::before`, which is where `dashboards/school-grades/styles/grades-controls.css` (114) draws the check, so as it stands the check would be lost. Draw it in `::after`: delete the rule at (111) to (113), and in the one at (114) and its chosen half at (135) write `::after` for `::before`. At the head of the first, add `all: unset;` and `order: -1;`, which clear glass's own light out of that layer and keep the check before the words. (Both selectors also want `[data-selectable]` for `[data-mode="selectable"]`, as I wrote about the chips.)
- The same file, (413) and (414): delete `--glass-specular-intensity-active: 0;` and the comment over it. Nothing follows the pointer across a layer any more, so there's nothing to hold at zero.
- `dashboards/home/dashboard/RouteReference.vue` (51) and (52): `force-mount` now closes properly, resting at no height and out of the Tab order. The `v-show="open"` inside it can go, and once it has, the sources close with a motion where today the words vanish at once. It works if you leave it, just less well.

The folds in `BeadAwardMap.vue` (464), `UpdateFrontMatter.vue` (118) and `ToolBody.vue` (512) carry on as they are. The grid and gap of `.svf-tool__filesbody` (745) sit on a box inside the region now, and your scoped rule follows the class there.

Thanks,
Mike

---

## value.js

Hi,

`useLiquidPress` has left `@mkbabb/glass-ui/motion`, and the palette card is where you'll feel it. I read master, and `val-431` matches.

In `demo/palettes/inspector/PaletteInspector.vue`, the import at (186), the call at (292), `pressHandlers` at (306) and the two bindings at (12) and (13) all go. In their place the card wants an `:active` fill, a step deeper than its hover. Your guard against the three dots squashing the whole card has to survive in some form, because `:active` matches a parent as well: `.card:active:not(:has(button:active, a:active, input:active))` says it in CSS. `demo/test/palettes/ss8-b12-cures.test.ts` (13, 25, 26) wraps the old hook and needs rewriting against the fill.

If you'd rather keep the squash on that one card, `useSpring(target, { response: 0.2, dampingFraction: 0.8 })` is the same motion. Write the two numbers out: `press` has left glass's presets, and `springPreset("press")` throws.

There's a second one in the same file, and it's silent. The swatches' region has `@animationend="onDetailSettled"` at (124), which scrolls the opened card into view. The region runs a transition now, so that never fires. Make it `@transitionend`, and type the event at (326) as a `TransitionEvent`; the check that the target is the element itself is right as it stands.

As for the folds, a class you give a `CollapsibleContent` now lands on a box inside the region. Your scoped rules follow it there, but a rule that sized or placed the region needs a hand.

The colour space title is a select, and a press now lays a light tint over any select, on whatever ground you've given it. Your own rule for that title is ink and never a surface, so in `demo/shared/ui/ColorSpaceSelector.vue`, beside `.space-trigger` (316), add `.space-trigger::before { content: none; }`.

`demo/picker/debug/PointerDebugOverlay.vue`: the cap belongs on the body now. Without this the list stops scrolling and the buttons under it are cut off. In `.debug-body` (185), `max-height: calc(35dvh - 2rem);` takes the place of `flex: 1;` and `min-height: 0;` at (188) and (189). Then `max-height: 35dvh;` can leave `.debug-overlay` (166), and with it the `max-height: none;` in `.debug-collapsed` (196). The panel stands at the height it had, give or take the odd pixel of the header, and it opens with a motion where it used to appear in one frame.

`demo/workbenches/gradient/GradientVisualizer/GradientEasingEditor.vue` (302): the padding in `.easing-row-body` hasn't applied since 10.0.0, because glass's box didn't carry your scope. It does again, so an open row gets the `--easing-inset` you wrote, in place of glass's 4px at the sides and 16px below. Have a look, and delete the rule if you've grown used to the other.

`demo/workbenches/mix/MixSourceSelector.vue`: `.mix-palette__detail` sets `grid-area: detail` (475), and it was placing the region in your grid. Put the area on the region itself, `style="grid-area: detail"` on the `CollapsibleContent` at (355), which still reaches the outer element.

Thanks,
Mike

---

## keyframes.js

Hi,

You wrote in `EasingField.vue` that the pencil would go back to a real `<Button>` once glass stopped squashing it. It has. A press is a tint now, with no change of size in either direction. Glass lays it over the button's ground and under its glyph, in the glyph's own colour, so Reverse deepens under a finger over the wash you paint for its hover (`demo/styles/playback-idiom.css` (63)), and over its solid plate when it's on. Spring's presets and the easing tiles, which clear glass's plate, answer as well. I pressed each under your own rules, in both themes.

On master (fae4b7c4), and `kf662` alike, in `demo/components/instrument/pane/channel-controls/EasingField.vue`:

- (130) the hand-built pencil can be a `<Button>` again, and the long comment above it (from 118) can go with it. If you keep the hand-built one, drop `tap-squish`.
- (40) drop `tap-squish` from the trigger. It already has `control-surface`, which deepens under a press by itself.

`demo/styles/playback-idiom.css` (84) and `usePlayActuation.ts` (38) describe the old spring in comments. `scripts/observe/demo/live-session.mjs` (807) looks for `.glass-specular-track`, which it won't find.

`SpringHeatmap.vue` (57) and `StartingStyleTarget.vue` (97) fold as before. So do your sections: `ConfiguratorLayer` keeps its three boxes, so the rules in `ControlsPaneWrapper.css` that grow a `.rail-fill` section down the rail (239 to 250) and bound a `.pane-bounded` one (350 to 362) work without a change. I ran them against this release at your sizes: the Stagger figure still fills its rail, and the matrix still scrolls under its title.

Thanks,
Mike

---

## fourier-analysis

Hi,

Nothing to change for the press or the entrances. A press no longer shrinks a button: glass lays a thin tint in the colour of the words over whatever ground the button has. Several of yours clear that ground under the pointer, and they still answer: the like (`GalleryCard.vue` (414)), the search's clear (`PaperSearchInput.vue` (165)), the filters' button and the rows of the contents (`PaperTocTree.vue` (240)). I pressed each under your own rules, in light and dark. In the contents the tint is the link's and not the row's, so the chevron's end of the row stays as it is.

You never used the pieces that left, and `--enter-overlay-slide`, which your sidebar reads at `web/src/components/visualization/VisualizationView.vue` (1373), is still there.

The Configurator's sections and your folds share one engine now. In `ContourSettings.vue` (403) `.advanced-content` lands on a box inside the region, where its `overflow: hidden` still applies and does no harm. Glass clips already, so you could delete it along with the comment about keyframes that aren't there. A closed section still has both `inert` and `aria-hidden`, which `visualization-crud.spec.ts` (620) counts on. `f-w14u-eq.spec.ts` (173) skips the box that clips inside `.configurator-layer-region`, and that box is still there, still the region's child.

Do try a section you close half-way through opening. It used to be able to jump.

Thanks,
Mike

---

## daraksha

Hi,

Your note in `src/shell/Gloss.vue` said to remove the block when glass 12 arrived, and here it is. The general entrance is a small rise and a fade with no stretch, so (180) `--lq-stretch-x: 1;` and (181) `--lq-stretch-y: 1;` can be deleted: those tokens are gone.

The other three lines are yours to decide. `--enter-overlay-slide: 4px` with `--reveal-spring` and `--reveal-clock` still work, and they make the card arrive a little shorter and slower than glass would. Look at the card without them first. If it reads well, the whole block goes.

Thanks,
Mike

---

## gaggle

Hi,

This release does what your plate press and page seats were asking of glass, so you mostly get to delete. I read `site-r-w6` at 97930873.

`dashboard/src/report/styles/plate.css`:

- (43) and (44), `--scale-press: 1;` and `--scale-press-sm: 1;`, go.
- The rule from (57) to (59), `scale: none !important;`, and the comment over it from (52) go. Button no longer writes a scale, inline or otherwise.
- Keep `--fill-hover: 0` and `--fill-selected: 0` if your kit's plate is to stay the only fill. A press is a tint in glass now, and those two hold it at nothing as well.

`dashboard/src/report/page/ListView.vue` (299): the arrow over the later days. Glass draws a press in a button's `::before` now, so an arrow drawn there would leave its place and vanish. Make it `.r-ls__later::after { content: "↑"; order: -1; }`, and it stands where it does today.

`dashboard/src/report/styles/page-seats.css` (11) to (15): the three `--glass-specular-intensity-*` lines and their comment go.

The method box holds up, with one check. `data.css` (317) places `.r-pl__foot > .r-pl__methodbox` across your grid, and that class now sits on a box inside the region, so the rule stops matching. `.r-pl__foot > [data-slot="collapsible-content"] { grid-column: 1 / -1; }` puts it back. The colour and size at (340) work where they land.

The prototypes under `dashboard/proto` carry copies of the same lines, if you still build them.

Thanks,
Mike

---

## Home Assistant

Hi,

I read `apx/union-w12` at 6b1a2f631 and master at acf7a5225. Where they differ I give each one's lines.

**This stops your build, so start here.** `frontend/src/core/sheet.css` (28) imports `glass-specular-track.css`, and the file is no longer in the package. Delete the line. The `@source` line for `useLiquidPress`, (138) on the branch and (136) on master, goes too. The hashed names on all of those lines change with the release.

**Your quiet Buttons on the branch will look pressed all the time.** `frontend/src/pages/parts/press.ts` (23) marks each one with `data-press`, and in 12.0.0 that is the attribute glass writes on a part while it's pressed, so every name and line you draw with `press()` gets the pressed fill at rest. Give your mark another name, `data-line` say, in these places:

- `press.ts` (23)
- `frontend/src/tiles/css/pages.css` (96) and (106)
- `frontend/src/tiles/css/pages_day.css` (172) and (192)
- `frontend/src/tiles/css/pages_wide.css` (309)
- `tests/frontend/unit/pages/real_forms.test.ts` (226)

**Your folding floors need new selectors.** The class you give a `CollapsibleContent` now sits on a box inside the region, and `data-state` stays on the region, so `.hp-floor-body[data-state="closed"]` matches nothing. Without the change a folded floor's cards are still drawn, unseen.

On the branch, `frontend/src/tiles/css/pages_home.css` (102 to 105) becomes:

```css
.hp-floor > [data-state="closed"]:not([data-armed]) > .hp-floor-body {
    content-visibility: hidden;
}
```

The `block-size: 0` goes, since glass closes the region itself now and that line would drop the height in one frame. Glass keeps `data-armed` on the region while its edge travels, so the cards stay in view until it has closed over them, on an iPhone as well.

On master it's `frontend/src/tiles/css/pages.css`. (296 to 300) becomes the same rule, and the one that stops the motion on a wide page (303 to 306) becomes:

```css
.hp:not([data-size="phone"]) .hp-floor > [data-slot="collapsible-content"] {
    transition: none;
}
```

Keep that one if the columns should still be dealt at once. The branch has no such rule, so its floors fold with a motion on a wide page as well.

`tests/frontend/unit/pages/refold.test.ts` (45) counts by the old selector, and should ask for `[data-state="open"] > .hp-floor-body .hp-card`. I ran your rules with these lines against the new release: folded, a floor stands at no height with its cards skipped and the count is 0, and opened it's whole again with 5.

**On master, an open floor in the old sheets keeps its clip.** `frontend/src/tiles/css/head.css` (141) should read `.floor-part > [data-slot="collapsible-content"][data-state="open"][data-still]`, and `tests/frontend/e2e/witness/r14/u2_reads.ts` (234) should look for the same slot. The branch has dropped both.

**The tiles, on master.** `frontend/src/tiles/chip.ts` (34) puts `tap-squish` on a tile built from `chipVariants`. Take it off. At (35), `"data-mode": "selectable"` becomes `"data-selectable": ""`, or a lit tile loses its band.

Then the disc, and this one shows at once. A press is a layer glass draws in the tile's `::before`, and that's where `frontend/src/tiles/css/bubble.css` (33) draws your disc, so without a change every lamp's colour is gone. Start that rule from nothing of glass's and let the disc give the press itself, in the glyph's own ink:

```css
.bubble::before {
    all: unset;
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background-color: var(--bubble-fill);
    box-shadow: inset 0 0 0 4rem transparent;
    pointer-events: none;
    transition:
        background-color var(--l-motion-state) var(--ease-out),
        box-shadow var(--l-motion-state) var(--ease-out);
}

.bubble:active::before {
    box-shadow: inset 0 0 0 4rem color-mix(in oklab, currentColor 14%, transparent);
}
```

`all: unset` also takes away the `z-index` glass gives that layer; yours at (85) comes after it and stands.

Please try it on the phone, where a tap is short: glass's own parts hold their press for at least 120 ms, and a tile you render yourselves only has `:active`. The branch has deleted `chip.ts`, so none of this paragraph applies there.

**The pointer light you'd already turned off** has left glass, so what held it off can go:

- `frontend/src/styles/tokens.css` (58) `--glass-specular-intensity-rest: 0;`
- the same file, the rule for `.glass-root, .glass-root.dark` from (69) with its comment from (61)
- the row that explains it in `frontend/scripts/gates/library_reach_rows.ts`, (127) on the branch and (180) on master
- the tests that read those names: `blur_block.component.ts` (147 to 152), `u3_shell.ts` (247, 248), `last_ten/cells.ts` (350), and `u3_dock.test.ts`, (411, 413) on the branch and (462, 464) on master

**The three `@property` rules** in `frontend/src/styles/motion/tokens.css`, at (73), (78) and (83) on the branch and (69), (74) and (79) on master, registered the measured height of a fold. Glass doesn't measure any more and writes none of them, so the rules can go. `.hp-rows` on the branch and `.hp-set-body` on master work as written.

Thanks,
Mike

---

## invitation

Hi,

Two edits, on `refine` (ee04388).

The first shows: the star and the crescent on the admin's theme button. Glass draws a press in a control's `::before` now, and `admin/App.vue` (208) draws the star there, so by day it would vanish. Put `all: unset;` at the head of that rule, before `content`, and give the press yourself under the hover's at (194): `.theme:active { background: oklch(from var(--ink) l c h / 0.12); }`.

The second is a refresh. `src/parts/tokens.css` (92) carries your copy of glass's `glass-reveal-out`, taken from its `animations.css`. The keyframe is shorter now, with no blur and no stretch, so copy it again from the 12.0.0 file. Your old copy won't break: its fallbacks keep it playing with a 6% stretch and a blur that glass itself has stopped doing. The two beside it are unchanged.

In the admin, `.drafts-body` (`DraftsCard.vue` (155)) and `.fold-body` (`MessageCard.vue` (345)) work as they are, and so does `.disclosure-content` in `admin/style.css` (242).

A button no longer shrinks under a finger. Glass lays a tint in the colour of its words over whatever ground it has, so Directions (`src/parts/Details.vue` (235)), the faces switch and the answers on the replies form all deepen on your own colours. Send reply (`src/parts/RsvpForm.vue` (358)) and the round picture seats (`src/parts/pictures.css` (57)) also shrink by a rule of yours, which still works; drop it if one answer is enough. `.reply-send::after` at (348) can go, since glass draws nothing there.

Nothing here touches what the replies form sends.

Thanks,
Mike

---

## gregg

Hi,

One thing here stops the page. `press` is no longer one of glass's spring presets, and `src/lib/motion.ts` (370) asks for it as the module loads. The tokens you read, `--spring-press` and its clocks, are all still there, so only the pair has to move into your file. Let `spring()` at (316) take it:

```ts
type SpringName = SpringPresetName | "press";
type Row = Pick<SpringPresetRow, "response" | "dampingFraction" | "settleBand">;
/** The pair behind glass's `--spring-press`. */
const PRESS = { response: 0.2, dampingFraction: 0.8, settleBand: 0.02 } as const;

const row = name === "press" ? PRESS : springPreset(name); // at (317)
```

`SpringName` then stands in for `SpringPresetName` at (143), (245), (246), (264), (265), (267), (298), (316) and (1495). `Row` stands in for `SpringPresetRow` at (98), (145) and (197). I tried it on a copy of the file over the new release: it stops before, and it loads and type-checks after.

You also left yourself a note to drop this rule when glass had a calm resting plate, and it does. Delete `figure.glass-resting` in `src/style.css` (678) to (681), with the comment above it from (674). No plate lights up under a pointer or a press in 12.0.0.

The fold in `src/figures/records/FindingsTable.vue` (124) needs nothing.

Thanks,
Mike

---

## speedtest

Hi,

You use more of the old press than anyone, so this is the longest list. I read `glass-10.1` at 4af04ba0.

`useLiquidPress` is gone from `@mkbabb/glass-ui/motion`. It's imported at `src/components/survey/SurveyReview.vue` (108) and `src/layouts/AdminDashboardLayout.vue` (163), and both only shrink a pill by 5%. Replace each with an `:active` fill: the map at (132), the handlers at (63) and the transform at (65) in the first, and (177), (88) and (90) in the second.

`tap-squish` comes off `AdminDataSourceToggle.vue` (110), `AddressAutocomplete.vue` (74), `SurveyResultDock.vue` (113) and `PhaseTimeline.vue` (34).

Two of your rules read tokens that no longer exist:

- `src/design/index.css` (316), `scale: var(--scale-hover);`, now sets nothing, so the main dock buttons lose their lift. I'd let them have a fill instead. For the lift, write `1.08`.
- `src/design/animations.css` (327) already falls back to 0.97, a hair less than the 0.96 it got. Write the number you like.

`src/features/speedtest/ui/CompleteBadge.vue` (14) loses `glass-specular-track`, and with it the moving shine on the medallion. If you want that badge to shine, draw it there: it's the one place on the site where it earned its keep. `src/design/register.css` (21) mentions the old hook in a comment.

`tests/e2e/gate-walk.spec.ts` (130) watches the hover's scale and will need to watch its fill. The fold in `DashboardMapControls.vue` (111) is fine.

Thanks,
Mike

---

## parkway

Hi,

Nothing to do for this part of 12.0.0. I read `npig/v3` (cc8e18a): your three folds, in `InsightPane.vue` (202), `JourneyCard.vue` (77) and `TownPage.vue` (232), wrap plain content, and nothing you use has left. You'll see buttons deepen under a press where they used to shrink, and a fold you close early turn round where it stands.

Thanks,
Mike

---

## slides

Hi,

Nothing breaks in the deck. On `npig` (3cec2cb), `src/deck/DeckSettings.vue` (165) sets `--scale-hover-dock: 1`, which glass stopped reading some releases ago, so that line can go; the `--dock-active-scale: 1` under it still does its job. Buttons and menu rows show a press by their tint now, and menus open without a blur, which should sit well on a projector.

Thanks,
Mike
