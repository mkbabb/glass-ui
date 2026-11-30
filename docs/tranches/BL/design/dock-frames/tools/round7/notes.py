"""notes.py: round 7's edits to SITES.md and STUDY.md. Each passage is replaced whole, and each
replacement asserts how many times its old text stands, so a second run, or a file that moved
under it, stops before writing anything."""
import os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
REC = os.path.dirname(os.path.dirname(HERE))


def sub(text, old, new, count):
    n = text.count(old)
    if n != count:
        sys.exit(f"expected {count} of: {old[:90]!r}, found {n}")
    return text.replace(old, new)


# ---------- SITES.md ----------

RULE_OLD = "A transition that rides a spring on its own clock moves as it did until the end. The exit clocks keep their lengths."
RULE_NEW = (
    "A transition that rides a spring on its own clock moves as it did until the end. The exit clocks keep their lengths. "
    "A spring easing played over any other length, a fixed one or another spring's clock, now runs its spring faster, "
    "since each easing now holds its spring until that point: over a fixed length by its spring's growth (press 2.33, "
    "present 1.65, dock 2.05, panel 1.49, bloom 1.57, world 1.26), and over another spring's clock by its own spring's "
    "growth over the other's. Such a line has two cures: its spring's own clock, which keeps the motion and lengthens it "
    "to the spring's end, or a bezier at the line's 11.1.1 length, which keeps the length. Each of glass's own lines of "
    "this kind takes the one that keeps its look (below)."
)

STEP_OLD = "it was 0.29 to 0.42 in Chromium and 0.29 to 0.47 in WebKit"
STEP_NEW = "it was 0.29 to 0.46 in Chromium and 0.29 to 0.49 in WebKit"

EXIT_OLD = (
    "On the page painting every 80 ms an exit runs 2.4 times its length: the Dialog leaves 550 to 559 ms after its close "
    "and the Sheet 708 to 716 ms in Chromium (560 to 572 and 723 to 733 ms in WebKit), under reduced motion too."
)
EXIT_NEW = (
    "On the page painting every 80 ms an exit runs 2.4 times its length: the Dialog leaves 549 to 559 ms after its close, "
    "under reduced motion too, and the Sheet 707 to 716 ms in Chromium (558 to 573 and 723 to 733 ms in WebKit). Under "
    "reduced motion a side Sheet's exit is 0.20 s, and it leaves 549 to 557 ms after its close in Chromium and 564 to "
    "576 ms in WebKit."
)

HEAD_OLD = (
    "Its third to sixth rounds corrected the earlier blocks in place where they had said less than, or other than, what "
    "the release does."
)
HEAD_NEW = (
    "Its third to seventh rounds corrected the earlier blocks in place where they had said less than, or other than, "
    "what the release does, and its seventh added a block for glass's own lines that play a spring over another length."
)

# The third round's last shared bullet; each note's seventh-round block goes after it.
ANCHOR = (
    "where the press spring plays, that clock is the press clock. The spring curves themselves run on their new clocks, "
    "to the end.\n"
)

GLASS_LINES = """
**Also in 11.1.2 (added 2026-11-29, seventh round).**

- glass's own lines that played a spring easing over another length (above) each take the cure that keeps its look on 11.1.1:
  - The sortable list's landing fade plays the press spring on its own clock, 0.28 s, where it played it over the press exit clock, 0.12 s, and would have run it 2.33 times as fast. It fades as it did, and its last step is gone: the dragged row's copy used to vanish with 0.02 to 0.03 of its strength still showing, and now goes when its fade has ended.
  - A `.gl-list-item` view transition keeps its default 0.3 s and eases on `--ease-apple`, within 0.03 of its path on 11.1.1, where the present spring over 0.3 s would have run 1.65 times as fast. A page that sets `--vt-duration` and `--vt-ease` keeps its own pair.
  - The deck's flat push (on a screen taller than it is wide, or under 480 px tall) plays the world spring on its own clock, 0.72 s, where it played it over 0.45 s. It reaches 0.9 of its travel {push} ms in, where it did {push0} ms in on 11.1.1, and stands at 0.98 of it at 0.45 s; the last 2 % runs on to 0.72 s.
  - The scroll cascade's range grows from 45 % to 57 % of the entry (`--scroll-cascade-range-end`). The build is seen to land at 45 %, as before, and its last half percent runs on to 57 %.
"""

