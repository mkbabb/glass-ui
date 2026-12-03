# Pause for the zone reboot, 2026-12-03 14:07

The kernel zone read 15.50M raw at 14:05 and 15.55M at 14:07, climbing about 1.26M an hour since 12:12, so the guard would refuse every run at 16M near 14:29. The wedding desk (glass-ui-54) asked the owner to reboot at 14:05. All five glass runs were stopped at 14:06 by their task ids, the sheet-rows seat's detached chain (`r2/chain5.sh`, PID 10372) and its guarded tap probe (PID 33258) were stopped by PID, and every lane's records were committed (f3bd8cf1a; caches and trees left out). Nothing of glass's is running.

Resume on the owner's word, after the reboot. Each run resumes from its run id with the exact args in `PAUSE-2026-12-03-zone.runs.json` beside this note: pass `args` as the JSON object there (not a string), with no key added or changed, or the cached calls miss. The seat that was live reruns and reads its own files from the stopped attempt first, as each driver tells it to.

| lane | driver | run id | stood at | cached results |
| --- | --- | --- | --- | --- |
| Blob (B7) | `bl-1112-blob.js` | `wf_14573378-b01` | build 1 (started 13:34) | 0 |
| dock-rail rounds 5 and 6 | `bl-1120-dock-rail-r5.js` | `wf_c76151e5-1dd` | critic 6 (build 5, critic 5 and build 6 done) | 3 |
| slider (B25) | `bl-1112-slider.js` | `wf_2a0989ff-41c` | build 2 | 2 |
| sheet-rows | `bl-1120-sheet-rows.js` | `wf_562fe5a0-cbc` | build 2 | 2 |
| surfaces (B4) | `bl-1112-surfaces.js` | `wf_e4d71bd5-6e8` | build 1 (started 13:08) | 0 |

The resume call for each: `Workflow({scriptPath: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/<driver>", resumeFromRunId: "<run id>", args: <its args object>})`.

## Where 11.2.0-rc.4 stands

- release/11.2.0 is pushed at `88bb811f3`, CI green (run 47172323303): rc.3, the merge of 11.1.4 (`8a6228b55`), the ports lane's 14 rows (`8cf140658` to `8c2edbd54`) and the demo's dependency-scan fix.
- Still to land: dock-rail's GM-4b, GM-8.over-leave and GM-5 when its critic 6 closes; phone-register's cure once sheet-rows' critic reads the three items its build seat cured there; sheet-rows; the slider rows; the CHANGELOG (ports' 52a line among the rest) and the version commit; then the release chain by hand.
- Atlas (sci-report-a0, both its runs stopped at 14:08 for the reboot) wants word and the stopgap list by file and line when rc.4 publishes, and word when its o29 rim port (`design/dock-rail/o29/GM-5.patch`) is sound, which waits on dock-rail closing with GM-5's linear() guard for Safari and iOS 16.4 to 17.1.

## Seats after the reboot

Five glass lanes plus the wedding desk's invitation menu round (its four fixes are committed on the invitation's `refine`, and it resumes by its own run id). The six-seat ceiling holds machine-wide. The dock lane (B5) waits for dock-rail to close, since both edit run.css, crossfade.css and useDockState.ts.

## Left for the owner

The surfaces lane's private Vite caches under `design/surfaces-1112/cache/` (52 MB, regenerable) and the lanes' trees under each `design/*/trees/` that the permission check would not let the seats remove.
