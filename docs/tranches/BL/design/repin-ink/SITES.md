# The firm plate's ink and the reduced-motion fades: what the four sites see

Hi,

This change to glass for 11.1.2 does four things:

- it firms the narrow plate a little and gives it a muted ink of its own, so every line on a phone's Select sheet and dock menu reads at 5:1 or more over any page;
- it sets a menu's shortcut in the muted ink at full opacity, like its label, in place of the row's ink at 60 %;
- under reduced motion, it turns tw-animate's entrances and exits into fades, and makes glass's chevrons cross-fade instead of turning;
- it lets a Configurator layer fade its rows in at their new height instead of cutting.

The tooltip needed no change: on 11.1.1 its first frame already paints at opacity 0, on hover and on focus.

Everything below was measured on glass's own test page in headless Chromium and Playwright WebKit, light and dark: at 390 wide for the plate, and at 1280 for motion. None of it was measured on your builds, so each site has one thing I'd like you to check.

## Colour

**The firm plate.** Below 30rem the narrow Select and a dock's menu sit on the firm plate. Its glass level moves from 0.35 to 0.25, so a page moves the plate's ground about 30 % less, and the plate seats its own muted ink:

- in light, glass's strong muted rung darkened from 28 % to 22 % lightness;
- in dark, the strong muted rung as it stands.

It is still glass, tinted by what is behind it. The Select's descriptions and your specimen captions both read the muted token, so they take the new ink. On c62g your floating ink pair skips the firm plate (`.glass-floating:not([data-plate="firm"])`), so the captions need no change there. On master the rule is still `:not([data-surface="opaque"])`, which covers the firm plate and outranks glass's seat, so keep c62g's form when it merges.

The contrasts of the Select's descriptions, read off painted pixels the way your plate-ink tool reads them:

| Scheme | Page | 11.1.1 | 11.1.2 |
|---|---|---|---|
| light | oklch(0.25 0.1 260) | 2.61:1 | 5.46:1 |
| light | oklch(0.92 0.06 95) | 4.15:1 | 7.51:1 |
| dark | oklch(0.25 0.1 260) | 7.41:1 | 8.94:1 |
| dark | oklch(0.92 0.06 95) | 3.79:1 | 5.53:1 |

Across nine pages, the Select's descriptions, a menu's label and its shortcuts included, the lowest line on the plate now reads 5.01:1. That is in light over a black page, on a highlighted menu row. In dark the lowest is 5.13:1, over a white page. Row names rise too, to 6.33:1 at the lowest.

**The space-sheet spec.** I read both of its cases in the spec's own composited model:

- in the light case (oklch(35% 0.12 250)), the lowest caption is 2.65:1 on 11.1.1, with 6 of 12 lines under 4.5:1, and 5.63:1 on 11.1.2, with none under;
- in the dark case (oklch(90% 0.1 95)), 3.75:1 with 6 under, and 5.65:1 with none.

**Menus.** The card menu's shortcuts ("offline", "public", the version count) now take the plate's muted ink at full opacity. On a desktop menu your floating pair seats that ink, so they read in the ink you certified, not the row's ink at 60 %.

**Reduced motion.** The Select's chevron, the dock select trigger's and the Accordion's now cross-fade their two states over about 120 ms. Before, they flipped in a single frame.

**Not in this change.** Four items you sent are separate pieces of 11.1.2, each with its own note:

- leave-finished arriving at a Dialog's close rather than after its exit;
- a closing Select's rows taking a press;
- the Blob rows;
- the stretched exit on the slow lane.

**Could you** run plate-ink with `INK_SEL=.specimen-caption`, and `e2e/smoke/mobile/space-sheet.spec.ts`, on the 11.1.2 build? Both should pass where 11.1.1 failed.

## keyframes

**The channel controls' timeline host.** It carries `animate-in fade-in slide-in-from-right-2 duration-fast`. Under reduced motion it now fades in place on a 150 ms clock and does not slide: glass caps tw-animate at 150 ms there, so `duration-fast`'s 200 ms becomes 150. On 11.1.1 the same classes landed in one frame.

**The Configurator layers and chevrons.** Under reduced motion:

- a layer opening takes its full height at once and fades its rows in over about 120 ms;
- a layer closing fades its rows out first, and then gives up its height;
- the layer, Select and dock trigger chevrons cross-fade instead of turning.