SITE_TAIL = {
    "fourier": "- fourier uses none of the four.\n",
    "colour": "- colour uses none of the four.\n",
    "keyframes": (
        "- Your docks' pills carry `gl-list-item` (`demo/app/dock/ChromeDock.vue:729`, `:733` and `:741`, "
        "`demo/components/instrument/transport/TransportDock.vue:443` and `:448`). In a scene swap they ride your own "
        "pair (`demo/app/App.vue:537-538`, glass's route lateral spring on its own clock), which needs nothing. In any "
        "other view transition they take glass's default, which keeps its 0.3 s and now eases on `--ease-apple`.\n"
    ),
    "daraksha": "- daraksha uses none of the four.\n",
    "glass's demo": "- The demo's sortable list and deck pages show the first and the third; no page of it takes the other two. It deploys with the release.\n",
    "atlas": "- atlas uses none of the four.\n",
    "gaggle": "- Your report uses none of the four, and none of your lines plays a spring easing over another length.\n",
    "Home Assistant": (
        "- Your cards import glass's scroll choreography (`frontend/src/core/sheet.css:39`) and set the cascade's rise "
        "(`frontend/src/styles/scale.css:90`), but nothing in them takes the cascade's class, so the range reaches "
        "nothing there.\n"
    ),
}

FOURIER_OLD = """A spring curve on its own clock needs nothing, such as the transforms beside those fades (`VisualizationView.vue:1364`, `CoefficientsSpectrum.vue:248`) and the contents drawer's padding (`web/src/components/paper/PaperTocDrawer.vue:352-353`). It moves as it did until its end, where it no longer steps."""
FOURIER_NEW = """These lines play a spring easing over a length that is not its spring's own, so at 11.1.2 the spring runs faster there (above). Each wants the cure that keeps its 11.1.1 look:

- Five lines play the press spring over `--duration-control`, 0.12 s, which was the press spring's own clock on 11.1.1. At 11.1.2 it runs 2.33 times as fast there: in Chromium each moves 0.41 to 0.48 of its travel within 16.7 ms and reaches 0.9 of it in 41 to 49 ms, where it moved up to 0.22 and took 96 to 103 ms.
  - On the press spring's own clock, `var(--spring-press-duration)`, each plays as it did, within 0.02 of its travel, and settles at 0.28 s: the coefficient's colour and ground (`web/src/components/equation/EquationView.vue:1054`), the legend row's ground (`web/src/components/equation/convergence/ConvergenceLegend.vue:109`) and the level label's colour (`web/src/components/morph/HarmonicLevelGrid.vue:372`).
  - The two icon swaps, `web/src/components/equation/EquationResult.vue:259` and `web/src/components/equation/convergence/ConvergenceTimeline.vue:155`, are `out-in` transitions, which wait for their longest leg. On the press clock the old icon would be gone at 0.12 s and the new one would wait until 0.28 s, so keep their 0.12 s with a bezier: `transform var(--duration-control) var(--ease-standard)` stays within 0.14 of the spring's 11.1.1 path and moves at most 0.36 of its travel in 16.7 ms.
- The page seats' slot on your dock, `web/src/components/layout/AppDock.vue:846`, plays the dock spring over `--duration-slow`, 0.45 s. That was longer than the spring's own clock, so on 11.1.1 the slot's width glided slower than the spring, to 0.9 of its change at 340 to 354 ms. At 11.1.2 it runs 2.05 times as fast, 0.9 at 170 ms, and on its own clock, 0.43 s, it would be faster still. `inline-size var(--duration-slow) var(--ease-standard)` keeps the glide within 0.10 of its 11.1.1 path.

A spring curve on its own clock needs nothing, such as the transforms beside those fades (`VisualizationView.vue:1364`, `CoefficientsSpectrum.vue:248`), the contents drawer's padding (`web/src/components/paper/PaperTocDrawer.vue:352-353`) and the contour settings' chevron (`web/src/components/visualization/ContourSettings.vue:329`). It moves as it did until its end, where it no longer steps. Read at your master on 29 November."""

