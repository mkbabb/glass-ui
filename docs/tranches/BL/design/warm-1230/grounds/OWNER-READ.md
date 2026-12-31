# The grounds: a field that answers the hand, and paper that is ruled. One page for the owner

07:50, 31 December. On the 30th you wrote that the constellation "is not interactive with your cursor, is too clustered, and looks awful", and that the grid paper "needs to be animated and more well defined". Both are built. The pictures below are of the build, and every figure is what was measured on it (`PROTOTYPE.md`). Nothing is on a branch. The aim is a small release of its own after 11.5.0.

**To try it:** `ready/index.html`, served from `ready/`. Two tabs at the top, **Today** and **Proposed**, open the same page both ways. Move the mouse over it; press the arrows under the chart.

![today: glass's own field, light](shots/final/today-field-1440-light.png)

![proposed: 85 of atlas's school units, joined, with the mouse at the right](shots/final/proposed-field-1440-light.png)

![the same in dark](shots/final/proposed-field-1440-dark.png)

![grid paper today](shots/final/today-paper-1440-light.png)

![proposed: ruled paper, bowing under the mouse at the right](shots/final/proposed-paper-1440-light.png)

![the same in dark](shots/final/proposed-paper-1440-dark.png)

On a phone: `shots/final/proposed-field-390-light.png`, `-dark.png`, `proposed-paper-390-light.png`, `-dark.png`. Both grounds on one sheet: `shots/final/proposed-both-1440-light.png`.

| | Today | Proposed |
|---|---|---|
| Where the dots stand | Atlas's home draws all 293 school units, and 65 of them stand within 7 px of another. Glass's own field drops its dots at random | No dot nearer another than the spacing the site sets: 36 px on a desk, 28 on a phone. Every dot is still a real school unit, none moved or made up. Where two are too close, the one atlas lists first stays |
| Links | Between near dots only, which knot inside the heaps | Up to three a dot, reaching further where the country is open, none crossing another at rest. No dot is left alone |
| Size and strength | One size, one ink | Three sizes (2.8, 4 and 5.6 px) and three strengths. Links stand 1.4 to 1 off the page in light and 1.7 in dark. The first drawing had them at 1.18, and it read as dust |
| Colour | Near-grey | Warm brown on light, warm cream on dark, or the site's own ink |
| At rest | Dots drift in straight lines and bounce, twice as fast on a 120 Hz screen | Each dot turns slowly round its own place and comes back, the same on every screen |
| Under the mouse or a finger | Dots turn toward it and stay: after two minutes 21 of 64 are heaped under it | Dots near it lean up to 6 px and darken, their links with them, and three lines join it to its three nearest dots. All of it is gone within a second of the hand stopping |
| Words over it | The page's ink over a dot reads 3.96 to 1 in light, 1.56 in dark | 4.5 to 1 or more for every word. Dots and links keep 24 px away from any word the page marks, and they follow the word if it moves: as the page opens, or when something opens above it |
| The paper | Four painted gradients | A warm cream in light, a brown-black in dark, 24 px squares, every fifth line heavier |
| How well defined | Glass's reads 1.17 and 1.51, the one you called "too much" on daraksha. Atlas's reads 1.10, all one weight | The fine line 1.08 and the heavier 1.31 in light; 1.15 and 1.46 in dark. Behind small quiet words the heavier line drops to the fine one |
| Alive | Still | Ruled in across the page once, in 0.9 s. It turns one square with each story point, the way the reader went. It bows up to 6 px toward the mouse |
| Sharpness | "A blurry mess" was your word in June | Every line on whole screen pixels at the usual screen scales, and at a browser zoom of 125 %. At 110 % most fine lines fade and the paper does not bow |
| Reduce Motion | | A finished, still picture with no answer to the hand |
| Cost | 120 draws a second at rest | 30 at rest for the field and none for the paper. In Chromium, both together add 0.15 to 0.30 ms to a frame while the page scrolls and up to 0.74 ms while a hand moves over them, where the aim was 0.5; one frame of about 17,000 came late |

White, atlas's theme with no grid, leaves the paper out and nothing runs: press **White, no grid** under the chart.

## Three questions

Each has a default, and the work goes on with it unless you say otherwise.

1. **At the mouse.** Glass's field today draws a line to every dot near it, a dot under it, and a ring that spreads on a tap.
   Default: three lines, no dot, no ring. Say "nothing" and the lines go too; say "keep the ring" and it stays. This takes things away, so it waits for you.
2. **Atlas's home page.** Today the whole state crosses the screen in 140 seconds.
   Default: as atlas's stand-in has it. The state is stretched to fill the window, every unit in view, each dot turning in place. The other is the state in its true shape, crossing as it does now; that is not built.
3. **The paper at rest.** It is ruled in, it turns and it bows; between those it is still.
   Default: still. The other is a slow swell of the heavier lines, once every 16 seconds; that is not built.

## Not read yet

- **An iPhone.** Everything here was read on this Mac: in Chromium, in the WebKit build that Playwright ships, and in Safari on the iOS 26.5 simulator. No phone in a hand has shown it.
- Eight of the checks in WebKit, Safari's engine, and the reason a few faint pixels differ at the rim of the bow there. The rest of the paper matches. If that is not cured, the paper goes out without the bow.
- The dock over the two grounds, and each site built against the packed release.
