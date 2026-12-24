# The selectable tile: landing record, round 3

- Seat: build, `claude-opus-5-6` (from its own system identity). Round 1 ran 15:16 to 16:38 on 2026-12-23, round 2 17:30 to 19:08, round 3 from 19:45.
- Base: the tag `v11.4.0` (`380ec2b57`), `docs/` left out; `v11.4.1` isn't tagged. One tree, `trees/t`, its own git root, `node_modules` a link to 11.4.0's.
- `cure.patch` applies to `v11.4.0` with `git apply --check`, and the five patches in `rows/` applied in order give the same tree (`tools/rows.sh`, 19:55).
- Nothing under `src/components/dock/` is edited, and no public name is removed, renamed or given a new meaning.

## What the critique of round 2 found, and the cure

| finding | cause | cure | what holds it |
| --- | --- | --- | --- |
| value.js's letter broke two of the site's tests and named neither | the letter was checked on a page with the site's component, and the site's own specs were never run | the letter gives the replacement lines for `gradient.spec.ts:450-451` and for `ss8-b22-gradient-specimen.spec.ts:69-71`, and its `.specimen-tile` keeps `box-shadow: none`, so the flat-tile test at 111 to 130 stays as written | `tools/site.sh`: `val-431` itself on this lane's build, its three gradient specs before and after the letter, 21 of 22 each time |
| a `line` label went blank on a fragment with an empty child, and a fragment's raw text got no span | `hold()` expected finished nodes, and a fragment's children are whatever its author passed until Vue mounts them | `lineLabel.ts` takes every child Vue takes: strings, numbers, null, booleans, arrays and fragments, at any depth. A run of neighbouring text gets one span, so `[3, " guests"]` is still "3 guests" and has one ellipsis | two unit tests: fourteen kinds of child, each read against the same item with no `shape`, and one label that comes, goes and changes in place; the probe's `line draws a render function's fragment` |
| the reorder cure missed a list inside a component | the re-sort ran when the group itself updated, and a wrapper redraws without it | the group reads its order off the page when a key arrives, and the update hook is gone | the reorder unit test, in the group, in a component and in a TransitionGroup, one choice and several, with Home, End and the tab stop; the probe's `keys after a reorder in a wrapper` and `in a TransitionGroup` |

Running the site also found a fault the critique hadn't. The letter bound `selectedId ?? undefined`, which value.js's type check refuses under `exactOptionalPropertyTypes`. It now binds `selectedId ?? ''`, and the site's demo and e2e types are clean.

The one spec that fails, `gradient selector aurora`, reads a file under the site's `docs/`, which the copy leaves out. It fails with and without the letter.

One limit of the reorder cure: the order is read when a key arrives. In a group with nothing chosen, Tab still enters at the item that was first before the move, as in 11.4.0. The first arrow then walks the new order.

Of the points that didn't block, the slides letter now says how a disabled bank looks as tiles, and SITES names the invitation as the one site that marks a group invalid.

**For the orchestrator, not this lane's:** one of value.js's unit tests, `demo/test/gradient/rail-drag-frame.test.ts`, fails on this build. The Slider of 11.4.0 calls `matches(":popover-open")`, and the selector engine in value.js's jsdom throws on it. The line is in the tag, so the site will meet it on 11.4.0. I didn't run that test on the bare tag.

## What the critique of round 1 found, cured in round 2

| finding | cause | cure | what holds it |
| --- | --- | --- | --- |
| a `line` label kept its old words | `LineLabel` was rendered with no props and no children, so Vue had nothing to compare and skipped it | the item's own render now hands it the slot (`<LineLabel><slot /></LineLabel>`), so Vue draws it whenever the item gets new slot content. The label's code is `lineLabel.ts`, one component for all items; it used to be made again in each | the relabel unit test: text, a span, nested elements, a `v-if` template and a render-function parent, with the button kept; the probe's `line relabels` |
| bare text in a fragment got no span | only top-level text was looked at | text takes its span at any depth of fragment; round 3 finished this for raw children | the fragment unit test (a forwarded slot, a `v-if`, a `v-for`); the probe's `line holds a template's text` |
| muted words at 4.38:1 on a chosen tile under the pointer | the tile stepped its background colour while the register's hover wash still painted over it | the chosen fill is now the register's one fill, `--control-surface-fill`: 8%, and 11% hovered. It reads 4.91:1 | `words hover, selected` on a Card, on the page, in a Popover and with two tints; `fill hover, selected` |
| the grey 20% under a toned tile on material-minor | that lane paints every chosen item through `--control-surface-fill`, which the tile didn't set | the same change: the tile sets that fill, on either base | `fill selected` and its toned, tinted and reduced-transparency cells compare painted pixels with the tone laid over the plate; the stack below |
| the perimeter jumped when a group turned invalid | a border width can't fade in one pixel, and the red edge was a border colour with no transition | the second pixel is an inset shadow whose colour fades in; the red goes through the registered rim, for every ToggleGroup item, so the edge fades to it | `G-2` and `G-5` for `invalid`, `valid` and two hovers, in both motion modes |
| value.js's letter broke the strip | the markup dropped what the site's own scroll and layout read | rewritten, with each script, style and test line, and the arrow keys' new effect | `tools/letter.mjs`: the site's own component, rewritten as the letter says, beside today's (6 of 6) |

