# What each site sees

These go out with the library minor that follows 11.4.0. Each letter stands on its own.

## atlas

Hi atlas,

The next minor after 11.4.0 recuts glass's light plate: it is the theme's card now, at a high alpha, and no longer a dark ink. You already ink your glass with your own card and paper and set your own base, so your rungs keep the alphas they have today.

What you will see: menus, popovers and hints on glass's own plate are denser in both themes, so their words hold over a map. A highlighted menu row is a warm amber tint where it was grey. A Select trigger draws the same edge as an Input; the three places in `containers.css` (136, 142 and 160) where you clear the control fill keep it clear. Control edges go from 48% to 55% ink. In light, a primary Button that wears glass's own fill turns tan.

There is no line for you to change. If you compare screenshots of menus or Selects, retake them on the new version.

Thanks,
Mike

## sci-report

Hi sci-report,

The next minor after 11.4.0 makes light glass warm paper where it was a grey wash, and puts a Select trigger and an Input on one field fill.

One line for you. School grades gives its controls the card by setting `--glass-plate-quiet` in `dashboards/school-grades/styles/grades-tokens.css` (line 227 on the grades branch, 224 on the r12 branch). Controls no longer read that token, so add this beside it when you take the version:

`--control-surface-bg: var(--grades-card);`

Without it your Selects and toggles take glass's cream field fill in place of white. Your rims, your hover fill and EddieDiff's clear controls are your own, and stay.

Elsewhere you will see warmer light cards and menus, an amber highlighted row, and denser menus in dark.

Thanks,
Mike

## value.js

Hi value.js,

This is the one you have been waiting on: the grey light plate is gone in the next minor after 11.4.0. In light the plate is the card at `.892` to `.972`.

Please change one thing in the same commit as the version. `demo/color-session/ink.ts` picks your pane ink against its own copy of glass's plate, `PRODUCER_VEIL`, and that copy still describes the grey one. Over a dark colour in light it would pick a cream ink, and the pane is now paper: I read a field's words at 1.05:1 there, where 11.4.0 gives 10.28:1. In `PRODUCER_VEIL`:

- the light ink becomes your card, `hsl(30 85% 97%)`;
- the light base becomes `0.972`;
- in light the floating rung is `Math.min(base + step, 0.892)`. The dark numbers are the same.

I ran your file with those three changes over dark, middle and light grounds, and it picked your dark ink every time. Two tests describe the old plate and change with it:

- `test/ink-real-composite.test.ts`, lines 86 to 115: the light `--glass-veil-ink` is now `var(--card)`, so resolve it before you parse it. `--glass-veil-dock` reads `min(var(--glass-veil-base) - 1 * var(--glass-veil-step), var(--glass-bound))`.
- `test/ink.test.ts`, near line 141: the light ink again.

The dark part can wait. A dark card can hold itself at lightness 0.40 or under, but only where the page tells it how bright the backdrop is, through `--glass-backdrop-luma`, and I found nothing in your code that sets it. Until you do, a dark card over your bright band looks as it does today. Once you set it on the card's parent, I read the muted words at 5.4:1 and up over white, tan, blue and a hot red. At that point your dark aurora band could lift its cap from 0.55 toward 0.98, and the jump at the seam would go with it. I have not run your seeds, so please run them before you move the cap.

Your field fill in `shell.css` and `GenerateControls.vue` now reaches the Selects and toggles in the same pane as well as the Inputs, with no line from you. A pressed toggle can take a colour: `--toggle-tint` on the item or the group.

The login and `@user` pills are no longer clipped to a square plate (that came in 11.1.0), and their hover is now ink on the warm dock.

Thanks,
Mike

## keyframes.js

Hi keyframes.js,

You set none of glass's plate values, so you take the whole new look with the next minor after 11.4.0 and have nothing to change. Light docks, cards and menus read as warm paper. A Select and an Input beside each other are one field. The highlighted menu row is amber, and the red "Clear all" in your menu is a lighter red in dark so it reads over a bright page. In light your primary Buttons are tan and the secondary ones cream.

