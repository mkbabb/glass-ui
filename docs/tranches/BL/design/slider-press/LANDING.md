# The held slider's press sign (11.2.0-rc.4): landing

Round 2, build seat (claude-opus-5-5), 2026-12-04. This round's patch replaces round 1's (`b83fefdf…cafcba7`) whole; land this one only.

## The patch

| file | sha256 | lines |
| --- | --- | --- |
| `cure.patch` | `47d01a5f7538b7fc957edc7d7ab71009c8ea4605019513947dcd1860faef84d2` | 389 |

- **Base:** release/11.2.0 at `b172fbfed` (`b172fbfedf44fcc394e6ac935fb716e2c2da26fb`), the local and the origin head at 15:31, 16:08 and again at 17:07 when the patch was cut (no tag `v11.2.0-rc.4`). rc.4's version commit (`0c8e590a6`) and its ratchet rebind are on it; the tag is not cut.
- **It applies alone**, with `git apply` from the repo root. Checked through a scratch index read from the tree's `base` commit (`git apply --cached --check -v`): all six files clean, and the tree it gives equals the cure commit's tree, `8c535459` (`readings/r2/apply-check.txt`). Each preimage blob in its `index` lines is the blob at `b172fbfed`, read with `git rev-parse b172fbfed:<path>` in the release checkout: `CHANGELOG.md` b13183f, `useDockHold.ts` 4fbbce9, `slider/styles.css` 252d33d, the reduce spec 4228eed, the tint browser test bb779f4. So `git apply -3` has what it needs.
- **What it touches,** six files, 211 lines added and 26 removed:
  - `src/components/slider/styles.css`: the held fill's step; a site's thumb's step through the fill's paint channel, laid over its colour (inside `@media not (forced-colors: active)`); the thumb's channel leg on the press clock; the release rule's paint leg on the press clock;
  - `src/components/dock/composables/useDockHold.ts`: the hold takes a primary press only, and a context menu ends it;
  - `tests/components/ui/slider/press-ink.test.ts` (new, 7 cases);
  - `tests/components/liquid-fill.tint-tween.browser.test.ts`: two tokens on its page and a settle (ROOT says why);
  - `tests-visual/release-11-1-1-reduce.spec.ts`: the `still` cell and its header line only;
  - `CHANGELOG.md`: one sentence in rc.4's slider bullet.
- **The commit:** the patch's first line is the subject: "fix(slider): a held slider shows its press in its fill's ink". A body for the release seat, in the house's commit voice: "A held slider shows the hand in its colour: while it is held, its fill, and a thumb a site paints, take one step toward the text colour, on the press spring both ways, or at once under reduced motion, so a thumb painted in the fill's colour stays the fill's end. Its shape never changes. Only a press of the main button holds a slider, and a context menu ends the hold, since it takes the press's release. The reduced-motion exits cell reads the press in the fill's colour." If the release adds the house's lane-reference line, it is "The slider press row (docs/tranches/BL/design/slider-press, cure.patch)."
- **Ratchet.** Three rules and one transition leg in the slider's stylesheet and five listener lines in the hold. Built with the demo's dist config (the probe page's build, whose CSS is the demo's whole sheet, 328,664 B at the base as round 1 read): CSS +899 B raw, +96 B gzip (328,664 to 329,563; 53,858 to 53,954), JS +201 B raw, +28 B gzip. The package was not packed here, so the bundle ratchet's rebind is the release seat's step, as for each rc.4 row.

## Other lanes' pending patches

Of every `cure.patch` and `rows/*.patch` under `docs/tranches/BL/design/`, read at 16:08 (the six files are the same in the final cut), one other touches a file of this patch: `specular/cure.patch` (Nov 29), on `slider/styles.css`. It does not apply on `b172fbfed` even alone (round 1 read it failing first at `src/components/alert/index.ts:29`), so it is not pending on this head. No other pending patch touches `useDockHold.ts`, `CHANGELOG.md`, the slider's stylesheet, the reduce spec or the two test files.

## For the release seat

To resume rc.4 on this row, as the release record says:
1. Land the patch on release/11.2.0, then the ratchet rebind.
2. Take CI to green.
3. Re-run the two desktop part-4 exits cells and the A-B-A. The `still` cell keeps its title, so `-g "still"` finds it.

The A-B-A against rc.3 now reads two different channels: rc.3's press was a transform with a steady ink, and the cure's is an ink with no transform. By the release record's own reading of rc.3 (`matrix(1, 0, 0, 0.97, 0, 0)` while held), the new cell's transform assertion would go red on rc.3. That is the change of channel the ruling orders, not a regression. The new cell was not run on rc.3 here.

rc.4's CHANGELOG section gains one sentence in the slider bullet; nothing else in it changes.

ROOT records two residues, neither of which changes these steps: a site that sets the page's ink to a `color-mix()` crashes WebKit's page when a slider is held in dark (the fill's step, which no consumer meets today), and a passing seam of at most 5.5 while the spring settles on a thumb a site paints in the fill's colour.

## release/11.1.2

It does not carry row 150 (ROOT, "release/11.1.2"). No second patch.
