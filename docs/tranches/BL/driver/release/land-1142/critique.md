# Critique of the 11.4.2 landing

## Round 1

Critic, claude-opus-5-6 (from its own system identity), 2026-12-29, 12:37 to 13:45. Read at `release/11.4.2` = `59d313f8c`, base `9898ed065`, each from its own `git archive`.

**Verdict: holds after fixes.** The four rows do what they say. Two things block: a Slider regression, and a claim about Select heights that is false and is printed in the CHANGELOG.

### Blocking

**B1. In a range Slider with `expand` off, a mouse press on one thumb can move the other.** The new reach of the upper thumb lies over the lower thumb's drawn disc when the two are close. The press goes to whichever thumb the engine finds on top.

| Slider, `:expand="false"`, Chromium | Press | 11.4.1 | 11.4.2 |
| --- | --- | --- | --- |
| small, ends 14px apart at 50 and 56.1 | 4px from the lower thumb's middle, dragged 30px away | lower moves: 36.8, 56.1 | upper moves and crosses: 43, 50 |
| the same, right to left | the same | 36.8, 56.1 | 43, 50 |
| medium, ends 22px apart at 50 and 60 | 9px from the lower thumb's middle | 36.4, 60 | 46.4, 50 |

- The sheet's comment says such a press "is the nearer end's (Slider.vue, `nearestThumb`)". That is true of a finger. In `onPress`, the mouse branch skips `nearestThumb` whenever the target is already a thumb.
- The default Slider is not affected: its body floats on hover, and the press is then given to the nearest thumb. I found no site that sets `expand` to false, so this reaches the public prop and no known page.
- A cure I ran: in `Slider.vue` `onPress`, replace the `!target.closest(".slider-thumb")` test with `thumb !== target.closest(".slider-thumb")`. Every case above then moves the lower thumb.
- The witness's one range has ends at 20 and 80, so it can't see this. Add a close pair, with `expand` off. `release/11.5.0` has the same branch in `onPress`, so tell that seat.

**B2. More than one Select height changes at rest, and the CHANGELOG says none does.** It reads "At the usual sizes every height is the one you had, whether from the rung, a class (`h-8`, `h-auto`) or your CSS". The sheet's comment says no shipped size reaches a 30px line. `LANDING.md` names one exception. Measured in Chromium at 1440 under a mouse, in a 208px column, holding "Every county in the state":

