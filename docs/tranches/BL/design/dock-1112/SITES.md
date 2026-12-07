# What the next 11.2.x release's dock changes mean for each site

Hi all,

Here is what the dock fixes in glass's next 11.2.x release change on your pages. Nothing in them renames or removes anything you import. Most of it you'll only notice if you look for it. One change makes some controls taller on touch screens, and I've called it out under each site that has them.

## For everyone

- **A finger resting on the dock keeps it open.** Until now, if you held a finger still on a dock button for a few seconds, the dock folded under it, because only a hovering mouse counted as someone using it. Now a finger held down counts too. Once the finger lifts, the dock behaves as it does after any tap: it stays open until you tap somewhere else.
- **Pressing into an embed folds the dock.** On a phone, a tap on a map, video or other embedded frame now folds an open dock, the same as a tap anywhere else outside it. Before, the frame swallowed the tap and the dock stayed open over it. A dock that opens on a click now folds after a mouse click into a frame, too. A dock that opens on hover still folds when the mouse leaves it. Frames inside a shadow root count the same as any other.
- **Clicking between dock buttons leaves focus where it was.** A click on the dock's background between two buttons used to put focus on the whole row, so the next key press drew a ring around all of it. Now that click moves focus nowhere, and nothing gets ringed. Each button still shows its own ring, and someone on a keyboard still sees a ring on the row when nothing in it can take focus. If you put editable text in a dock, a click on it still puts the caret there. Only the main button is held back: a middle click keeps its usual behaviour, so autoscroll still works where the system has it.
- **Dock separators have round ends,** like every other corner in the dock. The bar is 1px wide, so you'll see it on a high-density screen more than on a 1x monitor.
- **On touch screens, tab-shaped dock buttons, layer tabs and a dock-sized theme toggle are 44px,** the same as every other dock control. They were 38px, 28px and 40px. A dock made only of tab buttons gets up to 6px taller on a phone; one that also holds icon buttons doesn't grow, since those are 44px already. A layer switcher grows 16px across and 16px for each tab in it. I read docks at 360, 390 and 430px wide, and a run that no longer fits still scrolls with its faded edge, so nothing gets cut off without a way to reach it.
- **`data-reserve` only affects an element that holds a dock.** If you used the attribute anywhere else, presses there work normally again. None of your sites use it that way today.
- **A `LabeledSwitch` no longer reads its label's text as it appears,** which laid out the page while it mounted. Screen readers hear the same name as before.

## For anyone with a vertical dock

atlas found two things while hosting one. Neither is in this release:
- Glass sizes a vertical dock's width to each posture on its own, so a rail that is 44px folded and 72px open changes width in a single frame, unless your page animates the width itself on `--dock-expand-t`. That jump is mine to fix, and it's on my list.
- A `translate` driven by `--dock-expand-t` goes wrong on the close, because glass measures where the dock lands with the open translate still applied. Keep translates off that property for now.

## The invitation and the tracker

- **The capsule keeps its own corners.** Your `border-radius: 999px` on `.glass-dock` used to spill onto the dock's plates, and the engine shrank every corner of a plate to fit it, so the end beside the capsule came out square. Now both plates use the dock's own corner, at rest, folded and all the way through the fold and the open, and your 999px stays on the outer box. You can keep the rule or drop it; the capsule looks right either way.
- If you set the dock to the rounded or card shape, its corners also no longer jump for a frame as it folds or opens, as long as its buttons fit or the row sits at its start. A row you've scrolled away from its start still snaps its leading corner once as the fold begins and once as the open ends. It did that before this fix too, on every shape, and the fix belongs with the dock redesign in 11.3.0.
- **On the dock's size:** I measured what 11.2.0's dock changes added. The capsule added about 1.7 KB gzipped to the script and 1.1 KB to the CSS, and the reduced-motion fade about 3.4 KB to the script. This release trims about 0.14 KB gzipped off the capsule's CSS by having its plate reuse the dock's own corner animation. Shrinking either script means rebuilding how it works, so both go with the dock redesign in 11.3.0, which replaces the code they live in. All told, these fixes add about 0.2 KB gzipped to the dock's script and take about 0.07 KB off its CSS. Once you're on the new version, could you check whether your dock chunk moves by about that much? I'd like to know how close we are.

## daraksha

- Your tab seats in the scripture docks (the head dock, the phrase tray and the text seat) become 44px tall on phones, up from 38. Please check the phrase tray at 390, where it is tightest.
- The site dock's separator has round ends now.
- The embed slice is a frame, so on a phone a tap inside it now folds an open dock. If you'd rather the dock stay open while someone works in the embed, take a hold on the dock while the embed has focus. Tell me if you do, and I'll make sure that path keeps working.

## value.js

- The separators in the dock, the action bar layer and the slug editor have round ends now.
- A smoke spec of yours (`e2e/smoke/c60s-space-pages.spec.ts`, line 142) mentions the old bare `[data-reserve]` rule in a comment. The rule now only matches an element that holds a dock, so that comment is out of date whenever you next touch the file.

## keyframes.js

- The separators in the chrome dock, the ribbon bar and the keyframe timeline have round ends now.
- The ribbon bar's tab button is 44px tall on a touch screen, whether or not it sits inside a dock. Please look at the ribbon on a phone and tell me if the extra height crowds anything.

## fourier

- The separators in the app dock and the editor controls dock have round ends now.
- The play button on `/equation` is glass's `Button` at `size="md"`, which is 40px with a mouse and 44px on touch. If you want it 44px on a desktop too, `size="lg"` does that. Someone also saw a lighter centre on it at 390 in light mode; I haven't looked at that yet, and I'll let you know what I find.

## atlas

- The separators in the dock foot and the stepper have round ends now.
- The pager's end dot fix from your line is in: on a bare rail whose parent squeezes it, the active dot at either end draws whole instead of half. If you still have the page where you first saw it cut, I'd be glad to hear that it looks right there.
- Thank you for the two vertical dock notes; they're above for everyone else.

## Home Assistant and gaggle

- Only the changes under "For everyone" reach you. If your phone layouts have dock tab buttons, please check them at 360 to 430px after the taller targets.

Thanks,
Mike
