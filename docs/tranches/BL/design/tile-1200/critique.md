# Critique of the option and selection names

## Round 1

Read 2026-12-29 19:11 by an independent critic (claude-opus-5-6), on `cure.patch` 5f961a256385 over a fresh archive of `release/12.0.0` at 5d01bf65a.

**Verdict: holds after fixes.** The Card, Chip and strip rows hold. The perimeter row doesn't hold where a site draws its own border, and three letters give changes that make that worse.

### Blocking

**1. A site's own border takes half the perimeter.** The chosen look is split: the outer pixel is the item's own border in the ink, and `::before` draws only the inner one, under a clear 1px border (`src/styles/glass/control-surfaces.css`, the `::before` rule and the `--control-surface-rim` rule after it). A site that sets a border or a border colour on its items, outside glass's layer, keeps the outer pixel. Contrast with the ground, from the edge inward, Chromium at 2x:

| A site's item | Chosen, outer px | Chosen, inner px | Unchosen, outer px |
| --- | --- | --- | --- |
| no rule of its own, light / dark | 15.7 / 12.5 | 15.7 / 12.5 | |
| `border: 1px solid` gold, as the invitation, light / dark | 1.6 / 8.9 | 15.7 / 12.5 | 1.6 / 8.9 |
| `1.5px` cyan at 22%, as slides, light / dark | 2.1 / 1.4 | 8.1 / 8.5 | 1.5 / 1.4 |
| `border-color: transparent`, as atlas's dock, light / dark | 1.7 / 2.2 | 15.7 / 12.5 | 1.1 / 1.3 |

In dark the gold item's outer edge is the same chosen or not, and the inner pixel is 1.4:1 against it, so the fill still tells them apart. The lane's five `site` cells don't show this: `edgeless` clears the border on the chosen item alone and is asked for 1px, and none sets a border at rest. MIGRATION, the CHANGELOG and three letters all promise 2px.

The cure is in the layer: outside an invalid group, let `::before` draw both pixels (`border: 0; box-shadow: inset 0 0 0 2px var(--_item-ink)`). Tried on the same page, every 1px and 1.5px case above then reads the ink on both pixels, 8.1 or more, in light and dark. An invalid group keeps its clear first pixel for the red edge. Add a cell with a border at rest, one with `border-color: transparent` at rest, and one with a 2px border.

**2. Three letters in SITES.md give the wrong change.**

- **slides** (`CodedTurnBank.vue:171`): the new rule drops `border-color`. `.turnbank__item` at 153 still sets `1.5px` at 22%, so the chosen turn gets that faint line and 1px of ink, not a 2px edge.
- **the invitation** (`RsvpForm.vue:308`, `styles.css:2709`): the same. With those lines gone, `styles.css:2686` keeps the outer pixel in the gilt every answer has. The letter also says `--btn-fill` gives "a deep shade of the fill". In dark that token is `oklch(30% 0.11 4)` and glass lifts it to a lightness of 0.8, which is a pale pink.
- **atlas** (`containers.css:127`): the letter says to delete the underline and "let the edge do it". That sheet opens with the owner's words of 17 December ("too many containers here"), and says the chosen option shows by its weight and a 2px rule under its word. Keeping the underline should be the advice, with `::before { content: none }`. The sheet's `.glass-dock .control-surface { border-color: transparent }` at 135 also leaves 1px there today, not 2.

After the first fix, read each letter again against the site's resting border.

**3. "3:1 or more in any colour" is not true, and no test reads it.** README says it; the CHANGELOG says "in any tone". The perimeter's ink bounds lightness and leaves chroma alone, where the words bound both for this very reason. `color(display-p3 1 0 0)` in a Popover over white, in dark, paints 2.71:1. sRGB red paints 3.22. Over a grid of 4,096 P3 tones, 48 fall under 3:1 on that plate; no sRGB tone does. Bound the chroma in dark as the words' ink does, and add the perimeter to the tone grid in `tests/styles/material-bound.test.ts`, on the plates of the lanes ahead too.

### Not blocking

- **MIGRATION and `strictTemplates`.** It tells a site to turn the option on to find a stray `:selected`. Under it vue-tsc refuses `@click` on glass's own Button, ToggleGroupItem and now `<Chip action>` ("'onClick' does not exist"), so the site gets an error at every handler. Give a search instead.
- **`<Chip :selectable="flag">`** with a plain boolean is refused now, without `strictTemplates` being the cause. No site writes one. MIGRATION should name it.
- **The wedding tracker's census is still open.** The brief asks for it through its desk; LANDING says it was not read. The landing needs it before the census row closes.
- `tests-visual/_r4-shell-config-capture.spec.ts:41` still says `role=group` in its comment.
- The 28 browser unit failures on the lanes ahead fail without this lane too (`readings/aheadonly-browser.log`). They are the landing's.

### What was tried and held

- `cure.patch` applies clean, and the five rows make the same tree. `cure-on-ahead.patch` and its five rows each make the seat's `work` tree on its `ahead` tree. `rows/docs.patch` applies to the branch. The branch's head and the three lanes' files are the ones LANDING names.
- `witness.mjs` on my own builds, Chromium: 680 of 680 on the cure, 266 of 680 on the base.
- `npm run typecheck` is clean. The Card and Chip fixture fails twice on the base, as it should.
- The published Chip was `Record<string, any>` and is its union now. An unset, a bound and a defaulted selectable Chip each keep their state through the new destructure. The Chip tags the sites write, moved to 12.0.0's booleans, pass the check outside `strictTemplates`' own limits.
- The Card carries no role, tab stop or state of its own. The dock's switcher is its own tablist and is untouched. The demo's and the easing picker's strips are named.
- Every file and line in SITES.md exists at its ref and is what the letter says it is, but for the advice above.

### Not read

**No WebKit reading of mine.** My run waited about 35 minutes for the one lock and never got it, so I withdrew it. The seat's logs say 608 of 608 on the cure, and I read those logs only. The next round needs WebKit cells for the border cases above. The lanes ahead were not rebuilt by me either.

My tree is `trees/crit`, 32 MB, a checkout of the cure with two probe pages in `demo/`. Nothing of mine is in it that the next round needs, so it can go with the lane's other trees.
