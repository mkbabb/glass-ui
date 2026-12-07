# The 11.2.1 menus lane, round 3: landing

Base: release/11.2.0 at 24cb192d1 (11.2.0-rc.5), unchanged at 05:18 EST on 2026-12-06 and the same on origin; v11.2.0 is not tagged. When it tags, the lane rebases onto it.

`cure.patch` is every ready row in the order below, from the base, and applies over the base. Each row patch is `git format-patch` of its commit. "Alone" means it applies over the base by itself; "stacked" names the rows it needs first. Causes, cures and readings are in ROOT.md (round 3 first, then round 2's record); the patch list with each apply check is `readings/r3/cut.tsv`. The patches' subjects lead with the row's id; the landing seat rewords each to the release branch's `fix(scope): …` form.

- `cure.patch`: sha256 2305cac232098d0f65d26aa205d101b19a45e51e5e1780e50d54e3c843de22c8.

## Ready (in review for round 3's critic)

| Row | State | Stack | Patch | sha256 |
|---|---|---|---|---|
| 104 | ready | alone | `rows/104-a-seeded-curve-that-is-a-catalogue-curve-keeps-i.patch` | 2e41a90fae8d035f6a1500191b7e799114760a28989a22a095791e2cf66c5dcf |
| 118 | ready, its comment trued this round | alone | `rows/118-a-focus-handed-back-to-the-tooltip-s-trigger-aft.patch` | 9d6d1397770d200ff444020812b3371ee3cf915e571f99da866e830702bb67f4 |
| 119 | ready | alone | `rows/119-commanddialog-hands-its-attributes-to-the-palett.patch` | 187064f4f3ff2d710a4e4708329e6943b75aef79cfac4a0361f8cd9cc89d9fde |
| 175 | ready | alone | `rows/175-the-command-list-contains-its-scroll.patch` | a5199c2b98aa27fb9b7bb57af472ac161d2af7bfa8aa023820d84381dfe991ab |
| 186 | ready, the arrow's 4 px restored and the button's own `data-align` dropped | alone | `rows/186-the-datatable-sort-button-follows-its-header-cel.patch` | 96ef844c22de8222a0244bff3aa0a63e20b6c298e49d05ae6f7a9714e5cf91fe |
| 102 (G7) | ready | alone | `rows/102-a-menu-row-marked-as-the-current-page-rests-on-h.patch` | 85b4a8c7f7c4967b76b80c0b221246e8aa69c2d1a2e74d69fedf6e644fc186f8 |
| 206 | ready | alone | `rows/206-the-current-page-s-menu-row-closes-the-menu-and.patch` | 862ef1fe95acb2b4a4c4e506ce34c46decaf067f86190b7f92df92ea516e451f |
| 110 | ready | alone | `rows/110-the-highlighted-row-shows-under-forced-colours-t.patch` | 711f448b5db2da151457679236ca4f8fedc88686fa156e909f7cd6105a2b1187 |
| 247 (O-154, O-106) | ready | alone | `rows/247-a-tooltip-stands-above-a-popover-a-dialog-and-a.patch` | a7fbbf5b20a26501c80ca9f097dcf78062c86ce85049857dc9e5483ce32fef3b |
| 105 (O-393, item 129) | ready | alone | `rows/105-a-menu-s-icons-share-one-column-a-group-with-an.patch` | 77d57b20f5eaf84f52d92370ca2cda81536bd2d94557487a39e2a75a0962c18f |
| 103 (G8) | ready | alone | `rows/103-a-command-list-that-mounts-open-brings-its-check.patch` | 72deb5cbfbb649561239f690de7fd1803b67c0f0072da2de30a46ffd0e7c9123 |
| 192, with 109 | ready, cured for round 2's B1: the seat holds its place while open | alone | `rows/192-a-select-s-phone-sheet-opens-clear-of-its-trigge.patch` | 9b29a15471a68e388cc365db27e4858ced4ea8ee622fa7af6492572cd5367480 |
| 108 (the name only) | ready, re-cut over 192 | stacked on 192 (`SelectContent.vue`, `overlay-plate.css`) | `rows/108-a-select-s-phone-sheet-names-the-field-it-sets.patch` | b60b734f2f95992a3ed560aabaed079b62af61e6e5f14ef0811e7e8f6f683866 |
| 113 | ready, cured for round 2's S1: a plate hidden at rest blooms at once | alone | `rows/113-a-liquid-reveal-runs-on-its-row-s-settle-clock-a.patch` | d78413428e0863d42112d1eb8ea9966f35d8141a4ff8bca223c64f1cee7e62e1 |
| 190, with LF-13 and the menu ink | ready | alone | `rows/190-a-menu-a-select-s-list-and-a-popover-s-panel-tak.patch` | 1d299ada98321fa31c2d2ad6ae180e726132f8149c09723f406f0ddec311042c |
| 114 (O-284) | ready, the release matched to its pointer | alone | `rows/114-a-press-holds-while-its-pointer-stays-on-the-con.patch` | 8e238e34965b4db7161aa03c934b722b0efd26eff01f12211d402ec3271fc2a0 |
| 106 (O-425) | ready, new this round | stacked on 192 and 108 (`SelectContent.vue`) | `rows/106-a-select-s-phone-sheet-opens-without-the-hover-s.patch` | 400bf793f07b9334be0df71ac3e07e23a31e572023b818b525acdead9f491deb |

The rows touch some of the same files, in separate hunks:

- `menu.css`: 102 and 110.
- `overlay-plate.css`: 105, 192 and 108.
- `SelectContent.vue`: 192, 108 and 106.

## Stack over the other 11.2.1 lanes

- The phone cure (cec95c8e5) and repin-leave (c55b2add5) are already ancestors of the base, so `SelectContent.vue`, `DropdownMenu.vue` and `DropdownMenuContent.vue` land over them by construction. This lane changes neither `DropdownMenu.vue` nor `DropdownMenuContent.vue`; 206 is in `DropdownMenuItem.vue`, and 118's change is in `Tooltip.vue`, not `TooltipContent.vue`.
- The reduced-motion lane (`reduced-1121`, in flight) changes `menu.css` in a hunk at line 9, which 102 and 110 also change, further down. Its `cure.patch` (05:17) applies over this lane's cure with `git apply --check`.
- No other lane in flight touches this lane's files. The older lanes whose patches name them (atlas-rows-1112, overflow, repin-ink, repin-leave, specular, atlas-minor) are on the base.
- 114 changes `useLiquidPress.ts`, which every Button uses, and 106 changes `cn`, which every component uses; a lane that changes either lands over them or with them.

## Met on the base (closed with a witness, no patch)

- 101 (e25bcad7d), 112, 116, 184, 253, and 247's O-104 (the overlay plate's sizing law), as round 1 read them.
- 120 (B3): the insertion trace runs within 0.2 ms with and without the subject-less grasp rules (3.7 against 3.8 ms; round 1's critic 3.0 against 2.8). The subject rule is routed (below).
- 111 (O-336 c) needs no cure: the click opens under a paused clock. 115 (MB-10) shows no plate growth on a pick (round 3: 390 × 392 before and after at 390, 1408 × 362 at 1440); a note goes to atlas.

## Read, not this lane's

- repin-leave's same-frame re-lay (`SCROLL_N=2`): round 2 read 0 of 32 green on the base and the cure in both engines (`readings/r2-relay/`). This lane changes nothing there; the cure is the repin-leave lane's (`leaving-popper.ts`).

## Routed

| Item | To | Reason | Patch (over `cure.patch`) | sha256 |
|---|---|---|---|---|
| 120's subject rule | B16 (minor) | a new public class (`.glass-grasp-host`) that a site mounting the grasp has to add | `rows/120-every-has-rule-names-a-subject-the-grasp-registe.patch` | 731b41b785793333f81c558dcb54999dcec1765cc3f093fab4b12b556195e949 |
| G-RC1-4 | B16 (minor) | a new event on CommandDialog (`leave-finished`) and its declared emit | `rows/G-RC1-4-commanddialog-re-emits-and-declares-leave-finish.patch` | deb15c9d4c6b1611f26e01e224259189b0f41eb1448a7b19a8db8961ddc5906d |
| G-RC1-5 | B16 (minor) | two new exports on the package root (`LeaveFinishedDetail`, `LeaveKind`) | `rows/G-RC1-5-the-package-root-exports-leavefinisheddetail-and.patch` | 61c2b58b1a1b1cd402ca0b47a8dd89321bfecc5354fa84a67d0d6fbe69dcd107 |
| 64/b (the hover note's links by keyboard) | B16 (minor) | a new Tab path on every page that shows a hover note changes every site's keyboard order; by the patch rule that is a minor's, as row 63 moved PagerDots' visible name to 11.2.0. Round 2's read (reka's hover card takes its content out of the Tab order and closes on the trigger's blur) is its brief. | none | |
| O-425's two named means: keep the rows mounted between opens; place the sheet without floating-ui | reka-ui (an upstream ask; no glass lane) | both need reka: its SelectContent moves the rows between a closed fragment and the open list on every open, and its PopperContent always positions through floating-ui. 106's witness holds without them. | none | |
| G-CH-1, G-CH-2, the tracker's sweep item 5 | B16 (minor) | a score floor and a new ranking change every Command's default results, and exporting `fuzzyMatch` adds a public name | none | |
| G-D1 | F-4 (bm6-presentations, 11.4.0) | the atlas placement's own home: a list's rows hold their places through open and close | none | |
| O-336's `#count` slot and a text ink token | B16 (minor) | a new slot and a new token | none | |
| PagerDots' restyle (a short pill, ends that shrink) | B16 (minor), with the slot | it adds no public name, but it changes the dots on every site that shows them, which the patch rule gives to a minor, and the look wants the design pass before it is built | none | |

## For the dialog's owner

- A `dismiss="locked"` confirm opened by a double click in WebKit still takes the double click's second press as a refused outside press and shakes (round 2's critic). 247's O-106 part covers `deliberate` only, as its ask scopes it.

## The orchestrator's ruling at the close (2026-12-06 06:00)

The lane closed after three rounds. Round 3's critic held every ready row except 190.
- **Row 190 leaves 11.2.1.** The firm plate on every menu, Popover and Select list raises the plate from about 0.2 to 0.8 alpha. That changes the look of every floating surface. It also breaks value.js's own ink, which solves against the level-1 plate: names fall to about 1.4:1. It goes to 11.3.0 for the owner's look, with a note to value.js before it lands, and its patch stays in `rows/` as built.
- **The other ready rows land in 11.2.1** as this table stacks them, less 190. The patch that lands them is re-cut without 190 when 11.2.1's branch is cut from v11.2.0.
- **At the landing, the 11.2.1 CHANGELOG corrects S1 and S2:**
  - S1: row 106 holds the frame row 192 added, and does not shorten 11.2.0's first frame.
  - S2: the unseated sheet reaches 16 px from the top, not 32 px as before.
- **A breach on record:** the round-3 build seat ran a git fetch in the release worktree at 05:18, against its read-only rule. It changed only remote-tracking refs, and the seat disclosed it.

## The 11.2.0 close's note for the re-cut (2026-12-06 22:51)

11.2.0 final's `specs.patch` replaces `settleOpen()` in `tests/components/select/sheet-plate.test.ts` with `settle()` and `openPlate(slot)`. This lane's `cure.patch` still applies over it with no conflict, but its new case calls `settleOpen()` (cure.patch:1393 and :1395), so vitest fails with "settleOpen is not defined" and vue-tsc reports TS2304. When the rows are re-cut onto v11.2.0, that case calls `settle()` and then `openPlate("select-content")`. Nothing changes in 11.2.0.
