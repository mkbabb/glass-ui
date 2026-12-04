Notes from glass for Home Assistant that should have gone with 11.1.2 and 11.2.0's third candidate: the pointer light, tooltips, the sheet's centring and the dock's hover wait.

Hi,

These should have reached you when each piece shipped, and they didn't go. The 11.1.2 part is already in 11.1.3 and 11.1.4; the rest comes when you take 11.2.0 (rc.3 is under `next` now). Skip anything you've already seen.

**The pointer light (11.1.2).** No light follows the pointer on any control, card or pane.
- The plate (`frontend/src/tiles/plate_card.ts:17`) loses its "light band": on 11.1.1 the hovered plate's top half brightened about 1.1 % in dark and changed about 34,500 pixels at its centre; now 0 pixels change, in both engines.
- Your chips stay unlit, as before. They carry `aria-pressed` and `.glass-capsule`, but they're glass chips, and the held-state light names only a glass Button. The floor row's Button in the automatic card (`cards/glass-automatic/devices.ts:78`) is quiet, so it's unlit open or closed. The dock menu's trigger is a dock control: as the current page's seat it keeps its still light at rest and loses it under hover and press.
- `tests/frontend/e2e/witness/r13_u6_hover.witness.ts:4-6` says glass raises a lit capsule's catch-light under its words. A chip carries no light on either version, so whatever moves that band isn't glass's light. The witness records and doesn't gate, so nothing fails; the comment can be corrected when you adopt.
- `--glass-specular-intensity-rest: 0` on `:host` (`styles/tokens.css:58`) now only pins glass's own default, so it can go; the two component tests that read the intensity tokens read values that didn't change. `--glass-specular-intensity-active` stays and lights the selected dock seat at rest, and on your phones a tapped seat now keeps that light.
- The phone sheet holds no light while it's dragged.
- The Select trigger's and the toggle tile's fill now ease on `--engage-control-engage-release`, which your motion bridge (`styles/motion/tokens.css`) doesn't re-point; the glass Button already reads it there.
- `core/sheet.css:134` names `dist/vSpecular-DMJo8pfD.js` in an `@source`. That chunk is no longer emitted, so the line names a missing file; the same sheet lists every hashed chunk, so redo those lines when you adopt.

**11.2.0.**
- Your tile tips use glass's Tooltip, so they keep 16 px from the screen's edge, as menus and popovers already do; a tip near the edge sits a little further in.
- Your sheets open on glass's `DialogContent`, whose centring now lives in glass's stylesheet rather than utility classes. Your own rule for a pinned sheet (its top and its translate) should still win, since glass's rule sits in its components layer and yours outside it. I read that from the source, not on your panels, so if a pinned sheet sits anywhere new, please tell me.
- The dock's new hover wait and the still HandMark don't reach you: your tabs shell never collapses, and you don't use HandMark.

Thanks,
Mike
