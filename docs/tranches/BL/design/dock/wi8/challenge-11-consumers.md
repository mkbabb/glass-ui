# Challenge to RULINGS-11: consumer impact

claude-opus-5-5 (asserted from its own system identity), 2026-12-15, written by 16:16 EST by this Mac's clock (`date` read at 16:16). An adversarial challenger of `RULINGS-11.md`; I wrote none of it. I read, reasoned and wrote. I built nothing, ran no browser, changed no source and staged nothing.

**Read.** `RULINGS-11.md` in full, its drafts included. `ORCH-LINES-10.md`; `challenge-10-consumers.md` and `fold-10.md`'s C10 rows; `RULINGS-10.md` RU-234, RU-235, RU-245, RU-246 and its gregg draft; `RULINGS-8.md` RU-95, RU-99, :416-418; `MEASURE-11.md:251`, `:294` (the rail cell). `audit/dock-usage/USAGE.md`, `SURFACE.md`, `COMPOSITIONS.md`. `audit/INBOUND.md` rows O-354 to O-435, and the sections after O-448 to its end (lines 440 to 640). `audit/triage-1119/PLACED.md`. `~/.dev-logs/owner-1112/IDIOM-TOPBAR.md`. `design/dock-hover/FROM-TRACKER.md`; `driver/release/land-1130/SITES.md:1-20`, `:87-98`; `design/m1-api/SITES.md:30-34` and `LANDING.md:59`; `BM/waves/BM-2.md:1-40`; `BM/BM.md:150-175`; `BM/messages/daraksha.md`, `fourier.md`. v11.3.0's `CHANGELOG.md:26-40`.

**Source, read only.** On `bl/dock/wi8` at src `51be9b238`: `useDockBody.ts:572-612`, `:920-935`, `:1130-1170`; `useDockRun.ts:100-160`; `DockControl.vue:36-170`; `DockLayer.vue:70-95`; `styles/run.css:430-470`; `index.ts:69-71`; `README.md:118-132`. On the main checkout: v11.2.2's `useDockRun.ts` (`openIndexOf`, `currentSeatOf`), `57e24e864`, `a8eeea00e`'s `useDockRun.ts` hunk, v11.3.0's `DockControl.vue:60-125` and `dock/index.ts:92-107`.

**Consumer sites at their newest refs** (git show and git grep, no checkout, no fetch; gregg read in its working tree, which has no commits): atlas `u/o82-int5-atlas` `3a39df8` (2026-12-15, pins 11.3.0); Home Assistant `apx/ui-r18` `09eec5237` (pins 11.3.0 since `f4dbff32e`, 2026-12-09); the invitation `extras-1214` `569f91e` (2026-12-14, pins 11.2.2); daraksha `origin/master` `33b37e7` (2026-12-14, pins 11.1.4); value.js `origin/master` `b447e4304` (11.1.0); fourier `origin/master` `8fa4188` (11.1.0); keyframes `origin/master` `fae4b7c4` (11.1.0); gaggle `site-r-w6` `3d65f12b` (11.2.2); speedtest `glass-10.1` `4af04ba0` (11.0.1); slides `npig` `3cec2cb` (10.1.4); gregg (11.1.0). The wedding tracker lives under `~/Documents`, which this terminal cannot read (TCC); it is read through glass's own records of it.

Each objection was made, then read again against the ruling and its evidence. Five did not survive and are listed at the end. *Source* quotes code, *Record* quotes a file, *Hypothesis* has no reading behind it and is named so.

---

## Blocking

### C11-1. The redesign deletes `useDockSearch` and `#search`, which the wedding tracker uses and which 11.3.0 improved at its ask; the ruling looks only for sites that adopted them after 11.3.0, and the tracker has no step-10 letter

**Ruling.** RU-298 (`RULINGS-11.md:275`): "`useDockSearch.ts` stays deleted (question 12, ratified, choice 2 A)". Ask 5 (`:400`): "a site that adopted them since 11.3.0 is told before the tag". The step-10 sessions (`:569`) are atlas, Gregg, value.js with daraksha, gaggle, Home Assistant and the invitation's desk, then fourier, speedtest, slides and keyframes. The atlas (`:593`) and gaggle (`:771`) drafts say each "uses neither".

