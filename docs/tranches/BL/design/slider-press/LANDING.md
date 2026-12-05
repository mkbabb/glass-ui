# The held slider's press sign (11.2.0-rc.4): landing

Round 3, build seat (claude-opus-5-5), 2026-12-04. This round's patch replaces round 2's (`47d01a5f…84d2`, kept as `readings/r2/cure-r2-47d01a5f.patch`) whole; land this one only.

## The patch

| file | sha256 | lines |
| --- | --- | --- |
| `cure.patch` | `48276b44ce0c7278e2b5ebcfd703e5fb9b56eab7af9e653f73972193a2572de0` | 374 |

- **Base:** release/11.2.0 at `b172fbfed` (`b172fbfedf44fcc394e6ac935fb716e2c2da26fb`). It was the local and the origin head at 17:55 and again at 20:09, after the patch was cut. There is no tag `v11.2.0-rc.4`. rc.4's version commit (`0c8e590a6`) and its ratchet rebind are on it.
- **It applies alone**, with `git apply` from the repo root. Checked through a scratch index read from the tree's `base` commit (`git apply --cached --check -v`): all five files apply clean, and the tree it gives equals the cure commit's tree, `69a67c00` (`readings/r3/apply-check.txt`). Each preimage blob in its `index` lines is the blob at `b172fbfed`, read with `git rev-parse b172fbfed:<path>` in the release checkout:
  - `CHANGELOG.md` b13183f;
  - `useDockHold.ts` 4fbbce9;
  - `slider/styles.css` 252d33d;
  - the reduce spec 4228eed.
  
  So `git apply -3` has what it needs.
- **What it touches,** five files, 237 lines added and 21 removed:
  - `src/components/slider/styles.css`: the press plate on the fill and the thumb, three rules in `@media not (forced-colors: active)`, and the plates' selector in the reduced-motion list;
  - `src/components/dock/composables/useDockHold.ts`: the hold takes a primary press only, and a context menu ends it unless the page cancels it;
  - `tests/components/ui/slider/press-ink.test.ts` (new, 8 cases);
  - `tests-visual/release-11-1-1-reduce.spec.ts`: the `still` cell and its header line only;
  - `CHANGELOG.md`: one sentence in rc.4's slider bullet.
  
  Round 2's two other edits are gone. The tint browser test's page needs no change now, and `liquid-fill.css` is untouched.
- **The commit:** the patch's first line is the subject: "fix(slider): a held slider shows its press in its ink". A body for the release seat, in the house's commit voice: "While a slider is held, its fill and its thumb each take the Dialog close plate's press, the text colour at the selected fill step laid over them, on the press spring both ways, or at once under reduced motion. A thumb a site paints in the fill's colour stays the fill's end on every frame, and its own background is left as set. Its shape never changes. Only a press of the main button holds a slider, and a context menu ends the hold unless the page cancels it. The reduced-motion exits cell reads the press in the fill's plate." If the release adds the house's lane-reference line, it is "The slider press row (docs/tranches/BL/design/slider-press, cure.patch)."
- **Ratchet.** Built with the demo's dist config (the probe page's build, whose CSS is the demo's whole sheet):
  - CSS +1,133 B raw, +112 B gzip (328,755 to 329,888; 53,910 to 54,022);
  - JS +272 B raw, about +61 B gzip.
  
  The package was not packed here, so the bundle ratchet's rebind is the release seat's step, as for each rc.4 row.

## Other lanes' pending patches

Every `cure.patch`, `rows/*.patch` and `patches/*.patch` under `docs/tranches/BL/design/` that touches a file of this patch was read against the base through a scratch index (`readings/r3/apply-check.txt` has this patch's own check):
- `slider-1112/patches/148`, `219` and `M-15` (`.1120`) reverse-apply: they are on `b172fbfed`.
- `149`, `150` and `152` (`.1120`) landed with later commits over them.
- `ports-1112/patches/146` and `52a` are cuts for 11.1.2 and do not apply here.
- `specular/cure.patch` does not apply on this head even alone.

No pending patch shares a hunk with this one.

## For the release seat

To resume rc.4 on this row, as the release record says:
1. Land the patch on release/11.2.0, then the ratchet rebind.
2. Take CI to green.
3. Re-run the two desktop part-4 exits cells and the A-B-A. The `still` cell keeps its title, so `-g "still"` finds it.

The release's `aba.sh` runs each tree's own cell, so rc.3 runs its own transform cell. The new cell reads the fill's `::before`, which rc.3 does not draw, so it cannot read as a regression there. It was not run on rc.3 here.

rc.4's CHANGELOG section gains one sentence in the slider bullet; nothing else in it changes.

## Outside the patch, for the records seat

- **`DESIGN.md:93`** ("No primitive may ship a press-feedback that is NOT squish-press") and **`DESIGN.md:109`** ("Sliders squish") contradict the 11:57 ruling this row carries out: a held slider shows its press in its ink, never in its shape. Both lines need a docs row. The brief keeps DESIGN.md out of this patch.
- The slider lane's `.1112` cuts of rows 150 and 219 would reopen the same red still cell on 11.1.x, whose reduce spec films the transform. They should land there together with an 11.1.x press sign, or not at all (critic round 1, note 3). This patch has no 11.1.x cut (ROOT, "release/11.1.2").

## release/11.1.2

It does not carry row 150 (ROOT, "release/11.1.2"). No second patch.
