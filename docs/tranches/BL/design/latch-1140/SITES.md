# The two-way scroll latch in 11.4.0: the sites

Read 2026-12-16 between 04:30 and 04:45 by the build seat, again at 06:53 in round 2 and at 08:04 in round 3, each site read-only at the ref in the table with `git grep` and `git show` (`tools/sites.sh`; the lines are in `readings/sites.txt`, round 2's in `readings/sites-r2.txt`, round 1's in `readings/sites-r1.txt`). One ref moved: atlas's owner-95 line went from `567a7723a` to `7dfba5994` (Dec 16 07:44, its hover card), which carries none of the names; its charts draw to a canvas through `useEChart.ts` and its entrance law is still `src/motion/useFirstView.ts`. atlas's two other owner-95 lines (`u/o95-c-atlas` `ea06af404`, `u/o95-a3a-atlas` `984224171`) carry none of the names. Nothing was changed in any site. The brief names the atlas live line at `~/Programming/.u-build/lv-atlas`; no such tree exists, so atlas was read at `~/Programming/atlas` on `u/lv-atlas`, on its owner-95 working line `u/o95-w-atlas` (where its first-view law lives today) and at `origin/master`. The design atlas wrote for this (`DESIGN-95.md` §14 and its relay rows) was read in `~/Programming/sci-report/atlas/docs/tranches/U/design/owner-95-1215/`.

The names searched: `data-latch`, `v-latch`, `vLatch`, `useScrollLatch`, `data-scroll-reveal`, `scroll-cascade`, `--scroll-reveal-rise`, `viz-mark`, `gl-viz-land`, `viz-enter`.

What every site sees, whatever it sets: nothing it already uses moves. `v-latch` and `useScrollLatch` are new and opt-in. The stylesheet gains two rules, `[data-latch="out"] { opacity: 0; pointer-events: none }` and `[data-latch="out"] * { pointer-events: inherit !important }` (in the `components` layer, screen media, no reduced motion, no forced colours), and no site writes a `data-latch` attribute of its own. `.viz-mark` lands from 0.8 of its size with a fade instead of growing from nothing, and no site's source uses `.viz-mark`. `[data-scroll-reveal]`, `.scroll-cascade` and `--scroll-cascade-rise` are unchanged until 12.0.0.