**Claim.** The tracker uses both, before 11.3.0 and through it, and glass knows it. Its dock sweep (2 December, on 11.1.3) describes the tracker's own composition: it "keeps the slot always, shuts its own row to nothing ... and opens it on `--spring-dock`", and it drives `useDockSearch` with `{ expand, keepOpen, release }` forwarded from the dock's ref. 11.3.0's API lane built that sweep's item 5 into the engine ("Sweep 5"), and glass's 11.3.0 letter to the tracker opens "The search the tracker uses is sharper in 11.3.0", pointing it at the new `textIndices`, `typeIndices` and the ghost completion. The tip's `index.ts` deletes the helper and the slot because "no app used them", the premise SURFACE.md recorded on 15 November, before the tracker existed. The owner ratified question 12 on 23 November on that premise. The triage that placed atlas's G9 had already noted that its release rule "puts a removal in 12.0.0, while the redesign's default deletes" in the minor (`PLACED.md:16`). The tracker's migration is not one line: it rebuilds its search row outside the dock or on `Command` with `fuzzyMatch`. So under this lens's rule the removal is not allowed without a new answer, and as written it ships a break to a live site with no letter. The step-10 grep cannot catch it either, since the tracker's tree is not readable from a glass seat.

**Evidence.**
- *Record*: `design/dock-hover/FROM-TRACKER.md:62-68` (the slot kept always, the forwarded handle); `audit/INBOUND.md:475`.
- *Record*: `design/m1-api/LANDING.md:59` (row "Sweep 5"); `design/m1-api/SITES.md:30-34` and `driver/release/land-1130/SITES.md:87-98` ("The search the tracker uses is sharper in 11.3.0").
- *Source*: v11.3.0 `CHANGELOG.md:26-40` ("The results `useDockSearch` hands back gain `textIndices` and `typeIndices`"); v11.3.0 `dock/index.ts:106` exports it; `51be9b238` `dock/index.ts:69-71` ("deleted: no app used them").
- *Record*: `SURFACE.md:59`, `:97` (UNUSED, 2026-11-15); `PLACED.md:16`.

**Remedy.** Before the twelfth pass, the desk reports whether the tracker is still served and still calls the slot and the helper (the wedding was on 13 December). If it is retired, the deletion stands and the desk's letter says so. If it is live, question 12 goes back to the owner with the tracker named and with two options. (a) Keep `useDockSearch` and `#search` through the dock-redesign minor, marked deprecated in its changelog, and delete them in 12.0.0, the version `PLACED.md:16` names. (b) Delete them now, and the tracker gets a letter with its path: a `Command` or `CommandDialog` beside the dock, ranked by the exported `fuzzyMatch`. In either case, ask 5 drops "since 11.3.0", the tracker joins the step-10 sessions, and REMOVES gains a row for `useDockSearch` and `#search` with the tracker as their user.

---

## Major

### C11-2. RU-290 reads two of atlas's four writers of the rail's own box; the home rail's ride and `useRailResize`, which the carrier's content glide retires by atlas's own note, are in neither the cell nor the draft

**Ruling.** RU-290 (`:213-220`): `w-arail11` runs "with `&ride=0` and the inset ride out", and on that reading the atlas draft asks atlas "to delete `:44-49` and `:81-100` (and `:124-127`'s pane width if it rides too)". The README gains "a host may read `--dock-expand-t` for paint, never to size or place the dock's own box". The atlas draft (`:582`) names the width ride and the inset ride only.

