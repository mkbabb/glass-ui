
### M2. G-14 against v11.3.1's re-taken snapshot

The published specs in four projects on the clean tree (`.m13-1131` laid at the tip by `m14/cleantree14.sh`, 14:58 on 21 December; its own dev server; `m14m/pw14m.sh`, Playwright one worker, `logs/m10-pw/m14m-*`), then v11.3.1's own run of each test that failed here, by title in the projects it failed in (`m14m/g14snap14m.py`, the tree laid back at v11.3.1, 02:4x on 22 December, `logs/m14m/g14m/`), compared by first failing assertion (`m14m/g14clause14mm.py`, `logs/m14m/g14clause.txt`: a reading in square brackets stripped, an earlier body line the snapshot's lack, RU-429). Chromium's projects ran with software ANGLE on both sides, as the thirteenth's did.

| spec | Chromium (headless-new, coarse-touch) | WebKit (webkit, webkit-touch) |
|---|---|---|
| release-10-1-1 | 48 of 50: **`:51` twice** | 50 of 50 |
| release-10-1-2 | 108 of 108 | 104 of 108: `:600`, RU-364's booked row, the same clause on the snapshot (webkit-touch: not on the snapshot's configs) |
| release-10-1-3 | 124 of 128: `:561`, RU-364's booked row, the same clause | 124, 4 skipped |
| release-10-1-4 | 46 of 46 | 30, 16 skipped |
| release-10-1-5 | 218 of 218 (`:2615` passes) | 216 of 218: `:1999` ended twice on its own 8-minute timeout and passed its re-read (RU-167) |
| release-11-0-1 | 18 of 18 (`:80`, `:92` pass) | 18 of 18 |
| release-11-0-2 | 90, 20 skipped | 86, 24 skipped (`:1405` passes at 1440 and 390) |
| ro-loop | 8 of 8 | 8 of 8 |
| dark-semantic-contrast | 4 of 4 | not in its config's WebKit project |
| the 11.1.1 config (phone and desktop) | 231 passed, **32 failed**, 31 skipped (a second reading on the same tree at 16:28: 22 failed) | 233 passed, **2 failed (`:1684`)**, 59 skipped |

- **By clause** (44 tip failures): 36 the snapshot passes, 6 the same clause (`:600` and `:561`), 2 not on the snapshot.
- **Failures the snapshot lacks, on this build (36):**
  - `release-10-1-1.spec.ts:51` ("an open sheet is fixed and inside the viewport"), Chromium, both projects: 600 ms after the open the sheet's right edge stands at 1,655 against 1,280 (679 against 390): read again alone at a start load of 6, the same. On the clean tree laid at the thirteenth tip (`da809e2d1`, which the thirteenth's bisect read 50 of 50), at S1, S2, S3 and S4 and at the tip, it fails twice on each (`logs/m10-pw/m14p-b51-*`): so not this pass's source. WebKit passes.
  - The 11.1.1 config in Chromium (32): the Reduce Motion fades (`release-11-1-1-reduce.spec.ts:200`, a DropdownMenu, a dock Select, a plain Select, a Dialog, a Sheet, a detented Sheet, a Toast, a Collapsible, an Accordion: 14 across both projects) and the mark's cross-fade (`:305`); the exits (`release-11-1-1.spec.ts:319`, five), `:448`, `:596`, `:752` (the snapshot passed it on this reading), `:935`, the reversed films (`:1202`, `:1234`, `:1270`, two each) and the standing CommandDialog (`:1976`, two). Each is a film's timing clause ("no hole of more than two frames", "no frame carries more than a fifth"); the second reading failed 22. v11.3.1's snapshot, read after midnight at a start load of 6 to 12, passes each.
  - `release-11-1-1.spec.ts:1684` in WebKit (webkit-phone and -desktop): "a Popover closed and reopened mid-exit says nothing", 40 s; part H read it passing on both trees.
- **RU-428's plants**, on the clean tree, both engines (`logs/m10-pw/m14m-plant.*`): `s14-2615` (O-159 restored to the README's single idle window) fails 2 of 2; `s14-o1` (the o1 pair's page without `shape="pill"`) 4 of 4; `s14-1405` (the radius page's active trigger on the control corner) 4 of 4 in each engine. Each bites. **The tree's layout cannot be planted:** the branch has tracked the measure's pages in `demo/__anim/` since `eeda4cc64` (24 files, among them `mounts/dock-wi8.vue` and `dock-comp.vue`; v11.3.1 has none), so a clean tree laid at the tip carries them, and the measure tree reads `:51` as the clean tree does (`m14p-pages-10-1-1`: 2 failed). RU-428's hypothesis that the pages beside the tree pass `:51` and leave the 11.1.1 config with v11.3.1's four does not hold on this build; that line is read and stopped here.
- `:683` (RU-410), read by its e3 tests (`PW_GREP=e3`, `logs/m10-pw/m14p-683.*`): 4 of 4 pass in each engine; with `s13-region` 4 of 4 fail in each engine. `:732` is read in the whole release-10-1-5 run above (passes).
