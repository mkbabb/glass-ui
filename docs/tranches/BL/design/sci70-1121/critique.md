# Critique: the sci item-70 lane

## Round 1

Critic, 2026-12-07, written at 05:57 EST. Model `claude-opus-5-5`. Verdict: **holds after fixes**. No blocking items, five should-fix items, nine notes.

Every row does what its brief asks, in Chromium and in Playwright WebKit, in light and dark. The fixes are to the changelog lines and SITES, which claim more than the cure does in two places. One recipe copy should be cut for parsimony.

### How it was read

- **Base.** release/11.2.1 is now at `fb4c2e290`, not the record's `ac9de04cd`: the capsule fission and the dock lane landed in between. Between the two, the only change in the lane's files is a comment in `participation.ts`. I made my own `git archive` of `fb4c2e290` without `docs/` (trees/c). `cure.patch` applies there cleanly, and `git am` of the four rows gives the same tree. The sha256 of the patch and of each row match LANDING.
- **Browser tests, both engines.** I ran the lane's three browser tests on three snapshots: the cure, the base with the lane's tests added, and v11.2.0 (`8c931641b`) with the lane's tests added. Each engine had one run; WebKit's went through `guarded --exclusive webkit`.

  | | cure | base + tests | v11.2.0 + tests |
  |---|---|---|---|
  | Chromium | 17/17 | 12 red (8 dock, 4 slider) | 12 red, the same |
  | WebKit | 17/17 | 12 red, the same | 12 red, the same |

  The caption test is green on all three, as a pin should be. Logs: `critic/readings/btests-{chromium,webkit}.log`. This also closes LANDING's open item: the new browser tests have now run in WebKit.
- **Units.** The lane's unit tests:
  - On the base: 9 red (5 Escape, 2 `dock-static-edge`, 2 `coarse-target`).
  - On the cure: all green, with 546 passing across the 87 related files.

  The whole suite (`--maxWorkers=2`) fails 39 tests in 12 files on both the base and the cure. The two fail sets are identical (`critic/readings/unit-failset-{base,cure}.txt`), and every failure reads `docs/`, `dist/`, the built demo or a sibling repo. vue-tsc passes on the cure.
- **R70-2 look** (`critic/look.mjs`, both engines, light and dark, glass's ink and atlas's paper rule word for word).
  - Inside a static dock, 12 elements sample a backdrop on the base and none on the cure.
  - The same six elements change in every cell and in both engines: the two segmented tracks per dock (veil becomes the card), the Select trigger (veil and `blur(14px)` become the card and `none`), and the Slider's liquid fill (it loses `blur(14px) saturate(1.5)`).
  - Screenshots are in `critic/readings/look/`.
- **R70-6 thumb edges** (`critic/thumbs.mjs`, Chromium, CSS only). Vertical, inverted, RTL, sm and lg each give a 44 × 44 target inside the box at p = 0, 0.5 and 1. WebKit agrees on the lane's own thumb cells (`readings/webkit.json`).
- **R70-6 Escape edges** (`critic/tests/escape-edges.test.ts`, happy-dom, cure against base): a tooltip over a Popover, a Popover the host holds open, an inline Command, a ContextMenu, and a non-portaled Popover inside a Popover. The lane's own witness covers the main cells in both engines; its readings are on `ac9de04cd`, and the overlay files are unchanged since then.
- **R70-1 bite.** Without the width block, the mouse case goes red. Without the coarse caption floor, only the finger-behind-the-slice case goes red. So each half of the pin bites on its own (Chromium).
- **Reduce Motion.** No row adds or changes motion. Escape closes each layer through its own open state, so it gets the same exit tween as a click away, and the thumb target and the dock tokens paint no motion. I did not exercise it.
- **Stacking.** The rings-1121 `cure.patch` applies in both orders with this cure. The two lanes share `slider/styles.css`, `SelectContent.vue` and `leaving-popper.ts`; LANDING names only the first. They do not interfere: rings' focus hand-back runs on the content's own keydown, before this lane's document listener closes the layer.
- **Semver.** No new public name. `--slider-p`, `--slider-end-slop`, `--slider-end-back` and `--slider-end-on` all exist on the base. `useLayerEscape` is exported only from the internal `_shared/overlay` barrel.
- **Consumers, read-only.**
  - atlas: `u/o65-atlas`; the paper rule is at `598a6fa`, and atlas 7.0.0 has none.
  - sci-report: `u/o68-checks-sci`, which pins `@mkbabb/atlas` 7.0.0. Its static docks are ToolDocks, ToolMap, YearChart, HeroStage and UpdateFrontMatter; it has inline Commands; ToolDocks' `onKey` and PlaceSheet's check are as SITES says.
  - daraksha: static HeadDock and PhraseTray with DockControls and a Popover trigger, no wells; a CommandDialog.
  - value.js: a static Surface, not a dock.
  - fourier-analysis: a Command inside a controlled Dialog.
  - keyframes.js: only a comment.
  - hassio-config `hassos/master`: Slider under its own touch handling, DropdownMenu, shadow roots.

  None of them holds a glass layer open with a constant.
- **Writing.** SITES, LANDING and ROOT pass the register lint, and no src comment carries an id.