| Trigger | 11.4.1 | 11.4.2 |
| --- | --- | --- |
| `text-heading` (glass's own, 31.1px line) | 40 | 97.3, three lines |
| `text-title` (glass's own, 39.5px line) | 40 | 168, four lines |
| `text-2xl`, or 24px on a 32px line by CSS | 40 | 102 |
| `h-12 text-3xl` | 48 | 154 |
| `h-full` in a parent with no set height | 42.6 | 26.6 |
| `p-0 h-fit` | 42.6 | 26.6 |
| two lines of slotted content | 40 | 51.2 |
| `height: auto` with 12px of padding by CSS (declared) | 50.6 | 26.6 |

- On touch the large type and the two-line content grow too (50 to 108 for `text-2xl`, 50 to 68 for two lines). `h-full` doesn't change there.
- I found no trigger at the sites' refs with any of these. value.js's title sets its own `line-clamp-none` and `h-fit`, and that shape is unchanged (178 in both).
- `h-full` can be cured by adding it to the exclusions, at the cost of that trigger not growing. CSS can't tell large type a site chose from text a reader enlarged, so the large-type case has to be stated.
- To clear this: cure or list each case, and correct the CHANGELOG's sentence, the sheet's comment, `LANDING.md` ("One Select height can still change") and atlas's letter ("At the usual sizes every height is the one you have now").

### What I tried and could not break

- **The witnesses bite.** In Chromium on my own archives: 82 of 82 on the head; 58 failed and 24 passed on 11.4.1's source, as recorded.
- **Row 4.** I ran a table whose `tabbableRowId` and `selectedRowId` both follow the focus, scrolled 60px sideways, through 64 key presses. The six settings were the page, a `body` that scrolls under a hidden root, a `body` with its own overflow, a page with `scroll-padding-top: 100px`, a fixed panel that scrolls, and a 300px box. On the head no row was hidden and nothing moved sideways. On 11.4.1, 53 to 60 of the 64 presses left the row hidden.
- **Row 3.** The media query in the README, the sheet and the directive is one string, held by a test.
- **Semver.** No new public name. `revealRow.d.ts` ships but isn't exported.
- **11.5.0.** `revealRow.ts`, the key-row witness and the README are the same there, as recorded. I did not run `rows/4-on-1150.patch`: that branch already has the row.
- **The seat's logs** agree with `LANDING.md`: the 16 gate parts, the pixel readings, the pack, and both browser suites.

### Notes, not blocking

- **N1.** Fourier's letter says its Selects' values wrap when text is enlarged. The Easing select's value is a `span.truncate`, which sets `white-space: nowrap`, so from the code I expect it to stay on one line with an ellipsis. Check it or leave it out.
- **N2.** atlas's `SourceDataBrowser.vue` has its own key handler, and glass's runs after it on the same key. On End, glass aims at the last mounted row, not the last row. If that row stays mounted, glass takes the focus back to it, as in 11.4.1, and now scrolls to it as well. This is from the code; I didn't run it. `LANDING.md` lists it as unread, but atlas's letter doesn't mention it. Ask atlas to press End there.
- **N3.** The pixel comparison could not have found B2: its pages have no trigger with large type, `h-full` or two lines.

### Not read

- **WebKit.** I queued one run of my probes at about 12:48 under `guarded --exclusive webkit`. It was still waiting for the lock at 13:45, so I stopped it. B1 and B2 are Chromium readings, and the seat's own WebKit logs are the only WebKit evidence here.
- Reduce Motion on B1, dark on my probes, the gate and the whole suites (read from logs, not run again), and any site on 11.4.2.

### Left on disk

`trees/crit` (50 MB): archives of the two commits, a copy of the head's source with B1's cure, and my probes and their output. I have not deleted it: the permission check refuses removals here that it can't resolve, and it had already refused one of my commands. Nothing was logged in `DELETED.tsv`. Each `node_modules` in it is a link to `.glass-release-1140`'s: remove the link first and never follow it.

## Round 2

Critic, claude-opus-5-6 (from its own system identity), 2026-12-29, 19:26 to 20:32. Read at `release/11.4.2` = `7617b1b8f`, base `9898ed065`, each from its own `git archive`.

**Verdict: holds after fixes.** B1 is cured. B2 is only partly cured: six more type classes still change a trigger's height at rest. A second fault is new: a scroller fitted to a Slider can gain a scrollbar.

### Blocking

**B3. A trigger with `text-prose`, `text-subheading` or four other classes still grows at the usual size.** `LARGE_TYPE` in `SelectTrigger.vue` leaves out classes whose line is over 30px. Measured in Chromium, light and dark the same, in a 208px column holding "Every county in the state":

| Class | Line at 1440 | 11.4.1, mouse, 1440 | 11.4.2, mouse, 1440 | 11.4.1, touch, 390 | 11.4.2, touch, 390 |
| --- | --- | --- | --- | --- | --- |
| `text-prose`, `text-math-body`, `text-mono-prose` | 33.4 | 40 | 75.8 | 50 | 50 |
| `text-subheading` | 30.5 | 40 | 64.1 | 50 | 74.5 |
| `text-proportional-kicker` | 41.9 | 40 | 177.6 | 50 | 50 |
| `leading-loose` | 32.8 | 40 | 73.2 | 50 | 76 |

- `text-subheading` moves at 390 under a mouse too, 40 to 64.1. On one line `text-prose` goes from 40 to 42.3.
- The first five are glass's own type classes. The brief says every height at the usual sizes stays as it was.
- `LANDING.md` says B2 "is cured for every case a class makes". The sheet's comment says "Larger type a class names isn't marked". Both are false. The CHANGELOG names the classes that keep their height and leaves these out, so a reader can't tell that they move.
- A cure I ran: add `subheading`, `prose`, `math-body`, `mono-prose` and `proportional` to the `text-` list, and `loose` to the `leading-` list. All six then stand at 40 at 1440, 3840 and 5120, and the Select witness passes 6 of 6. Like the other large classes, they then don't grow at 200%.
- The witness's 23 triggers have none of the six. Add them, and check the list against every `text-*` and `--leading-*` name glass ships, not by hand.
- I found none of these classes on a `SelectTrigger` at the sites' refs.

**B4. A scroller fitted to a Slider now scrolls, and can show a scrollbar.** The new target runs past the box, and a scroll container counts it. In Chromium under a mouse, a 200px `overflow-y: auto` box holding only a Slider:

| Slider | 11.4.1 | 11.4.2 | 11.4.2 with a 12px styled scrollbar |
| --- | --- | --- | --- |
| small | no overflow | scrolls 6px | a bar appears, and the slider goes from 200px to 188px |
| medium | no overflow | scrolls 2px | the same |
| large | no overflow | no overflow | no change |

- A row with `overflow-x: auto` round a small Slider also scrolls 6px up and down. A box with 6px of block padding doesn't change. Touch doesn't change.
- The CHANGELOG says a page at rest looks as it did, but for some Select triggers. Its Slider section mentions only the near edge of a neighbour.
- To clear this: say it in the CHANGELOG's Slider section, with the 6px of block padding that avoids it, and look for such a box round the small and medium Sliders at the sites. I looked at ten of the sites' files that hold a Slider and saw no such box in them; I didn't trace the elements round them. `release/11.5.0` has the same reach.

### What holds

- **B1.** I ran five kinds of range, seven presses each, light and dark, with and without Reduce Motion. Every press drags the nearer end, and the results don't vary with the scheme or the motion setting. Two ends at one value behave as in 11.4.1. Where discs overlap, 11.4.1 sometimes dragged the farther end, and that is gone.
- **atlas's map key.** With the site's own rules for it at `bcefc1c13` in the page: on one line the trigger and its words stay put, wrapped it is 8px shorter under a mouse, and `h-auto` keeps it. The letter is right.
- **The witnesses.** 86 of 86 pass in Chromium on my archive of the head.
- **The default trigger** stays at 40px up to a 5120px window. Its line stops at 30px there, exactly the limit, so a larger default type would cross it.
- **`rows/1-press-on-1150.patch`** applies to `071c5df3b`'s Slider files. I didn't run it.
- **The logs** agree with `LANDING.md` on the 16 gate parts and the unit and browser suites, and my own lint of its three records is clean.

### Notes, not blocking

- **N4. The base has moved.** `v11.4.1` is `c7432612c`, one commit after `9898ed065`: it dates the 11.4.1 section 2026-12-29. This branch still says 2026-12-24, and merging the tag conflicts in `CHANGELOG.md`. Carry the date over before the 11.4.2 tag. `LANDING.md` doesn't mention it.
- **N5.** A trigger with the class `block` or `flex-col` goes from 40 to 42.6 at 1440 under a mouse and from 50 to 60 on touch. `min-h-fit` goes from 42.6 to 40, `h-lh` from 24.6 to 26.6, and `box-content` from 58 to 42. No site I read has one of these classes on a trigger. List them with the others or accept them.
- **N6.** Row 4's source hasn't changed since round 1, so I ran only its witness.

### Not read

- **WebKit.** My run waited for the lock from 19:28 to 20:31, and I stopped it. B3 and B4 are Chromium readings.
- `rows/4-on-1150.patch`, the gate and the whole suites (read from logs or not run again), and any site on 11.4.2.

### Left on disk

`trees/crit2`: archives of the two commits, a copy of the head with B3's cure, part of 11.5.0's Slider, and my probes with their output. The permission check refused one removal inside it, so I haven't deleted the tree, and nothing is logged in `DELETED.tsv`. Each `node_modules` in it is a link to `.glass-release-1140`'s: remove the link first and never follow it.

## Round 3

Critic, claude-opus-5-6 (from its own system identity), 2026-12-30, 06:53 to 07:40. Read at `release/11.4.2` = `6f37600bd`, base `9898ed065`, and `release/11.5.0` = `42ccd63b3`, each from its own `git archive`.

**Verdict: holds after fixes.** B3 and B4 are cured. One fault blocks, and rounds 1 and 2 missed it: at enlarged text, a Select with a least height of the site's own now draws its words outside its box, over what is above and below it.

### Blocking

**B5. A trigger with `min-h-*`, or a `min-height` in CSS, lets its value spill out when the text grows.** The site's least height replaces glass's `min-block-size: fit-content`, so the trigger stays where it was. The value's line limit still lifts, so the words wrap, and the trigger's overflow is visible. Measured in Chromium, holding "Every county in the state":

| Trigger, text at twice the size | Column | 11.4.1 | 11.4.2: trigger, value, past each edge |
| --- | --- | --- | --- |
| `min-h-[44px]`, mouse, 1440 | 320px | 44px, one line with an ellipsis, 3px past each edge | 44px, 98px, 27px |
| the same | 208px | the same | 44px, 197px, 76px |
| `min-h-[44px]`, touch, 390 | 342px | 50px, one line, inside | 50px, 96px, 23px |
| `min-block-size: 44px` by CSS, both | as above | as above | the same as the class |

- At one and a half times the size it spills 33px in the 208px column. `min-h-0` and `min-h-[44px] h-8` spill too.
- `readings/crit3/sp-head-1440-2-320.png` shows two such triggers with their words over each other. `sp-base-1440-2-320.png` is 11.4.1, where nothing overlaps. So for these triggers enlarged text is worse than before the patch.
- **It reaches atlas.** At sci-report `e99ea014d`, `min-h-[44px]` is on five triggers in `EcfFilter.vue` and one in `SurveyChapter.vue`. `/svf` sets `min-block-size: 44px` in CSS on its selects, and `svf-map__shade` also has a 16rem greatest width. It shows wherever a value needs more than one line. I didn't work out which of their values do.
- The record doesn't say it. `LANDING.md` has "holds the trigger at that height", the CHANGELOG "keeps to it when the text grows", and atlas's letter "they stay at 44px when the text grows". The sheet's comment says such a trigger is "never shorter than what it holds", which is false here. The witness has this trigger, "a least height", and skips it at twice the size through `KEPT`.
- **A cure I ran for the class:** in `SelectTrigger.vue`, count a class with `min-h-` and no height from `OWN_HEIGHT` as one that keeps its one line (`readings/crit3/cure.diff`). `min-h-[44px]`, `min-h-0` and `min-h-[44px] h-8` then read as on 11.4.1 at each size I tried, `h-auto min-h-[44px]` still grows, and the Select witness passes 6 of 6.
- **That doesn't cure a `min-height` set in CSS**, which the component can't see. Cure it in the sheet if you can. `max-block-size: 100%` on the value isn't the way: it stops the default trigger growing. If it can't be cured, say in the CHANGELOG and in atlas's letter that the words spill, and name the triggers and the class `h-auto`.
- Have the witness check that no trigger's value stands further outside its box at twice the size than on 11.4.1, with none left out.
- **`release/11.5.0` has the same fault**, with the same numbers. Tell that seat.

**B6. One line of atlas's letter is wrong on a phone.** It says that with `h-auto` the `EcfFilter.vue` triggers are "still 44px at the usual size". Under a finger they are 50px today, on 11.4.1 and 11.4.2, and `h-auto min-h-[44px]` makes them 44px. Under a mouse the line is right. Say both, since B5 sends more sites to `h-auto`.

### What holds

- **B3.** `text-prose` and the rest hold in the witness's 54 type classes. I read 53 triggers of my own at 1440, 390 and 2560 under a mouse and at 390 under a finger. The default trigger, the rung, `size-full`, `size-fit`, `text-sm/loose`, padding, borders and gaps don't move. The ones that move are in N7, and they are the same in light and in dark under Reduce Motion.
- **The witnesses.** On my archives, in Chromium: 86 of 86 on the head. On 11.4.1's source 58 fail and 28 pass; the 28 are the 24 presses and the four close ranges, which 11.4.1 already had right.
- **The source of rows 1, 3 and 4 hasn't changed since round 2**, so I ran only their witnesses.
- **The logs** agree with `LANDING.md`: the 16 gate parts, both suites, the pack, `verify:package`, the pixels in Chromium, and the two Dialog cells that time out in WebKit on 11.4.1's source too.
- **The tag.** Merging `v11.4.1` conflicts in `CHANGELOG.md` alone, as recorded. 11.4.1 is now `latest` on npm.
- My lint of the three records and the CHANGELOG's new section is clean.

### Notes, not blocking

- **N7. More classes move a trigger at the usual size.** I found none on a trigger at the sites' refs. `text-lg/8`, `text-xl/8`, `text-base/9` and `text-xl/9` go from 40px to 70 or 82 at 1440: the CHANGELOG names only arbitrary classes there. `[&>span]:line-clamp-2` and `line-clamp-none` go from 40 to 51.2, where a value takes two lines. `h-[stretch]` and `h-[inherit]` go from 42.6 to 26.6, `inline` and `table` from 40 to 42.6, and `aspect-square` from 40 to the column's width. Add the slash form and the line clamps to the CHANGELOG's list; the rest can stand.
- **N8.** At twice the size `text-micro` keeps one line and its ellipsis at 1440 and 390 too, not only in a wide window. It is as it was in 11.4.1. The CHANGELOG's list of triggers that don't grow leaves small type out.
- **N9.** In `control-surfaces.css` one line of the long comment runs on unwrapped ("isn't marked; larger type from a site's own rule...").

### Not read

- **WebKit.** My run waited for the lock from 06:54 to 07:36, and I stopped it. B5 is a Chromium reading, and the seat's logs are the only WebKit evidence.
- The gate and the whole suites (read from logs, not run again), any site on 11.4.2, and value.js, fourier and keyframes beyond the classes on their triggers.
- gaggle's `site-r-w6`, which the letter reads. Its `origin/master` (`648b2b05`) has no `SelectTrigger`.

### Left on disk

My probes and readings are in `readings/crit3/`. `trees/crit3` (60 MB) holds the three archives and the cure. The permission check refused its removal, so it stays for a person to delete, and nothing is logged in `DELETED.tsv`. I had already taken out its links to `node_modules`.