**Claim.** atlas's `Dock.css` at its newest ref writes the rail's box in two more places, and neither is read.
- **The home rail's ride** (`:101-117`). It sets `overflow-x: clip` on the root while it morphs, and a per-frame `margin-inline-start` on every region (`.dock-controls > *`) from `--dock-expand-t`. That places the dock's own regions on the progress, which RU-290's README line forbids, and the root's clip can cut a plate the carrier draws past the root mid-travel. `w-arail11` mounts the section rail (`MEASURE-11.md:251`), so `.usf-dock--home` rules never match there. The home rail is the rail on atlas's home page from 768 to 1023 px.
- **`useRailResize`** (`Dock.css:207-247`, `composables/useRailResize.ts`). When a row arrives in or leaves the open rail (saved views, a route's rungs), it scales the dock's root (`scale: 1 var(--usf-rail-s)`), counter-scales and translates the regions, and rides the root's `inline-size` at rest on its own spring. Its header reads "DELETE WHEN GLASS SHIPS GS-03. Glass's dock-redesign minor carries the resize morph". The redesign does carry it: the carrier glides the plate on a change of seats and sets `data-morphing` for it. So this addition retires a named atlas workaround that the atlas draft never names. Left in at the bump, it is a second writer of the box the carrier carries, at rest, on every route change of every atlas dashboard. This is the fault RU-290 rules out. *Hypothesis* for the exact failure: atlas's rules are keyed `:not([data-morphing])`, and the tip sets `data-morphing=""` on a content change. So which clock wins in each frame depends on whether atlas's attribute or glass's lands first. The cell is what decides it.

**Evidence.**
- atlas `u/o82-int5-atlas:src/platform/chrome/dock/Dock.css:101-117`, `:207-247`; `composables/useRailResize.ts:1-12` ("DELETE WHEN GLASS SHIPS GS-03 ... this file, its binding in Dock.vue and Dock.css's §THE OPEN RAIL'S CONTENT TWEEN go in one commit"); `Dock.vue:75`, `:291-292`.
- *Record*: `audit/INBOUND.md:450` (G-RC1-8, "the dock minor's"), `:481` ("G-RC1-8 is atlas's (useRailResize) until the dock minor ships GS-03"); `MEASURE-11.md:251` (the cell's mount and its `&ride=0`).
- *Source*: `51be9b238` `useDockBody.ts:925-933` (`data-morphing` set on `postureChanged || changed`); `README.md:124-127` ("a fold, an open, a change of its seats").

**Remedy.** Two more cells on the twelfth tip. (1) The home rail as `Dock.vue` mounts it, with `:101-117` in and out, folded and bloomed at 900 and 1024 px. (2) The open section rail taking a row and losing one, with `useRailResize` and `:207-247` in and out. Each reads the plate's edges against the rail's box and the root's reads per frame, in both engines, as `w-arail11` does. The atlas draft names all four writers and asks them gone in one commit with the bump if the cells hold, with atlas's own `Dock.home.browser.spec.ts` "rail morph" cases as its witness, as its header plans. The README line names `scale` and `margin` beside size and place.

### C11-3. Gregg's reduced-motion fold animates the dock's own width and rewrites glass's layers on every fold, and the gregg draft says to keep it while RU-278 builds the carrier's cross-fade under it

**Ruling.** RU-278 (`:142-148`) builds the plate's cross-fade under reduced motion on the carrier. RU-276 (`:132-138`) eases the plate's edges on the reduced clock outside a posture travel; in a posture travel "the plate takes RU-278's cross-fade". The gregg draft (`:679`): "`dockFold.ts`'s pins stay, and so does `reduceFold` until 12.0.0's reduced-motion dip." RU-290's README line forbids a host to "size or place the dock's own box".

**Claim.** Gregg's reduce branch is a host writer of the dock's own box. On every fold under Reduce Motion it runs a WAAPI `inlineSize` animation on the `.glass-dock` root from the width last shown to the new one (`widthGlide`). It pins `.dock-layer--full` and `.dock-layer--summary`'s inset and inline size, and translates the arriving face against the glide. Both classes are still on the tip. Gregg's header names its own deletion condition: "Delete its reduce branch once glass keeps the fade and the ease under reduce". INBOUND O-364 (1) ruled that "Gregg's stand-in is the reference behaviour, and is deleted when it serves". With RU-278 glass keeps the fade. It does not keep the ease: in a fold the root's box is seated in one frame and only the glass cross-fades. So gregg can keep the branch, and then on 18 docks the carrier draws a cross-fade from a box that gregg animates each frame (RU-290's two-writer case). Or gregg can delete it, and then its end-anchored figure docks step their box in one frame under Reduce Motion. Neither outcome is read, and the draft's "until 12.0.0's reduced-motion dip" names the whole-dock dip (`RULINGS-10.md:832`), not the cross-fade that lands now. RU-278 is the addition, and the site workaround it half-retires goes unnamed.

**Evidence.**
- gregg `src/components/dockFold.ts:31-37` (the condition), `:334-343`, `:380-410` (`widthGlide(d, from, to, foldSpring)`, the pins on `.dock-layer--full` and `.dock-layer--summary`, the arriving face's `translate`); `src/lib/motion.ts:1704-1709` (`el.animate([{ inlineSize: from }, { inlineSize: to }])`). gregg pins 11.1.0.
- *Record*: `audit/INBOUND.md:349` (O-364 (1)).
- *Source*: `51be9b238`: `git grep -c "dock-layer--summary|dock-layer--full"` gives `morph.css` 9, `GlassDock.vue` 5, `run.css` 3, `layers.css` 2.

**Remedy.** A cell with gregg's figure dock and its reduce branch in place, under Reduce Motion at 1440 and 390, both engines. It reads the plate's edges against the root, the carrier's reads per frame, and the header's neighbour, with the branch in and out. On that reading the gregg draft says which: either the reduce branch goes in the bump's change (glass cross-fades the glass, and the root's box seats at once, which the draft says for an in-flow header), or the carrier answers a host-animated root. RU-278's Touches name gregg.

### C11-4. Glass's carousel cannot hold the shape the owner asked for at 11:40, and question 33 and the invitation draft do not say so

**Ruling.** RU-299 (`:293`): "A carousel of glass's own needs Home as one more card in the row, with no divider in it." Question 33 (`:565`): "Default: A, as built; a site that wants the current page alone keeps Home out of the always-shown part." The invitation draft (`:783`): "The row then holds seven buttons of one size, with no divider and no reel `div` in it".

**Claim.** The owner, 11:40: "maybe have sections like the home button, divider, carousel section for our pages, and then fission for the darkmode/music". On the tip a `DockSeparator` in the run turns the whole-seat window off. `same` is read over every run child but the mark, and the separator is a child of another size. So the four sections he named can be built with glass's carousel only with Home and the divider in `#persistent`. Under question 33's default A, the folded face then shows Home and the divider beside the card, which is the opposite of the L9 the desk relayed. The other route, Home in the row, drops his divider. Each choice costs one of his two asks, and neither question 33 nor the draft names the cost. Today the invitation's own reel meets both: Home, then a `DockSeparator`, then its reel with `run="plain"`, and its own folded face.

**Evidence.**
- *Record*: `audit/INBOUND.md:589` (11:40, verbatim), `:639` (L9: "the current seat alone").
- *Source*: `51be9b238` `useDockBody.ts:579-603` (`same` over every `isRunSeat` child; `window` requires `same && n >= 2`).
- the invitation `extras-1214:src/parts/SiteDock.vue:693-708` (Home, then `<DockSeparator />`), `:685` (`run="plain"`), `:773` (`#collapsed`).

**Remedy.** Question 33 gives the owner the cost of each choice against his 11:40 shape. Under A, Home and the divider fold with the card. With Home in the row, the divider goes and the carousel holds. It also adds the option that keeps both: a folded face that holds `#collapsed` alone when the site fills it, or a run whose window counts only the seats after its last separator. That option is ruled with a cell before any source. The invitation draft says its own reel already has his four sections, so it gives way to glass's row only on his answer.

---

## Minor

### C11-5. DockControl's `as` was deleted because "no app passed them", and two live sites now pass `as="a"`

RULINGS-11 keeps RULINGS-6's REMOVES (`:504`), which deleted `as` and `asChild` (tip `DockControl.vue:62-63`: "no app passed them. The host is a button"). The invitation passes `as="a"` with `href` on Home and on its linked cards (`extras-1214:src/parts/SiteDock.vue:697`, `:721`), and fourier on its Home seat (`origin/master:web/src/components/layout/AppDock.vue:627`). On the tip, `as` reaches the host only because Vue's attribute fall-through overrides the template's `as="button"` on `Primitive` (`:148-149`; no `inheritAttrs: false`). The tip also stamps `type="button"` on the anchor (`:115`), where v11.3.0 stamped no type on a non-button host (`:123`). Nothing breaks at the move. A code-line cut under question 26 that replaces `Primitive` with a bare `<button>` would turn both sites' links into buttons with no word to either. Restoring `as` as a prop would make 80 names against "fewer than 80". *Remedy*: a cell for a seat passed `as="a"` and `href` (an anchor host with its `href` and `aria-current`, and no `type`), in both engines; a README line that a seat's host tag reaches it through its attributes; `type` stamped only on a button host; REMOVES records the two users; RU-268's code cuts keep `Primitive` while the cell stands.

### C11-6. The tracker's sweep is booked "for 11.2.0 or the dock minor, glass's to weigh", and no ruling weighs its item 2

`audit/INBOUND.md:475`; `FROM-TRACKER.md:51-55`: "With words on every seat the run scrolls below about 1100px, and the last word shown is cut at the run's edge". `grep -i tracker` finds nothing in RULINGS-9, -10 or -11. Item 1 is answered in practice, since the open seat is gone ("there's no widened current tab", `:635`), and items 3 to 5 fall with C11-1. Item 2 stands for every worded run. RU-224 gives the whole-seat window to runs of one size only, so a worded run keeps cutting its edge word, as Home Assistant's does from 1104 to 1216 px (`apx/ui-r18:frontend/src/tiles/shell_dock.ts:79-88`). *Remedy*: one ruling. Either a worded run keeps today's scroll and cut, with the reason, or the cut word takes the end fade. The tracker's letter (C11-1) carries the line.

### C11-7. RU-254's WebKit cell sets both knobs to `color-mix()`; daraksha sets them to a relative colour, the family that crashed its occasion mode

RU-254's witness (`:35`): "A WebKit cell with both knobs set to translucent `color-mix()` values keeps the page alive." daraksha's occasion dress sets both to `oklch(from var(--gilt-body) l c h / 0.618)` (`origin/master:occasion/dress.css:122-123`). Its WebKit page process died on glass's mix of these two tokens (`BM/messages/daraksha.md:11`). The crash class O-436 (1) names involves relative-colour arms. Every site that sets one knob sets both (atlas `elevation.css:162-163`, `Dock.css:155-156`; daraksha `HeadDock.vue:182-183`, `PhraseTray.vue:381-382`; the invitation `styles.css:2545-2546`), so RU-254's single-knob change reaches no site, and the both-knob cell is the one that matters to consumers. *Remedy*: the WebKit cell also takes daraksha's relative-colour value on both knobs.

### C11-8. Three drafts read sites at refs they have left

- **daraksha** pins 11.1.4 since `247476c` (2026-12-03), and 11.1.1 since `b96bfaa` (11-28). The draft says "From 11.0.2" (`:708`), "11.1.0's size is what kept daraksha on 11.0.2" and "stay on 11.0.2 for now" (`:718`). Its "where 11.0.2's is half" glyph line (`:713`) also needs re-reading against 11.1.4.
- **Home Assistant** pins 11.3.0 since `f4dbff32e` (2026-12-09), and its `@source` list was redone for 11.3.0's chunks. RU-300 (`:297`) still reads 11.2.2 at `97d8cf68b`.
- **Home Assistant's phone paragraph** (`:633`) describes a phone row that scrolls beside four capsule buttons. Under 600 px the house's capsule holds the faces' one stacked seat, "so the five page seats stand whole on every phone" (`shell_dock.ts:16-17`, `:100-111`). Four capsule seats occur only from 600 px, where the glyph run fits (`:89-98`). The paragraph is moot for the house. Its only scrolling run is the worded one (C11-6), which keeps today's scroll.

*Remedy*: the three lines rewritten at the sites' current refs.

### C11-9. daraksha gets two letters for this release with different routes for its theme seat

RU-301 ties BM-1 and BM-2 to the dock-redesign minor's tag, so BM's letter and this draft reach daraksha for the same release. BM's (`BM/messages/daraksha.md:60`, question 6, written 11-27) offers its split until 12.0.0 or "move ThemeControl into the corner dock with the dock redesign". This draft (`:709`, after C10-12) offers `#capsule` in place of its button, the neck and `follow()`. *Remedy*: BM's question 6 is restated with `#capsule` as the route available now, or the BL draft answers that question by number, so daraksha reads one offer.

---

## Dropped on the second judgment

- **RU-279's predicate counts a current seat hidden by a site's CSS.** Every site with `aria-current` in a run hides its variants in script or in a `DockLayer`. Home Assistant filters the phone's Presence tab in JS (`shell_dock.ts:219`). slides windows its dots in JS (`DeckPager.vue:74-85`). value.js and daraksha put theirs in `DockLayer`s, which are `inert` when inactive (`DockLayer.vue:85-86`). The invitation hides none. No site was found that hides a current seat by CSS.
- **RU-278's second plate catches sites' `.dock-plate` selectors.** value.js reads the plate's `background-color` (`useContrastSafeColor.ts:216-224`), which a second plate of the same material shares, and caches its element once after mount (`Dock.vue:166-171`). daraksha's veil rules and speedtest's veil apply to every plate alike. Nothing reads differently.
- **`data-fading`'s stand-down rules go.** No site's source selects `data-fading`; the only hits are glass's own built chunks in Home Assistant's `www/glass`. Unused, so allowed.
- **RU-268 (c) deletes a line that only a consumer's path runs.** "Nothing published goes" (`:92`), so only the redesign's own lines are at stake, and they have no consumer.
- **RU-281 (i) moves a host that places by the dock's box.** Home Assistant now centres by glass's own auto margins (`dock_fit.ts:1-8`), and its phone run fits. The invitation keeps its reel with `run="plain"`. No live site has a whole-seat run today.

## Removals and changed defaults, by site

| ruling | what changes | sites using it (newest ref) | at the move |
|---|---|---|---|
| RU-254 | a static dock with only `--dock-plate-expanded-border` draws its folded end in `--glass-border-dock` | none sets one knob alone (atlas, daraksha, the invitation set both) | nothing; the changelog line; C11-7 for the both-knob cell |
| RU-278 | `data-fading`'s stand-down rules out | none | nothing |
| RU-279 | the open seat read from `DockLayer`'s `inert`, no box | Home Assistant, the invitation, value.js, daraksha, slides (all hide in JS or a layer) | nothing |
| RU-280 | the parent observation out (unpublished, S1) | none | nothing |
| RU-281 (i) / (ii) | the shed glass moves to the plate; fallback keeps the leftover inside | no live whole-seat run | nothing today; the invitation draft's "no blank glass" is false under (ii) |
| RU-290 | README: `--dock-expand-t` for paint only | atlas (four writers, C11-2); gregg's reduce branch sizes the root (C11-3); daraksha's scale on `#dock-page > *` and its own theme dock's place (allowed) | atlas and gregg, as C11-2 and C11-3 |
| RU-294 | unchanged writes of `--dock-expand-t` skipped | daraksha reads it each frame (`SiteDock.vue:98`) | nothing; the value read is the same |
| RU-298 | `useDockSearch` and `#search` stay deleted | the wedding tracker | its search (C11-1) |
| RU-298 | ControlsDock's warning on `process.env.NODE_ENV` | no site ships ControlsDock yet | nothing |
| RU-302 | no ruling ids in comments | none | nothing |
| REMOVES (RULINGS-6, kept) | DockControl `as`, `asChild` | the invitation, fourier pass `as="a"` | nothing, by attribute fall-through (C11-5) |

## Additions checked for a retired workaround

| ruling | site workaround it retires | named? |
|---|---|---|
| RU-276 (edges on the reduced clock outside a posture travel) | none (choice 8 A) | n/a |
| RU-278 (the plate's reduced cross-fade) | gregg's reduce branch, its fade half; 11.2.1 rows 09 and 12 | rows yes; gregg no (C11-3) |
| RU-281 (i) (the glass as long as what it shows) | the invitation's own reel | yes (`:785`) |
| RU-289 (today's scroll beside a large capsule) | none; no site has four capsule seats on a phone | n/a |
| RU-290 (one writer of the rail's box) | atlas's inset and width rides; its home ride; `useRailResize` | two of four (C11-2) |
| the carrier's content glide (G-4, on the tip) | atlas's `useRailResize` (GS-03's carry) | no (C11-2) |
| RU-292 (the ring under the face's opacity) | daraksha's cut ring | yes (`:712`) |
| RU-295 (`reserve` outside a dock only) | value.js's `reserve="inline"` and `:key="kept"` | yes (`:692`) |
| RU-298 (ControlsDock's warning) | fourier's StageDock count | yes (`:611`) |

## INBOUND O-354 to O-435

Each dock ask I traced in that range reaches a ruling, a "Not in" line or a draft line. O-357's one-seat dock, O-415 and study G4 and G14 are covered at `RULINGS-8.md:214-221`, `:416-418` and RU-95. O-364 (3) and OW-39 are covered by C10-5 and RU-230. O-384's split is covered at `RULINGS-8.md:341`. O-430 is covered by RU-161 and RU-187. atlas's G9 is question 12. The one silent drop is just past the range: the tracker's sweep at `INBOUND.md:473-475`, whose item 2 no ruling weighs (C11-6) and whose search items fall with a deletion nobody told it of (C11-1). `PLACED.md:16` had flagged that deletion's version.
