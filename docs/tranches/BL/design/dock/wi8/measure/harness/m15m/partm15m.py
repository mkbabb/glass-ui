import re,sys
S,L=sys.argv[1:3]
t=open(L+"/partM-draft.md").read()
def r(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:90]); t=t.replace(a,b)
r("2026-12-28 22:52 to @@END@@ by this Mac's clock.","2026-12-28 22:52 to 2026-12-29 @@END@@ by this Mac's clock (`date`), with a stop from 19:28 to 20:07 on 29 December while its queue ran on.")
r("- **11.4.1.** @@TAG@@","- **11.4.1 is not merged.** It was tagged at 15:27 on 29 December (`c7432612c`) and published at 15:33, five days after S.1 and after most of this build's readings. Its `src/` equals `9898ed065`, whose dock rows part S took by hand (RU-456). A dry merge conflicts in `CHANGELOG.md`, `useDockRun.ts` and `release-10-1-2.spec.ts`, so merging it means another source and another build. The orchestrator's pickup order kept this head and asked for no new build. land-1200 brings the tag, and with it the Slider's fix.")
r("The resume of 28 December found it equal and built nothing again.","The resume of 28 December found it equal and built nothing again; the library in the pack is the same source.")
r("The guard refused nothing. It set DISK-LOW twice (03:13 to 03:53 and 06:54 to 06:58 on 29 December); both were waited out.","The guard's disk flag was up five times that the queue met (08:17 to 08:57 and 11:07 to 11:47 on 24 December; 03:13 to 03:53, 06:54 to 06:58 and 18:27 to 18:28 on 29 December), and each was waited out. **A sixth, from 14:35 to 15:18 on 29 December, was not**: this seat's sitting script asked the guard again every 20 s, about 128 refusals in a loop. No reading was taken or lost. `wkhold15m2.sh` waits for the flag instead and has run the lane since 20:13. The guard refused nothing for the kernel zone.")
r("in sittings of 40 minutes, one lock each: @@SITTINGS@@.","in sittings of 40 minutes, one lock each. Between 06:09 and 19:08 on 29 December a sitting ended every 70 to 190 minutes, so the waits ran from half an hour to two and a half. The Chromium lane went on while it had items.")
r("Disk 26 to 47 GB free.","Disk 26 to 47 GB free. No tree or build was added at the resume.")
r("**The Filters seat's own icon and word leaving at 390** step 2 to 3.3 px under the site's 75 ms animation (v11.4.0 12 to 21)","**The Filters seat's own icon and word leaving at 390** step 2.0 to 3.2 px under the site's 75 ms animation (v11.4.0 12 to 21), and on one take of its return they go 0.7 px the wrong way. One reversal of the second row steps 3.33 px; a reversed act isn't this clause's (RU-434)")
r("the same; one take of five has the second row's way out start with an 8.56 px step, over (a); the other four GREEN","the same, 3.3 to 3.7 px; of the takes of the second row's way out, one starts with an 8.56 px step, over (a), and the rest are GREEN")
r("**every open and close of the search, 10 of 10 RED: the words jump 10.15 px at 1440 and 8.94 at 390 in one frame**","**10 of 12 records RED.** On the six that open it or close it by Escape, the day's words or the bar's field **jump 10.15 px at 1440 and 8.94 at 390 in one frame**. On the four that close or fold it by a press outside, a capsule icon is over (b) by 0.3 to 3.3 px. The two opens from folded are GREEN")
r("| 10.18 and 8.92 | **RED** |","| the same ten: 10.18 and 8.92; at 1440 one close also moves the seam 16 px in a frame | **RED** |")
r("| every outcome as the fourteenth's; 0 of 24 second presses act on a hidden capsule button | @@W1121@@ | GREEN |","| every outcome as the fourteenth's; 0 of 24 second presses act on a hidden capsule button; 18 of 18 taps after a long press land on the capsule's button | the same: 0 of 24, 18 of 18, menus shown on 4 of 36. One held press on a menu button under Reduce Motion shows its menu where the fourteenth's did not (printed) | GREEN |")
r("| the mix page | 66 cells, 0 crashes | @@MIX@@ | @@MIXV@@ |","| the mix page (RU-395) | 66 of 66 drawn | 2311: 26 crash, v11.3.1's same 26; 2370: 66 of 66 drawn | GREEN |\n| the unfold cell on Home Assistant's copy (ORCH line 5) | - | 0 loop errors in 12, but its control reads 0 in 6 too (6 of 6 on the fourteenth) | printed: it no longer witnesses anything |\n| the browser unit files | 644 of 644, both engines together | | GREEN |")
r("RU-447's four cases pass.","RU-447's four cases pass, and so do `dev-warnings` and `orphan-css-partial`. By the ready list the byte ceiling is **RED**: v11.4.0 passes its own.")
r("A line is GREEN in an engine only where its plant bites there (M3).","A line is GREEN in an engine only where its plant bites there (M3). **GREEN\u2020** means GREEN in Chromium, with WebKit's reading taken and its plant not read on this build (M8).")
for a in ["| G-4's rest with its destination | 0 off | 0 off | GREEN |","(0 px off through every fold and open) | the same | GREEN |","reading the real press | the same reader | GREEN |"]: r(a,a[:-2]+"\u2020 |")
r("press 5,996 and controls press 2,995, one row under | GREEN |","press 5,996 and controls press 2,995, one row under | GREEN (`s13-waits` bites in both); its older cells GREEN\u2020 |")
M2='''

### M2. The published tests (G-14) against v11.4.0

Each spec on the tip's clean tree in four projects, then each test that failed there on v11.4.0's tree, compared by first failing assertion (`logs/m15m/g14clause.txt`).

| spec | Chromium | WebKit |
|---|---|---|
| release-10-1-1 | 46 pass, 4 fail | 46, 4 |
| release-10-1-2 | 156 pass | 155, 1 (touch WebKit has no wheel) |
| release-10-1-3 | 130 pass | 126, 4 skipped |
| release-10-1-4 | 46 pass | 30, 16 skipped |
| release-10-1-5 | 210, 8 fail | 210, 8 |
| release-11-0-1 | 18 pass | 18 |
| release-11-0-2 | 82, 8 fail, 20 skipped | 78, 8, 24 skipped |
| ro-loop; dark-semantic-contrast | 8; 4 | 8; not in its config |
| the 11.1.1 config | 273, **1 fail**, 32 skipped | 246, 60 skipped |
| scroll-progress-rim | 1 fail | - |

43 tests fail. 31 fail on v11.4.0 by the same clause; 11 are touch-WebKit cells v11.4.0's record doesn't hold, ten of them the same tests that fail there in the other projects. **One counts**: `release-11-1-1.spec.ts:86`, "outside", in the phone project. Five rounds each, alternating: the tip fails 5 of 5 and v11.4.0 none. By RU-446 that is a fault, so the line is **RED**.

*The cause is shown, and it's the test's* (`logs/m15m/selout.txt`). The test closes a dock's Select by a tap at a fixed point, y = 300. A dock's trigger is now one button square, 44 px where it was 32, so the list stands at 72 to 302 px instead of 66 to 296 and the tap lands in its last 2 px. A tap at 60 or at 700 closes the list on both trees. The point has to move; no source line does. This seat changes no test.

The 32 film and fade timings that failed on the fourteenth in software drawing all pass with the GPU flags.

*Plants, Chromium and WebKit*: `s14-2615` 2 and 2 fail, `s14-o1` 4 and 4, `s14-1405` 4 and 4, `s15-rest` 1 and 1, `s15-halt` 0 and 1 (its fault was WebKit's alone).

### M3. The plants

Each is applied to the measure tree, built into one reused directory, read, reverted, and the tree checked equal to the tip.

**This pass's.**

| plant | what it puts back | Chromium | WebKit |
|---|---|---|---|
| `s15-stale` (S.9) | the stale place | bites: 40 px | bites: 43.09 px, 48 of 448 tracks |
| `s15-rmstep` (S.9) | Reduce Motion's step | bites: 66.67 px | bites: 66.67 at 1440, 56 on atlas's header at 390 |
| `s15-morphing` (S.9) | the mark on a seat change | bites: 432 px | bites: 24 of 350 tracks |
| `s15-seam` (S.9) | the capsule's seam uncarried | bites | bites: 6 of 276 tracks |
| `s15-place` (S.4) | the mark off whole pixels | bites: 2.89:1 | bites: 2.76:1 |
| `s15-inert` (S.6) | the inert seat reachable | bites, by the unit case | the unit has no engine of its own |
| `s15-rest`, `s15-halt` (S.1) | 11.4.1's rest read; the halt | M2 | M2 |
| `p15-slowx` (RU-441) | the exchange clock slowed by a third | bites: 113.1 ms against 91.2 | bites: 120 against 94.4 |
| `p15-hc3`, `p15-ringd` | hard cell 3; the run's reserve at 0 | neither bites | neither bites |
| `s13-race` with its other hunks (RU-448) | `dblpress` | bites: 8 of 24 | bites: 6 of 24 |
| `rex-8ae5c93d2` (RU-479) | the race rule out | bites: 10 menus of 36 against 4 | bites: 11 against 4 |

**The thirteenth's and fourteenth's.** All bite in both engines but where the pairing table (H.4) says otherwise: `s13-mark`, `s13-route`, `s13-relay`, `ru342-floor`, `ru342-dock`, `s13-edge`, `edge-oldsel`, `s13-segstrike`, `s13-clock`, `s13-cast`, `s13-waits`, `ru337-lane4`, `ru346-window`, `ru324-capinherit`, `ru324-circle`, `ru324-literal`, `ru324-cardpill`, `ru324-nomin2`, `ru339-xlate1`, `ru339-xlate2`, `ru422-nostale`, `s14-face`, `s14-capcorner`, `s14-mark`, `s14-lists`, `s14-long`, `s14-format`. `s13-callback` bites in Chromium (20 unfolds forced after the trigger, one frame at 4 layouts). `s13-heldpress` fails 4 of 4 in Chromium. `s14-ids` prints its line. @@R683@@ `s14-landing` was not read again; its case passes in the units. `s13-forced` bites by its unit. `s14-static` crashes 26 in 2311. `s14-toggle` bites on a site's own button in WebKit. `s14-darkstep` reads over 4.5 in WebKit, as RU-449 expects.

**The earlier passes', Chromium**, all read. 62 bite by the counter (`logs/m15m/bites.chromium.txt`) and these by hand: `ru140-out`, `ru190-platedock` (28 px against 104), `ru190-segpress` (1.004 against 1.039), `ru208-nofresh`, `ru211-floor` (a step of 46.6 % against 40), `ru214-2pct` (1.03 against 1.13), `ru224-even`, `ru238-onefr`, `ru239-stand`, `ru293-g4all`, `ru293-ru140all`, `s12-coarse`, `s12-noshed`, `s12-oneframe`. `g8-nohold` bites with `ru255-noportal`. These don't: `ru239-settle` and `ru260-arms`, whose clauses WebKit decides; `s12-tabclip`; and `s3-moresel`, which bit on the fourteenth and reads the tip's value here.

**The earlier passes', WebKit.** @@WKOLD@@

**Lines printed as unwitnessed**: H.4's list stands, with `ringd` and hard cell 3 read again in both engines on this build. The unfold cell joins it.

### M4. The budget

| | code lines (`src/components/dock`) | the page that loads the dock, gzip 6 | public names |
|---|---|---|---|
| v11.1.0 | 4,741 (the bound) | 104,297 B (the bound) | 80 |
| v11.3.1 | 6,893 | 116,663 | 85 |
| v11.4.0 | 6,893 | 118,533 | 85 |
| v11.4.1 | 6,952 | not read | not read |
| the fourteenth, `ae083394b` | 6,667 | 113,023 | 80 |
| **this build, `42c321015`** | **6,719: 1,978 over, 233 under v11.4.1** | **113,325: 9,028 over, 5,208 under v11.4.0** | **79**, under 80 |

- The lines are 26 over the top of RULINGS-14's projection (6,693): 11.4.1's rows took 66 where 50 to 54 were estimated, and the four cures 15 (part S).
- By D, the bound is the published dock on the day he answers, which is now 11.4.1's 6,952. This build is under it.
- The names' plant, a README line documenting one more attribute, reads 80.
- The start-up bundle is 571,017 B against v11.4.0's ceiling of 564,224. 11.4.1 sets it at 565,248, still 5,769 under this build.

### M5. The strips and the owner's page

In the main checkout's `fold/`, not staged, 28 files named `*-15*`, composed at 18:44 on 29 December by `m15m/strips15mm.py`. Every Chromium frame carries its renderer (ANGLE Metal) and a blur figure under the bound; the composer refuses one that doesn't. Every label is checked against its cell's own ground, shape and side (RU-462). WebKit's say "headless WebKit without blur".

| question | strip |
|---|---|
| 10 | `strip-q10-warm-15`, the third step beside the second and 11.0.2's; `strip-q10-grid-15` |
| 21, 23 | `strip-q21-15`, `strip-q23-15`, and `strip-q23-beside-q21-15` |
| 24 | `strip-q24-15`, `strip-q23zpair-15`, and `strip-q24-beside-q23zpair-15` |
| 29 | `strip-q29-15`, `strip-q29-first-15` |
| 31 | `strip-q31-360-15`, `-390-`, `-430-`, `-440-`, both engines; `strip-cap4-15`, printed, not part of the question (RU-451) |
| 33, 19, 20 | `strip-q33-15`, `strip-q19-15`, `strip-q20-15`, both engines |
| buttons leaving a row | `strip-row184-15`, both engines, now with the glass's end closing |

- The action row in light is refused twice (its card is too plain to prove the blur); its places say so and give the edge's figures.
- In `strip-q29-first-15`, on the first frame of a fold, the glass touches the legend's last word: the row gives the space back at once while the glass eases closed. That is question 29's form, as today.
- In `strip-q10` "today's dock" is 11.0.2's, as in the fourteenth's, because that is what the question's 1.01 was read on.
- `OWNER-READ.md`, "Added 2026-12-29, after the fifteenth build was measured", carries this file's findings in his words and every question of RULINGS-14 with these strips. Not staged.

### M6. The pack

**`/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.cache/glass-ui-dock15.tgz`: 1,223,088 bytes**, 951 files, sha256 `5117d53e5bafe24e40d4720a8379576b443467bf5399916e8639576ec4468e00`, built from `42c321015`'s source. Its `package.json` says `@mkbabb/glass-ui` 11.4.0, the branch's version. It is for value.js's budget run.

### M7. The step-10 messages

A list, not sent: the build is NOT READY. RULINGS-14's final drafts with this build's figures (`m15m/drafts15m.py` makes each edit once or stops). What changed, each on a reading above: atlas's hover times, its `data-morphing` bullet (the mark now means what it means today), its rail, its plate of rows (the spring stays) and the notice; the 60 px wrap on a phone; Home Assistant's dock width; gregg's Reduce Motion figures; the sizes and the pack's name; and gaggle's two steps, with the jump under Reduce Motion named as glass's. Each cited line was read at its site's ref of 29 December (`logs/m15m/cited-1229.txt`), but the dashboards' under `svf/tool`, which aren't in the tree read, and the wedding tracker's. The refs are read again on the day they are sent.

'''
M8='''

### M8. What was not read, and what goes on

Not read:
@@UNREAD@@
- *v11.4.1's page weight and names*: no build of it was made.
- *The cancel cell on the switcher* (RU-458): part S found it can't be built.
- *The dashboards' and the tracker's cited lines*: M7.
- *His look in Safari* (RU-465): his, on this build. WebKit's first row on the seat-set route goes on that list.

Readings for whoever rules next. None is ruled here, and nothing was added in answer to one:
1. **gaggle's search under Reduce Motion.** The words and the field are set to their new place in one frame, 10.15 and 8.94 px, while the glass eases. It is the same kind of fault as the one S.9 cured for a fold and an open; the search changes a face, which that cure doesn't cover.
2. **gaggle's capsule icons and the words that ease under 2 px.** The words' rows are clause (d)'s own limit: a thing that eases 1.95 px is counted as one that should hold. The icons are over (b) by 0.1 to 5.4 px on long frames.
3. **atlas's header at 390.** The title's own wrap moves the header 60 px when the Table button leaves, and under Reduce Motion the reader counts it arriving too. v11.4.0 does the same.
4. **`release-11-1-1.spec.ts:86`** needs another point to tap.
5. **The start-up bundle's ceiling** is set at a release; the redesign's share is about 5,800 to 6,800 B.
6. **At 1x the first open does 6 layouts** in its trigger frame, 4 on the fourteenth. The clause is read at 4x, where it holds.
7. **G-10's overlap** reads 1.085 on a few frames: the word tab passes under the still pointer and wears its hover.
8. **`w-drawer`'s mark** stands up to 0.67 px off its rest for its first two frames, from S.4's rounding.

What stays on disk, all untracked: `.m15-tip`, `.m15-1140`, `.m15-13`, `.m15-s15`, `.m15-m15`, `.m15-laid-anim`, `.s13-tree` with its page and plant builds, and the older `.m10-tip`, `.m11-1122`, `.m12-1130`, `.m12-g16tip`, `.m13-1131` and `.v11.0.2`. The session's permission check refuses their removal, so they are listed and left.
'''
top='''**Top line (part M, to @@END@@ on 29 December 2026): NOT READY for land-1200's merge.** One build of `42c321015` (v11.4.0, 11.4.1's dock rows by hand, and part S's S.2 to S.10), read in Chromium with its blur and in headless WebKit 2287. By RULINGS-14's final ready list, every failing line, in both engines unless one is named:

1. **Code lines**: 6,719 against 4,741, 1,978 over (233 under the published 11.4.1's 6,952). Question 26, whose default is A: the release waits.
2. **G-16**: 113,325 B against 104,297, 9,028 over (5,208 under 11.4.0). Question 26.
3. **gaggle's search bar** (RU-469). It works as a face of the crossfade, with 0 loop errors, but 7 of 24 records in Chromium and 5 in WebKit are over the clause: words that ease 1.9 px, and capsule icons over by up to 5.4 px in Chromium and 0.5 in WebKit. **Under Reduce Motion the words jump 10.15 px at 1440 and 8.94 at 390 in one frame**; that wasn't known before this part.
4. **atlas's figure header at 390** (RU-434, RU-472): a seat leaving the folded dock moves the header 60 px in one frame, and under Reduce Motion a seat arriving does too. It is the page's own title wrapping, and 11.4.0 does the same.
5. **atlas's rows in one plate** (RU-435): the Filters seat's own icon and word, leaving at 390, step 2 to 3.7 px under the site's own 75 ms animation, and one WebKit take of the second row's way out starts with 8.56 px. The glass and the rest are GREEN and no loop notice is raised.
6. **One published test** (G-14): `release-11-1-1.spec.ts:86`, Chromium's phone project, 5 of 5 against 11.4.0's none. The test's fixed tap now lands in the list's last 2 px; its point has to move.
7. **One unit**: `boot-graph`'s byte ceiling, 6,793 B over 11.4.0's. It is set again at a release.
8. **Plants**: @@WKTOP@@

Printed as ruled, not failing: a bare row's neighbour moves 33.33 px in one frame at 1440 and 45 at 390 (question 29, default A); WebKit's first row on the seat-set route, 98 to 105 ms against 94.4 (RU-441). **S.4 to S.9 hold**: the row, the bare row and atlas's header under Reduce Motion as they fold and open, the dials' edge at 4.38:1, the control clock and the press are GREEN, and each cure's plant bites. The names are 79.
'''
d=open(S+"/drafts.md").read()
fill=eval(open(S+"/fill.py").read())
out=t.rstrip()+M2+d.rstrip()+M8
for k,v in fill.items():
    out=out.replace("@@"+k+"@@",v); top=top.replace("@@"+k+"@@",v)
assert "@@" not in out+top, re.findall(r"@@\w+@@",out+top)
f="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock/wi8/MEASURE-15.md"
m=open(f).read()
i=m.find("\n## Part M: "); m=m[:i] if i>=0 else m
j=m.index("## Part H: the harness"); m="# W-I.8: the fifteenth pass, measured\n\nPart H is the harness seat's, part S the source seat's, and the top line and part M the measuring seat's.\n\n"+top+"\n"+m[j:]
open(f,"w").write(m.rstrip()+"\n\n\n"+out.strip()+"\n"); print("written",len(out),len(top))
