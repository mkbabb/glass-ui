# Pause for a reboot, 2026-12-05 04:40

The kernel zone (`data.kalloc.1024`) read 15942028 elements at 04:40, rising about 260 a second; the guard refuses heavy and browser runs from 16,000,000. Atlas (sci-report-6e) stopped every run of its own at 15.9M and asked for the reboot. This Mac needs a reboot before any run goes on. The owner was asked.

## Where release/11.2.0 stands

- Head `3c9481d29`, pushed. rc.5 carries ten rows past rc.4 (`7985347cf`, tagged v11.2.0-rc.4, published under `next` at 23:09 on 12-04):
  - MB-08 `6c1f96f17`, GM-12 `a763218bb`, M-26 `a3201a55f`, M-5 `a3ef59df9`, M-4 `4db900890`, M-11-dialog `76414be25`;
  - the touch press `90cb12268`;
  - the shadow-root menu `544f552aa`;
  - R68-1 `bd36094db`, GR-1 `3c9481d29`.
- CI is green through `544f552aa`; the run on `3c9481d29` was in progress at the pause.
- Not yet done for rc.5: the dwell fold (round 4, its last, in flight), then the rc.5 release seat. The seat writes the CHANGELOG section with each row's corrected line: the touch press without "or is never sent", with three older mouse cases and "a scroll that folds it"; the run mark's "declare the link itself". It then rebinds the ratchet, runs release.sh's steps one by one through guarded, A-B-As against rc.4, tags v11.2.0-rc.5 by hand and publishes under `next`.

## Runs to resume after the reboot (by run ID, with their own scripts)

- `bm-13-field.js`: run `wf_a687947a-972`, script `/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/driver/bm-13-field.js`
- `bl-1200-census.js`: run `wf_5f86549b-74a`, script `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/bl-1200-census.js`
- `bl-1120-dock-linger-r4.js`: run `wf_890d3ea7-727`, script `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/bl-1120-dock-linger-r4.js`

Each resumes with `Workflow({scriptPath, resumeFromRunId})`: finished seats replay from cache, and the seat in flight reruns, reading its partial work first. If the dwell fold's round 4 does not hold, it moves to 11.2.1 by the 03:55 ruling and rc.5 ships without it.

## Queued after the reboot

1. The rc.5 release seat, once the dwell fold is decided.
2. Then 11.2.0 final (close-1120), atlas's 9 December the bound.
3. Then the 11.2.1 lanes per TOTALITY.md.

## Nothing else is in flight

The wedding desk, atlas and the other sessions hold their own state. Crons stay off.

## 04:42: B24's round 1 closed (zone 15965655)

The census (`wf_5f86549b-74a`, one round) wrote `BM/build/census-12/CENSUS.md` and `MIGRATION.md`. 21 refs across 12 sites were read, and the P-6 pass counts 477 runtime names: 199 read by a site, 40 by the demo only, 238 by nobody. Its critic does not hold it, on seven items:
- Z-12 (`--dock-morph-t`, read by atlas, daraksha and gaggle) has no census;
- the placement's Z-20 and Z-21 tables are censused only in part;
- RULINGS-6's 12.0.0 list was declined;
- the HandMark row leaves out W-B.16's renames;
- the FourierField maths table is not equivalent: the package truncates in amplitude order, glass in array order, so `chainAt(..., {order: "frequency"})` is needed. This bears on B21, which is in flight;
- removing DockControl's `asChild` conflicts with Z-22's link verb;
- four keep or strike proposals rest on consumer dependence alone, against the owner's 2026-07-16 ruling.

**After the reboot:** a census round 2 takes these seven, rewritten from `bl-1200-census.js` with them as its feedback. If B21's own critic misses the order point, B21's next round is told.

## 04:42: the two runs in flight stopped before the 16M line (zone 15975221)

- The dwell fold's round 4 (`wf_890d3ea7-727`, task `wt28aq2m9`) was stopped with its build done and its critic in flight. B21 (`wf_a687947a-972`, task `w39fvit9k`) was stopped in its round-3 build. They were stopped so no critic returns a verdict on reads the guard refused. No guarded run of either was left running.
- **After the reboot, resume each by its run ID with its own script:**
  - `bl-1120-dock-linger-r4.js` from `wf_890d3ea7-727`: build 4 replays and critic 4 reruns;
  - `BM/driver/bm-13-field.js` from `wf_a687947a-972`: rounds 1 and 2 replay and build 3 reruns, reading its partial work.
- The wedding desk paused at 04:41 (`wf_581c47a6-2d2`; its record is `~/Documents/wedding-venue-scout/RESUME-2026-11-30.md`) and holds 0 seats.
- Glass holds 0 seats.
