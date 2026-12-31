# 12.0.0-dock.2

Commit `250f13898c4b0d56e42234c7a6d04a638dadef0e` on `release/12.0.0-dock`. Tag `v12.0.0-dock.2`, npm tag `next`.

```sh
cd /Users/mkbabb/Programming/.glass-release-dock
git tag -a v12.0.0-dock.2 -m "glass-ui v12.0.0-dock.2" 250f13898c4b0d56e42234c7a6d04a638dadef0e
git push origin release/12.0.0-dock
git push origin v12.0.0-dock.2
```

The second push starts `.github/workflows/release.yml`, which publishes. Nothing was pushed, tagged or published here. Build seat: claude-opus-5-6, 2026-12-31: round 1 from 13:17 to 14:05, round 2 from 14:12 to 14:28.

## What it is

12.0.0-dock.1 (9b6c8143a) and these commits, one a part:

| Commit | Part |
|---|---|
| 6b930b526 | the lens leaves with its row |
| aff16e583 | the still side rail (`../../still-fast-1231/rows/1-still-dock.patch`, by hand in `useDockGlass.ts` and the README) |
| 5cfd03636 | no empty piece on a folded dock; three dots where it has no face (`../trial-1231/rows`, 7 and 8) |
| 60cf49ebd | `exitClock.ts` and its test (`exit-clock.patch`) |
| d78fe8772 | a select's arrow |
| b4a56f360, e539461d3, a4bdd5628 | MIGRATION.md; the version and CHANGELOG.md |
| 56ae304b5, f6fb9a8a9 | round 2: the chosen mark stays as the lens lands |
| 75133232d | round 2: CHANGELOG.md, that mark, one more known fault, and a strip unmounted told apart from one emptied |
| 49547cce1, a8eef0ae9, e5428151e, 046d427f5, 250f13898 | `.bundle-ratchet` 3,410,786 to 3,427,320; the boot's byte ceiling 554 to 562 KiB |

## The chosen mark stays when the lens lands (round 2)

**The fault,** from `critique.md`, in 12.0.0-dock.1 too: at every landing the seat under the lens lost its fill in one frame at about 400 ms and took it back over the next 100 ms or more.

**The cause, confirmed** by a test that fails without the cure (`logs/land-before.log`): in the first frame after the lens the chosen seat's fill read `0 / 0`, its word 0.7 strong, and 24 frames went by before the resting fill. `run.css` hides the seats' marks while `data-lensed` is on; when it came off, the seat's own transition ran from nothing.

**The cure:** `useDockLens.ts` (`drawn`) and one rule in `run.css`. As the lens goes, `data-lensed` says `goes`: the marks are no longer hidden and the current seat has no transition. Its style is worked out once there, and the attribute comes off in the same task. No timer and no waiting for a frame. Only the current seat is held so; another seat under the pointer still takes its ink by its own transition.

**The test:** "the lens lands on a place that stays", in `GlassDock.lens-leaves.browser.test.ts`: from the first frame after the lens, the seat's fill, word and stroke are the resting ones. It passes in Chromium with the other five cases (`logs/land-after.log`) and in Playwright's WebKit (`logs/land-webkit.log`).

**The packed file in a page** (`tools/land.mjs`, `logs/land-packed.log`), Chromium on the GPU at 1440, light and dark, a drag to a place that stays and a press on the chosen one: the lens is gone at 403 to 411 ms, and the seat has one mark, the resting one, in every frame after.

**In release/11.5.0 the tabs show it in the word alone.** The strip's indicator comes back at once, but the selected word drops to the muted ink as the lens goes and takes about 0.2 s to come back (`tools/tabs1150.mjs`, `logs/tabs1150-mark-before.log`). `rows/mark-lands-1150.patch` is the same cure for `useTabLens.ts` and `segmented.css`: one state from the first frame (`logs/tabs1150-mark-after.log`), and the four files of tab tests pass (`logs/tabs1150-mark-units.log`). It applies to 5b473187d after `lens-leaves-1150.patch`, not without it, and brings no test of its own. This version's tabs draw their lens at rest (`useStripLens.ts:31`), so no mark has to come back there.

## The lens leaves with its row

**The cause, confirmed.** A test page whose dock turns to a page's tools when a place is chosen (`tests/components/custom/dock/dock-lens-leaves.fixture.ts`), read on every frame after the hand let go, in Chromium on 9b6c8143a's source (`logs/lens-before.log`):

| What took the row away | The row | The lens |
|---|---|---|
| another layer | gone by 103 ms | full strength to the end of its landing, up to 67 px from its row |
| a fold | gone by 179 ms | the same, 96 px from its row |
| the seat taken out | gone by 128 ms | the same, 23 px off |

So the lens did not ask whether its place still shows, as the critic read. It also stood in the wrong place, because the dock is laid out where it will land on the first frame and the lens was laid beside the row.

**The cure** is in `src/composables/motion/morph/lens.ts` (`gone`, `leave`, `withRow`). While it is up, the lens watches its row. When its place is put away, it is laid on the place again and plays the same fades and shifts that the row and what holds it are playing, with their own clocks and start times. A row that goes with no fade gives it one of 90 ms. A side dock that folds round the chosen place keeps that icon, so there the lens lands and is not faded (`stays`). When the dock or strip that holds it is unmounted, it stays as drawn and goes with that (`unmount`). The run's cut (`useDockGlass.ts`, "over") leaves the lens its 6 px past the bar and closes as the lens comes down.