| Site | Read at | glass there | What it has that 11.4.0 meets | What it sees |
|---|---|---|---|---|
| atlas | `u/lv-atlas` `d581ebb85` (Dec 2); `u/o95-w-atlas` `7dfba5994` (Dec 16); `origin/master` `e46ec7115` (Jul 16) | ^10.1.0; ^11.3.0; ^6.0.0 | its own entrance law, `src/motion/useFirstView.ts` on the owner-95 line (a quarter share, a 130 ms dwell, a scroll listener for the still gate); the design that asked for the latch (§14, "The scroll, both ways" and "Frames and blocks, by kind"); on `origin/master` one comment naming `[data-scroll-reveal]` (`src/design/overlays/scroll-driven.css:312`) | The latch it asked for, with two changes from its relay (the moves are Web Animations, not CSS transitions, and a frame's flips are told on the next frame) and things it did not ask for: a unit that is out takes no pointer, nor does anything in it; a focused control brings its unit in and keeps it in; a unit it keeps visible is neither blanked nor moved; an element can carry `v-latch` and its own listener; and a page's options sit over the shell's. Letter below |
| sci-report | `origin/master` `bbcbd503d` (Sep 23) | 7.0.0 (`dashboards/package.json`) | none of the names | Nothing on 7.0.0; the latch once it moves to 11.4.0. Letter below |
| speedtest | `origin/master` `70b667902` (Jun 12) | ^3.10.0 | `data-scroll-reveal` on the survey's scroll host (`src/components/survey/SurveyWizard.vue:65`, with its notes at `:52`, `:61`, `:370`) | Nothing until it moves; the scrubbed reveal it uses stays through 11.x and leaves in 12.0.0. Letter below |
| Home Assistant | `hassio-config` `hassos/master` `0ffb9a396` (Dec 8; `origin/master` carries no frontend) | 11.2.1 | `--scroll-cascade-rise: 20px` on the card's `:host` (`frontend/src/styles/scale.css:90`), with nothing of its own that reads it; glass's sheet adopted in the shadow root (`www/glass/glass-ha.*.js`) | Nothing: the token stands until 12.0.0, and the new rule matches nothing it writes |
| value.js and color | `origin/master` `b447e4304` | 11.1.0 | none of the names | Nothing |
| keyframes.js | `origin/master` `fae4b7c45` | 11.1.0 | none | Nothing |
| fourier | `fourier-analysis` `origin/master` `8fa418825` | 11.1.0 (`web/package.json`) | none in source (its audit notes mention `[data-scroll-reveal]` as unused) | Nothing |
| daraksha | `origin/master` `33b37e70c` | 11.1.4 | none | Nothing |
| gaggle | `origin/site-redesign` `15780887e` (`origin/master` carries no glass) | 11.1.0 (`dashboard/package.json`) | none | Nothing |
| slides | `origin/main` `a1712668c` | 3.13.0 | none | Nothing |
| the invitation | `~/Programming/wedding` `master` `5f77d4399` (no remote) | (its package file names no version) | none | Nothing |

## Letters

Each letter goes to a site the rows reach, in the order of the table.

### atlas

Hi atlas,

The two-way scroll reveal you drew is in 11.4.0, on `@mkbabb/glass-ui/motion-core`: `v-latch` on an element, and `useScrollLatch` for the lines and for marks of your own.

The lines are yours. A unit comes in from the foot once a quarter of it shows, or a quarter of the viewport for a unit taller than the viewport, and from the top once it reaches 64 px under your stuck row. It goes out once it is wholly out of view below the row, by either edge. Tell glass the row's height once, in the shell: `useScrollLatch({ inset: rowHeight })`. `line` moves the 64, and `upward: false` is your dial for the arrival from the top: with it off, only the foot sends a unit out. Each call sets only the options it passes, so a page can turn the dial with `useScrollLatch({ upward: false })` and keep the shell's inset, and when that page unmounts the root goes back to what the shell set. A scroll root keeps two IntersectionObservers whatever the number of units, there is no scroll listener, and a unit's attributes are written only when it flips.

The kinds follow your table. A card or a stat tile takes `v-latch`: 6 px from the edge it comes in by, with a fade, over 120 ms, and siblings that come in together follow in reading order 40 ms apart, the sixth and later together. A plate's frame and a ledger block take `v-latch="'fade'"`: a fade alone over 200 ms. The way out fades where the unit is. A unit in view at first paint shows at once; under Reduce Motion, in print and in forced colours nothing is hidden. The clocks follow `--motion-tempo` if you ever set it. The state is `data-latch="in"` or `"out"`, and `data-latch-from="start"` or `"end"` names the edge.

A unit that is out also takes no pointer, and nor does anything in it, whatever `pointer-events` it sets. The part of it still on screen, less than a quarter of it at the foot or less than 64 px of it below your row, is hidden, so a hover or a hint there would open over nothing; now the pointer passes through it to the page, which keeps hovers out of your way while you scroll. The keyboard is the other way round: if a control in that part takes the focus, its unit comes in where it is, with a fade and no travel, and a unit that holds the focus stays in until the focus leaves, so a reader tabbing down a ledger never lands on a control they cannot see. If you keep a unit visible yourself, with an opacity of your own or an entrance that holds its opacity (glass's Alert does), it is on screen while it is out, so the latch neither fades nor moves it; to reveal an Alert as it arrives, latch a box around it. Every move starts from what is drawn, and a unit keeps its own `translate`, so a figure centred with a translate is not shifted as it comes in.

Two things differ from what we sent you. First, the moves are Web Animations of `opacity` and `translate`, not CSS transitions. A `transition` list belongs to the whole element, so a latch transition would either cut a Card's own hover and theme legs or be cut by them; an animation leaves the element's list whole. It still starts from the value on screen, so a unit turned mid-way goes back from where it is, and it leaves no style behind. Second, the two observers report in separate callbacks, so glass gathers a frame's flips and tells them on the next frame. That is what lets cards that come in together by different lines count as one row.

For a figure's marks, `useScrollLatch().observe(el, ({ state, from, first, step, room }) => …)` gives you the same flips without glass's motion, under the same root `v-latch` would find for that element. It can sit on the same element as `v-latch`, so a plate's frame can fade with `v-latch="'fade'"` while your listener plays its marks; each is told, from its own first reading, whichever you add first, and a listener that throws is reported without holding up the others. `first` is the reading at mount (nothing should move), `step` is the unit's place among its siblings that came in with it, counted per parent element, and `room` is how far the unit can move toward its edge and still show. A motion that starts farther out than `room` takes a small unit out of view, and the latch then sends it out again. Your entrance ledger and the one-figure-at-a-time queue stay yours to run on top of it.

`[data-scroll-reveal]` and `.scroll-cascade` stay through 11.x and leave in 12.0.0. Please pass these names to the work on your second stage.

Thanks,
Mike

### sci-report

Hi sci-report,

Nothing changes for you on 7.0.0. When the dashboards move to 11.4.0, `v-latch` from `@mkbabb/glass-ui/motion-core` reveals a card, a tile or a figure both ways: it comes in as it arrives from either edge and goes out once it is out of view, so a page read back up comes in again from the top. `v-latch` rises 6 px with a fade; `v-latch="'fade'"` is a fade alone, for a large figure. If a bar is stuck at the top of the page, `useScrollLatch({ inset: barHeight })` once tells glass its height. While a unit is out of view it takes no pointer, so nothing hidden opens a hover, and a control that takes the keyboard focus brings its unit in. Nothing is hidden under Reduce Motion, in print or in forced colours.

Thanks,
Mike

### speedtest

Hi speedtest,

Your survey's scroll host uses `data-scroll-reveal`. It works as it does now through every 11.x release and leaves in 12.0.0. When you move, `v-latch` on each step from `@mkbabb/glass-ui/motion-core` is the way across: a step comes in as it arrives and goes out once it is out of view, both ways. For a scrolling box rather than the page, call `useScrollLatch({ root: hostRef })` in the component that owns the box, and the steps inside it find it. Take `data-scroll-reveal` off the host when the steps take `v-latch`: its reveal holds each step's opacity, and the latch neither hides nor moves a step that something else keeps visible.

Thanks,
Mike
