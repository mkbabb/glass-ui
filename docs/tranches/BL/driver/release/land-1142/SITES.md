# 11.4.2's letters, one per site

Each site was read on 2026-12-29 with `git show` and `git grep` at the refs below. On that evening I ran `git fetch` in atlas's, value.js's, keyframes.js's, fourier's and daraksha's repositories, which moves their remote branches' refs and no file; the refs below stood. Nothing else was changed in any site, and no site has been run on 11.4.2.

| Site | Read at | glass | What reaches it |
| --- | --- | --- | --- |
| atlas and /school-grades | atlas `b8f85a55` (`.u-build/r13-atlas`); sci-report `u/school-grades-p3` `de4a2c964` | ^11.3.0; 11.3.1 | all four rows |
| value.js and color | `origin/master` `b447e4304`, `val-431` `8d68b2a4f` | 11.1.0 | the Slider, the Select |
| keyframes.js | `origin/master` `fae4b7c4`, `kf662` `d1265c38` | 11.1.0 | the Slider, the Select |
| fourier | `origin/master` `8fa4188`, `f62g` `fdee343` | 11.1.0; 11.1.4 | the Slider, the Select |
| daraksha | `origin/master` `33b37e7` | 11.1.4 | the two docks' small Sliders |
| gaggle | `site-r-w6` `fde26852` | 11.2.2 | keys in the ledger and the tables, one Select |

No letter goes to Home Assistant (`master` `51923de42`) or the invitation (`refine` `ee04388`): neither uses a Slider, a Select or a DataTable. Fourier's four admin tables aren't selectable, so no key moves in them.

The brief named `~/Programming/.u-build/lv-atlas` as atlas's live line; it isn't on this machine any more, so the newest atlas worktree was read instead.

## atlas

Hi,

Glass 11.4.2 is ready to go out: a patch on 11.4.1 with the two fixes you asked to have ahead of 11.5.0, and one for the row that went off the screen. It goes to npm after 11.4.1. If it's there by noon on Tuesday 5 January, please take it into rc.13; if not, take it in a later cut. Nothing is added, removed or renamed. At the usual text sizes your pages should look as they do now, with one place to change, the map key's Select below.

What it fixes:

- **The row a key moves to comes into view.** ArrowDown, ArrowUp, Home and End now scroll the focused row in by the least distance: in the table's own box first, clear of the header that sticks there, and then in the page. It holds in the table and in the cards. Nothing moves sideways, a row already in view stays put, a held key keeps up, and a press on a row still scrolls nothing.
- **A Slider takes a press at least 24px across under a mouse**, on its band and on each thumb. Nothing it draws changes size. A box that scrolls counts that target, so one that ends right at a medium slider's edge can now scroll 2px (6px for a small one). I looked at the boxes round the sliders in your filters, the weight dials and the What-if band, and none ends there: the filter drawer has 8px under its last field, and the other two have their numerals under the slider.
- **A Select grows with its text.** At twice the text size the value wraps and the trigger gets taller. A Select keeps its height at the usual sizes, apart from a few cases the changelog lists. I found one of them in your code.
- **The motion README covers `data-latch` where glass hides nothing.** It's written under Reduce Motion, in print and in forced colours too. For a rule of yours that leaves something undrawn while a unit is out, the media query is `screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)`.

One line to change in /school-grades: add the class `h-auto` to the `SelectTrigger` in `year/map/MapLegend.vue`. Its height is `auto` in your own CSS, and there 11.4.2 takes the block padding away under a mouse. On one line the 32px `min-block-size` still decides the height, but where the words wrap the trigger comes out 8px shorter. With the class it's the height it is today, on one line or more. Your other triggers have no block padding or a height of their own, so they don't change.

What you can take out, and what to keep, in /school-grades:

- `keepInBox` in `lib/GradesTable.vue` can go, with its `@focusin`. Glass now does what it did. Your `scroll-margin-block: 56px 8px` on the rows can stay: glass counts it, and doesn't add the header's height to it.
- Keep `keepKeyed` in `year/table/SchoolsTable.vue`. It clears your control row and a phone's bar at the foot, which glass can't see, and it shows the row's card after the scroll. Glass reads the margins it sets, so the two should agree on where the row lands. If you'd rather drop its scroll, `scroll-padding-top` and `scroll-padding-bottom` on the page would tell glass about both bars.
- Your 24px `::after` on the slider's thumb still wins over glass's, so it can stay or go. Without it a thumb's target is larger than 24px.
- The triggers in `EcfFilter.vue` carry `min-h-[44px]` and no height, so they stay at 44px when the text grows. Add `h-auto` and they grow too, still 44px at the usual size.

