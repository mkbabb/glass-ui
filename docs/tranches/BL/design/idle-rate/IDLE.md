# The rate at rest of the Aurora and the Blob (ROW 7 of driver/briefs/patch-1142.txt)

Written 30 December 2026, 20:14. Bases: release/11.4.2 1410f6fe1, release/11.5.0 4da7093f5, release/12.0.0 5d01bf65a.
`tools/patch.sh` cuts the three patches and applies each to a fresh copy of its branch's head.
release/11.4.2 has since moved to b59644579; `patch -p1 --fuzz=0 < idle-1142.patch` applies to a fresh copy of that
head too, and the suites of the parts touched pass there. Its new commits touch none of this source.

## What changes

`src/composables/glass/webgl/createCanvasLifecycle.ts`, `scheduleNext()`: two seconds after the
last input, wake, pause or play, with nothing settling, a field's next frame waits on a timer and
then asks for one animation frame. `rouse()` ends that wait: the field draws in the next frame and
at the display's rate after it. Inputs are heard on the document, passively, in the capture phase:
pointermove, pointerdown, pointerup, wheel, scroll, keydown, input.

| field | draws a second at rest | set in |
|---|---|---|
| Aurora | 30 | `aurora/composables/runtime.ts`, `idleHz` |
| Aurora, `metal` and `metal-gradient` | 60 | the same line |
| Blob | 60 | `blob/composables/useMetaballRenderer.ts` |
| FourierField, Constellation, a site's own `useCanvas2D` | the display's, as before | no `idleHz` |

FourierField's head and a site's own canvas may be the thing a reader is watching, so neither
slows by itself in a patch. No public name is added: `idleHz` is an option of the internal
lifecycle, not of `/canvas`.

On a 60 Hz display a resting Blob draws as often as it did, so there the gain is the Aurora's.

## Draws a second (witness/rate.mjs)

Default Aurora and calm Blob at 1440 by 900, headless shell on ANGLE Metal (Apple M5 Max), whose
clock runs at 120 Hz. `readings/rate-nolock.log`; WebKit, at 60 Hz, `readings/rate-webkit.log`.
Before / after:

| | Aurora, Chromium | Blob, Chromium | Aurora, WebKit | Blob, WebKit |
|---|---|---|---|---|
| at rest, 4 s | 120.2 / 30 | 120.2 / 60 | 60 / 30 | 60 / 60 |
| the second after a pointer move | 120 / 120 | 120 / 120 | 60 / 60 | 61 / 60 |
| the second after a key | 120 / 120 | 120 / 120 | 58 / 60 | 60 / 60 |
| the second after a config change | 120 / 122 | 121 / 121 | 60 / 61 | 61 / 60 |
| at rest again after it | 119.9 / 30 | 119.9 / 59.9 | 59.5 / 30 | 60 / 59.9 |
| the second after a pause (it eases for 0.4 s) | 49 / 50 | 49 / 49 | 25 / 25 | 25 / 25 |
| paused | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| the second after a play | 121 / 122 | 122 / 122 | 62 / 61 | 62 / 61 |
| tab hidden, 1.5 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| the second after it is shown | 121 / 121 | 121 / 122 | 62 / 62 | 62 / 62 |

The first draw after an input came within 8.6 ms in Chromium and 11 ms in WebKit, one refresh of
each. The tab was hidden by setting `document.hidden` and firing `visibilitychange`: a headless
tab does not hide.

The first version waited a fixed time after each draw and rested at 33.5 and 75 a second
(`readings/rate-before-grid.log`), because Chromium answers a late request at once. The due times
now sit on a fixed grid.

This was taken after the metal rule went in, on the three patched trees
(`readings/final.log`): default Aurora 30, metal Aurora 59.9 to 60, Blob 59.9 to 60 on each. There
the second after a key held 121 to 135 draws. The unpatched tree does the same
(`witness/after.mjs`, `readings/after.log`: 128 to 134 before, 128 to 135 after), with one draw in
each of the browser's frames, so it is the headless browser's own clock running fast at the time.

## What it costs at rest (witness/cost.mjs)

Built demo, 1440 by 900 at scale 2, nobody touching the page, trees in turn, three turns. Share of
one core. `readings/cost-slider-nolock.log` (6 s to settle, 6 s read), `readings/cost-blob-nolock.log`.

| page | | draws | GPU process | renderer |
|---|---|---|---|---|
| /forms/slider | before | 120 | 32.8, 33.2, 32.9 % | 13.5, 14.0, 14.0 % |
| | after | 30 | 11.2, 11.3, 10.8 % | 6.4, 6.4, 6.1 % |
| | after, polling every refresh | 30 | 10.9, 11.5, 11.2 % | 7.7, 8.1, 8.0 % |
| /substrates/blob | before | 120 | 38.2, 38.5, 38.3 % | 16.1, 16.2, 16.3 % |
| | after | 60 | 21.8, 21.6, 21.7 % | 10.4, 10.9, 10.3 % |

