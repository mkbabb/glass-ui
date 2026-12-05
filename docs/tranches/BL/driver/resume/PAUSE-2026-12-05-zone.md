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
