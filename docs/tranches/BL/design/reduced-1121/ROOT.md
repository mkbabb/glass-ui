# The 11.2.1 reduced-motion lane: root

Round 1 (build) from 00:19, round 2 (build) from 02:11, round 3 (build) from 03:48 and round 4 (build) from 04:57, 2026-12-06. The owner's law: nothing changes instantly, ever; under Reduce Motion a change fades rather than moving, and never cuts. P6 bounds a reduced fade at 150 ms.

**Base.** `release/11.2.0` read with `git log` in `~/Programming/.glass-release-1120` at 00:20, 01:27, 02:11, 02:53, 03:10, 03:53, 04:19, 04:57, 05:17 and 06:32: its head is `24cb192d1` each time, the newest tag `v11.2.0-rc.5` (rc.5's bundle-ratchet rebind, after `f13257fad`, rc.5's version). The dwell fold (`design/dock-linger/cure.patch`, `b89421b3…` at 04:19, `12642144…` at 06:31) has not landed. Every tree here is an archive of `24cb192d1` with docs/ left out, its own git root, `node_modules` a link to the main checkout's (`tools/tree.sh`). Round 4's trees are the round-3 critic's, kept: `trees/crit3-base` (the base) and `trees/crit3-cure` (the cure, one commit per row on its branch `r4e`; `git -C trees/crit3-cure log r4e`).

**Rows.** Thirteen rows, cut by `tools/r4/cut.sh` into `rows/` and `cure.patch` (LANDING has the table). Round 1's twelve rows are kept in `readings/round1-rows/`, round 2's thirteen and its `cure.patch` in `readings/round2-rows/`, round 3's in `readings/round3-rows/`.

| item | row | state |
| --- | --- | --- |
| Q-7 (the Dialog's reduced fade to P6's 150 ms), with L5 | 01 `q7` | built |
| repin-ink's tooltip and Accordion fades (183 to 200 ms) | 02 `ri-fades` | built |
| repin-ink round 2's fade-less entrance | 03 `fadeless` | built |
| Aurora's entrance in one frame (P0) | 04 `aurora` | built |
| specular's disabled held state that cuts | 05 `specular` | built |
| Gregg's pass 45, rc.4's toggle-group line, placement row 241's control members | 06 `controls` | rebuilt in round 2 (B1); the Vue fade's list kept in round 3 (B2) |
| row 162 (O-350's view-transition half, L5) and value.js's report of fourier's bare route swap | 07 `vt-reduced` | rebuilt in round 2 (B3), round 3 (B1: glass's own transitions only) and round 4 (B1: a page's names kept, each pair crossing in place) |
| row 171 (view transitions on one clock) | 08 `vt-clock` | built |
| GM-12's root cure (the round-17 critic's `alt.diff`) with a seat filter's priority | 09 `gm12-fading` | built; its record corrected (round 2's B2), the stylesheet case named in round 3 |
| repin-ink round 2's submenu | 10 `submenu` | built |
| atlas's row 250 (ExpandableContainer under Reduce Motion), its way back | 11 `expandable` | built |
| the capsule slot's note (a shadow on `.dock-plate` under Reduce Motion) | 12 `plate-ring` | built |
| O-332 (1)'s overridden fades not yet carried: the deck, the staff's busy breath, liquid-enter | 13 `authored-fades` | new in round 2 (B5) |
| placement row 241's reveal exit, the carousel member, and O-332 (1)'s other four | closed | readings below |
| placement row 242 (the Tooltip's reveal) | closed | it plays |
| `sheet-animate`'s 150 ms comment | reading | the line holds |
| G-MB128-1 and the sheet's exit (atlas's 12-04 row) | reading | both fade on 11.2.0; row 01 moves them to 150 ms |
| row 163 and O-400 (the OS scheme flip's long task on atlas's `/usf`) | not built | for the orchestrator's re-book (B4) |
| GM-12's two named residuals | not built | design below; for the orchestrator's re-book to the 11.2.1 dock lane (B5) |
| atlas's row 250, its way in | not built | design below; needs the owner's word (B5) |
| repin-leave's reduced glide | not built | the owner's question |

## Round 4: the critic's blocking item

The orchestrator's ruling (04:57): a narrow round on row 07 and the records, and no other row's code. Rows 01 to 06 and 09 to 13 are round 3's bytes; row 08's body is round 3's, and only its context lines move with 07.