The timer costs the renderer less than polling (6.3 against 7.9 % on average) and the GPU process
the same, so the patch uses the timer.

These were read WITHOUT the perf lock: the run asked for it at 15:09 and did not get it. The load
was 49 to 78 throughout. The three turns agree to 0.6 of a point. `witness/all.sh` takes them under
the lock, for a seat that gets it.

## Does 30 show?

Edges (witness/edge.mjs, `readings/edge.log`): every demo preset, 1440 by 900, six moments, grain
off. An edge is a slope of 3 levels a px or more. Its step between two draws at 30 a second, in px;
at 60 it is half, at 120 a quarter.

| preset | half of the edges under | 99.9 % under | largest |
|---|---|---|---|
| metal | 0.45 | 4.55 | 6.40 |
| oil-pastel | 0.01 | 0.89 | 3.59 |
| meadow | 0.20 | 1.92 | 2.70 |
| pastel | 0.44 | 1.51 | 1.61 |
| crayon | 0.26 | 1.08 | 1.35 |
| vangogh | 0 | 0.20 | 1.13 |
| dusk | 0.13 | 1.02 | 1.05 |
| setting-sun | 0.59 | 0.96 | 0.96 |
| default | 0.37 | 0.74 | 0.76 |
| oil | 0 | 0.06 | 0.20 |
| sky | no slope that steep | | |

By eye, on the strips (nine refreshes of a 120 Hz clock, a row for each rate):

- `readings/strip-aurora-metal.png`: at the metal's fastest fold the 30 row jumps between 25 and
  33 ms. The 60 row moves with the full one. So metal rests at 60.
- `readings/strip-aurora-default.png`: the three rows look the same.
- `readings/strip-blob.png`: at the excited Blob's fastest moment the outline changes shape
  between 25 and 33 ms in the 30 row, and earlier, in smaller steps, in the 60 row.

Blob outline (witness/step.mjs, `readings/step.log`), 16 s of film a preset on a 672px canvas,
furthest any point moves between draws, largest and 99th percentile, px:

| preset | at 120 | at 60 | at 30 |
|---|---|---|---|
| excited | 2 / 1.4 | 4 / 2.8 | 6.7 / 4 |
| playful | 2 / 1 | 3.6 / 2 | 5 / 3 |
| shy | 3 / 1.4 | 6.3 / 3 | 11.2 / 5 |
| calm | 24 / 1.4 | 24 / 3 | 24 / 5 |

Calm's 24 is the reading's ceiling and is there at 120 too: a bead's outline goes as it joins the
body, inside one refresh.

A strip is still pictures. Nobody has watched the two rates on a 120 Hz screen; that is the
owner's to do.

Two limits of the reading. The grain (`paperGrain`) is redrawn from new noise on every draw, so at
30 a second it changes 30 times a second; it was off for the readings above and its look at 30 was
not judged. A site's config can drift faster than the demo's presets: `warpDrift` goes to 0.015
and `nucleiDrift` to 0.05, where the presets read stop at 0.010 and 0.024.

## The music staff's bead

One keyframe, so it is in. `music-staff-bead` grew a 1.9px circle by 6 % beside its opacity; now it
is opacity alone. On the demo's /dock, three turns (`readings/bead-nolock.log`): layouts 47 to 55 a
second, then 6; main thread 129 to 146 ms a second as served and 122 to 128 with opacity alone. In
one of the three turns the gap is 5 ms, so the time saved is small on that page. Stepping the
opacity saved nothing more that the turns agree on.

## Tests

`tests/composables/glass/webgl/idleRate.test.ts` and `tests/components/music-staff.bead.test.ts`.
The rate's file: 15 of 19 fail on each of the three bases, and 19 pass on each patched tree. The
bead's fails on 11.4.2's base and passes patched. The four that pass on the bases hold what must not
change: a hidden tab, a pause, Reduce Motion and the field's time.
The suites of the parts touched (`tools/check.sh`, `readings/check.log`): 347 pass on 11.4.2 and on
11.5.0, 377 on 12.0.0, and `vue-tsc -p tsconfig.src.json` is quiet on all three. One file,
`FourierField.smoke.test.ts`, cannot load on 11.4.2 and 11.5.0 here: it imports the built package,
and these trees have no `dist`.

## For the landing seat

- 11.4.2 is still being worked on (its CHANGELOG.md too), so check the patch against its head again
  before landing.
- The bundle ratchet will move: the built demo's scripts grew 692 bytes before
  compression (1,792,077 to 1,792,769), read before the metal rule and the bead went in.
- Not run: the whole suite, the exit gate, `npm run build`, and a real iPhone or Safari.
