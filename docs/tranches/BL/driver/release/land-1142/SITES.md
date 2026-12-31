# 11.4.2's letters, one per site

Each site was read on 2026-12-29 with `git show` and `git grep` at the refs below. On that evening I ran `git fetch` in atlas's, value.js's, keyframes.js's, fourier's and daraksha's repositories, which moves their remote branches' refs and no file; the refs below stood. Nothing else was changed in any site, and no site has been run on 11.4.2. On 2026-12-30 I read the Select triggers' rules and the docks again: sci-report at `c301365dc`, the others at the refs below. That night I looked for the Sheet, the Aurora, the Blob and the MusicStaff at the same refs with `git grep`; no site has a MusicStaff.

| Site | Read at | glass | What reaches it |
| --- | --- | --- | --- |
| atlas and /school-grades | atlas `b8f85a55` (`.u-build/r13-atlas`); sci-report `u/school-grades-p3` `c301365dc` | ^11.3.0; 11.3.1 | every row: the table, the Slider, the Select, the docks, the Sheet, the Aurora |
| value.js and color | `origin/master` `b447e4304`, `val-431` `8d68b2a4f` | 11.1.0 | the Slider, the Select, the dock, the Sheet, the Aurora and the Blob |
| keyframes.js | `origin/master` `fae4b7c4`, `kf662` `d1265c38` | 11.1.0 | the Slider, the Select, the docks, the Sheet, the Aurora |
| fourier | `origin/master` `8fa4188`, `f62g` `fdee343` | 11.1.0; 11.1.4 | the Slider, the Select, the docks |
| daraksha | `origin/master` `33b37e7` | 11.1.4 | the docks, the small Sliders in two of them, the Sheet, the Aurora |
| gaggle | `site-r-w6` `fde26852` | 11.2.2 | keys in the ledger and the tables, one Select, the dock, the Sheet, the Aurora |
| Home Assistant | `master` `79105a7d7` | 11.3.0 | its one dock, the Sheet |
| the invitation | `refine` `ee04388` | 11.2.2 | its one dock |

Fourier's four admin tables aren't selectable, so no key moves in them.

The brief named `~/Programming/.u-build/lv-atlas` as atlas's live line; it isn't on this machine any more, so the newest atlas worktree was read instead.

## atlas

Hi,

Glass 11.4.2 is ready to go out: a patch on 11.4.1, dated 31 December, with the two fixes you asked to have ahead of 11.5.0, one for the row that went off the screen, and one for the press your docks announced twice. If it's on npm by noon on Tuesday 5 January, please take it into rc.13; if not, take it in a later cut. Nothing is added, removed or renamed. At the usual text sizes your pages should look as they do now, with one place to change, the map key's Select below.

What it fixes:

- **The row a key moves to comes into view.** ArrowDown, ArrowUp, Home and End now scroll the focused row in by the least distance: in the table's own box first, clear of the header that sticks there, and then in the page. It holds in the table and in the cards. Nothing moves sideways, a row already in view stays put, a held key keeps up, and a press on a row still scrolls nothing.
- **A Slider takes a press at least 24px across under a mouse**, on its band and on each thumb. Nothing it draws changes size. A box that scrolls counts that target, so one that ends right at a medium slider's edge can now scroll 2px (6px for a small one). I looked at the boxes round the sliders in your filters, the weight dials and the What-if band, and none ends there: the filter drawer has 8px under its last field, and the other two have their numerals under the slider.
- **A Select grows with its text**, where its height can. At twice the text size the value wraps and the trigger gets taller. Where your class or CSS holds the height, the value keeps its one line and is cut as it is now. Glass reads that when the trigger mounts, when its class changes, when the window changes size and when a kept tab is shown again, so a rule of yours in a media query counts on both sides of it. A Select keeps its height at the usual sizes, apart from a few cases the changelog lists. I found one of them in your code.
- **A press in a dock is announced once, with the name the seat ends with.** In your plate docks the row now speaks and the plate stays quiet, and it speaks after your handler has changed the name. So this version is the one your section line was waiting for: opening the section menu and choosing from it should write to the row's node alone. Your own "Section 2 of 4" line still speaks as well, so one of the two should go, and I'd keep glass's.
- **A script that writes inline styles costs a page less.** Once the Sheet's stylesheet was on a page, each inline style write anywhere made the browser look back over the written element's ancestors, with no sheet open, and springs, sliders and docks write on every frame. In glass's demo, in Chromium at a phone's size with the processor slowed four times, one write went from 2.7 ms to 0.04. Your bottom sheets look and move as they did.
- **Your Aurora draws less often when nobody touches the page.** Two seconds after the last press, key, move or scroll it draws 30 times a second, and the next input brings the screen's own rate back in the next frame. Its motion keeps its speed. On a 120 Hz screen that took the graphics process on glass's Slider page from about 37% of a core to 10%.
- **The motion README covers `data-latch` where glass hides nothing.** It's written under Reduce Motion, in print and in forced colours too. For a rule of yours that leaves something undrawn while a unit is out, the media query is `screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)`.