COLOUR_OLD = """- `demo/picker/ColorPicker.vue:589` plays the press curve (`--transition-liquid-spatial`) on the present clock. 11.1.2 gives that curve its own clock, `--transition-liquid-spatial-duration`, which is the press clock and turns to 0.12 s with the curve under `.motion-calm` and reduced motion. Read it there and the two are one curve on its own clock.

A spring curve on its own clock needs nothing (`demo/workbenches/extract/ImageEyedropper/ImageEyedropper.vue:548`, `:555`)."""
COLOUR_NEW = """
These lines play a spring easing over a length that is not its spring's own, so at 11.1.2 the spring runs faster there (above). On 11.1.1 each of these lengths was longer than its spring's own clock, so each played slower than its spring, and on its own clock each would now run faster than it did. Each wants a bezier at its 11.1.1 length:

- `demo/picker/ColorPicker.vue:589` plays the press curve (`--transition-liquid-spatial`) over the present clock. At 11.1.2 the press curve grows more than that clock does, so the press runs 1.41 times as fast as it did; on its own clock, `--transition-liquid-spatial-duration`, it would run at its spring's own speed, 0.31 off its 11.1.1 path. `transform calc(var(--duration-fast) * var(--motion-tempo)) var(--ease-standard)` keeps the press's 0.20 s and stays within 0.14 of that path.
- The overture's two landings over `--overture-plate-land`, the panel clock, 0.45 s on 11.1.1:
  - the dock's, `demo/app/composables/boot/overture.css:160-161`, the dock spring, runs 1.38 times as fast as it did, half its travel at 117 ms where it was 161. `calc(0.45s * var(--motion-tempo)) var(--ease-standard)` keeps it within 0.10 of its 11.1.1 path, on the same length as the cascade's delay above;
  - the first card's, `:191-192`, the present spring, runs 1.11 times as fast, half its travel at 120 ms where it was 133, 0.06 off its path as it stands. `calc(0.45s * var(--motion-tempo)) var(--ease-apple)` keeps it within 0.03; on its own clock, 0.33 s, it would land in under half its 11.1.1 time.

A spring curve on its own clock needs nothing (`demo/workbenches/extract/ImageEyedropper/ImageEyedropper.vue:548`, `:555`). Read at your master on 29 November."""

KEYFRAMES_OLD = """give these a clock of their own at the drill's old length, `calc(var(--duration-fast) * var(--motion-tempo))`.
"""
KEYFRAMES_NEW = """give these a clock of their own at the drill's old length, `calc(var(--duration-fast) * var(--motion-tempo))`.

`demo/scenes/sequence/SequenceTarget.css:192`, the lane drop, plays the panel spring over `--duration-fast`, 0.2 s, a length that is not the spring's own (above). It already ran its spring 2.25 times as fast on 11.1.1, and at 11.1.2 it would run it 3.35 times as fast: 0.9 of the drop at 51 to 55 ms in Chromium, where it was 82 to 87. On its own clock it would slow to 0.67 s, 0.9 at 170 ms. Keep its 0.2 s with a bezier: `var(--duration-fast, 200ms) var(--ease-out)` stays within 0.18 of its 11.1.1 path, 0.03 on average, reaching half its travel when it did and easing into its end a little later.

Read at your master on 29 November.
"""

