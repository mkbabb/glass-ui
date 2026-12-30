# The owner on the dock, 2026-12-29 about 22:21 EST

Typed in this session, on the demo servers (5611 to 5613), with `square.png`:

> The dock should never ever be sqaure like this. [picture] --we should not have two concentric rings like this, too. Dock animtions and glass-items should all be IOS 27 inspiried with the latest web facilities that are widely aviable on ios safari, too, and highly performant always

Relayed by the house session the same evening, about the live house dashboard:

> the dock animations could be smoother and more fluid and glass-like. Communicate with glass-ui.
> scrolling somttimes expands the dock and jitters the page.
> each item should be coloured when on it
> The background of each item should be a true aurora object from glass-ui that's a different, warm, and theme specific colour. Not too visible, deft and well designed.

## What it settles

1. **A dock is never square.** One row is a capsule, always: at rest, open, folded and between. A taller dock keeps the capsule's end radius. This overrides the redesign's `rounded` default (10 px, `useDockShellProps.ts:171` at ff630cb33) and its 6 px seats (`dock.css`, `--_dock-seat-corner`). It goes back to the ruling of 2026-11-09 ("Rounded"). The words of 12-15 (less rounded, no full pills) stand for items on a page, not for docks.
2. **One mark, one edge.** A selected or pressed seat is one shape. No ring round a disc, no disc in a disc, no framed glyph in a framed button. The keyboard's focus ring is the one exception, and it must not make a second ring round a selected seat.
3. **Motion and glass follow iOS 27**, built on what Safari on iOS runs widely, and always fast.

## The double ring's cause (measured on 11.4.1, dark, Chromium; `cause.mjs`)

A selected dock icon button carries its own `backdrop-filter: blur(20px) saturate(1.5)` (`.glass-capsule`), which paints the whole 40 px circle, while its fill is clipped to the 32 px content box (`background-clip: content-box`, 4 px padding). The band between them is the second ring. Mean colours at 14, 18 and 23 px from the centre (fill, band, dock):

| | fill | band | dock |
|---|---|---|---|
| as it is | 160,132,123 | 147,117,106 | 141,118,110 |
| without the button's backdrop | 154,133,126 | 141,118,110 | 141,118,110 |
| without its shadow | 160,132,123 | 147,117,106 | 141,118,110 |
| fill to the edge | 160,132,123 | 160,132,123 | 141,118,110 |

Either cure leaves one shape. A seat inside a plate that already blurs needs no backdrop of its own, so the first is the root. (An earlier version of this file named a rim and shadow at the outer edge. That was wrong: the button's computed `box-shadow` is `none`.)

The redesign (ff630cb33) has a different second outline: `--_dock-current-edge`, an inset 1 px ring at 72 to 76 % ink on a 6 px square.

## What it reverses in the 12.0.0 plan

`v1200/PLAN.md`, "Question 7, the dock's half", removed `shape="pill"` and put every dock on the 10 px surface corner. That is reversed: the capsule stays the default. Atlas was told on 2026-12-29 to pass no `shape` on a one-row dock (v11.4.1's default is the capsule, `useDockShellProps.ts:175`), and `--radius-dock: 28px` on a dock that opens to a second row, because there the corner is half the measured height (`run.css:801`). The design must keep both of those working, or say what atlas changes.

## Reading it on iOS Safari

The iOS 26.5 simulator's iPhone 17 Pro (29E78A18-51C9-484E-B53C-DCB762606D59) is kept for this. The prototype's gates on motion and shape are read there too, beside Playwright's WebKit: boot it with `xcrun simctl boot`, never the Simulator app, through `guarded --exclusive webkit`, and shut it down in a finally. It shows iOS Safari's behaviour, not an iPhone's speed, so a frame time from it is never quoted as a phone's.

## The orchestrator's rulings on the design, 2026-12-30

1. The 3:1 bound covers the states that last (current, on, selected). A hover and a press pass, and WCAG 1.4.11 does not ask it of them; they must still be seen, and `DESIGN.md` section 2's strengths stand.
2. Gate 13 is the folder's total: 4,877 code lines plus what pass 16 leaves outside `useDockBody.ts`, aiming at the owner's 4,741. It replaces the 400 added lines.
3. Firm or frosted is the owner's, on pictures and a live page of both. Until the owner answers, neither arm lands on the branch. The words of 29 December ("glass-items should all be IOS 27 inspiried") are newer than O-260, so the frosted arm is built as a full candidate and not as a comparison made to lose.
4. The status dot's `online` as one filled dot rides pass 17 as its own commit, if the owner does not say otherwise.
5. The house session was asked on 2026-12-29 which "item" gets the aurora, and for the reading of the page's jump.