The points that didn't block are done too: the tile's two layers run their reduced-motion list (`a11y-overrides.css`); a key passes over a tile with no box, Home, End, Left and Right included; the ring is read on four sides; forced colours are read off the painted perimeter; keyframes.js's letter says which way the muted words move. One is left as it is and written in the README: in a `line` item every element but an `svg` is held to one line, so an element in the `#indicator` slot is too. The README also says that text a site's component renders with no element round it isn't held.

A tile with no `--selection-tone` takes `--toggle-tint`, the name material-minor adds for a chosen toggle. Without that, a tint set on a group of tiles would do nothing. **For the landing seat:** the minor then has two names for nearly one thing. `--selection-tone` is the one 12.0.0's carrier reads. If material-minor doesn't land in this minor, drop `--toggle-tint` from this lane's CHANGELOG, README and one line of `control-surfaces.css`.

## What each row did

| row | patch | what changed |
| --- | --- | --- |
| `--focus-ring-reach` | `rows/1` | The token: ring width plus offset, 4px. It reads `--focus-ring-offset` with a 2px fallback, since upkeep-minor declares that one. A group with a `shape` pads itself by it. |
| W-J.1's keys (floor item 3) | `rows/2` | An arrow model where every arrow moves, used by tiles only; the group reads its items' order off the page at each key; the group answers keys only from its own items. The last two are cures for every ToggleGroup. |
| Z-9, W-J.1's tile; O-58, O-142; O-94 R-2 and O-94a | `rows/3` | `<ToggleGroup shape="cell">`, the declared cell the design loop converged on, and `shape="line"`. Type `ToggleGroupShape`. |
| Docs | `rows/4` | A ToggleGroup README, `DESIGN.md`'s field-corner line, three rows on the demo's toggle page: tiles, tiles with a Slider, one line. |
| O-94 R-1's four props | `rows/5` | A test only. `initial`, `playback`, `label` and `surface` already work. |

## What 11.4.0 had already met

- **O-58's stadium, O-94 R-2's pill corner.** `9fb5a16d3` put every item on `--radius-control`, 6px, and an item past its rung on `--radius-bar`, also 6px. The witness's `corner` check passes on the base in all 8 Chromium cells. What the base lacks is the bound: with `--radius-control: var(--radius-stadium)` its two-row item draws 12px and not the field's 16.
- **The weight step** on selection: `cc13da049`.
- **EasingPicker's four props**: since `1bc09dde9` (8.0.0).

## Rulings this seat made, for the critic and the orchestrator