ATLAS_OLD = """The spec that expects 210 ms, `Dock.ow-chrome.browser.spec.ts:5` and `:126`,"""
ATLAS_NEW = """One line plays a spring easing over a length that is not its spring's own (above). The focus rim's travel, `charts/frame/VizPlate.css:65-66`, plays the present spring over `--duration-normal`, 0.3 s, longer than that spring's own clock on 11.1.1, so it moved slower than its spring, to 0.9 of the way at 205 to 209 ms in Chromium. At 11.1.2 it runs 1.65 times as fast, 0.9 at 127 to 129 ms, and on its own clock, 0.33 s, about as fast. glass's default view transition was the same pairing, and keeps its 0.3 s on `--ease-apple`, within 0.03 of its path; `left var(--duration-normal, 0.3s) var(--ease-apple)` and the same for `top` do that here.

A figure's settle bound, `charts/composables/useEChart.ts:299-303`, takes the entrance's span as twice the panel spring's analytic settle from glass's presets (`springSettleMs("panel")`, 475 ms), and each mark's bound adds a 250 ms frame allowance to that (`SETTLE_BOUND_MS`, 1.2 s, as at `charts/marks/DiscreteColumns.vue:36`). The entrance itself runs on the panel clock read from glass's tokens (`springClock("panel").ms`), after a stagger of 24 ms a point held to that clock, so on 11.1.1 it takes at most 0.90 s. At 11.1.2 that clock is 0.67 s, and the entrance runs up to 1.34 s: past the span for a figure of more than 12 points, and past the bound for more than 23. Nothing at run time reads the bound, and your spec page loads no glass tokens, so the specs fall back to the analytic clock and still pass. Taking the span from the clock the entrance reads, twice `springClock("panel").ms`, keeps the two together.

The spec that expects 210 ms, `Dock.ow-chrome.browser.spec.ts:5` and `:126`,"""

HA_OLD = """**At the bump, change.** The shake, `frontend/src/features/glass-hold/GlassHold.ts:13`, is an ease-out on the panel clock, so on 11.1.2's clocks it would take 0.67 s. glass moved its own lines of this kind to fixed lengths, the length each clock had on 11.1.1; give the shake 0.45 s (times `--motion-tempo` if it should follow the tempo). A spring curve on its own clock needs nothing, such as the dot's bloom (`tabs.css:129-131`)."""
HA_NEW = """**At the bump, change.**

- The shake, `frontend/src/features/glass-hold/GlassHold.ts:13`, is an ease-out on the panel clock, so on 11.1.2's clocks it would take 0.67 s. glass moved its own lines of this kind to fixed lengths, the length each clock had on 11.1.1; give the shake 0.45 s (times `--motion-tempo` if it should follow the tempo).
- A view's rise, `frontend/src/core/arrive_view.ts:64-67`, and the avatar's fade, `frontend/src/cards/glass-house/Resident.ts:134`, play the present spring over `--l-motion-show`, glass's `--duration-fast`, 0.2 s, which was that spring's own clock on 11.1.1. Once the theme is regenerated, the spring runs 1.65 times as fast there (above): 0.9 of the way at 83 to 94 ms in Chromium, where it took 140 to 149. On its own clock each plays as on 11.1.1, within 0.02 of its travel, and settles at 0.33 s: read the rise's length from `--spring-present-duration`, keeping the fade beside it on `--l-motion-show`, and give the avatar `duration-(--spring-present-duration)`. A bezier at 0.2 s would keep the length at a cost: your fade's `--ease-out` is 0.20 off the spring's path.

A spring curve on its own clock needs nothing, such as the dot's bloom (`tabs.css:129-131`). Read at your master on 29 November."""

DAR_WHAT_OLD = """- **The sideways drift is daraksha's own.** The whole dock moves 58.95 px sideways on each open and close, at both widths. That is the fission row's centring: it slides the row, main dock included, by half the theme seat's width and gap as the seat pulls out (`src/shell/SiteDock.vue:476-488`). The bump does not change it. Centre the pair at rest and hold it still while the dock moves, so the main plate grows in place and only the seat travels.
- **The page's controls in the dock** shrink toward the dock's leading end as they fold (the `.site-dock :global(.glass-dock #dock-page > *)` rule, from 60 % about the left edge), which slides them sideways too. From 11.1.2 glass fades the whole face out, then the other in, by 55 % of the motion; read whether that rule is still needed after the bump, and drop it if not."""
DAR_WHAT_NEW = """- **Thank you for the still dock.** The whole dock used to move 58.95 px sideways on each open and close, from the fission row's centring. Your master now rests the row centred and holds it still: the main plate grows and folds in place and only the seat travels (`src/shell/SiteDock.vue:611`, with its comment at `:599-610`). On an upright phone, where the open pair would pass the band's end, the plate gives up to half the seat and its gap to its left as it opens, in step with the opening (`:624-636`), so there the main plate still moves left by that much. I read this from your source and its comments on 29 November, not in a browser.
- **The page's controls in the dock** ride the plate's own progress (the `.site-dock :global(.glass-dock #dock-page > *)` rule, `src/shell/SiteDock.vue:584-590`): as the dock folds they shrink toward its leading end from 60 % and fade over the first two thirds of the fold, which slides them sideways too. From 11.1.2 glass fades the whole face out, then the other in, by 55 % of the motion; read whether that rule is still needed after the bump, and drop it if not."""

