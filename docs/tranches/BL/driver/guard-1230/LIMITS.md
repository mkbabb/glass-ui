# What each limit of the guard protects

Read 13:57 to 14:12, 30 December 2026. `G` is `~/.claude/guard/guarded`, `R` is `~/.claude/guard/reap-orphans`. Counts cover 24 to 30 December (19,271 starts) and come from `tools/bites.py`. Nothing under `~/.claude` was changed.

## What to act on first

1. **"First in line" is not first.** `G:295` lets any of the oldest six tickets take a freed browser slot (`len(ahead) < n`). The WebKit holder 50964 went to the front at 13:58:14; three other browser runs then took a slot (two near 14:02:50, one at 14:11:16) and it was still waiting at 14:11:36. The lock had been idle since 13:13:41. Compare `len(ahead)` with the number of *free* slots instead. This changes no limit.
2. **Load is a late reading.** At 14:05:47 the processor was 49% idle and the load 69; at 14:05:11 it was 5% idle and the load 77 (`tools/signals.py`). A run waiting on load already holds its slot, and WebKit's lock too (`G:408-425`).
3. **The real memory emergency was outside the guard.** On 29 December at 13:29:20 one `git` process held 603.7 GB of memory, nearly all compressed, 57 s after it started. macOS ended 572 processes, and 467 more at 13:31:17 when a second `git` did the same (`tools/jetsam.py`). The guard logged 78% free at 13:29:00 and again at 13:29:26. No guarded run that ended in those minutes passed 3.3 GB. The command is not known.
4. **The Mac panicked on 24 December at 20:47:38**, 90 s after it began to sleep: `hibernate_write_image encountered error 0xe00002e8` (`/Library/Logs/DiagnosticReports/panic-full-2026-12-28-220256.000.panic`; the file name carries the restart's date). `IOReturn.h` calls that code "data overrun". The compressor held 35 GB then and holds 24.8 GB now. My reading, not proven: the sleep image was too big. No gate looks at this.
5. **A `perf` run is not alone.** All 19 since 24 December shared the machine with 8 to 42 other heavy or browser runs.

## Each limit

| Limit | The event it answers | Bites since 24 Dec | Still the right measure? A truer one |
|---|---|---|---|
| Kernel zone, 20M (`G:173`) | Zone map full near 20.8M: two panics | 0 refusals. Peak 8.16M on 24 Dec, after about 84/s for 27 h; 31,500 now, flat for 40 h | Yes, it reads the risk itself. But bursts of +3.1M and +7.9M are on record (`ZONE-LEAK-ROOT-2026-11-01.md`) and the margin is 0.8M. The burst brake starts only at 20M (`R`, `ZONE_BRAKE`), so it would act too late |
| Memory free 20% (`G:250`) | Jetsam storm, 78 GB of Python | 0. Lowest start: 56% | Weak: read once, at the start, and it missed item 3. Truer: `vm.compressor_segment_pages_compressed` against its limit (98% in that report, 6% now) plus `kern.memorystatus_vm_pressure_level`, read all through a run |
| 16 GB a run, 24 at most | One run eating the machine | 0 kills. 14 of 19,224 runs passed 8 GB; largest 14.4 | Yes. `ps` leaves out compressed memory; `ri_phys_footprint` counts it and starts no process |
| Five heavy, six browser | The same storm; stray browsers | The wait for a slot is not logged | Memory use does not need them this low: had all live runs peaked together, 52 GB at most (their caps would allow 176). The processor is what runs out, and a count does not measure it |
| Load 36, or 72 for `--light` (`G:247,251`) | WindowServer's abort on 14 Oct after hours at load 50 to 136 | 625 runs waited 16.6 h, 12.1 h of it today (the log omits the reason, but memory and process count never crossed their lines). None reached the 30 min after which it starts anyway | No (item 2). Truer: idle share from `host_statistics` over 10 s, read before the slot is taken |
| 2,200 processes, 2,600 light | Stood in for the zone before it was read | 0. Highest: 1,730; the kernel allows 16,000 | No longer needed for the zone (its own comment, `G:252`). |
| 45 min, 90 at most | Leaked browsers spinning for 18 h | 66 timeouts, 78 ended because the caller died | Yes. Five of the timeouts were at 720 min, through `GUARD_ALLOW_LONG` |
| Eight cores, then nice +10 | One run taking the machine | 0 | Never reached: many small runs fill the processor, not one big one |
| Disk, below 30 GB, clears at 40 | 218 MB free on 6 Nov, every session lost | 474, the only refusals; nine closures, lowest 23 GB | Yes. The flag can be 5 min old; `statvfs` at the start is current. The comment at `G:378` still says 40 and 60 |
| One WebKit run | WindowServer's abort on 14 Oct: a failed surface allocation, 57 crashed pages | 571 runs, never two at once; 49 passed 13 min | A stand-in: it counts runs, not surfaces. See below |
| Orphan reaper, 5 min | Stray browsers, Python pools | 27 WebKit helpers and one server, all strays; also one mistake | Yes, with a fault: at 10:16:56 today it killed a `guarded` and its script `lh-all.sh`. The browser pattern matched the text of guarded's own command. Skip any process whose program is guarded |
| Walk reaper | Whole-disk walks beside the zone bursts | 0 kills | Yes |

Swap says little here (0 in every start line, with 38 GB compressed on 29 December), nor does thermal state (0 at 14:05).

## Two WebKit runs at once

**What it would risk.** Another failed surface allocation in WindowServer, which logs the owner out and ends every session. What a WebKit run uses in memory is not known: the guard's log says 1.2 GB or less nine times in ten, but launchd starts the page, network and GPU processes outside the run and the guard does not count them (0.34 GB counted, 1.81 GB not, over 8 minutes: `crit/wkmem.py`). The 16 GB cap does not reach them either. (Corrected 30 December, 20:32.) No report of the 14 October abort is left, so the distance to that failure is unknown. One run already loses pages: 63 WebContent abort reports since 24 December, 50 of them in two batches on the 29th.

**What can be watched without a picture.** `tools/surfaces.py` reads the live IOSurface count, WindowServer's memory and the WebKit processes. With no WebKit running, 14:04 to 14:12 (`tools/surfaces-1406.txt` and one reading before it): 2,441 to 3,362 surfaces, 1,434 to 1,467 MB. No WebKit run started while I read, so what one run adds is still unmeasured.

**How to find out, in order, and only if the owner agrees to step 3.**
1. Fix the line first. Since 09:27 WebKit ran for 22 of 284 minutes; a second lane beside an idle first one gains nothing.
2. Read `surfaces.py` through ten ordinary runs, one at a time. If the count and WindowServer's memory stay inside the ranges above, WebKit's pages do not lean on WindowServer. If they climb and do not come back, stop here.
3. With the owner present and work saved, run two copies of one short fixture (3 min, one page each), no other browser run, no window capture. End both if surfaces pass 5,000, WindowServer passes 2 GB, or one page crashes. Both numbers are my choice, about 1.5 times the readings above.
4. Repeat ten times, then with ordinary browser runs beside it. Allow two only below those stop lines, never during a window capture.

## What a perf run needs

- **An empty machine.** `--exclusive perf` only keeps other perf runs out. It should stop new heavy and browser starts, wait for the live ones to end, then start. Today's 19 took 112 min in all; gather them into one or two sittings.
- **A measured start.** Idle above 80% for 10 s from `host_statistics`, not load. CrowdStrike alone takes about 2 of the 18 cores, so 100% never comes.
- **The GPU**, with the renderer's name beside every number; the default headless shell draws in software.
- **`--cpu-cores 0`**, so it is never set to nice +10, and thermal state 0 before and after.
- **Before, after, before**, in turns within one sitting. If the two "before" readings differ by more than the change, there is no result.

## Questions only the owner can answer

- Should the burst brake start lower than 20M? It started at 8M in November. The refusal line itself would stay.
- Should sleep skip the disk image (`hibernatemode`, now 3)? That may prevent item 4; a flat battery would then lose what is open.
- May two WebKit runs be tried once, as in step 3?