**Your dock menu.** The `?` hint and the Skin label sit on the firm plate at 390. Both now read 5:1 or more over any page. The hint used to be the row's ink at 60 %, which read as low as 2.9:1 there. The timeline's undo and redo shortcuts take the same muted ink.

**The embed's weight.** glass's stylesheet grows by 955 bytes (220 gzip), most of it the new reduced-motion rules. The embed's sheet was 401,779 bytes on 11.1.1 and would come to about 402,734 against the 400,000 bound. So this change moves the embed check further from passing, not closer. Style entries by part, so a slice imports only what it draws, are new API, and I'm naming them for a later minor, not 11.1.2.

**Not in this change.** The halo that keeps its opacity while you fade the sheet, and the Dialog exit's frame stepping.

**Could you** film the timeline host and one ConfiguratorLayer under reduced motion on the 11.1.2 build? They should show a fade with no slide and no jump.

## fourier

**Chevrons and layers.** The Select triggers, the dock select triggers and the ConfiguratorLayers behave as on keyframes under reduced motion: the chevrons cross-fade, and a layer fades its rows in at its new height. The line under a layer still takes its new place in one frame, on open and on close. Whether a size change should ease under reduced motion is still the owner's open question, so this change leaves it.

**Your own chevrons.** The dock's Sections chevron, the table of contents' disclosures and the drawer's Contents chevron are your own pairs. They keep the clock you gave them.

ContourSettings' Advanced chevron and CoefficientsSpectrum's expand glyph see no change on 11.1.2:

- the Advanced chevron turns by utilities (`transition-transform rotate-90`), and glass's reduced-motion layer still zeroes that to a one-frame flip;
- the expand glyph still swaps `ChevronUp` for `ChevronDown` at every setting.

A single glyph has no second face, so no layer rule can fade its turn. The same pair you built for the dock and the table of contents is the way for both, for now. glass's own chevron draws both faces, and offering it as an export is new API for a later minor.

**Layer order.** Your order puts `glass-overrides` before `reduced-motion`. glass's new rules in `reduced-motion` reach only glass's own chevron and tw-animate's classes, and the site uses no tw-animate classes of its own.

**The firm plate.** A narrow Select with descriptions, and the labels in the plot tools menu and the account menu (both open from a dock trigger), take the new ink at 390, as on colour.

**Not in this change.** The tap at the trigger's place that picks a row of the leaving sheet, and the leaving menu riding its re-laid trigger. Both are their own pieces of 11.1.2.

**Could you** check that the equation column's three layers open and close under reduced motion with the rows fading?

## daraksha

**What it draws.** daraksha uses no Select, Accordion, Configurator or tw-animate classes, and no dock trigger, so nothing it draws changes except the clasp's menu at 390. If that menu sits on the firm plate, the plate is a little firmer and its rows read higher. It carries no label or shortcut.

**The budget.** I built origin/master with glass at 11.1.1, then with this change, and ran `check-budget.mjs` (gzip -9):

| Set | Cap | 11.1.1, your reading | 11.1.1, glass built from its tag | 11.1.1 with this change |
|---|---|---|---|---|
| Scripture, eager | 129,024 | 129,753 | 129,768 | 129,773 (749 over) |
| Total JS | 491,520 | 493,456 | 493,584 | 493,592 (2,072 over) |

The first two columns are the same source. glass built from its tag in a plain tree comes out 15 bytes larger on Scripture and 128 in total than the published tarball you installed, so compare the last two columns with each other.

Name, Portraits, Colour and Motion stay under their 128,000 caps. The highest is Portraits, at 125,575.

This change moves no rendered byte of your JS: every chunk's modules render to the same bytes. The gzip moves of a few bytes are chunk names. I looked for weight glass could drop without new API, and none was left:

- leave-finished comes into the entry only with the tooltip, which emits it;
- the dock's search is not in your build at all.

**The run mark.** Made an opt-in import, it would return 681 bytes on Scripture and 739 in total (measured with a build that leaves it out). Scripture would still be 64 bytes over and the total 1,349 over, so that does not fit on 11.1.2 either.

Three other dock features could become opt-in imports in the dock's redesign minor, along with the run mark. daraksha uses none of them:

- the gliding plate behind `aria-current`;
- a collapsed dock that is only its persistent controls;
- the collapsed glyph with a reading.

Their bytes are not measured yet.

**Could you** hold the bump until that minor lands? I'll send the numbers per route as soon as the split exists.

Thanks,
Mike