DAR_ROOT_OLD = "Your root rule (`src/shell/ControlsSeat.vue:238`, `:root:not(…):has(.controls-seat[data-catch])`)"
DAR_ROOT_NEW = "Your root rule (`src/shell/ControlsSeat.vue:273`, `:root:not(…):has(.controls-seat[data-catch])`)"
DAR_VERT_OLD = "`ControlsSeat` turns vertical at 430 px and under (`src/shell/ControlsSeat.vue:161`)"
DAR_VERT_NEW = "`ControlsSeat` turns vertical at 430 px and under (`src/shell/ControlsSeat.vue:181`)"

DAR_BUMP_OLD = """- The Folio delay, `src/scripture/Folio.vue:444`: the name's fade waits for the dock clock. At 0.21 s it starts as the room is seen open, as it does now.
- `src/scripture/Folio.vue:547-548` (the colour and the shadow) and `src/shell/PagesMark.vue:46` (the fill).

Their 210 ms fallbacks apply only without glass's tokens. A spring curve on its own clock needs nothing: the room itself (`Folio.vue:435`, `:443`), the tray (`src/scripture/PhraseTray.vue:268-270`), the portraits (`src/pages/PortraitsPage.vue:968-969`) and `src/scripture/correspond.ts:97`."""
DAR_BUMP_NEW = """- The name's delay, `src/scripture/Folio.vue:544`: the name's fade waits for the dock clock. At 0.21 s it starts as the room is seen open, as it does now.
- The turns' colour and shadow, `src/scripture/Folio.vue:837-838`, and the door's fill, `src/shell/PagesMark.vue:46`.

Their 210 ms fallbacks apply only without glass's tokens. A spring curve on its own clock needs nothing: the room itself (`Folio.vue:535`, `:543`), the spine's and the turns' glide on the panel spring (`Folio.vue:683`, `:700`) and the portraits (`src/pages/PortraitsPage.vue:993-994`). The correspondence's leave (`src/scripture/correspond.ts:177`) reads the panel's exit clock, which keeps its length. None of your lines plays a spring easing over another length. Read at your master on 29 November."""


