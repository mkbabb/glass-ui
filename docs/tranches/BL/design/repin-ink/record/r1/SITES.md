# The firm plate's ink and the reduced-motion fades: what the four sites see

Hi,

This change to glass for 11.1.2 does three things:

- it gives the narrow Select's firm plate a muted ink of its own;
- under reduced motion, it turns tw-animate's entrances and exits into fades and makes the disclosure chevrons cross-fade instead of turning;
- it lets a Configurator layer fade its rows in at their new height instead of cutting.

The tooltip needed no change: on 11.1.1 its first frame already paints at opacity 0, on hover and on focus.

Everything below was measured on glass's own test page at 390 wide, in headless Chromium and Playwright WebKit, light and dark. None of it was measured on your builds, so each site has one thing I'd like you to check.

## Colour

**The firm plate.** The narrow Select's descriptions and your specimen captions both use the muted token, and the firm plate now sets that token for itself. Your floating ink pair already skips the firm plate, so the captions take the new ink with no change on the site.

The contrasts, read off painted pixels the way your plate-ink tool reads them:

| Scheme | Page | 11.1.1 | 11.1.2 |
|---|---|---|---|
| light | oklch(0.25 0.1 260) | 2.61:1 | 5.01:1 |
| light | oklch(0.92 0.06 95) | 4.15:1 | 7.96:1 |
| dark | oklch(0.92 0.06 95) | 3.79:1 | 5.03:1 |

The lowest reading anywhere is 4.64:1, in light over a black page. In dark over a white page it is 4.53:1. The row names keep the contrast they had.

**The space-sheet spec.** I read its light case (oklch(35% 0.12 250)) in the spec's own composited model. On 11.1.1 the lowest caption is 2.65:1, with 6 of 12 lines under 4.5:1. On 11.1.2 it is 5.09:1, with none under.

**Reduced motion.** The Select's chevron, the dock select trigger's, and the one Accordion's now cross-fade their two states over 120 ms. Before, they flipped in a single frame.

**Not in this change.** Four items you sent are separate pieces of work:

- leave-finished arriving at a Dialog's close rather than after its exit;
- a closing Select's rows taking a press;
- the Blob rows;
- the stretched exit on the slow lane.

**Could you** run plate-ink with `INK_SEL=.specimen-caption`, and `e2e/smoke/mobile/space-sheet.spec.ts`, on the 11.1.2 build? Both should pass where 11.1.1 failed.

## keyframes

**The channel controls' timeline host.** It carries `animate-in fade-in slide-in-from-right-2 duration-fast`. Under reduced motion it now fades in place on a 150 ms clock (glass caps tw-animate at 150 ms there) and does not slide. On 11.1.1 the same classes landed in one frame.

**The Configurator layers and chevrons.** Under reduced motion, a layer opening takes its full height at once and fades its rows in over about 120 ms. A layer closing fades its rows out first and then gives up its height. The layer, Select and dock trigger chevrons cross-fade instead of turning.

**The embed's weight.** glass's stylesheet grows by 1,001 bytes (228 gzip). Most of that is the new reduced-motion rules. The embed's sheet was 401,779 bytes on 11.1.1 and would come to about 402,780 against the 400,000 bound. So this change moves the embed check further from passing, not closer. Style entries by part, so a slice imports only what it draws, are new API. I'm naming them for a later minor, not 11.1.2.

**Not in this change.** The halo that keeps its opacity while you fade the sheet, and the Dialog exit's frame stepping.

**Could you** film the timeline host and one ConfiguratorLayer under reduced motion on the 11.1.2 build? They should show a fade with no slide and no jump.

## fourier

**Chevrons and layers.** The Select triggers, the dock select triggers and the ConfiguratorLayers behave as on keyframes under reduced motion. The chevrons cross-fade, and a layer fades its rows in at its new height.

**The site's own disclosures.** `.contents-chevron` and the table of contents' disclosure icon are the site's own, and they keep the clock you gave them.

**Layer order.** Your order puts `glass-overrides` before `reduced-motion`. glass's new reduced rules sit in `reduced-motion` and reach only glass's chevron and tw-animate's classes, and the site uses no tw-animate classes of its own.

**The firm plate.** Any narrow Select with descriptions picks up the new ink as it does on colour.

**Not in this change.** The tap at the trigger's place that picks a row of the leaving sheet.

**Could you** check that the equation column's three layers open and close under reduced motion with the rows fading, and with no jump in the column below them?

## daraksha

**What it draws.** daraksha uses no Select, Accordion, Configurator or tw-animate classes, so nothing it draws changes.

**The budget.** I built origin/master with glass at 11.1.1, then with this change, and ran `check-budget.mjs` (gzip -9):

| Set | Cap | glass 11.0.2 | 11.1.1 | 11.1.1 with this change |
|---|---|---|---|---|
| Scripture, eager | 129,024 | 127,944 | 129,769 | 129,774 (750 over) |
| Total JS | 491,520 | 489,586 | 493,608 | 493,553 (2,033 over) |

Name, Portraits, Colour and Motion stay under their 128,000 caps (the highest is Portraits, at 125,570).

This change adds nothing to the JS: +5 bytes on Scripture and −55 in total. I looked for weight glass could drop without new API, and none was left:

- leave-finished already comes into the entry only with the tooltip, which emits it;
- the dock's search is not in your build at all.

**The run mark.** Made an opt-in import, it would return 681 bytes on Scripture and 739 in total (measured with a build that leaves it out). Scripture would still be 64 bytes over and the total 1,349 over, so the move does not fit on 11.1.2 either.

Three other dock features could become opt-in imports in the dock's redesign minor, along with the run mark. daraksha uses none of them:

- the gliding plate behind `aria-current`;
- a collapsed dock that is only its persistent controls;
- the collapsed glyph with a reading.

Their bytes are not measured yet.

**Could you** hold the bump until that minor lands? I'll send the numbers per route as soon as the split exists.

Thanks,
Mike