1. **The one-line hold is asked for (`shape="line"`), not a new default.** The plan's row reads "a one-line label held to one line". Since `45843612b` an item wider than its row wraps, by the order that no glass part outgrows its box. Holding every item would cut words with nothing to show they are missing but the dots, and keyframes.js says of its tile names that they are never truncated. If the hold should be the default, it is one selector in `styles.css`, plus the span the item wraps round bare text.
2. **The value is `line`, not the design loop's `pill`.** 12.0.0 removes `shape="pill"` from the Chip and the dock because 11.4.0's corners made the word wrong. `cell` is kept as converged. `shape` has no default, so an unset group is today's.
3. **No commit bounce.** The loop's build popped a tile on selection, past its size and back. BM's gate G-1 and the restraint rule, both later, allow no overshoot on a control. The perimeter and the fill fade in instead. W-J.1's gate T-6 asks for the bounce, so it is not met, by this ruling.
4. **One declaration in place of the loop's inherited fact.** The loop carried the tile through `--selection-tile`, style queries, a scope that pinned it and a refusal written with `!important`. Here the group hands its shape to its items through the context they already share. `plated` tiles and `--selection-paint: bare` are not built: every glass rule here is layered, so a site's own rule already wins, and keyframes.js's does today. O-94 R-2 is answered by the tile and `--selection-tone`.
5. **A disabled tile keeps its words and edge at full contrast**, with a dashed edge, because the gate asks 4.5:1 and 3:1 of that state too. Every other disabled control in glass is at half opacity, so this one differs.
6. **The chosen state is read from `aria-checked` and `aria-pressed`.** A Tooltip or Popover trigger around an item overwrites its `data-state`; on the base such an item loses its chosen paint. Today's items still have that defect (outside a tile), and it belongs to tile-1200's selected carrier.
7. **O-94 R-1's real ask, hiding the picker's preset list, is defaults-minor's** (plan 3.4). It isn't built here, so that it isn't built twice. Its patch of 16:54 carries it, as `presets`, on by default.
8. **O-151's list row for fourier is not a tile.** A tile is a button and holds no controls, and an admin row holds several. fourier's row stays its own; its one-line actions are on the control corner since 11.4.0.
9. **value.js's palette cards are not tiles**, for the same reason: each opens and carries its own controls. Its easing specimens and the mixer's list could be, and the letter says how.

## Left for 12.0.0

