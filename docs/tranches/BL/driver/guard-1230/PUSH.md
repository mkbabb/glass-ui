# The guard, and what else the machine can give

30 December 2026. Nothing is installed. The changed guard is `guarded.next`; `reap-orphans.next` has one fix. `selftest.sh` checks both in scratch folders in about a minute (43 of 43 at 21:17, `selftest.txt`). The processor is what runs short: from 19:29 to 19:44 it was 6.6% idle on average (`work/idle-1930.txt`), while at least 55% of memory has been free at every start since 24 December (`crit/figures.py`).

## What the changed guard gives back, with every limit as it is

| | Today | Changed |
|---|---|---|
| Processor used by 21 running guards | 1.7 cores | about 0.1 |
| Processes the guards start | 22 a second, 31% of the machine's | 0 |
| `guarded --light -- true` | about 8 s | 0.2 s |
| Who takes a freed slot | any of the oldest five or six | the oldest; the WebKit or perf lock's holder before it |
| Holding a slot after the command ends | 3 s or more | until its processes are gone, 3 s at most after the stop signal |

- **Processor:** 1.6 to 2.8 of 18 cores come back (`COST.md`, `WORK.md`, `cost/steady.py`).
- **The line:** WebKit's holder stood at the front for 22 minutes today while seven others went. In the test it goes first. Any other lock name keeps its place by arrival.
- **Slots:** 2,280 heavy and browser runs by 16:28 today, at 3 s each, is 1.9 slot-hours.
- **The log** gains a `line` record (seconds waiting for the lock, the slot and the load) and `footGB`. The old fields stay; `peakCPU` reads higher in short bursts.
- **The reaper** no longer mistakes a waiting guard for a browser, as it did at 10:16:56 today.
- **One variable changes:** `GUARD_SLOTS` and `GUARD_BROWSER_SLOTS` now work only in a scratch `GUARD_HOME`; elsewhere the run is told so. One caller asking for one slot would otherwise hold the whole line. None of 132 live guards set them.

**Real browsers:** the changed guard ran one page in WebKit (20:24) and Chromium (20:30), closed properly, abandoned by a killed script, and cut off by the time limit. In all six runs nothing of the browser was alive when the guard returned (`work/real-webkit.txt`, `work/real-chromium.txt`).

**Two cures after the second critic** (`crit2/cure.patch`, in `guarded.next` since 21:16): cleanup looks again, so a browser that starts just as its script dies is ended too; and the zone and disk gates are read again after a wait in line. **The four real-browser trials passed on this file** (`work/real-webkit-r3.txt` and `work/early-webkit.txt`, 21:36; `work/real-chromium-r3.txt` and `work/early-chromium.txt`, 21:54): 20 of 20, nothing of an engine alive at the return or 3 s later. The engine was seen running in 7 of the 14 early kills; the other 7 came before it started. What is left is the owner's yes.

**To install,** in this folder:
`cmp ~/.claude/guard/guarded cost/guarded.now && for f in guarded reap-orphans; do cp ~/.claude/guard/$f ~/.claude/guard/$f.bak-2026-12-30b; cp $f.next ~/.claude/guard/$f.new; mv ~/.claude/guard/$f.new ~/.claude/guard/$f; done`
Runs already waiting keep the old code; both kinds share slots safely (tested). **To go back,** copy each `.bak-2026-12-30b` over its file.

## Limits worth changing, each yours to decide

Install first, then read idle time for a day: more runs on a full processor finish no more work.

| Limit | Now | Proposed | The reading | Watch | Fall back when |
|---|---|---|---|---|---|
| 1. When a run may start | load 36 or less | no change yet | From 19:29 to 19:44, adding "or 15% idle with load 50 or less" opened the gate 57% of the time, not 53%, and each of the three readings it added fell in a memory squeeze: under 1 GB free, the compressor growing from 32.5 to 48 GB (`critique.md`). Read idle time for a day with the changed guard in; if this is raised, limit 5 goes in with it | idle, load, compressor | |
| 2. Browser runs | 6 | 7, once idle time averages 20% over a working day | A run's busiest minute averages 1.34 cores, but 24 of 663 today passed 2.6 and one reached 5.59 (`crit/figures.py`). Memory is no obstacle | idle, memory free | under 5% idle for 10 min, or under 40% free: back to 6 |
| 3. WebKit runs | 1 | 1 for now | See below | | |
| 4. Zone brake: stop runs on a sudden rise | 20M | 12M; refusal stays at 20M | Rises of 3.1M and 7.9M are on record; the panic is near 20.8M | `zone.log` | it stops runs with no rise behind it: 16M |
| 5. Memory gate | 20% free, read once | add: compressor under 60% of its limit, read all through a run | 8% at 19:45; 98% on 29 December, when the guard still read 78% free | the same figure | it refuses with over 50% free: log only |

**Why not two WebKit runs yet.** The guard's memory figures for WebKit leave out most of it. macOS starts the page, network and GPU processes outside the run, so neither guard counts them and the 16 GB cap does not reach them: over 8 minutes the guard's count peaked at 0.34 GB with another 1.81 GB uncounted (`crit/wkmem.py`). While one run is allowed, every such process belongs to it and the guard could count them; with two it could not tell whose they are. The lock also ran only 41 of 316 minutes this morning, so the line comes first. After that, the test in `LIMITS.md` can start: its step 2 reads surfaces and the engine's whole memory through ten ordinary runs, and step 3 needs your yes.

Five heavy runs, 16 and 24 GB, 45 and 90 minutes and the disk gate should stay: none is what holds work back.

## Outside the guard

- `brew services stop mysql` ends a restart loop that starts 8 to 9 processes a second. The data stays.
- Restarting VS Code's Pylance may return 0.6 to 0.8 core.
- value.js draws in software; Metal took a quarter of the processor time a frame on one test page. Try its smoke suite there first.
- `land-libminor/tools/seat.sh` waits inside the guard; ten such runs held heavy slots for 296 minutes. It should wait first, then call the guard.
- The Mac panicked on 24 December while writing its sleep image. `sudo pmset -a hibernatemode 0` would skip the image; a flat battery would then lose open work.