One line to change in /school-grades: add the class `h-auto` to the `SelectTrigger` in `year/map/MapLegend.vue`. Its height is `auto` in your own CSS, and there 11.4.2 takes the block padding away under a mouse. On one line the 32px `min-block-size` still decides the height, but where the words wrap the trigger comes out 8px shorter. With the class it's the height it is today, on one line or more. Your other triggers have no block padding or a height of their own, so they don't change.

What you can take out, and what to keep, in /school-grades:

- `keepInBox` in `lib/GradesTable.vue` can go, with its `@focusin`. Glass now does what it did. Your `scroll-margin-block: 56px 8px` on the rows can stay: glass counts it, and doesn't add the header's height to it.
- Keep `keepKeyed` in `year/table/SchoolsTable.vue`. It clears your control row and a phone's bar at the foot, which glass can't see, and it shows the row's card after the scroll. Glass reads the margins it sets, so the two should agree on where the row lands. If you'd rather drop its scroll, `scroll-padding-top` and `scroll-padding-bottom` on the page would tell glass about both bars.
- Your 24px `::after` on the slider's thumb still wins over glass's, so it can stay or go. Without it a thumb's target is larger than 24px.

Three places where a Select still won't grow, and what makes it. Each keeps the height it has today, with a mouse and with a finger:

- /ecf, the five triggers in `EcfFilter.vue`, and the one in /speedtest's `SurveyChapter.vue`: they carry `min-h-[44px]`. Make it `h-auto min-h-[44px] pointer-coarse:min-h-[50px]`. They're 44px under a mouse and 50px under a finger today, and without that last class `h-auto` would make them 44px under a finger too.
- /svf, the selects with `min-block-size: 44px` in their own CSS (`svf-map__shade`, `svf-tabledock__select`, `svf-docks__select`, `svf-over__select`): write `block-size: max(44px, var(--control-h-md))` in its place. `svf-map__shade` also stops at 16rem wide, so it's the likeliest to cut its words.
- /school-grades under 719px: `grades-controls.css` sets the trigger's `block-size` and `min-block-size` to 40px. Make the second `min-block-size: fit-content`. At a desk your `block-size: auto` lets them grow already, and so does a phone on its side, which is wider than 719px. Turned upright, they go back to one line. Two of your parts set the same 40px in their own CSS and may keep their one line all the same: `GroupPicker.vue`, whose rule outranks that one, and the `.grades-seat` in `OneYear.vue`, which also sets `white-space: nowrap`.

The same goes for any other trigger you give a `min-height` and no `height: auto`. If a class on a parent or a container query adds that `min-height` after the trigger is there, glass doesn't see it until the window next changes size, and enlarged text can stand past the trigger's edges until then. I haven't looked for one in your code.

The published files that change from 11.4.1:

- `dist/data-table.js`, and `dist/components/data-table/composables/revealRow.d.ts`, which is new and not for import
- `dist/components/slider/styles.css`
- `dist/select.js`, `dist/slider.js`, `dist/dock.js`, `dist/sheet.js` and `dist/dialog.js`, and `dist/components/sheet/styles.css`
- `dist/aurora.js`, `dist/blob.js`, the two chunks they share (`createCanvasLifecycle`, `configEase`), four of their `.d.ts` files under `dist/composables/glass/`, and `dist/components/music-staff/styles.css`
- `dist/styles/glass/control.css` and `dist/styles/components.css`

The sources that change from 11.4.1:

- `src/components/data-table/DataTable.vue` and `src/components/data-table/composables/revealRow.ts`
- `src/components/slider/Slider.vue` and `src/components/slider/styles.css`
- `src/components/select/SelectTrigger.vue` and `src/styles/glass/control-surfaces.css`
- `src/components/dock/composables/useDockRun.ts`
- `src/components/sheet/SheetContent.vue`, `src/components/sheet/styles.css` and `src/components/dialog/DialogHeader.vue`
- `src/components/aurora/composables/runtime.ts`, `src/components/blob/composables/useMetaballRenderer.ts`, `src/components/music-staff/styles.css`, and under `src/composables/glass/`: `webgl/createCanvasLifecycle.ts`, `webgl/useWebGLCanvas.ts`, `webgpu/useGpuSubstrate.ts`, `webgpu/useWebGPUCanvas.ts` and `webgpu/webgpuCanvasTypes.ts`
- `src/components/PROCEDURAL-SUITE.md`
- `src/composables/motion/README.md`

`--radius-surface` stays as you have it at your root until 12.0.0, and the foot inset and `collisionPadding` come with 12.0.0.

Could you check five things once you're on it?

- Thirty presses of ArrowDown in the schools table at 1440: does the row stay on the screen?
- End in `SourceDataBrowser.vue`. It has its own key handler, and glass's runs after it on the same key. Glass knows only the rows that are drawn, so it could take the focus, and now the scroll, to the last of those and not to the last row.
- The map key's Select at a width where its words wrap.
- The section menu with a screen reader. I read what the docks write for one, in Chromium and WebKit, and haven't heard it.
- The Aurora behind a page left alone for a few seconds, on a 120 Hz screen: does its drift look as smooth to you as it did? I've read the rate and still pictures of it, and nobody has watched the two side by side.

And please tell me whether 11.4.2 made it into rc.13.

Thanks,
Mike

## value.js and color

Hi,

Glass 11.4.2 is a small patch on 11.4.1. Nothing is renamed or removed, and there's nothing to change on your side.

- Under a mouse, a press now reaches your small sliders 24px across, where it was 12. The sliders look the same. The target runs 6px past the band above and below, so a control set closer than that gives up a little of its near edge.
- The needle you draw in each channel thumb's `::after` stays where you put it. Glass uses the same pseudo-element for the thumb's reach, and your rule wins.
- Your Selects grow when a reader enlarges the text, so the value wraps where it used to be cut. At the usual sizes they keep their heights, and the colour-space title, which is `h-fit`, keeps its own.
- A press on your dock is announced to a screen reader once. 11.4.1 says it twice.
- Once nobody has touched the page for two seconds, your Aurora draws 30 times a second and the hero's Blob 60, where both drew on every refresh of the screen. The next touch brings the full rate back in the next frame, and the motion keeps its speed. On a 60 Hz screen the Blob draws as often as before. An Aurora in a metal medium rests at 60 too.
- With glass's Sheet on the page, a script that writes inline styles costs less: 11.4.1's rules made the browser look back over the written element's ancestors each time, with no sheet open. Your sheets look and move as they did.
- A box that scrolls counts a slider's target, so one that ends right at a small slider's edge can now scroll 6px. Your panes have padding under their last row, so I don't expect it there. If you see it, 6px of padding above and below the slider ends it.

I read these from your code and haven't run your site on 11.4.2. Would you look at the channel needles once you're on it?

Thanks,
Mike

## keyframes.js

Hi,

Glass 11.4.2 is a small patch on 11.4.1, with nothing for you to change.