If you would like a pressed toggle to carry a colour, put `--toggle-tint: <colour>` on the item. I tried it with pure red, magenta, blue, yellow and white among others, at rest and hovered, on the page and in a popover, and the words read 4.9:1 or better every time. They keep the colour's hue, and in dark they come out as a pale version of it.

Thanks,
Mike

## fourier

Hi fourier,

Two things you asked for are in the next minor after 11.4.0.

The tier numerals can be read. On your admin banner's ground, the featured numeral goes from 1.38:1 to 5.06:1 and the saved one from 2.45:1 to 5.02:1 in light. Dark is as it was. Those are your pairs `GAB-1[--tier-featured value]` and `GAB-1[--tier-saved value]`, so you can take both off the held list in `producer-held.json`. The crown and the tier marks darken with them.

Your basis colours can come back to the configurator. Put `--toggle-tint` on each ToggleGroupItem, for example `:style="{ '--toggle-tint': basis.color }"`, and the pressed item takes the colour in its fill, rim and words, at 4.5:1 or better in both themes, in a popover too.

Your `.hue-chip` rules in `web/src/style.css` go on working as they are, so take the line above only if you want to drop them. I copied them onto a card to check. In dark your red chip's words go from 5.06:1 to 5.15:1, and in light from 3.45:1 to 5.80:1, because the chip now stands on warm paper.

You have nothing you must change. Light docks, cards and menus turn from grey to warm paper, and the red Delete in your admin menus is a lighter red in dark.

Thanks,
Mike

## daraksha

Hi daraksha,

In the next minor after 11.4.0 glass's light plates are warm paper at a high alpha. Your popovers in dark are denser, so their words hold over a bright picture. I looked for the warm glow behind a dark popover and it is gone; it left over 10.1.5 and 11.1.2, and I read the plate and the page round it as flat.

One line to change, in two files: `src/shell/ControlsSeat.vue:203` and `src/shell/SiteDock.vue:380` set `--glass-veil-dock: var(--glass-veil-base)`. That base is `0.972` in light now, which makes those docks almost solid. Use this instead:

`--glass-veil-dock: min(var(--glass-veil-base), var(--glass-bound));`

Dark keeps today's `0.18`. In light it gives `0.892`.

`e2e/dock.spec.ts` checks that the dock's rung is at least the base and under 0.5. In light both ends of that move: check that it is at least `--glass-bound`, and keep the 0.5 for dark.

Thanks,
Mike

## gaggle

Hi gaggle,

The next minor after 11.4.0 makes light glass warm paper, solid behind a Dialog, and your dark popup and dock inks stay as they are. Your dock tiers in light read the overlay rung, so they turn from grey to cream. The redesign kit sets `--glass-veil-base: 1` for solid paper; its cards, sheets, menus and dock stay solid in both themes.

One change, in `dashboard/scripts/check/palette.mjs`. `glassVeil()` reads a plain `oklch()` for `--glass-veil-ink`, and in light that is now `var(--card)`, so the script stops with "no plain --glass-veil-ink". For the light ink, read `--card` from glass's `color-radius.css` (`hsl(30 85% 97%)`, or `oklch(0.980 0.010 58)`), and cap the light rung at 1: a Dialog's base plus one step comes to 1.012, which paints solid.

Thanks,
Mike

## Home Assistant

Hi Home Assistant,

When you take the next minor after 11.4.0, run `npm run theme` in `frontend` and commit what it writes in the same change. Your theme file holds glass's old dark veil ink, and glass now paints the light veil at `.972`, so a light card would come out nearly black until the theme is written again. `gate:theme-drift` will ask for it too. Your codegen follows `var(--card)`, so nothing in the script needs to change.

One more to look at. Your tiles set their own white veil in light (`frontend/src/tiles/css/plate.css:22`), and at the new base they are almost solid white. To keep today's thinner tile, set `--glass-veil-resting: 0.14` on `.plate`. That is the strength a Card reads, and with it I get today's colour back exactly. (`--glass-veil-base` does nothing there: it is only read at the root.)

Dark moves a little too. Your cards draw in shadow roots, and there a dark card has been painting at light's `0.14` instead of dark's own `0.18`. It gets the `0.18` now, the strength your `ha-card-background` already has in dark, and the dark dock goes from `0.10` to `0.14`. I mounted glass the way your kit does, in a `.glass-root.dark` box, and every plate matched a dark page. The line above holds a dark tile at `0.14` as well, so scope it to light if you want the new dark.