# Home Assistant's master moved after round 6 read it (e98bc82f8 to 57467e924): its dock folds again,
# and the lines its note cites in the dock's files moved.
HA_SHIP_OLD = """**What glass will ship in 11.1.2.** Your dock never folds (`collapse: false`), so the fold changes do not reach it. A press or a key on a seat of a row that fits never scrolls the row. `--dock-collapsed-padding` (`frontend/src/styles/scale.css:60`) is read only by a dock that folds, so it changes nothing."""
HA_SHIP_NEW = """**What glass will ship in 11.1.2.** Your dock folds again (`collapse: "closed"`, `frontend/src/tiles/shell_dock.ts:251`), so the fold changes reach it: the two faces trade in turn, nothing inside the dock slides sideways (the dock's pad takes each posture's value at once, your `--dock-collapsed-padding`, `frontend/src/styles/scale.css:60`, when folded), and the close ends when it is seen to end. Your faces seat, kept in the dock in both postures (`persistent-end`, `shell_dock.ts:265`), still slides with the dock's moving edge, and now lands on its rest. A press or a key on a seat of a row that fits never scrolls the row."""
HA_FOLD_OLD = """- Your dock can fold again. From 11.1.2 the dock tells a press inside it from one outside by the press's composed path, so a dock in Home Assistant's shadow roots keeps its seat presses, and a press on the page still folds it. On glass's test page a dock mounted in an open shadow root opened its seat's menu and stayed open on a seat press, and folded on a press outside, in Chromium and WebKit; on 11.1.1 it folded under its own seat press. The `collapse: false` you set for this (`frontend/src/tiles/GlassTabs.ts:342`) can go at the bump.
- With the fold back, the folded face (`foldedFace`, `frontend/src/tiles/dock_parts.ts:95`) keeps the house glyph still when the not-working dot comes or goes. The dot blooms in by its own animation (`frontend/src/tiles/css/tabs.css:129-141`), and glass leaves an arrival with its own animation alone. Under reduced motion your dot has no animation, so glass fades it in over 0.14 s, within the house's 150 ms for a reduced-motion fade. A page change while the dock is folded swaps the glyph (`tabIcon(path)`, `dock_parts.ts:68-81`), and the new one shows at full strength in the old one's place, as on 11.1.1."""
HA_FOLD_NEW = """- From 11.1.2 the dock tells a press inside it from one outside by the press's composed path, so a dock in Home Assistant's shadow roots keeps its seat presses, and a press on the page still folds it. On glass's test page a dock mounted in an open shadow root opened its seat's menu and stayed open on a seat press, and folded on a press outside, in Chromium and WebKit; on 11.1.1 it folded under its own seat press. You have let your dock fold again on 11.1.1, holding it open while a press inside it is down (`frontend/src/tiles/dock_fold.ts:8-15`, `:48-61`); as your comment there says, that hold can go at the bump, and the scroll's fold stays.
- The folded face (`foldedFace`, `frontend/src/tiles/dock_parts.ts:70-71`) keeps the page's glyph still when the not-working dot comes or goes. The dot blooms in by its own animation (`frontend/src/tiles/css/tabs.css:126-128`), and glass leaves an arrival with its own animation alone. Under reduced motion your dot has no animation (`:141-146`), so glass fades it in over 0.14 s, within the house's 150 ms for a reduced-motion fade. A page change while the dock is folded swaps the glyph (`tabIcon(path)`, `frontend/src/tiles/tabs.ts:26-30`), and the new one shows at full strength in the old one's place, as on 11.1.1."""
HA_LEAVE_OLD = "Your dot's leave (`frontend/src/tiles/css/tabs.css:133-135`)"
HA_LEAVE_NEW = "Your dot's leave (`frontend/src/tiles/css/tabs.css:130-132`)"
HA_BLOOM_OLD = "such as the dot's bloom (`tabs.css:129-131`)"
HA_BLOOM_NEW = "such as the dot's bloom (`tabs.css:126-128`)"
HA_NOTHING_OLD = "**What Home Assistant should change at the bump.** Nothing."
HA_NOTHING_NEW = "**What Home Assistant should change at the bump.** The hold under a press, and the lines at the end of this note."
FOURIER_NOTHING_OLD = "**What fourier should change at the bump.** Nothing is required."
FOURIER_NOTHING_NEW = "**What fourier should change at the bump.** The lines at the end of this note."
COLOUR_NOTHING_OLD = "**What colour should change at the bump.** Nothing."
COLOUR_NOTHING_NEW = "**What colour should change at the bump.** The lines at the end of this note."