The Card's `selected`, the Chip's `shape="cell"`, SegmentedTabs' toggle semantics, the chosen carrier on today's items, and the Card's role and tab index are untouched. No site passes a Card `selected` or a Chip `shape="cell"` (every ref below, tags split over lines included). W-J.1's refusals (an item's `role` or `tabindex` set by a site; a throw on an unknown `shape`) change what works today, so they go with tile-1200.

## The witness

One command per engine, eight cells each: light and dark, 1440 and 390, fine and coarse. Contrast is read off painted pixels at 2x. The reduced-transparency cells are Chromium's alone.

```
tools/build.sh v0 base; tools/build.sh lane cure; tools/stack.sh; tools/build.sh stack stack
~/.claude/guard/guarded --timeout 20 -- node tools/probe.mjs --label cure --engine chromium
~/.claude/guard/guarded --exclusive webkit --timeout 25 -- tools/webkit.sh   # the three builds in turn
~/.claude/guard/guarded --timeout 5 -- node tools/parity.mjs
H=letter tools/build.sh lane letter; ~/.claude/guard/guarded --timeout 10 -- node tools/letter.mjs
tools/site.sh setup; tools/site.sh today; tools/site.sh letter   # each through guarded
~/.claude/guard/guarded --timeout 60 -- tools/unit.sh lane cure
```

The merged tree re-runs `probe.mjs` for `src/components/toggle-group/`, `useTabRovingFocus.ts` and `control-surfaces.css`: every cell, `--label` naming the build.

| build | Chromium | Playwright WebKit |
| --- | --- | --- |
| v11.4.0 | 256 of 674 (19:52) | 236 of 636 (21:15) |
| the cure | 674 of 674 (19:51) | 636 of 636 (21:12) |
| the cure on the lanes ahead | 674 of 674 (21:17) | 636 of 636 (21:14) |

The WebKit runs waited for the lock from 19:53 to 21:11. The forced-colours check is asked of Chromium alone, since WebKit answers that media query under Playwright and forces no colour, so WebKit counts 636.

Checks that already pass on the base in every Chromium cell: `G-2 back reduce`, `G-2 hover gentle no-preference`, `G-2 hover gentle reduce`, `G-2 hover snappy no-preference`, `G-2 hover snappy reduce`, `G-2 invalid reduce`, `G-2 off reduce`, `G-2 pick no-preference`, `G-2 pick reduce`, `G-2 valid reduce`, `G-3 pick no-preference`, `G-3 pick reduce`, `G-5 hover gentle no-preference`, `G-5 hover gentle reduce`, `G-5 hover snappy no-preference`, `G-5 hover snappy reduce`, `G-5 invalid reduce`, `G-5 pick no-preference`, `G-5 pick reduce`, `G-5 valid reduce`, `Space chooses the first`, `a row's tiles share its height`, `corner`, `edge hover, selected`, `edge hover, selected in a popover`, `edge hover, selected on the page`, `edge hover, selected, reduced transparency`, `edge hover, selected, tinted`, `edge hover, selected, tone 0`, `edge selected`, `edge selected in a popover`, `edge selected on the page`, `edge selected, invalid`, `edge selected, reduced transparency`, `edge selected, tinted`, `edge selected, tone 0`, `edge selected, tone 1`, `line relabels`, `no page error`, `still on a pick`, `unset still wraps`, `words hover, selected in a popover`, `words hover, selected, reduced transparency`, `words rest, reduced transparency`, `words selected in a popover`, `words selected, reduced transparency`. Every other check is red there in at least one cell; red in particular are the label in a template, the fill, the held line, the corner's bound, the keys, the ring, and the invalid flip with Reduce Motion off.

Lowest contrast over the cells:

| state | words on the cure, Chromium and WebKit (4.5 owed) | words on the stack | edge on the cure (3 owed) | edge on the stack |
| --- | --- | --- | --- | --- |
| rest | 6.08, 6.08 | 8.35, 8.35 | 3.45, 3.45 | 3.84, 3.84 |
| selected | 5.22, 5.23 | 7.1, 7.11 | 11.94, 11.99 | 13, 13.15 |
| rest on the page | 7.96, 7.96 | 7.39, 7.39 | 3.76, 3.76 | 3.76, 3.76 |
| selected on the page | 6.81, 6.76 | 6.81, 6.76 | 12.53, 12.53 | 12.53, 12.53 |
| selected, tone 0 | 5.82, 5.86 | 7.82, 7.82 | 6.27, 6.29 | 7.91, 8 |
| selected, tone 1 | 6.08, 6.08 | 8.27, 8.27 | 5.64, 5.66 | 7.77, 7.77 |
| selected, tinted | 5.5, 5.54 | 7.44, 7.44 | 5.84, 5.87 | 6.72, 6.76 |
| selected, invalid | 5.22, 5.27 | 7.1, 7.06 | 11.94, 11.99 | 13, 13.15 |
| disabled | 6.08, 6.08 | 8.35, 8.35 | 3.49, 3.45 | 3.88, 3.84 |
| disabled selected | 5.23, 5.27 | 7.11, 7.06 | 3.86, 3.83 | 4.3, 4.24 |
| inside a hint | 10.31, 10.39 | 10.58, 10.56 | 11.94, 11.99 | 13, 13.15 |
| hover | 5.56, 5.56 | 7.56, 7.56 | 3.71, 3.71 | 4.07, 4.11 |
| hover, selected | 4.91, 4.91 | 6.7, 6.7 | 11.94, 11.99 | 13, 13.15 |
| hover, selected on the page | 6.37, 6.42 | 6.37, 6.42 | 12.53, 12.53 | 12.53, 12.53 |
| hover, selected, tone 0 | 5.73, 5.73 | 7.69, 7.69 | 6.27, 6.29 | 7.91, 8 |
| hover, selected, tinted | 5.35, 5.34 | 7.23, 7.21 | 5.84, 5.87 | 6.72, 6.76 |
| press | 5.56, 5.56 | 7.56, 7.56 | 3.71, 3.7 | 4.07, 4.11 |
| rest in a popover | 5.67, 5.67 | 8.3, 8.31 | 3.41, 3.41 | 3.81, 3.81 |
| selected in a popover | 9.51, 9.58 | 12.32, 12.46 | 8.8, 8.46 | 13.97, 13.86 |
| hover, selected in a popover | 8.91, 9.05 | 11.38, 11.41 | 9.23, 9.46 | 14.11, 14.15 |
| rest, reduced transparency | 7.96, - | 7.39, - | 3.76, - | 3.76, - |
| selected, reduced transparency | 6.81, - | 6.81, - | 12.53, - | 12.53, - |
| hover, selected, reduced transparency | 6.37, - | 6.37, - | 12.53, - | 12.53, - |

W-J.1 section 5, as it applies to the tile:

| gate | here |
| --- | --- |
| G1, G9 corner | `corner`, `corner, round controls set` |
| G2 a one-line item holds | `line held`; and a group with no shape is the same pixels as the base, at rest, hovered, focused and invalid, in 16 of 16 Chromium shots |
| G3 chosen separates | `selected …`, on five grounds and two tones, an invalid group included |
| G4 ring whole | `ring whole`, the group clipped at its own box |
| G5 keys | `keys …`, `Space chooses the first`, `keys, a family folded away`, `a Slider beside a tile keeps its arrows` |
| G6 commit | not met by ruling 3; `G-2`, `G-3` and `G-5` stand in its place |
| G8 both engines | the two runs above; Safari itself unmeasured |
| G10 contrast moves nothing | `still under more contrast` |
| G11 to G13, G16 | tile-1200's removals, and the loop's own harness, which wasn't run: it reads the loop's markup |
| G14 role rows | `radius-role-canon.test.ts` passes unchanged; the tile's corner is read in paint |

## Units, types and bytes

- Units: 3,486 pass and 30 fail on the cure; 3,461 pass and the same 30 fail on the base, by name. The 30 read files under `docs/`, a built demo, or (one, `dissolve.test.ts`) a wave file the archive leaves out. On the stack below, the files the tile touches pass but for two of the 30.
- Types: `vue-tsc` is clean on the source and on the tests, after a library build.
- Packed: 3,436,144 bytes unpacked against 3,427,117, so +9,027. Two more files, 959. The ratchet needs a rebind at the cut.

## The lanes ahead in the merge order

`tools/stack.sh` puts every lane's latest patch on `v11.4.0` in merge order, then this one:

| lane | its patch, as stacked at 21:15 | sha1 |
| --- | --- | --- |
| upkeep-minor | none yet | |
| material-minor | 12-23 20:36 | 7082d88223 |
| a11y-minor | 12-23 20:54 | 6fe026e92f |
| defaults-minor | 12-23 18:57 | fc6e5acd40 |
| parts-minor | none yet | |

This lane's patch goes on with `--3way` and no conflict; plain `git apply --check` refuses one hunk of `ToggleGroup.vue`, where defaults-minor adds two lines beside it. a11y-minor and defaults-minor conflict with each other in six files (`ConfiguratorLayer.vue`, `NumberField.vue`, its `context.ts`, `RadioGroup.vue`, `SelectLabel.vue`, `SelectTrigger.vue`). That is theirs to settle; `tools/stack-merge.py` keeps both sides so the witness can build. The probe passes on this stack in Chromium, the chosen fill included, and types are clean there. The WebKit run of 21:14 read the stack made at 19:53, before material-minor's patch of 20:36 and a11y-minor's of 20:54; I didn't queue it again, so the landing's own WebKit run covers those two. The other lanes are still writing, so their times above are the ones to check at the landing.

## File times

| file | written |
| --- | --- |
| `cure.patch` | 12-23 19:55 |
| `rows/1-focus-ring-reach.patch` | 12-23 19:55 |
| `rows/2-keys.patch` | 12-23 19:55 |
| `rows/3-the-tile-and-the-held-line.patch` | 12-23 19:55 |
| `rows/4-docs.patch` | 12-23 19:55 |
| `rows/5-easing-props.patch` | 12-23 19:55 |
| `CHANGELOG-MINOR.md` | 12-23 20:03 |
| `SITES.md` | 12-23 20:03 |
| `readings/cure-chromium.json` | 12-23 19:51 |
| `readings/cure-webkit.json` | 12-23 21:12 |
| `readings/base-chromium.json` | 12-23 19:52 |
| `readings/base-webkit.json` | 12-23 21:15 |
| `readings/stack-chromium.json` | 12-23 21:17 |
| `readings/stack-webkit.json` | 12-23 21:14 |
| `readings/parity.log` | 12-23 20:04 |
| `readings/letter.log` | 12-23 20:01 |
| `readings/site-today.log` | 12-23 19:58 |
| `readings/site-letter.log` | 12-23 20:02 |
| `readings/stack.log` | 12-23 21:15 |
| `readings/unit-base.json` | 12-23 15:43 |
| `readings/unit-cure.json` | 12-23 19:58 |
| `readings/bytes-base.txt` | 12-23 15:46 |
| `readings/bytes-cure.txt` | 12-23 19:55 |

## Refs read, 15:46 on 2026-12-23 (the working branches again at 20:01: Home Assistant's `master` and the invitation had moved, the rest hadn't)

atlas `u/o95-r12-atlas` `be90b8da`; sci-report `u/school-grades-sci` `6944eca90`, `u/o95-r12-sci` `0e29a45c0`; value.js `val-431` `8d68b2a4f`, `origin/master` `b447e4304`; keyframes.js `kf662` `d1265c38`, `origin/master` `fae4b7c4`; fourier `f62g` `fdee343`, `origin/master` `8fa4188`; daraksha `origin/master` `33b37e7`; gaggle `tranche-c` `3890dbe9`, `site-r-w6` `fde26852`; Home Assistant `master` `d902bbd42`, and `b99314b1e` for its ToggleGroups, `apx/core-w1b` `2de4f020e` (newer design branches were moving and weren't read); slides `npig` `3cec2cb`; the invitation `gallery-paper-1219` `9d5047c`, `refine` `4ca0f81`, `notes-1223` `35f3715`; speedtest `glass-10.1` `4af04ba0`; parkway `npig/v3` `cc8e18a`; gregg's working tree. The wedding tracker's bundle wasn't read.

## The owner's four items

Asked with this landing. Each is built on its default, and none holds the release.

1. **A tint floor under reduced transparency.** In the design loop's build, a chosen one-line item lost its tint there and only its ink told it apart. A tile isn't affected, since its perimeter carries the choice. Default: leave it to the change that redraws one-line items in 12.0.0. Not re-measured on 11.4.0.
2. **Should the chosen mark travel from tile to tile?** Default: no. The old tile's edge fades as the new one's arrives.
3. **Safari itself.** Everything here was read in Playwright's WebKit, which is not Safari. Reading Safari needs "Allow remote automation" ticked in its Develop menu.
4. **A picture of Apple's own option cards on a device**, to hold this one beside.

Pictures for him: `captures/`, light and dark, 390 and 1440, with the same tiles in an open Popover, both engines, all from this round. `letter-strip.png` is value.js's strip today and as its letter writes it.