### Blocking

None.

### Should-fix

1. **The R70-2 changelog line is false for glass's default ink.** "A SegmentedTabs track or a Select trigger is the dock's colour" is true with a paper ink set to the card (1.004-1.009:1). With glass's own ink, the static plate is the veil over the card while the wells are the card. The wells are then 1.21:1 *lighter* than the plate, and the selected segment's fill sits 1.05:1 on its track, where the base gave 1.38:1 (my figure; LANDING gives 1.17-1.39). Reword the line to what holds in both inks, e.g. "the controls inside it rest on the card under the dock's ink, with no second veil".

   **My ruling on the look, which LANDING leaves to the critic:** it holds for 11.2.1.
   - The row does what R70-2 asks: level 0 is the card.
   - No consumer today ships a static dock in glass's own ink with wells in it, and glass's demo has no static dock.
   - The selected segment keeps its full-ink label and its lift.
   - R70-4 is booked for 11.3.0.

   The gap is sci. sci pins atlas 7.0.0, and atlas's paper rule (`598a6fa`) is only on `u/o65-atlas` (8.0.0-rc.4). If sci takes 11.2.1 before atlas ships that rule, its /svf docks show the lighter wells. SITES should say that the paper comes with atlas's rule, and what the docks look like without it.
2. **The Escape changelog line claims more than the cure does.** "So a page panel that closes on an unhandled Escape stays open" fails when a Tooltip is open over a wired layer, and a focus tooltip inside a Popover is the common keyboard case. In my cell the tooltip closes, the Popover stays, and the page hears the key unmarked, as on the base. Two ways to fix it:
   - Wire Tooltip and HoverCard. Both close through reka's DismissableLayer, so the same hook fits.
   - Or narrow the line, and add the two to ROOT's riders.
3. **SITES' ring line states that 11.2.1 ships the Slider's ring.** rings-1121 round 2 is "does not hold", and land-1121-2's LANDING lists rings as not landed. Make the line depend on that lane landing, or move it out of the 11.2.1 list.
4. **R70-2 parsimony.**
   - The static rule copies the seven `--glass-plate-*` recipes word for word, and `dock-static-edge.test.ts` gains a byte-parity walker over `src/styles/tokens` to keep the copies in step.
   - At level 0 every recipe resolves to the card. The lane's own browser test reads all seven as the card on the cure.
   - So `--glass-plate-*: var(--card)` on the static dock gives the same paint with no copy and no parity gate. `[data-surface="opaque"]` in `surface-axis.css` already works this way.
   - The copies only earn their place if a static dock's own `--glass-level` is meant to be set above 0. If that is the intent, the record should say so.
5. **LANDING's facts.**
   - The base is `fb4c2e290`.
   - rings also shares `SelectContent.vue` and `leaving-popper.ts`.
   - The Slider's liquid fill in a static dock also drops its backdrop blur. It is in the diff in both engines, within one level of paint, and consistent with "nothing inside it blurs".
   - "GlassDock's handlers see `defaultPrevented` as well" is true of ExpandableContainer's registry handler, which returns on `defaultPrevented`. It is not true of GlassDock's element-level key handler, which runs before the document listener.

### Notes

- **A Popover held open by its host** (`:open="true"`, no `update:open` handler). The cure marks every Escape (heard `[true, true]`), and the shortcut registry's Escape handler fires 0 times, against 2 on the base. This is an edge: no consumer does it. Marking only when the close takes would need the hook to know the host listens.
- **A non-portaled Popover inside a Popover.** `content.closest(LAYER)` finds the outer layer, so the inner layer closes without marking the key (heard `false`, as on the base). Looking inside the content first fixes it: `content.matches(LAYER)`, then `querySelector`, then `closest`. No consumer uses `portal=false`.
- **Shadow roots.** `covered()` reads only `document`, so a layer inside a shadow root is invisible to it. hassio-config mounts glass in shadow roots but does not nest layers.
- **ContextMenu.** It closes and marks the key on the cure (heard `true`; `false` on the base), which answers ROOT's unread question. An inline Command also closes and now marks.
- **Equal distances.** `nearestThumb` keeps the first thumb on a tie, so with both ends on one value a tap takes the start end, and reka's closest-value rule then decides the slide. A mouse on a coarse-primary device is unchanged, as ROOT says: `onPress` holds only touch and pen.
- **Bundle size.** `escape.ts` and `nearestThumb` add bytes. The landing measures `.bundle-ratchet` and the boot-graph ceiling (495 KiB at `fb4c2e290`) after the rows go in.
- **The grasp carrier.** It still filters (`saturate`, `brightness`) inside a static dock. That was already so on the base, and it does not sample a backdrop.
- **The new comment.** The `adaptive-legibility.css` comment uses "root" for both the page root and the recipe's root declaration. One word for each would read better.
- **The build seat's tree.** `trees/t` (34M) has been read and can go. I did not delete it.

### Disk

- Deleted `trees/c` (75M: my archive of the base, the cure and the two test snapshots, and the witness builds) at 05:57:03, after every reading was taken. Logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The shared `node_modules` was a symlink and is untouched.
- Kept in the record: `critic/` (scripts, the escape-edge test, readings and 16 PNGs).