def notes(sites):
    sites = sub(sites, HEAD_OLD, HEAD_NEW, 1)
    sites = sub(sites, RULE_OLD, RULE_NEW, 8)
    sites = sub(sites, STEP_OLD, STEP_NEW, 8)
    sites = sub(sites, EXIT_OLD, EXIT_NEW, 8)
    sites = sub(sites, FOURIER_OLD, FOURIER_NEW, 1)
    sites = sub(sites, COLOUR_OLD, COLOUR_NEW, 1)
    sites = sub(sites, KEYFRAMES_OLD, KEYFRAMES_NEW, 1)
    sites = sub(sites, ATLAS_OLD, ATLAS_NEW, 1)
    sites = sub(sites, HA_OLD, HA_NEW, 1)
    sites = sub(sites, DAR_WHAT_OLD, DAR_WHAT_NEW, 1)
    sites = sub(sites, DAR_ROOT_OLD, DAR_ROOT_NEW, 1)
    sites = sub(sites, DAR_VERT_OLD, DAR_VERT_NEW, 1)
    sites = sub(sites, DAR_BUMP_OLD, DAR_BUMP_NEW, 1)
    sites = sub(sites, HA_SHIP_OLD, HA_SHIP_NEW, 1)
    sites = sub(sites, HA_FOLD_OLD, HA_FOLD_NEW, 1)
    sites = sub(sites, HA_LEAVE_OLD, HA_LEAVE_NEW, 1)
    sites = sub(sites, HA_BLOOM_OLD, HA_BLOOM_NEW, 1)
    sites = sub(sites, HA_NOTHING_OLD, HA_NOTHING_NEW, 1)
    sites = sub(sites, FOURIER_NOTHING_OLD, FOURIER_NOTHING_NEW, 1)
    sites = sub(sites, COLOUR_NOTHING_OLD, COLOUR_NOTHING_NEW, 1)
    # Each note's seventh-round block, after its third-round block.
    parts = sites.split("\n---\n")
    out = [parts[0]]
    for part in parts[1:]:
        name = part.strip().split("\n", 1)[0].lstrip("# ").split(" (")[0]
        if name not in SITE_TAIL:
            sys.exit(f"no tail for note {name!r}")
        if part.count(ANCHOR) != 1:
            sys.exit(f"note {name!r}: anchor found {part.count(ANCHOR)} times")
        block = GLASS_LINES.format(**FIG) + SITE_TAIL[name]
        out.append(part.replace(ANCHOR, ANCHOR + block, 1))
    return "\n---\n".join(out)


# ---------- STUDY.md ----------