**The test:** `GlassDock.lens-leaves.browser.test.ts`, five cases: a layer, a fold, a seat, a whole dock a site fades out, and a side dock's fold. The first three were run without the cure and fail; all five pass with it (`logs/lens-after.log`). The lens is never more than 0.15 stronger than its row nor 1 px from it. The last two cases were not run without the cure. A row that leaves while the hand still holds the lens goes the same way in the code and has no test.

### In release/11.5.0

**It can show there, in fewer places.** Its lens is inside the strip (`useTabLens.ts`, `o.port.value.append(node)`), so it fades with whatever fades the strip. Two ways remain: a strip that is unmounted under a site's leaving transition loses the lens in one frame while the strip fades (`onBeforeUnmount` stops it and removes its node), which tabs that change the page can meet; and a strip whose value becomes empty while the lens is up.

`rows/lens-leaves-1150.patch` cures both: `lens.ts`, `useTabLens.ts` and a test in `tab-lens.test.ts`. It applies to 5b473187d (`git apply --check`). On a copy of that branch the source typechecks and the four files of tab tests pass, 42 tests; the new one, for the unmounted strip, fails without the change to `useTabLens.ts` (`logs/tabs-1150.log`). The empty value has no test, and no browser has read the patch.

## The rest

- **`useDockRun.ts` reads no exit clock on this branch** (`grep -rn readExitClock src`), so that half of `exit-clock.patch` and its case in `run-press.browser.test.ts` have no place here.
- **The arrow** stands in the seat's row, 4 px after the word and 12 px from the seat's end, the same 12 as at its start (`logs/safari-chromium.log`, "arrow"). It stood in the end pad. The seat is 16 px longer, so a full row at 390 px scrolls sooner.
- **MIGRATION.md and the names.** `tools/gone.py` compares every custom property in `src`, comments left out, at v11.4.2 and here: 112 are gone and MIGRATION names all 112; before, it missed 53, the critic's among them. `--shadow-dock` is in the trial's `gone.txt` and still declared here, empty (`src/styles/tokens/shadow.css:32`); MIGRATION calls it gone, since setting it does nothing.
- **MIGRATION also has:** what else changes on a page (rounder controls, empty shadow names, stronger edges, the toggle), ControlsDock's 120 ms and 3 s, the 0.12 s throw, and the side dock's new fold.

## What a prerelease tag runs, read here

Round 2, on the final source at 046d427f5, through the guard, on macOS (`tools/last.sh 3`, `logs/last-3.log`). The commit after it, the tag's, holds only the number `.bundle-ratchet` was bound to, and `verify:package` passed with it.

| Part | Result | Log |
|---|---|---|
| `npm run typecheck` | passes | `logs/types-3.log` |
| `npm run build` | passes | `logs/build-3.log` |
| `npm run verify:package` | passes after the ratchet was bound to the bytes it measured | `logs/verify2-3.log` |
| `npm run demo:dist:build` | passes | `logs/demo-3.log` |
| the units | 408 files pass: 3,496 tests, 4 expected to fail | `logs/units-3.log` |

The boot's byte ceiling went up twice. a8eef0ae9, to 561 KiB: about six tenths of that growth is the side dock and a third the lens (`tools/bytes.mjs`). 046d427f5, to 562 KiB: the mark's cure is 85 B and the graph stood 14 B past. `npm ci` was not run: `node_modules` is a link.

Run in round 1 and not again: `GlassDock.still.browser.test.ts`, 6 pass, and `exit-clock.browser.test.ts`, 6 pass, in Chromium.

## The packed build in a page

These two runs are round 1's, on its packed file (sha256 246346f3…, kept as `round1.tgz`). `mkbabb-glass-ui-12.0.0-dock.2.tgz` is now the final one (sha256 f51b16b6…), and `site/` holds it. The page has four docks; `tools/safari.mjs` drives it at 390 and 1440. The page builds. Its typecheck stops on `@vueuse/core`'s own declarations for Bluetooth and on nothing else (`logs/site.log`).

**Chromium, on the GPU** (`logs/safari-chromium.log`, every frame in `logs/safari-chromium.json`, `shots/chromium-390-sheet.png`), the same at both widths: the side dock's five icons stood at five places through an open and a fold; a place chosen while folded was taken; the lens dragged to a place that stays landed and was gone at about 430 ms; dragged to one that takes its row away, it faded over 8 frames, never stronger than its row, and was gone by 123 ms. No page error.

**Playwright's WebKit** (`logs/safari-webkit.log`, `safari-webkit.json`, `shots/webkit-390-sheet.png`), one run, light, both widths: the same readings. The icons stand still, the choice made while folded is taken, the lens lands at 418 to 432 ms, and over a row that leaves it fades with the row, 0.04 stronger at most and within 1.1 px of it, and is gone by 130 ms. No page error. It is Playwright's build of the engine and not Safari itself. The page has no capsule, so the parting was not read.

## Known, and not cured here

- A dock folded by a site's code as the lens lands and opened again about 90 ms later draws the lens 161 px from its place for some 70 ms (`critique.md`, first note). CHANGELOG.md names it.
- A page that shows its tools and goes back 40 ms later lays the leaving lens between two icons for three frames (`critique.md`, second note).
- By reading alone: a chosen seat that pulses for ever would leave the lens waiting (`lens.ts`, `withRow`).
- By reading alone: a toggle that is on, in the same run as the places, loses its fill while the lens is up and takes it back by its own transition, since `run.css` hides the mark of every seat of the run and the cure is for the current one.

## Not read

- A phone, the simulator, dark in the page above, and any site.
- `gate:exits`, `test:browser` as a whole and the pixel floor: the workflow asks for none.
- The growing menu and release/11.5.0's merge are not in this version, by the brief.