- Under a mouse, a press now reaches a slider's band and its thumb at least 24px across. The medium ones, the transport's scrub among them, took 20. They look the same.
- The "Channel to edit" Select and your others grow when a reader enlarges the text, so the value wraps where it used to be cut. At the usual sizes their heights don't change.
- A press on a dock's seat is announced to a screen reader once, with the name the seat ends with. 11.4.1 says "Play animation" twice as the button becomes "Pause animation"; now it says "Pause animation".
- Your Aurora draws 30 times a second once nobody has touched the page for two seconds, where it drew on every refresh of the screen. The next touch brings the full rate back in the next frame, and the motion keeps its speed.
- With glass's Sheet on the page, a script that writes inline styles costs less: 11.4.1's rules made the browser look back over the written element's ancestors each time, with no sheet open. Your sheets look and move as they did.

Thanks,
Mike

## fourier

Hi,

Glass 11.4.2 is a small patch on 11.4.1, and it asks nothing of you.

- Under a mouse, a press now reaches your medium sliders 24px across, where it was 20. They look the same, and your 44px on touch is as it was.
- Your Selects grow when a reader enlarges the text. The value wraps where it used to be cut, except in the Easing select: its `truncate` class should keep it to one line with an ellipsis. At the usual sizes they all keep their heights.
- A press on a dock's seat is announced to a screen reader once, with the name the seat ends with. A press on "Play animation" now says "Pause animation", where 11.4.1 says the old name twice.
- A box that scrolls counts a slider's target, so one that ends right at a medium slider's edge can now scroll 2px. I didn't trace every panel that holds your control rows. If a scrollbar turns up in one, 2px of padding under the last slider ends it.

Thanks,
Mike

## daraksha

Hi,

Glass 11.4.2 is a small patch on 11.4.1. Four things in it reach you, and there's nothing to change. A press on a dock's seat is announced to a screen reader once, where 11.4.1 says it twice. And the Time slider in the name dock, and the one in the portraits dock, now take a press 24px across under a mouse, where they took 12. They look the same, and nothing in either dock moves. The target runs 6px past the slider above and below, which is still inside the row your dock buttons make.

Two more things cost your pages less. The Aurora behind her ground draws 30 times a second once nobody has touched the page for two seconds, and the next touch brings the screen's own rate back in the next frame. And with glass's Sheet on the page, a script that writes inline styles no longer makes the browser look back over the written element's ancestors.

Thanks,
Mike

## gaggle

Hi,

Glass 11.4.2 is a small patch on 11.4.1, with nothing for you to change.

- In the ledger and the other tables with rows you can select, the arrow keys, Home and End now bring the focused row into view. Before, the focus could go below the screen. Glass reads the `scroll-padding` you set on the page, so a row stops under your view bar and not behind it.
- Your own j, k, PageUp and PageDown work as before.
- A press on your dock is announced to a screen reader once, where 11.4.1 says it twice.
- Your Aurora draws 30 times a second once nobody has touched the page for two seconds, where it drew on every refresh of the screen. The next touch brings the full rate back in the next frame, and the motion keeps its speed.
- With glass's Sheet on the page, a script that writes inline styles costs less: 11.4.1's rules made the browser look back over the written element's ancestors each time, with no sheet open. Your sheets look and move as they did.
- The ledger's order Select grows when a reader enlarges the text, and keeps its height at the usual sizes.

Would you try End, then Home, in a long ledger once you're on it?

Thanks,
Mike

## Home Assistant

Hi,

Glass 11.4.2 is a small patch on 11.4.1. Two things in it reach you, and there's nothing to change. A press on your dock's seat is announced to a screen reader once, with the name the seat ends with; 11.4.1 says it twice. And with glass's Sheet on the page, a script that writes inline styles costs less, since the browser no longer looks back over the written element's ancestors each time.

Thanks,
Mike

## The invitation

Hi,

Glass 11.4.2 is a small patch on 11.4.1. One thing in it reaches you, and there's nothing to change: a press in your site dock is announced to a screen reader once. 11.4.1 says it twice.

Thanks,
Mike
