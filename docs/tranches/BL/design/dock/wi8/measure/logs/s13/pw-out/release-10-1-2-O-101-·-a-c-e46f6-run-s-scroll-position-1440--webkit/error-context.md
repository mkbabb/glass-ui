# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: release-10-1-2.spec.ts >> O-101 · a capture keeps a scrolled run's scroll position (1440)
- Location: tests-visual/release-10-1-2.spec.ts:600:5

# Error details

```
Error: after a seat resized

expect(received).toBeGreaterThanOrEqual(expected)

Expected: >= 286
Received:    260
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic:
    - toolbar [ref=e5]:
      - button "Seat 0" [ref=e6] [cursor=pointer]: A
      - button "Seat 1" [ref=e7] [cursor=pointer]: Tx
      - button "Seat 2" [ref=e8] [cursor=pointer]: C
      - button "Seat 3" [ref=e9] [cursor=pointer]: D
      - button "Seat 4" [ref=e10] [cursor=pointer]: E
      - button "Seat 5" [ref=e11] [cursor=pointer]: F
      - button "Seat 6" [ref=e12] [cursor=pointer]: G
      - button "Seat 7" [ref=e13] [cursor=pointer]: H
      - button "Seat 8" [ref=e14] [cursor=pointer]: I
      - button "Seat 9" [ref=e15] [cursor=pointer]: J
      - button "Seat 10" [ref=e16] [cursor=pointer]: K
      - button "Seat 11" [ref=e17] [cursor=pointer]: L
      - button "Seat 12" [ref=e18] [cursor=pointer]: M
      - button "Seat 13" [ref=e19] [cursor=pointer]: "N"
      - button "Seat 14" [ref=e20] [cursor=pointer]: O
      - button "Seat 15" [ref=e21] [cursor=pointer]: P
      - button "Seat 16" [ref=e22] [cursor=pointer]: Q
      - button "Seat 17" [ref=e23] [cursor=pointer]: R
      - button "Seat 18" [ref=e24] [cursor=pointer]: S
      - button "Seat 19" [ref=e25] [cursor=pointer]: T
      - button "Seat 20" [ref=e26] [cursor=pointer]: U
      - button "Seat 21" [ref=e27] [cursor=pointer]: V
      - button "Seat 22" [ref=e28] [cursor=pointer]: W
      - button "Seat 23" [ref=e29] [cursor=pointer]: X
      - button "Seat 24" [ref=e30] [cursor=pointer]: "Y"
      - button "Seat 25" [ref=e31] [cursor=pointer]: Z
      - button "Seat 26" [ref=e32] [cursor=pointer]: A
      - button "Seat 27" [ref=e33] [cursor=pointer]: B
      - button "Seat 28" [ref=e34] [cursor=pointer]: C
      - button "Seat 29" [ref=e35] [cursor=pointer]: D
      - button "Seat 30" [ref=e36] [cursor=pointer]: E
      - button "Seat 31" [ref=e37] [cursor=pointer]: F
      - button "Seat 32" [ref=e38] [cursor=pointer]: G
      - button "Seat 33" [ref=e39] [cursor=pointer]: H
      - button "Seat 34" [ref=e40] [cursor=pointer]: I
      - button "Seat 35" [ref=e41] [cursor=pointer]: J
      - button "Seat 36" [ref=e42] [cursor=pointer]: K
      - button "Seat 37" [ref=e43] [cursor=pointer]: L
      - button "Seat 38" [ref=e44] [cursor=pointer]: M
      - button "Seat 39" [ref=e45] [cursor=pointer]: "N"
      - button "Seat 40" [ref=e46] [cursor=pointer]: O
      - button "Seat 41" [ref=e47] [cursor=pointer]: P
      - button "Seat 42" [ref=e48] [cursor=pointer]: Q
      - button "Seat 43" [ref=e49] [cursor=pointer]: R
      - button "Seat 44" [ref=e50] [cursor=pointer]: S
      - button "Seat 45" [ref=e51] [cursor=pointer]: T
      - button "Seat 46" [ref=e52] [cursor=pointer]: U
      - button "Seat 47" [ref=e53] [cursor=pointer]: V
      - button "Seat 48" [ref=e54] [cursor=pointer]: W
      - button "Seat 49" [ref=e55] [cursor=pointer]: X
      - button "Seat 50" [ref=e56] [cursor=pointer]: "Y"
      - button "Seat 51" [ref=e57] [cursor=pointer]: Z
      - button "Seat 52" [ref=e58] [cursor=pointer]: A
      - button "Seat 53" [ref=e59] [cursor=pointer]: B
      - button "Seat 54" [ref=e60] [cursor=pointer]: C
      - button "Seat 55" [ref=e61] [cursor=pointer]: D
      - button "Seat 56" [ref=e62] [cursor=pointer]: E
      - button "Seat 57" [ref=e63] [cursor=pointer]: F
      - button "Seat 58" [ref=e64] [cursor=pointer]: G
      - button "Seat 59" [ref=e65] [cursor=pointer]: H
    - status
```