Otherwise you will see menus and the dock in light turn from grey to warm paper, and dark menus get denser, with an error line in one a lighter shade of your red. The faces in the dock with no photo (`frontend/src/tiles/css/tabs.css:233`) lay glass's wash over your card, and in light that wash is now the card itself, so they lose the faint grey they had and stand on their ring alone. If you want the grey back, put `color-mix(in oklab, var(--foreground) 6%, transparent)` in the gradient in place of `--glass-plate-wash`. `ha-card-background` reads the resting plate, so your Lovelace cards turn with it. Control edges go from 48% to 55% ink, which is the value to expect in `a11y.spec.ts`.

The changelog mentions a new `glassPowerSyncScript()` for machines with no graphics acceleration. It cannot reach inside a shadow root, so it would do nothing for your cards. On a tablet like that, your `glass-solid` theme already gives you solid ones.

Thanks,
Mike

## slides

Hi slides,

Your decks paint their own cards, tiles and gear menu from `--glass-bg-*` in `src/styles/deck.css`, so none of those change in the next minor after 11.4.0. These do:

- In light the dock goes from a thin grey wash to paper, in your own card colour at `.892`. Over a dark slide it stays dark and thin, at `.14` where it was `.10`.
- The highlighted row in the gear menu is a warm amber tint.
- The locked-deck dialog is solid in light, and its Unlock button is tan.
- Toggles stand on the same cream fill as a text field.
- In the Parkway lab deck, the Expand and Collapse buttons take your stock colour at `.932` in light, where they had `.10`, so they are nearly solid over the map.

If you want those two buttons thin again, set `--glass-veil-quiet: 0.10` on `.slide.npig`, in light only. I tried that line and it gives today's colour back. The dock over the ridge bands sets its own two strengths, so it stays as it is. Nothing else needs a line.

Thanks,
Mike

## The wedding site

Hi,

The invitation keeps its look when it takes the next minor after 11.4.0. Its form fields carry their own fill and edge, and its own popups keep theirs. A glass menu or hint, if one shows, is warmer and denser.

The admin pages set their own glass base, so their panes stay at today's strength. Its Selects take the field fill the Inputs have, and in light a primary Button without its own fill turns tan.

There is nothing to change, and no form or reply is touched by any of this.

Thanks,
Mike

## The wedding tracker

Hi,

The next minor after 11.4.0 turns light glass from grey to warm paper and makes dark menus denser. I have only the deployed page to go by, so please tell me if anything in your own styles sets a glass colour, and I will send the exact line.

Thanks,
Mike

## Gregg

Hi Gregg,

In the next minor after 11.4.0 there is a plate made for text over a chart. On your ChartTip, set:

`--glass-veil-tier: var(--glass-bound);`

The page's ink, its quieter inks and the error red then read 4.5:1 over any mark, light or dark. A colour of your own on the tip, a series name in its line's colour for example, is one to check. That line is yours to take or leave.

You set your own base, so your other panes stay as they are. Menus and hints get denser, and a highlighted row turns amber.

Thanks,
Mike

## speedtest

Hi speedtest,

Light glass is warm paper in the next minor after 11.4.0, and your instrument chassis goes with it: it stands on glass's chassis rung, which goes from `.06` to `.892` in light. If you want the thinner chassis back, set `--glass-veil-chassis: 0.06` and `--glass-veil-ink: oklch(0.28 0.035 70)` on `.instrument-chassis`, in light only. I tried the pair and it gives today's colour back.

The red Delete in your menus is a lighter red in dark, so it reads over a bright page.

The survey's fields keep the fill you gave them. Nothing else needs a line.

Thanks,
Mike

## parkway

Hi parkway,

You set your own glass base and step, so your panes keep the alphas they have when you take the next minor after 11.4.0. Your menus and hints are solid already and stay so. A Select's list gets denser, Selects and Inputs share one fill, and in light a primary Button without its own fill turns tan. There is no line to change.

Thanks,
Mike
