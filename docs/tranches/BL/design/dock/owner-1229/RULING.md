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

## The owner's answers on the frosted page, 2026-12-30, 07:34 to 07:36 EST

Said to atlas's session while trying port 5615, and passed on by it at once; recorded here 2026-12-30 07:38. Its file: `/Users/mkbabb/Programming/sci-report/atlas/docs/tranches/U/design/owner-1230/ORDER.md`, rows 31 to 34, pictures `shots/dock-0734*.png` to `dock-0736*.png`.

> [the nav dock: Home, Reports, People, Settings, a line, the moon, search] this is OK, but the other two control item shsould be FISSIONED out--and our animations much smoother, more glassy and liquid, and more well defined

> [the small dock "Navigation" with back and forward] more structure here; and I think I prefer somesort of blend between frosted and firm.

> [Mark, Soft chosen] and the mark as soft

> [the demo's own segmented tabs] too, I think these glass tabs should be better, more draggable optionally as a lens on top, more animated, and a bit more rounded, too.

What that settles, and what the orchestrator rules from it:

1. **Controls leave the navigation's capsule.** What moves between places is one capsule. What acts (theme, search) stands beside it as glass of its own, with no line between. They part from it and join it by one liquid motion.
2. **The glass lies between firm and frosted.** The exact point is the owner's, by eye: the next page shows three close steps, the middle one the designer's choice.
3. **The mark is soft.** This settles the question of the full mark. The soft one as built told the chosen seat at 1.42 to 1 and less (`frosted/FROSTED.md`), and the owner's order of 15 December for WCAG AA stands beside this one. So the soft fill stays soft, and the state is told at 3 to 1 or more by something else that is part of the same shape: the word and icon. Never a ring, a line or a second edge.
4. **Motion is to be liquid.** The parting as one shape, with a neck that thins and lets go, comes back as a requirement and is no longer an extra that ships only if there is room. It may not cost the frame rate on Safari on iOS.
5. **The segmented strip gets the same mark as a lens** that can be dragged, by choice of the site, with rounder ends. It is drawn in the same run as the dock, since it is one mark; the warm track gives only its corner.
6. A dock that shows a title and two arrows needs an order of its own: which part names the place, which part moves, and what groups them.

## Three findings from a site built on glass, for the motion (recorded 2026-12-30 08:08)

A site's session sent these from its own work in WebKit at 390 px. They are its readings; none was repeated here.

1. **The first frame is where a move goes wrong.** It cost 50 to 71 ms there until the parts were on their layers beforehand and nothing mounted in that frame. Read the first frame of every motion here by itself, in WebKit, and not only the frames after it. Our bound leaves no `will-change` on at rest, so a layer is raised when a hand arrives (a hover, a press going down) and let go when the part has come to rest.
2. **One position on one spring**, steered alike by finger, wheel, key and press, and caught at any moment, is what cured its jitter. The strip's lens and the dock's mark each hold to that.
3. **One gesture has one owner from start to end.** What is under the hand moves while it has somewhere to go; otherwise its container does. A dragged lens in a strip that scrolls needs this rule.

## What the parted piece must hold (from the house session, recorded 2026-12-30 11:09)

The part that stands beside the navigation holds up to four controls on that site, at 390 as well as on a desk. One has an icon with a level drawn round it as a ring, and one has a count badge. Ruled: a level ring is part of the icon and not a mark; the chosen seat's soft fill lies behind the whole of it, and glass draws no ring or edge of its own there, so a seat never shows two rings. The badge stays whole in every frame of the parting: the glass's edge never cuts it while it stands still. Gates: four controls in the parted piece at 390 and 1440, one with a badge, open, folded and between.

**Its exact form (2026-12-30 11:09).** The navigation holds six places, all of them shown on a phone. The parted piece holds three seats on a phone and four on a desk, where two stacked faces spread on a hover. So nine seats stand in one row at 390 and 375 px, each at least 32 px wide and 44 high, none over another. With 16 px at each side of the window, 6 px at each end of both pieces and 12 px between them, a seat has 35.8 px at 390 and 34.1 at 375. Folded, the dock keeps the current place's icon and the faces seat; the other two hide, and a hidden seat's alert shows as one small mark on the folded dock, with its words in the folded dock's label. The worst case is a level ring and a badge on one seat beside a count badge on the next: neither badge covers the other seat's icon. Gates: that row at 390 and 375, light and dark; the folded dock with and without its alert mark; the faces' spread on a desk while the piece stands parted.

## The first frame of a fold, in WebKit (from the house session, recorded 2026-12-30 11:11; not repeated here)

On 11.3.1 one fold takes 35 to 45 ms in one frame of Playwright's WebKit and 6 to 11 in Chromium, with 74 to 90 elements in the dock. Its builder found seven forced restyles of the whole dock in that frame, each made by a write of a `--dock-*` property between two reads, and about 5 ms in WebKit for each unregistered custom property written on the root, where a class or a width costs next to nothing. A reviewer read the frames again but did not run it again.

What it asks of the new dock, as gates, in WebKit and Chromium, with 90 elements inside:

1. The first frame of a fold, an open, a parting and a choice reads everything first and writes once: at most one forced restyle and one layout.
2. A property the dock writes on its root is registered with `inherits: false` where no child reads it, or is written on the part that reads it.
3. The proof is that frame's whole time and all style time over the move, beside 11.4.1's, and not the count of forced passes alone: today a cure that took 32 forced passes away saved no time (`design/dock/morph-reads/`).

## The owner's answers of 13:44, 2026-12-30

"these tabs don't fill properly; why can I not click and drag with a magnifying lens like facility like in ios27 safari", "I can't see much of a difference in the dock variants, I'm guessing middle is good--colour should be none, right?" Ruled: the middle glass and no colour, for every site; the two switches leave the demo. The lens magnifies and is on by default, on tabs and on a dock's places. The chosen shape stands evenly in its track. Through atlas, 13:46: no effusive shading; side docks hold every icon inside the round ends. The work is in `lens/`.