# Test source

```ts
  522 | 
  523 | /*
  524 |  * W-I.8 RU-35: master's names stay through 11.2.0 as outputs the carrier writes on the root on a
  525 |  * trigger frame: after an unfold `--dock-expanded-px` is the root's layout extent on the dock's
  526 |  * axis and `--dock-plate-cross-px` its cross extent; after a fold `--dock-collapsed-px` is the
  527 |  * folded extent; each within 0.5 px.
  528 |  */
  529 | for (const axis of ["horizontal", "vertical"] as const) {
  530 |     test(`RU-35 · ${axis} · the outputs read the root's extents after an unfold and after a fold`, async ({ page }) => {
  531 |         await page.setViewportSize(viewport(1440));
  532 |         await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=stale-endpoint&pin=&axis=${axis}`);
  533 |         await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
  534 |         const settled = (p: string) =>
  535 |             page.waitForFunction((q) => {
  536 |                 const el = document.querySelector(".glass-dock");
  537 |                 return !!el && el.classList.contains(q) && !el.hasAttribute("data-morphing");
  538 |             }, p);
  539 |         const read = () =>
  540 |             page.evaluate((vertical) => {
  541 |                 const el = document.querySelector<HTMLElement>(".glass-dock")!;
  542 |                 const v = (k: string) => Number.parseFloat(el.style.getPropertyValue(k));
  543 |                 const r = el.getBoundingClientRect();
  544 |                 return { along: vertical ? r.height : r.width, cross: vertical ? r.width : r.height, expanded: v("--dock-expanded-px"), collapsed: v("--dock-collapsed-px"), plateCross: v("--dock-plate-cross-px") };
  545 |             }, axis === "vertical");
  546 |         const call = (name: string) => page.evaluate((n) => (window as unknown as Record<string, () => void>)[n](), name);
  547 |         await settled("collapsed");
  548 |         await call("__expand");
  549 |         await settled("expanded");
  550 |         const open = await read();
  551 |         expect(Math.abs(open.expanded - open.along), JSON.stringify(open)).toBeLessThanOrEqual(0.5);
  552 |         expect(Math.abs(open.plateCross - open.cross), JSON.stringify(open)).toBeLessThanOrEqual(0.5);
  553 |         await call("__collapse");
  554 |         await settled("collapsed");
  555 |         const folded = await read();
  556 |         expect(Math.abs(folded.collapsed - folded.along), JSON.stringify(folded)).toBeLessThanOrEqual(0.5);
  557 |         expect(Math.abs(folded.plateCross - folded.cross), JSON.stringify(folded)).toBeLessThanOrEqual(0.5);
  558 |     });
  559 | }
  560 | 
  561 | // O-101a, 10.1.2 critique b2 D-2. A constant pane wider than the narrow host (scene
  562 | // `overflow`: 20 seats, natural span 960, so the run scrolls at 390 and fits at 1440),
  563 | // with the HOST changing during the morph rather than the pane. No observed box but the
  564 | // host moves while the root is held at its reservation. Same sequences and assertions
  565 | // as the O-101 cells above. RED on 10.1.1 and on the round-1 cure, whose per-posture
  566 | // frame (root less natural span) encoded the old host: 976 reserved for 390 with the
  567 | // document at `scrollWidth` 683, and 390 reserved for 976, then a 586 px snap at settle.
  568 | for (const [from, to] of [
  569 |     [1440, 390],
  570 |     [390, 1440],
  571 | ] as const) {
  572 |     for (const sequence of ["collapsed", "reversal", "mid-expand"] as const) {
  573 |         test(`O-101a · a host change during the morph · ${sequence} (${from}->${to})`, async ({ page }) => {
  574 |             const seq = await driveStaleEndpoint(page, "horizontal", from, to, sequence, "overflow");
  575 |             const rest = seq[seq.length - 1];
  576 |             expect(rest.morphing).toBe(false);
  577 |             // W-I.8 RU-112: the reservation read (the root's box) is restated to the plate.
  578 |             expectPlateLanding(seq);
  579 |             const over = seq.filter((f) => f.scroll > f.client);
  580 |             expect
  581 |                 .soft(
  582 |                     over.length,
  583 |                     `frames with the document scrolling, of ${seq.length} (max ${Math.max(0, ...over.map((f) => f.scroll))}, client ${rest.client})`,
  584 |                 )
  585 |                 .toBe(0);
  586 |         });
  587 |     }
  588 | }
  589 | 
  590 | // 10.1.2 critique b2 D-1. A capture lays panes out to read an endpoint; it must leave a
  591 | // scrolled run where it is. Scene `scroll`: an always-open dock whose run scrolls, scrolled
  592 | // to an interior rest, then one seat's text changes (a MutationObserver capture) and one
  593 | // seat widens (a ResizeObserver capture). The text change leaves the offset; the resize
  594 | // moves it only by the engine's own re-snap, never to the leading edge. RED on the
  595 | // round-1 cure in WebKit (312 -> 24 at 390, 312 -> 0 at 1440); GREEN on 10.1.1.
  596 | for (const [width, n] of [
  597 |     [390, 20],
  598 |     [1440, 60],
  599 | ] as const) {
  600 |     test(`O-101 · a capture keeps a scrolled run's scroll position (${width})`, async ({ page }) => {
  601 |         await page.setViewportSize(viewport(width));
  602 |         await page.goto(`/tests-visual/release-10-1-2/harness.html?scene=scroll&n=${n}`);
  603 |         await page.waitForFunction(() => (window as unknown as { __ready?: boolean }).__ready);
  604 |         await page.locator('[data-witness="seat-0"]').waitFor();
  605 |         await page.waitForTimeout(600);
  606 |         const frames2 = () =>
  607 |             page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  608 |         const offset = () => run(page).evaluate((el) => el.scrollLeft);
  609 |         await run(page).evaluate((el) => el.scrollTo({ left: 300, behavior: "instant" }));
  610 |         await page.waitForTimeout(400);
  611 |         const at = await offset();
  612 |         expect(at, "the run scrolled to an interior rest").toBeGreaterThan(0);
  613 | 
  614 |         await page.evaluate(() => (window as unknown as { __tick: () => void }).__tick());
  615 |         await frames2();
  616 |         await page.waitForTimeout(200);
  617 |         expect(await offset(), "after a seat's text changed").toBe(at);
  618 | 
  619 |         await page.evaluate(() => (window as unknown as { __grow: () => void }).__grow());
  620 |         await frames2();
  621 |         await page.waitForTimeout(200);
> 622 |         expect(await offset(), "after a seat resized").toBeGreaterThanOrEqual(at);
      |                                                        ^ Error: after a seat resized
  623 |     });
  624 | }
  625 | 
```