The published files that change from 11.4.1:

- `dist/data-table.js`, and `dist/components/data-table/composables/revealRow.d.ts`, which is new and not for import
- `dist/components/slider/styles.css`
- `dist/select.js` and `dist/slider.js`
- `dist/styles/glass/control.css` and `dist/styles/components.css`

The sources that change from 11.4.1:

- `src/components/data-table/DataTable.vue` and `src/components/data-table/composables/revealRow.ts`
- `src/components/slider/Slider.vue` and `src/components/slider/styles.css`
- `src/components/select/SelectTrigger.vue` and `src/styles/glass/control-surfaces.css`
- `src/composables/motion/README.md`

`--radius-surface` stays as you have it at your root until 12.0.0, and the foot inset and `collisionPadding` come with 12.0.0.

Could you check three things once you're on it?

- Thirty presses of ArrowDown in the schools table at 1440: does the row stay on the screen?
- End in `SourceDataBrowser.vue`. It has its own key handler, and glass's runs after it on the same key. Glass knows only the rows that are drawn, so it could take the focus, and now the scroll, to the last of those and not to the last row.
- The map key's Select at a width where its words wrap.

And please tell me whether 11.4.2 made it into rc.13.

Thanks,
Mike

## value.js and color

Hi,

Glass 11.4.2 is a small patch on 11.4.1. Nothing is renamed or removed, and there's nothing to change on your side.

- Under a mouse, a press now reaches your small sliders 24px across, where it was 12. The sliders look the same. The target runs 6px past the band above and below, so a control set closer than that gives up a little of its near edge.
- The needle you draw in each channel thumb's `::after` stays where you put it. Glass uses the same pseudo-element for the thumb's reach, and your rule wins.
- Your Selects grow when a reader enlarges the text, so the value wraps where it used to be cut. At the usual sizes they keep their heights, and the colour-space title, which is `h-fit`, keeps its own.
- A box that scrolls counts a slider's target, so one that ends right at a small slider's edge can now scroll 6px. Your panes have padding under their last row, so I don't expect it there. If you see it, 6px of padding above and below the slider ends it.

I read these from your code and haven't run your site on 11.4.2. Would you look at the channel needles once you're on it?

Thanks,
Mike

## keyframes.js

Hi,

Glass 11.4.2 is a small patch on 11.4.1, with nothing for you to change.

- Under a mouse, a press now reaches a slider's band and its thumb at least 24px across. The medium ones, the transport's scrub among them, took 20. They look the same.
- The "Channel to edit" Select and your others grow when a reader enlarges the text, so the value wraps where it used to be cut. At the usual sizes their heights don't change.

Thanks,
Mike

## fourier

Hi,

Glass 11.4.2 is a small patch on 11.4.1, and it asks nothing of you.

- Under a mouse, a press now reaches your medium sliders 24px across, where it was 20. They look the same, and your 44px on touch is as it was.
- Your Selects grow when a reader enlarges the text. The value wraps where it used to be cut, except in the Easing select: its `truncate` class should keep it to one line with an ellipsis. At the usual sizes they all keep their heights.
- A box that scrolls counts a slider's target, so one that ends right at a medium slider's edge can now scroll 2px. I didn't trace every panel that holds your control rows. If a scrollbar turns up in one, 2px of padding under the last slider ends it.

Thanks,
Mike

## daraksha

Hi,

Glass 11.4.2 is a small patch on 11.4.1. One thing in it reaches you: the Time slider in the name dock, and the one in the portraits dock, now take a press 24px across under a mouse, where they took 12. They look the same, and nothing in either dock moves. The target runs 6px past the slider above and below, which is still inside the row your dock buttons make.

Thanks,
Mike

## gaggle

Hi,

Glass 11.4.2 is a small patch on 11.4.1, with nothing for you to change.

- In the ledger and the other tables with rows you can select, the arrow keys, Home and End now bring the focused row into view. Before, the focus could go below the screen. Glass reads the `scroll-padding` you set on the page, so a row stops under your view bar and not behind it.
- Your own j, k, PageUp and PageDown work as before.
- The ledger's order Select grows when a reader enlarges the text, and keeps its height at the usual sizes.

Would you try End, then Home, in a long ledger once you're on it?

Thanks,
Mike