**B1 (row 07's name strip changed how a page's own names paint, in one frame at each end of glass's reduced crossing).** The cure takes the critic's first way, at the root:
- A page keeps its names under glass's mark. Under Reduce Motion `routeTransition` names no window and no label, since nothing travels (`useRouteTransition.ts`); those are the only names glass writes.
- No group animates under Reduce Motion (11.2.0's floor, `animation: none !important` on every group). In a marked transition each picture keeps the engine's own fade and blend, on a 150 ms linear clock set by three longhands at normal priority (`animation-duration`, `animation-timing-function`, `animation-fill-mode`). Each named pair then crosses in place under `plus-lighter`, its halves summing to 1 on every frame, and a picture with no partner fades out or in alone, as the engine does with motion. A page's own rule for a picture still wins (fourier's header).
- The root's pair stays glass's at any priority: `gl-vt-fade-out` and `gl-vt-fade-in` at 150 ms under `plus-lighter`, `!important`, so a typed route's root clocks give way.
- The `.gl-list-item` slides for a row that comes or goes now apply with motion only; under Reduce Motion such a row fades in place with the rest.
- The mark comes off as soon as glass's transition is skipped (`ready` rejects), as well as on `finished` (record (a) below).

Four cuts, each read in both engines, led there (`readings/r4/first-cut/`, `second-cut/`, `third-cut/`; the final cut's readings are in `readings/r4/`):
- The first put `gl-vt-fade-out` and `gl-vt-fade-in` on every picture by the `animation` shorthand, as the critic wrote it. The shorthand also replaces the engine's blend animation, so every named pair blended `normal`: in Chromium `c3-strip`'s overlap read (58, 170, 0) at the crossing's middle against (1, 160, 0) at its ends.
- The second added `plus-lighter` for every picture with a partner. In Playwright WebKit it crashed the page in `vt-zoom` and `vt-cb` under Reduce Motion, light and dark: four cells of 64 (`second-cut/lane-webkit.json`, its `crashes`; below).
- The third moved the clock onto the groups (`animation: none 150ms linear !important`), so each picture kept the engine's fade and took the clock by inheritance. The probe page's build minified that rule to `animation:none!important`, dropping the clock, so every named picture ran for 0 ms and nothing crossed (`third-cut/`). `tools/r4/ua-clock.mjs` (`readings/r4/ua-clock.txt`, Chromium) shows the rule as written running the engine's fade at 150 ms, and the rule as built running none. A site's bundler could make the same change.
- The fourth, the final cure, sets the clock on the pictures by longhands, which the build keeps as written (`animation-duration:.15s;animation-timing-function:linear;animation-fill-mode:both`).

**The WebKit crash (second cut).** The lane probe reads every view-transition animation's timing on every frame (`document.getAnimations()`, `getComputedTiming()`).
- On the second cut's page with that reader the zoom crashed each time; without it, it did not (`tools/r4/wk-zoom.mjs`; `second-cut/wk-zoom-anims.json`, `wk-zoom.json`). Taking out the pictures' fade stopped it; taking out the pair's blend, the root's fade or the floor did not, and the fade with no condition on the mark still crashed (`second-cut/wk-zoom-unconditioned.json`).
- On a page of its own (`tools/r4/wk-mark.mjs`, `readings/r4/wk-mark.json`), two named rows that leave, a fade on every picture keyed to an attribute on `<html>`, and the same reader crashed the page in all three variants (the attribute off at `finished`, never, or 300 ms later). It crashed in none of the nine where the rows stay or nothing reads. `wk-crash.mjs` and `wk-sel.mjs`, with three rows, the fade on the old pictures alone, or other selectors, did not crash (`wk-crash.json`, `wk-crash-read.json`, `wk-sel.json`). I could not narrow the trigger further.
- On the final cure no picture but the root's carries an animation of glass's. With the reader the zoom does not crash (`readings/r4/wk-zoom-anims-final.json`), and the whole WebKit lane ran its 64 cells with no crash and no error (`lane-webkit.json`). Safari is unread.
- Two diagnostic runs stopped on the way. The guard killed `wk-zoom.mjs` with the reader at its 10-minute limit ("[guarded] KILLED: timeout after 10 min"), where a crashed page's close hung. I stopped the run queued after it, the same probe with a second reader. I did not run either again as it stood. Each close in the probes was bounded to 3 s first, and the one rerun of `wk-zoom.mjs` finished in 7 minutes (05:48 to 05:55).

**The witnesses.** The ruling asked for `c3-strip` in Chromium and Playwright WebKit, light and dark, both motions, with `c2-kf`, `c2-named` and `c-vtd` as in round 3. `tools/r4/probe-c4.mjs` holds the crossing at its first, middle and last frames by `Animation.currentTime` on the round-3 critic's page. It adds a middle hold to `c3-strip` and one new mount, `c4-fhdr`: fourier's header rules as written, `view-transition-name: app-header`, and the dock 260 px wide on one page and 420 on the other. `tools/r4/probe-lane.mjs` is the critic's lane probe, with its dangling reads caught and a page crash recorded. The final cure was read with Chromium from 06:22 to 06:25 and WebKit from 06:25 to 06:28, each in one guarded run, WebKit's under `--exclusive webkit`. No run errored, crashed or relaunched (`readings/r4/chain-*.log`).

`c3-strip`, light (dark reads the same way). The glass's spread and mean colour, then the overlap, each before the crossing, at its first, middle and last frames, and after it:

| | the glass | the overlap |
| --- | --- | --- |
| Base, either engine, Reduce Motion | no transition: 10.3 at (108.5, 32, 101.5) throughout | yellow throughout |
| Base, Chromium, with motion | 10.3, 10.3, 7.7 (134.7, 75, 124.3), 10.3, 10.3 | yellow, green, green, green, yellow |
| Cure, Chromium, Reduce Motion | 10.3, 10.3, 10.4, 10.3, 10.3 | yellow, green, green, green, yellow |
| Base, WebKit, with motion | 10.3, 10.3, 12.0, 12.8, 10.3 | yellow, green, (185, 192, 0), yellow, yellow |
| Cure, WebKit, Reduce Motion | 10.3, 10.3, 11.9, 12.8, 10.3 | yellow, green, (116, 180, 0), yellow, yellow |

- In Chromium the glass holds through the crossing on the cure, more closely than with motion on the base. The overlap turns green at the first frame and back at the end on the cure, as on the base with motion: the engine paints a named group above the page while a transition runs, so the named wrapper's child shows over its later sibling.
- In WebKit the glass reads sharper through the crossing (12.8 at the last frame) and returns to 10.3 after, on the cure as on the base with motion: WebKit's new picture of a named element paints its backdrop-filter without what lies behind it. The overlap turns green at the first frame and crosses back to yellow by the last, as with motion.
- So the one-frame changes the critic read in the glass are gone in Chromium. What remains in each engine is that engine's way with any named element in a transition, and it matches 11.2.0 with motion. Under Reduce Motion 11.2.0 runs no transition and swaps the page bare, so on a page with a named element that one of its later siblings overlaps, the cure trades that bare swap for these changes. That is the cost the critic named for this way.

`c4-fhdr`, fourier's header, light (dark the same way):
- Chromium, Reduce Motion, cure: fourier's rules hold. The old picture is `display: none` and the new one has no animation, so the header shows the live new dock from the first frame: 11.6 at the first and last frames, 11.7 at the middle, 11.6 after. The dock's width changes at the first frame, as fourier's rules ask, and as the base's bare swap changes it. With motion the header's group morphs the dock on both trees, and its middle frame reads about 10.2 at (142, 78, 134).
- WebKit, Reduce Motion, cure: 12.8 to 13 from the first frame to the last, then 11.6 after, as on the base with motion, which is the same sharper glass.

`c2-kf`, `c2-named` and `c-vtd` read the same on both trees in both engines under Reduce Motion, light and dark, as in round 3. keyframes' own new picture rises over the old one held at 1, and `finished` comes at 173 to 182 ms. A page's own call with a named card runs no animation and ends in 20 to 25 ms. daraksha's `vd-out` and `vd-in` run at 377 ms, the film named throughout.

The lane's other cells under Reduce Motion, cure, both engines, light and dark; on the base none of them runs a transition:
- `c2-route`: the card's pair crosses in place on the engine's fade at 150 ms under `plus-lighter`, its halves summing to 1 within 0.000 on every frame; `finished` at 159 to 173 ms. `route-bare`: the root's pair at 150 ms, `finished` at 165 to 174 ms.
- `vt-rerank`: the root's pair and each row's pair cross in place over 150 ms.
- `vt-zoom` and `vt-cb`: the rows leave, each fading out alone over 150 ms on the engine's fade, and on the way back each fades in alone. No window or label is named.

**Row 08 over the new 07.** With motion it reads as in round 3. A re-rank's root runs 250 ms on the base and 300 on the cure, its rows 300 on both. The zoom's root group runs 0 on the cure. `route-bare` finishes at 259 to 275 ms on the base and 214 to 227 on the cure; `c2-route` at 265 to 276 and 315 to 327. Under Reduce Motion 08's group clock does not reach the crossing: the floor sets every group's animation to none, and each picture takes the 150 ms longhands.

**A note, unread.** Under Reduce Motion the pictures of an element with `view-transition-class: gl-route-chrome` may take the grammar's 42 ms handover clock in place of 150 ms, since that rule comes later in the sheet, if the engine ranks its class selector level with the mark's attribute. Either clock is linear and in place. No consumer uses the class at its head.

**Record (a): a page's own call that begins inside glass's.** In `c3-overlap` glass's update is held 300 ms, and about 62 ms in the page calls `document.startViewTransition` with a named card. On round 3's cure that transition carried the mark. The root change alone does not cover it, since the mark would still be on. The skip does: the page's call skips glass's transition, glass's `ready` rejects, and glass gives up the mark there, before the page's transition captures. On the final cure, in both engines, light and dark, under Reduce Motion, the mark is on for one sampled frame (45 to 48 ms) and off before the page's call. The page's transition then runs no animation, its card named, and ends at 74 to 81 ms, as on the base (81 to 92). With motion nothing is marked. The unit test "gives up the mark as soon as the transition is skipped" holds it. SITES' sentence needs no exception, and says so.

**Record (d).** The critic's line described the strip: with fourier's header unnamed, its rules lapse and the dock crosses as a picture. On the root cure the header keeps its name and its rules, so the old dock is hidden and the live new dock shows at full strength from the first frame (`c4-fhdr`), and no two docks show at part strength. SITES says what the cure does. A named element with no picture rules of its own, such as atlas's gallery crest, does cross in place, at part strength for the 150 ms wherever it differs between the two pages.

**Records (b) and (c).** SITES and the CHANGELOG describe the crossing without the mark's name. LANDING's stack line takes the sheets lane's `3f2edd4a…` and the other lanes' patches as they stood at 06:31.

**For the orchestrator, with motion (11.2.0's; nothing built).** The typed route grammar's root pair reads `mix-blend-mode: normal` on both trees in both engines (`c2-route` and `route-bare` with motion, `lane-*.json`). The grammar's `animation-name` replaces the engine's own blend animation, so the pair is not under `plus-lighter` as `view-transition.css` says, and at 0.5 and 0.5 the two halves cover three quarters of the page. A `mix-blend-mode: plus-lighter` on the typed root pair would match the comment. It changes what every site sees with motion, so it is for a lane that owns the grammar.

## Round 3: the critic's blocking items

**B1 (row 07's reduced pair reached a page's own transition).** Round 2 typed glass's own reduced transitions `gl-reduced` and stripped names only under that type, but gave every view transition's root pair the 150 ms fade under `plus-lighter`. keyframes' page change (keyframes.js's own `viewTransition`, typed `kf-page`) fades only its new image by WAAPI over the old one held at 1, so glass's rule faded the old one out beneath it and the two summed to 1.33 for about 115 ms (the critic's `c2-kf`). A page's own call with a named element held the stale image 150 ms and then cut (`c2-named`).

The cure takes the critic's first way, in its attribute form. While a transition glass starts runs under reduced motion, `startViewTransition` marks `<html>` with `data-glass-view-transition`, counted, so a transition that skips another keeps the mark until the last settles; the mark comes off with `finished` (`useViewTransition.ts`). The name strip and the root pair's fade are keyed to the mark (`view-transition.css`). A page's own call carries no mark and keeps 11.2.0's floor, `animation: none` on every pseudo, with its own rules on top. The `gl-reduced` type is gone, and with it the gap round 2 left in engines with the callback API and no transition types (Safari 18.0 and 18.1, and Firefox 144 by the wrapper's own note): the mark does not depend on the type, so glass's own transitions there fade whole too. With motion on, nothing is marked.

Readings, Chromium, light and dark (WebKit's in LANDING):
- `c2-kf` under Reduce Motion: identical on both trees. The old image holds at 1 under normal blend, the new one rises by keyframes' own WAAPI 160 ms, and `finished` comes at 178 to 181 ms. With motion, the root group runs 250 ms on the base and 0 on the cure (row 08), so `finished` falls from 263 to 267 ms to 20 to 21; nothing else animates in the cell.
- `c2-named` under Reduce Motion: identical on both trees, the transition over in 20 to 23 ms with no animation. With motion, the page's fade and the card's group run 250 ms on the base and 300 on the cure (row 08).
- `c-vtd`: daraksha's `vd-out` and `vd-in` at 377 ms on both trees, both motions, the film named `film` throughout.
- `vt-rerank`, `vt-zoom` (with its way back) and the critic's `c2-route` under Reduce Motion: no transition on the base; on the cure the root's `gl-vt-fade-out` and `gl-vt-fade-in` at 150 ms and nothing else.
- `vt-cb` (new: the zoom with the wrapper's type probe answering no, so it calls the bare callback form): no transition on the base; on the cure the root pair at 150 ms and no group for the window, whose name reads `none` while the transition runs. Round 2's cure would have kept the window named there.

**B2 (row 06 dropped the Vue fade's list).** Under reduced motion `transitions.css` kept `.fade-*` and `.tab-fade-*` by an `!important` duration alone, so on a member of the controls' family the family rule's list replaced their `opacity`. The cure moves `transition-property: opacity !important` from the `pane-swap` and `metric-swap` carve up into the carve all four share (`transitions.css` +3 −2, with its comment). `c2-fade`, Chromium, light and dark, under Reduce Motion: the control surface fades in over 100 ms and out over 92 to 99 ms on the cure, as on the base (100, and 99 to 100). The `.interactive-item` and the menu row, which change in one frame on the base (their own shorthand, later in the same layer, replaced the fade's list), now fade over the same 100 ms: the carve's two `!important` lines outrank any normal list. The plain box fades over 92 to 100 ms on both. With motion the four read the same on both trees: the surface and the plain box over 199 to 200 ms, the item and the row in one frame (11.2.0's fault with motion on, for the next controls lane).

**B3 (the outward lines).** Corrected in SITES, the CHANGELOG and the consumer lines below:
- value.js makes no view transition outside its embed's theme flip, which it skips under Reduce Motion and clocks itself (377 ms) with motion. Its report was read on fourier's router (`design/dock-press-1204/ROOT.md:285-291`), so the ask to click through pages is in fourier's paragraph, and value.js's names only the submenu.
- With motion on, rows 05 and 10 change what a site sees as well as row 08: SITES' opening and the CHANGELOG's preamble say so.
- fourier's `finished` with motion: `route-bare` (new: a `route` with nothing named) finishes at 273 to 275 ms on the base and 212 to 221 on the cure; `c2-route` (one unclocked named group) at 265 to 273 on the base and 314 to 322 on the cure. fourier names its canvas stage on `/w/`, `/v/` and the gallery with motion on, so a route change with the stage on either side ends about 50 ms later, and any other about 50 ms sooner. SITES says both.
- keyframes: with B1's cure nothing it shows changes under Reduce Motion. With motion its page change is typed `lateral`, so row 08 takes the root group's 250 ms off it, and its `finished` comes when its own groups end. Round 2's line about its docks keeping a 0.3 s page fade was wrong on its own terms: the lateral route draws no page fade, and keyframes clocks its groups on the lateral clock. Its embed's theme flip clocks its own root (377 ms).
- daraksha: its dress crossing is a native call, so it keeps 11.2.0's floor; SITES no longer says the crossing would take glass's fade if its rule went.

**The critic's notes.**
- `--transition-reduced` is now `--_transition-reduced`, glass's private form (13 statements in 11 files).
- `menu.css`'s reduced arm keeps its `transition` list. It is dead on both trees, as the critic read, but the engage ladder's gate reads it ("the menu row's PRM arm retires the spatial legs and keeps the light", `tests/styles/engage-ladder.test.ts:450`): taking the list out failed that case on a first cut (`readings/r3b/suite-r3c-first.txt`), and pointing the gate at `--_transition-reduced` would rewrite a gate for no change anyone sees. The final cure leaves the arm as 11.2.0 has it, and `menurow` and `c2-fade` were read again on it.
- Engines with no transition types: B1's mark covers them (`vt-cb`).
- Row 09: the README, the CHANGELOG and SITES now say that a shadow a stylesheet gives the dock stands down for the fade, `!important` or not, unless its layer comes before glass's `components`, and that the copies carry it (they copy the computed `box-shadow`).
- LANDING's stack line is read again against the other lanes' current patches.

## Round 2: the critic's blocking items

(Round 2's B3 below typed glass's transitions `gl-reduced`; round 3's B1 replaced the type with the mark.)

**B1 (row 06 reopened the utilities layer).** Round 1's row gave the family `transition-duration: revert-layer` in the reduced-motion layer, which hands the duration back to every earlier layer, utilities included: a utility class's `translate` on a ToggleGroupItem or an `.interactive-item` travelled 24 px over 317 ms on the cure (the critic's cell `c-ctl`). My first rebuild kept `revert-layer` and left out a control that carried a utility's class (`:not([class*="transition"], [class*="duration-"])`); the critic's own utility is named `.cu-move`, and it still travelled 317 ms (`readings/r2b/smoke-chromium.json`, tree `c2`, since deleted). No class test can know a site's utility. And no CSS can both keep a site's layered `transition: none` and hold a site's layered travel at rest: either the reduced layer hands the list back (`revert-layer`, which brings back both), or it states its own list (which replaces both).

The cure states the list. Each control states its colour legs on the control clock as `--transition-reduced` (`--_transition-reduced` since round 3), beside its own `transition`, in its own stylesheet. The reduced-motion layer runs it: `transition: var(--transition-reduced)` on the family, at zero specificity, while the scheme is not flipping. A list in the last layer replaces any other layered list, so a utility's travel lands at rest, as it does on 11.2.0. A site's own unlayered rule still wins, and a dock run's own reduced fade, a heavier rule in the same layer, still wins. `html.no-transition` (an `!important` in components) still wins. The cost: a site's `transition: none` given in a layer (a Tailwind `transition-none`) on one of these controls now gives way to the colour fade under Reduce Motion, where it cut. Under the owner's law that is the fade standing where a cut stood. No consumer at its head puts a layered `transition` or `duration-` class, or `transition-none`, on one of these controls (a grep of every template line that names one). Their `transition: none` rules are in unlayered scoped styles, which still win: value.js's drag fix on its Select trigger (`:root[data-colour-live] .space-trigger`, `ColorSpaceSelector.vue:383`) is one, and the trigger is a control surface.

The no-resurrection gate's contract (`tests/styles/prm-no-resurrection.test.ts`) says a reduced fallback "may not create transition eligibility, re-enable a de-animated receiver, or attach a nonzero clock to a receiver that authored none". This rule is not the fallback, and every member authors its own transition, so it attaches no clock to a receiver that had none. It does re-enable a member that a site de-animated in a layer, as above. The same layer already carries two such narrow rules: tw-animate's clocks and the disclosure chevron's cross-fade. The gate passes (Units below); the rule uses the shorthand, and the gate scans for `transition-property` lists, so passing is not the argument. The argument is the one above, and the critic can weigh it.

The family grew with placement row 241's members: the checkbox, radio and switch face and its mark (`control-bit.css`), the field control (`_shared/field/control.css`), the segmented tab's label (`tabs/styles/segmented.css`) and the expandable trigger (`expandable-container/styles.css`). Their own reduced arms, which the fallback zeroed, now state the list (the mark's and the field's) or give their `transition: none` up to it (the trigger's). The dock pair's icon, which cut while its plate faded on both trees, takes the run's colour leg (`run.css`: the seat's ink fades with its plate, and what the seat holds keeps the plate's leg only, so an icon that takes its ink from the seat follows it and never chases it).

**B2 (row 09's record).** The row's code holds. The record now says what the critic read: a `box-shadow` a site marks `!important` in the dock's own `style` outranks the `[data-fading]` rule and paints on the root through the whole fade beside both glass copies, on both trees (`c-vsi`: the ring on the root in 17 of 17 frames on the base and 18 of 18 on the cure in Chromium, the copy carrying it in each; after the fade the base drops its priority and the cure keeps it). README, the `layers.css` comment, SITES and the CHANGELOG line name it. It is no worse than 11.2.0.

**B3 (row 07 and daraksha).** Round 1's record was wrong. daraksha's dress crossing already ran its own 377 ms fades through its `@layer base` `!important`, and the name strip took its film out of its own group. Row 07 now types glass's own transitions under Reduce Motion (`gl-reduced`, beside a caller's own types, where the engine has typed transitions) and strips names only while a `gl-reduced` transition runs. A direct native call keeps its names: its groups stand still at their new places, as on 11.2.0, and its page fades over 150 ms where it cut, unless the page clocks it, as daraksha does. Read in `c-vtd` (daraksha's rules and call, copied): on both trees the root pair runs daraksha's `vd-out` and `vd-in` at 377 ms and nothing else, and the film's `view-transition-name` stays `film` throughout, light and dark, in both engines (LANDING has WebKit's). And daraksha's route changes do not ride glass under Reduce Motion: `pageTransition.ts` takes its own in-page crossing when `prefers-reduced-motion: reduce` matches (`inDomCrossing = !supportsViewTransitions() || reduced()`). So nothing daraksha shows changes, with or without motion; SITES says so, and the one way its rule could go (if removed, the dress crosses on glass's 150 ms root fade, the film still in front).

**B4 (row 163).** Not built. Its witness is a trace of an OS scheme flip on atlas's `/usf` at 1440 and 390, over this tree. atlas's `origin/master` (`bbcbd503`, 2026-09-23) pins glass 7.0.0; its live line `~/Programming/.u-build/lv-atlas` does not exist; the newer atlas trees under `~/Programming/.u-build` (`dp2-sci`, `o68-int1-sci`, `o45-sci`, on rc.3 and rc.4) are other sessions' builds, read-only to me. Building atlas over this tree means writing into one of them or making a new atlas build, which this seat's law (consumers read-only) does not allow. I ask the orchestrator to re-book row 163 in writing to the lane that holds an atlas build over 11.2.1. One lead for it, unverified: `useGlobalDark`'s OS-flip path (`useColorMode`'s `onChanged`, then `markSchemeFlip` and the class change) never adds `.no-transition`; `toggleDark` adds it when `disableTransitions` is set, and atlas's Dock passes `disable-transitions`. So an OS flip on atlas runs every incidental colour transition on the page, where a toggle runs none. On glass's own page (40 cards, a dock and controls) the flip shows no long task in Chromium on either tree (worst frame 25 to 33 ms).

**B5 (booked items with neither a row nor a re-book).**
- **Placement row 241.** The control faces (checkbox, radio, switch), the field control, the tab label and the expandable trigger are row 06's (above), each read in Chromium below (cells `cb`, `field`, `tab`, `trig`). The menu row's fill was already row 06's. The carousel member is carved on 11.2.0 (`carousel/styles.css:102-105`, `opacity 0.15s !important`): closed on its source; I did not mount a carousel. The reveal's exit is an opacity-only transition with a hold keyframe on `min(the register's exit clock, 150 ms)` (row 02); the tooltip's close reads 117 ms on both trees. Row 241 asked for `--duration-instant` (100 ms); the register's clock is already under P6's bound and a fourth clock buys nothing, so I close it on the reading. If the owner wants 100 ms, it is one token in `reveal.css`. O-332 (1)'s seven: the reveal (row 02), the control bits (row 06), the expandable container (its panel and scrim are carved on 11.2.0, its return is row 11) and the Aurora (row 04) are carried; the deck, the staff's breath and liquid-enter are row 13.
- **Placement row 242** (the Tooltip never plays its reveal): closed. It plays: under Reduce Motion its open runs 200 to 201 ms on the base and 150 ms on the cure, its close 117 to 118 ms on both (Chromium, light and dark).
- **Atlas's row 250, its way in:** not built. Under Reduce Motion, and with motion, the panel reads 1 then 0 in one frame as the layer opens, then fades in (cell `expand`, both trees): the content leaves its card in that frame, since the component teleports its whole subtree. The cure is the way back's mirror: under Reduce Motion fade the content out at home over 0.12 s, then teleport and fade the panel in, which delays the open by 0.12 s. That changes the open's timing for every consumer, so it needs the owner's word; it is for the container's next lane.
- **GM-12's two residuals:** not built. The design: when the fade ends (`letGo`, `done`), hand each value the page changed during the fade over through WAAPI instead of in one frame. (1) The shadow: when the site turned the root's shadow off during the fade (daraksha's veil), keep the last cast copy up and fade it out over 0.15 s while the root's live shadow fades in from a transparent copy of itself. (2) A seat filter the page wrote during the fade: `el.animate([{ filter: <the filter the fade held> }, { filter: <the page's> }], 150)` on the seat as the fade lets it go. Both touch the dock's reduced fade, which took 17 rounds, so I ask the orchestrator to re-book them to the 11.2.1 dock lane. Neither is a regression: 11.2.0 cuts the whole dock there.

Beside these, the round-1 critic's notes are taken up: row 08's re-clocking of a consumer's unclocked named group with motion on (fourier's `viz-canvas-stage`, atlas's gallery crest) is in SITES and the consumers below; the engines with the callback API and no typed transitions (Safari 18.0 and 18.1) are named in row 07 below, and the source no longer claims the strip reaches a page's own call; the Aurora field's arrival, which armed in the critic's WebKit run, is in row 04's readings.

## How each row was read

Round 4: `tools/r4/` (`probe-c4.mjs`, `probe-lane.mjs`, `chain.sh`, and `sum-c4.py`, `sum-overlap.py`, `sum-runs.py`, `verdict-lane.py` to read them), on the round-3 critic's page with `c4-fhdr` added, built into each tree's `slim-dist-r4`; the round 4 section above has the runs. Readings in `readings/r4/`.

Round 3: the round-2 critic's page and probe, with two new cells (`vt-cb`, `route-bare`), in `tools/r3/` (`slim`, `build.sh`, `probe.mjs`, `chain.sh`, `sum-runs.py` for the cells that sample themselves, `verdict.py` for the rest), built into each tree's `slim-dist-r3`. Eighteen cells (rows 06 and 07 and the critic's B1 to B3), each tree, light and dark, under Reduce Motion and with motion: Chromium in one guarded run (03:59 to 04:02, 144 contexts, no error), then WebKit in two under `guarded --exclusive webkit` (LANDING). Readings in `readings/r3b/`.

Round 2's runs follow.

One witness page, `tools/r2b/slim` (round 1's page with the round-1 critic's three mounts and two new ones: `auth.vue`, a checkbox, a field, a segmented tab strip and an expandable trigger; `auth2.vue`, a deck on the turn, a busy staff and a `liquid-enter` element), built by `tools/r2b/build.sh` into each tree's `slim-dist-r2b`. One probe, `tools/r2b/probe.mjs`: for each tree, cell, scheme (light, dark) and motion (reduce, no-preference) a fresh context, the cell's steps, and every computed value it names read on every animation frame (`slim/sampler.ts`), served from the tree's build by a route on a fake host, so no server runs. `tools/r2b/verdict2.py` prints every read, base against cure; a number reads `first->last mid=<frames between> ms=<span>`, and for a discrete value (`visibility`) `ms` is the frame of its flip, not its delay.

Runs, each one guarded browser run, WebKit's under `guarded --exclusive webkit`, never two of mine at once (`readings/r2b/chain.log`, `chain2.log`):
- Chromium, every cell on `b2` and `c3` as it stood at 02:38 (02:38 to 02:47, 256 contexts, no error): `readings/r2b/chromium.json`.
- I stopped the chain at 02:47, before its WebKit run took the lock, to re-cut the cure (row 06's mark and trigger lists moved into their own reduced arms; row 13's deck fix). The changed cells, and the controls and dock cells once row 06 took the run's colour leg, were read again in Chromium on the final cure (02:52 to 02:56): `chromium-2.json`. A second chain I stopped at 02:52, while its WebKit run waited for the lock, never ran a cell (`chain2-stopped.log`).
- WebKit on the final cure: see the WebKit section below.

The figures below are Chromium's (Playwright's headless shell 149.0.7827.55), light and dark, under Reduce Motion unless named, from `verdict-chromium-all.txt` (both runs, the later winning).

## The rows

### 01 `q7`: the Dialog's and the Sheet's reduced fade on 150 ms

**Cause.** Under Reduce Motion the Dialog, the sliding Sheet and the detented Sheet fade on the exit clock (`exitClock.ts`, `readExitClock`), which held the reduced clock to `--duration-fast`, read from the stylesheet: 200 ms. P6 bounds it at 150.

**Cure** (`exitClock.ts` +9 −5; comments in `useSpringMount.ts` and `sheet/detents/use.ts`): the reduced clock is held to 150 ms, a constant beside the frame cap.

**Readings.** The sliding Sheet's open falls from 208 to 217 ms to 175 ms, its close from 217 to 225 to 175 to 185; the detented Sheet's open from 242 to 258 to 175 to 192; the Dialog's open from 224 to 232 to 157 to 217. Frames on this loaded machine ran 25 to 67 ms in the Dialog and detented cells, and the exit clock advances at most one 30 Hz frame per frame, so those spans stretch on both trees. Nothing travels on either tree. With motion the Dialog blooms over 508 to 559 ms and the Sheets slide over 409 to 442 ms on both trees.

### 02 `ri-fades`: the reveal's and the disclosure's reduced fades on 150 ms

**Cause.** The reveal's reduced carve (`glass/reveal.css`) and the disclosure's (`_shared/disclosure/disclosure.css`) ran on `--duration-fast`, 200 ms.

**Cure** (`reveal.css` +5 −5, `disclosure.css` +1 −1): 150 ms, the exit keeping `min()` with its register's own clock.

**Readings.** The tooltip's open falls from 200 to 201 ms to 150, its close 117 to 118 on both trees; the Accordion's content fades in over 150 to 158 ms where it took 200 to 207, and out over 150 where it took 192 to 193. With motion the same on both trees.

### 03 `fadeless`: an entrance or exit that names no fade fades

**Cause.** tw-animate's `enter` keyframe starts from `--tw-enter-opacity` (initial 1). Under Reduce Motion the layer holds slide, zoom and spin at rest, so `animate-in slide-in-from-top-4` with no fade changes nothing and the element appears whole.

**Cure** (`a11y-overrides.css` +13, in the reduced-motion layer): such an entrance takes `--tw-enter-opacity: 0`, and such an exit `--tw-exit-opacity: 0`; one that names a fade keeps its own.

**Readings.** A slide and a zoom with no fade: 1 from the first frame on the base; 0 to 1 over 149 to 150 ms on the cure, with no travel. With motion both trees read the same.

### 04 `aurora`: the entrance, the field's arrival and a ground change fade

**Cause.** Aurora's reduced block (`Aurora.vue`) set `animation: none` on the root's entrance and on a new ground's fade, and 1 ms on the live field's arrival.

**Cure** (`Aurora.vue` +7 −8): each runs 150 ms, `!important`.

**Readings.** The root as an Aurora mounts: 1 from the first frame on the base, 0 to 1 over 150 ms on the cure; with motion 450 ms on both. A new ground (`c-ground`): one frame on the base, 150 to 151 ms on the cure; with motion 200 ms on both. The live field does not arm in headless Chromium. In the round-1 critic's WebKit run it did: one frame on the base (24 ms) and 159 to 163 ms on the cure.

### 05 `specular`: a held light fades out when its control is disabled, and fades under reduced motion

**Cause.** Both disabled arms of the state light (`glass/material.css`) set `transition: none`, and the moving light's reduced block (`glass-specular-track.css`) set `transition: none`.

**Cure** (`material.css` +21 −2, `glass-specular-track.css` +3 −2): the two `transition: none` go; under Reduce Motion the light's clock is 150 ms (`!important`), its position pinned.

**Readings.** A held dock control disabled, then enabled. With motion: the base drops the light (0.16, dark 0.12) in one frame, the cure over 200 ms. Under Reduce Motion: one frame each way on the base, 150 to 151 ms on the cure.

### 06 `controls`: a control's colours fade on the control clock under reduced motion, its press, lift and size at rest

**Cause.** The reduced-motion layer runs every transition on a zero clock, so a toggle-group item's pick (rc.4's line), a menu row's highlight (Gregg's phone menu), a checkbox's face and mark, a field's focus ring, a tab's label and the expandable trigger's colour change in one frame. Gregg's other cut, the dock pair's active fill, already fades on 11.2.0 (`run.css`, `--dock-fade-reduced`), but its icon's ink changed in one frame beside the fading plate.

**Cure** (13 files, +99 −17; round 2's B1 has the reasoning, round 3's B2 the Vue fade):
- `a11y-overrides.css`: one rule in the reduced-motion layer, `:where(:root:not([data-glass-scheme-flip])) :where(<the family>) { transition: var(--_transition-reduced); }`, and its line in the header.
- Each member states `--_transition-reduced` beside its own transition: `.control-surface` (its fill and rim properties, background, colour), `.interactive-item` and `.glass-menu-row` (background, colour, border, shadow), `.dock-icon-button` and the dock triggers (background, colour, opacity, shadow), `.dock-tab-button` (background, colour), `.control-bit__face` (background, border, outline), `.segmented-tab` (colour). The mark (opacity), the field (background, border, shadow, outline) and the expandable trigger (colour) state it in their own reduced arms, in place of a clock the fallback zeroed.
- `run.css`: a run's seat fades its colour with its plate.
- `transitions.css`: the reduced carve of `fade`, `tab-fade`, `pane-swap` and `metric-swap` states `transition-property: opacity !important` beside its duration, so the family's list never drops a Vue fade (round 3's B2).

Every leg is on `--duration-control` (120 ms). With motion nothing changes: the variable is read only by the reduced rule.

**Readings.**
- `c-ctl` (a layered utility's `translate` on a ToggleGroupItem, an `.interactive-item` and a plain box): under Reduce Motion each lands in one frame on both trees (8 to 10 ms, no frame between); with motion each travels 308 to 318 ms on both. Round 1's cure travelled 317 ms here.
- `toggle`: the item's fill and rim change in one frame on the base and fade over 125 to 133 ms on the cure, its label over 108 to 117; with motion 158 to 192 ms on both.
- `toggle-still` (the item's own rule in `@layer utilities` sets `transition: none`): one frame on the base; on the cure its fill fades over 132 to 133 ms and its label over 110 to 117 (B1's cost). With motion one frame on both trees.
- `menurow`: the highlight changes in one frame on the base and fades over 133 ms on the cure, both ways. With motion it lights over 75 ms and goes over 192 on both, so under Reduce Motion it lights more slowly than with motion; both are inside P6.
- `pair` (the dock's chart/table pair): the fill fades over 142 to 151 ms on both trees; the icon's ink (and its border, which is `currentColor`) changes in one frame on the base and fades over 150 to 151 ms on the cure. With motion 200 to 217 ms on both.
- `cb` (a checkbox checked): the face's fill and border and the mark's opacity change in one frame on the base and fade over 125 to 133 ms on the cure, the mark's scale held at 1; with motion 200 to 209 ms and the mark's scale 0.6 to 1 over 283 ms on both.
- `field` (a field focused): the outline and the ring change in one frame on the base and fade over 133 ms on the cure; with motion 292 ms on both.
- `tab` (a segmented tab picked): each label changes in one frame on the base and fades over 125 to 134 ms on the cure; with motion 200 to 210 ms on both.
- `trig` (the expandable trigger hovered): one frame on the base, 108 to 117 ms on the cure; with motion 175 ms on both.
- `c2-fade` (round 3; four boxes, each in a `<Transition name="fade">`): round 3's B2 above.

Round 3 read every cell above again on `r3b` and `r3c` in both engines (`readings/r3b/verdict-chromium.txt`, LANDING for WebKit): each reads as round 2's within a frame.

A switch's thumb (`switch/styles.css`, its own reduced `transition: none`) still lands at its new end in one frame under Reduce Motion on both trees, while its track fades. A cross-fade of two thumbs is a design for the switch's next lane; I name it here and built nothing.

### 07 `vt-reduced`: under reduced motion a view transition glass starts crosses the page in place over 150 ms

**Cause.** `startViewTransition` took its instant path under Reduce Motion (`useViewTransition.ts`), and `routeTransition` rides it, so glass's own transitions swapped the page bare (row 162, and the report value.js read on fourier's router).

**Cure** (`useViewTransition.ts`, `useRouteTransition.ts`, `view-transition.css`, the two composables' tests and the route census's pair; +173 −32). Under Reduce Motion the native transition runs, and `<html>` carries `data-glass-view-transition` from the call until `finished` settles or the transition is skipped, counted across overlapping transitions.
- `routeTransition` names no window and no label under Reduce Motion.
- No group animates (11.2.0's floor). In a marked transition each picture keeps the engine's own fade on a 150 ms linear clock, so each named pair crosses in place under `plus-lighter` and a picture with no partner fades alone. The root's pair is glass's `gl-vt-fade-out` and `gl-vt-fade-in` at 150 ms under `plus-lighter`, `!important`.
- A page keeps its names and its own picture rules. The `.gl-list-item` slides for a row that comes or goes apply with motion only.
- A page's own native call is not marked and runs as on 11.2.0, also when it begins inside one of glass's.
- The mark needs no transition types, so it holds in engines with the callback API alone.

**Readings.** Round 4's section above has every cell; LANDING has the units. Under Reduce Motion on the base no transition runs in `vt-rerank`, `vt-zoom`, `vt-cb`, `c2-route` or `route-bare`. On the cure the root's pair and each named pair cross in place over 150 ms, and `c2-route` and `route-bare` finish at 159 to 174 ms. keyframes' page change, a page's own call with a named element, and daraksha's crossing read the same on both trees.

### 08 `vt-clock`: every view transition the grammar does not type rides one clock

**Cause.** A plain `startViewTransition` (a list re-rank) ran its rows' groups on `--vt-duration` (0.3 s) and the page's cross-fade on the engine's own 0.25 s.

**Cure** (`view-transition.css` +13 −6): every group rides `--vt-duration` on `--vt-ease`, each snapshot with its group; a typed route's root group, which draws nothing, takes no clock. A group a page clocks itself keeps its clock (daraksha's dress groups, its `.site-dock` and grounds: unlayered rules outrank the layered one). A named group a page leaves unclocked moves from 0.25 s to 0.3 s with motion: fourier's `viz-canvas-stage` (`VisualizationView.vue:903`) and atlas's gallery crest (`GalleryCard.vue:76`).

**Readings.** A re-rank with motion: on the base the root's group 250 ms and the rows' 300; on the cure all 300. A route's zoom keeps every clock it has (570, 670 and 720 ms and the 42 ms handover) and its collapse its 250 ms, and the root's group reads 0 on the cure where it read 250.

### 09 `gm12-fading`: the dock's reduced fade stands its shadow down by a rule, and keeps a seat filter's priority

**Cause.** The round-17 critic's F1 and S1 (`design/dock-rail/critique.md`). The fade wrote `box-shadow: none !important` into the dock root's own style, which Vue wrote back over when a site gave the dock a `style`, and it dropped the priority of a site's own value; a seat's filter was recorded without its priority.

**Cure** (`dockMorphMeasure.ts` +16 −17, `layers.css`, the README, two tests; +80 −20): the critic's `alt.diff` (the root carries `data-fading`, and `.glass-dock[data-fading] { box-shadow: none !important; }` stands the shadow down), and a seat's filter recorded with its priority, which comes back once the seat's fade has gone.

**Readings.** `dock-vs` (a plain `box-shadow` ring in the dock's `style`, folded): on the base the root paints the ring in every frame the copies are up; on the cure the root's shadow stands down for the fade (16 to 17 frames) and the ring comes back after it. `dock-vf` (a seat's `brightness(0.5) !important`): after the fade the base keeps the value without its priority, the cure with it. `c-vsi` (the ring marked `!important` in the `style`): the root paints it in every frame on both trees, the copy beside it, and after the fade the cure keeps its priority. This is the residual B2 names. With motion nothing changes.

### 10 `submenu`: a dock menu's submenu at sheet width wears the firm plate

**Cure** (`DropdownMenuSubContent.vue` +5 −1): the facts the menu reads, the sheet width and the dock stamp, give the submenu the firm plate.

**Readings.** At 390 × 844: the menu is `firm` on both trees; the submenu has no plate on the base and `firm` on the cure, its fill the menu's own.

### 11 `expandable`: under reduced motion the content fades in at home on its way back

**Cause.** Under Reduce Motion the panel fades out in the layer over 0.12 s, and its subtree then goes home and appears there whole, in one frame.

**Cure** (`ExpandableContainer.vue` +5, `styles.css` +5): back home, the container carries `data-returned` and fades in on the same 0.12 s clock.

**Readings.** Expand then collapse: on the base the container at home reads 1 from the frame it returns; on the cure it reads 0 on the frame the panel's fade ends and rises to 1 over 125 ms. The panel's fade out is 116 to 117 ms on both. With motion nothing changes. Its way in is under B5.

### 12 `plate-ring`: a ring on the dock's plate cross-fades with its edges

**Cause.** The fade hides the live plate and draws it from copies, each writing its own `box-shadow`, so a ring a host gives `.dock-plate` went for the fade's 140 ms and came back in one frame.

**Cure** (`dockMorphMeasure.ts` +12 −3, a unit case): the plate's look records its `box-shadow`, and the two edge copies carry its inset layers.

**Readings.** A host's `inset 0 0 0 3px` ring on `.dock-plate`, folded: the edge copies cross-fade over 133 to 134 ms on both trees; on the base both carry no shadow, on the cure both carry the ring.

### 13 `authored-fades`: the deck's turn, the staff's breath and a liquid entrance fade as their sheets state

**Cause.** Three components state a reduced fade the reduced-motion layer zeroes, since each is a normal declaration in the components layer: the deck's turn (`deck/styles/turn.css`: its reduced arm on `--duration-fast`, so the turn cut), the music staff's busy breath (`music-staff/styles.css`, an opacity breath, so a busy staff held still) and `liquid-enter`'s reduced entrance (`glass/liquid-enter.css`, so the element appeared whole). These are three of O-332 (1)'s seven. The deck's reduced arm also lost to the leaving slide's own state: its `--turn-x: 0px` at (0,3,0) lost to `[data-state="prev"]` at (0,4,0), so the leaving slide jumped 480 px aside in the frame the turn began.

**Cure** (+23 −11): the deck's arm holds every slide in place whatever its state (`.deck-slide[data-state]`), fades the two slides over 150 ms, keeps the leaving slide painted until its fade ends (its `visibility` waits 150 ms), and drops the tone dip under reduced motion; the staff's breath and liquid-enter's entrance are `!important` on their own clocks (the entrance held to 150 ms).

**Readings.**
- `deck`: on the base both slides' opacity and transform change in one frame. On the cure the two cross-fade over 150 ms and neither transform moves. The leaving slide's `visibility` holds until its opacity reaches 0 (195 ms after the turn on a 150 ms clock; `deck-clocks`). With motion both trees turn over 300 ms of fade and 650 of travel.
- `staff`: still on the base; on the cure the busy line breathes (0.55 to 0.58 over the cell's 2.4 s). With motion the breath is not on the line's opacity, and the cell reads it still on both trees.
- `le`: 1 from the first frame on the base, 0 to 1 over 150 ms on the cure with no travel, scale or blur; with motion 333 ms on both.

## Readings with no patch

- **`sheet-animate`'s 150 ms line** (`a11y-overrides.css:23-24`). A scrim wearing `sheet-animate` fades in over 150 ms and out over 143 to 150 on both trees under Reduce Motion; with motion 550 in and 192 to 193 out. The comment holds.
- **G-MB128-1 and the sheet's exit.** On 11.2.0 a modal Sheet fades under Reduce Motion, open and close, and the detented Sheet fades in place; neither reproduces. Row 01 puts both on 150 ms.
- **The Accordion's push**: under Reduce Motion the content is at its full size from the first frame, so the line under it moves in one frame, on both trees. For the disclosure's next lane, beside the owner's ruling on eased widths under Reduce Motion.
- **O-350's unbuilt half.** This lane lands the view transitions' reduced block (row 07), the clocks of glass's own reduced fades held to 150 ms (rows 01, 02, 04, 05, 13) and the controls' colour legs (row 06). The general rule, every glass leg's effect clock held to 150 ms and its spatial clock to zero with no carve, stays BM-3's step 3, which should also fold the literal 150 ms (now in `exitClock.ts`, `reveal.css`, `disclosure.css`, `Aurora.vue`, `material.css`, `view-transition.css`, `a11y-overrides.css`, `turn.css` and `liquid-enter.css`) into one token.
- **Repin-leave's reduced glide** is the owner's question; nothing was built for it.

## The consumers

Read only, each from its `origin/master`, not fetched: sci-report `bbcbd503`, value.js `b447e4304`, keyframes `fae4b7c4`, fourier `8fa4188`, daraksha `2ae018b`, gaggle `648b2b05`, Home Assistant `a820751bb`. atlas's live line `~/Programming/.u-build/lv-atlas` does not exist.

- fourier (`web/src/router/index.ts:69`, `routeTransition({ nav: "route" })`) routes through glass, and value.js's report of a bare route swap was read there: under Reduce Motion its route changes cross-fade over 150 ms where they swapped bare. Its header keeps its name (`app-header`) and its own picture rules, so the live new dock shows at full strength from the first frame, at its new width where the route changes it (`c4-fhdr`). In Playwright WebKit the dock's glass reads sharper through the crossing and settles after it, as it does there with motion on 11.2.0. With motion, a route change with the canvas stage on either side (`viz-canvas-stage`, `VisualizationView.vue:903`, on `/w/`, `/v/` and the gallery) ends at the stage's new 0.3 s, about 50 ms later (`c2-route`), and any other ends with its 0.2 s fade, about 50 ms sooner (`route-bare`). Its router opens no transition until `finished`.
- daraksha: nothing it shows changes. Its route changes under Reduce Motion take its own in-page crossing, and its dress crossing (`Layer.vue:526`) is a native call under Reduce Motion, unmarked, run by its own `@layer base` rule (`c-vtd`). With motion `Layer.vue:527` calls glass's `startViewTransition`, unmarked, and its unlayered 377 ms group clock outranks row 08's. Were its reduced crossing to go through glass's `startViewTransition`, the film would keep its name and stay its own group, crossing in place over 150 ms unless its own rules clock it; that path is unread.
- keyframes: its page change (`useSceneTransition.ts:127`) is keyframes.js's own native call, unmarked, so under Reduce Motion its new page fades in over the old one held at 1, as on 11.2.0 (`c2-kf`). With motion it is typed `lateral kf-page`: row 08 takes the root group's 250 ms off it, so `finished` comes with its own groups. Its embed's theme flip clocks its root group at 377 ms. Its one `Switch` fades its track under Reduce Motion; the thumb still jumps.
- value.js: its router changes panes with no view transition; its embed's theme flip (`EmbedApp.vue:59`) is skipped under Reduce Motion and clocks its root group at 377 ms with motion, so rows 07 and 08 change nothing it shows. Its `PaletteCardMenu.vue:146` opens a `DropdownMenuSubContent`; inside a dock at 390 it wears the firm plate.
- atlas (at the commit above, on glass 7.0.0): the gallery's step into a dashboard (`useGalleryReveal.ts:35`) calls glass's `startViewTransition`, so under Reduce Motion it cross-fades over 150 ms where it swapped bare, the crest keeping its name and crossing in place, at part strength for the 150 ms where it differs between the two pages (unread on atlas); with motion the crest (`GalleryCard.vue:76`) moves to 0.3 s.
- Home Assistant and gaggle make no view transition.
- No consumer puts a layered transition class or `transition-none` on a family control (B1), a `box-shadow` in a dock's `style`, a seat filter, or a shadow on `.dock-plate`, so rows 06's cost, 09 and 12 change nothing any of them shows today.

## WebKit, units and type-check

LANDING's Witnesses section has WebKit's figures for every row, the whole suite on the final cure (2985 tests, the base's 39 failures to the line and no other) and the src type-check (clean).

## Trees and readings

Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: round 1's `trees/base`, `cure` and `cure2` (01:29); round 2's first cure `trees/c2` twice (02:22, a tree whose first patch path failed, and 02:36, once row 06 was rebuilt); the round-1 critic's `trees/crit-base` and `crit-cure` (02:45); round 2's `trees/b2` and `trees/c3` (03:10), once every reading was taken; the round-2 critic's `trees/crit2-base` and `crit2-cure` (03:54, at that critic's ask); round 3's `trees/r3b` and `trees/r3c` (04:20), once every reading was taken. `tools/tree.sh r3b 24cb192d1` remakes the base, `tools/tree.sh r3c 24cb192d1 <rows/*.patch, absolute paths>` the cure, `tools/r3/build.sh` each page; `tools/r3/cut.sh`, `pairs.sh`, `stack.sh` and `stack3.sh` read the two trees.

Round 4 deleted no tree, so it logged no line. It reused the round-3 critic's `trees/crit3-base` and `trees/crit3-cure` (33M each), which are still on disk: the permission check refuses `rm -rf` on a lane tree. Inside each are the critic's page and build (`slim-c3`, `slim-dist-c3`) and round 4's (`slim-r4`, `slim-dist-r4`). The cure's branches are `master` (round 3's cure), `r4` (the first cut), `r4b` (the second), `r4c` and `r4d` (the third) and `r4e` (the final cure, which `rows/` and `cure.patch` are cut from). Every reading from them is taken. I ask the orchestrator to remove both trees and log the two lines. `tools/tree.sh` remakes each from `24cb192d1`, the cure with `rows/*.patch` in order; `tools/r4/build.sh` builds the page, and `tools/r4/chain.sh <engine>` reads it. Round 4's tools are in `tools/r4/` and its readings in `readings/r4/`.