STUDY_EDITS = [
    (
        "and with an 80 ms task as a motion starts, in its first frame or in its second, no more than 0.42 in Chromium and 0.47 in WebKit,",
        "and with an 80 ms task as a motion starts, in its first frame or in its second, no more than 0.46 in Chromium and 0.49 in WebKit,",
    ),
    (
        "- daraksha: centre the pair at rest and hold it while the dock moves.\n",
        "- ~~daraksha: centre the pair at rest and hold it while the dock moves.~~ Done on daraksha's master: the row rests centred and holds still, and only the seat travels. On an upright phone, where the open pair would pass the band's end, the plate gives up to half the seat and its gap to its left as it opens (read from its source, not in a browser).\n",
    ),
    (
        "**The release.** glass 11.1.2; daraksha now; glass 11.2.0 for the box.",
        "**The release.** glass 11.1.2; daraksha's part, done; glass 11.2.0 for the box.",
    ),
    (
        "- The 58.95 px sideways drift of its whole dock is its own: the fission row's centring slides the main dock by half the theme seat's width as the seat pulls out (`src/shell/SiteDock.vue:476-488`). Centre the pair at rest and hold it still while the dock moves.\n- Its page's controls in the dock shrink toward the dock's leading end as they fold (`.site-dock :global(.glass-dock #dock-page > *)`, from 60 % about the left edge), which slides them sideways too.",
        "- ~~The 58.95 px sideways drift of its whole dock is its own: the fission row's centring slides the main dock by half the theme seat's width as the seat pulls out (`src/shell/SiteDock.vue:476-488`). Centre the pair at rest and hold it still while the dock moves.~~ Done on daraksha's master (`src/shell/SiteDock.vue:611`): the row rests centred and holds still, and only the seat travels; on an upright phone the plate gives up to half the seat and its gap to its left where the open pair would pass the band's end (`:624-636`).\n- Its page's controls in the dock shrink toward the dock's leading end as they fold (`.site-dock :global(.glass-dock #dock-page > *)`, `src/shell/SiteDock.vue:584-590`, from 60 % about the left edge, now on the plate's own progress), which slides them sideways too.",
    ),
    (
        "**The release.** glass 11.1.2. The redesign's end snap is a requirement on 11.2.0.",
        "glass 11.1.2 also runs every spring easing until it is within 0.1 % of its end, so none steps in its last frame, and each spring's clock grows to that point (press 0.28 s, present 0.33, dock 0.43, panel 0.67, bloom 0.58, world 0.72). A spring easing played over any other length now runs its spring faster, by its spring's growth over a fixed length (press 2.33, present 1.65, dock 2.05, panel 1.49, bloom 1.57, world 1.26) and by the ratio of two springs' growths over another spring's clock. Its two cures are the spring's own clock, which keeps the motion and lengthens it, and a bezier at the line's 11.1.1 length, which keeps the length. glass's own four lines of this kind each take the one that keeps their look: the sortable list's landing fade, the press spring on its own clock (0.28 s); a `.gl-list-item` view transition's default, 0.3 s on `--ease-apple`; the deck's flat push, the world spring on its own clock (0.72 s); and the scroll cascade's range, 57 % of the entry where it was 45 %. The sites' lines of this kind are named in their notes (fourier's five press lines and its page seats' slot, colour's picker press and overture landings, keyframes' lane drop, atlas's focus rim, Home Assistant's rise and avatar fade).\n\n**The release.** glass 11.1.2. The redesign's end snap is a requirement on 11.2.0.",
    ),
    (
        "### Home Assistant (glass cards, glass 11.1.0)\n\n**What glass changes.** Its dock never folds (`collapse: false`), so the folding cures do not reach it; the press and fitting-row cures of item 3 do. Its `--dock-collapsed-padding` (`frontend/src/styles/scale.css:60`) is read only by a dock that folds, so it changes nothing.\n\n**What Home Assistant changes.** Nothing.",
        "### Home Assistant (glass cards, glass 11.1.1)\n\n**What glass changes.** ~~Its dock never folds (`collapse: false`), so the folding cures do not reach it; the press and fitting-row cures of item 3 do. Its `--dock-collapsed-padding` (`frontend/src/styles/scale.css:60`) is read only by a dock that folds, so it changes nothing.~~ Its dock folds again (`frontend/src/tiles/shell_dock.ts:251`), so items 1, 2 and 4 reach it at 11.1.2 with item 3's press and fitting-row cures, and a press inside its shadow roots no longer folds it.\n\n**What Home Assistant changes.** At the bump: the hold under a press it keeps until then (`frontend/src/tiles/dock_fold.ts`), its shake's clock, and its view rise and avatar fade, which play the present spring over 0.2 s.",
    ),
    (
        "**What fourier changes.** Nothing at the bump. The tooltip",
        "**What fourier changes.** At the bump, the lines its note names: the fades on a spring's clock, and the springs over another length (five press lines and the page seats' slot). The tooltip",
    ),
    (
        "- A pick that closes the tray and mounts a surface in the same moment puts a 40 to 177 ms frame inside the close (`charts/frame/PlateDock.vue:250-256`): mount the surface after the close's first frames.\n",
        "- A pick that closes the tray and mounts a surface in the same moment puts a 40 to 177 ms frame inside the close (`charts/frame/PlateDock.vue:250-256`): mount the surface after the close's first frames.\n- At the bump: the fades and delays on a spring's clock its note names, the focus rim's present spring over 0.3 s (`charts/frame/VizPlate.css:65-66`), and a figure's settle span, which takes twice the panel spring's analytic settle (475 ms) while the entrance runs on the panel clock, 0.67 s at 11.1.2, so a figure of more than 12 points outlasts the span (`charts/composables/useEChart.ts:299-303`).\n",
    ),
]


def study(text):
    for old, new in STUDY_EDITS:
        text = sub(text, old, new, 1)
    return text


FIG = {"push": "298 to 317", "push0": "233 to 245"}

if __name__ == "__main__":
    if len(sys.argv) > 2:
        FIG["push"], FIG["push0"] = sys.argv[1], sys.argv[2]
    sp, tp = os.path.join(REC, "SITES.md"), os.path.join(REC, "STUDY.md")
    s, t = notes(open(sp).read()), study(open(tp).read())
    open(sp, "w").write(s)
    open(tp, "w").write(t)
    print("SITES.md and STUDY.md written")
