"""notes.py: round 8's edits to SITES.md and STUDY.md, each passage replaced whole. Every
replacement asserts how many times its old text occurs, so a passage that moved is caught, not
skipped. Run from the record folder."""
import sys

def edit(path, pairs):
    text = open(path).read()
    for old, new, count in pairs:
        n = text.count(old)
        if n != count:
            sys.exit(f"{path}: expected {count} of {old[:70]!r}, found {n}")
        text = text.replace(old, new)
    open(path, "w").write(text)

ALIASES = (
    " All of this holds through glass's other names for a spring and its clock, and through any"
    " property of yours set to one of them: the route registers (`--route-<class>-spring` and"
    " `--route-<class>-clock`), the entrance and reveal registers (`--enter-menu-spring` and"
    " `--enter-menu-clock`, `--enter-overlay-spring` and `--enter-overlay-clock`, `--reveal-spring`"
    " and `--reveal-clock`), `--transition-liquid-spatial`, `--dock-resize-spring`,"
    " `--field-control-ease` and `--tab-indicator-duration`. A fade, a delay or a bezier on one of"
    " those clocks runs as much longer as the clock."
)
RULE_END = "Each of glass's own lines of this kind takes the one that keeps its look (below)."

CASCADE_OLD = (
    "  - The scroll cascade's range grows from 45 % to 57 % of the entry (`--scroll-cascade-range-end`)."
    " The build is seen to land at 45 %, as before, and its last half percent runs on to 57 %."
)
CASCADE_NEW = (
    "  - The scroll cascade's range grows from 45 % to 57 % of the entry (`--scroll-cascade-range-end`),"
    " and its column variant's stagger from 6 % to 7.6 % a column (`--scroll-cascade-column-stagger`)."
    " Each build is seen to land where it did, at 45 % of the entry and 6 % more a column, and its last"
    " half percent runs on past that."
)

PILLS_OLD = (
    "- Your docks' pills carry `gl-list-item` (`demo/app/dock/ChromeDock.vue:729`, `:733` and `:741`,"
    " `demo/components/instrument/transport/TransportDock.vue:443` and `:448`). In a scene swap they ride"
    " your own pair (`demo/app/App.vue:537-538`, glass's route lateral spring on its own clock), which"
    " needs nothing. In any other view transition they take glass's default, which keeps its 0.3 s and"
    " now eases on `--ease-apple`."
)
PILLS_NEW = (
    "- Your docks' pills and the die carry `gl-list-item` (`demo/app/dock/ChromeDock.vue:729`, `:733`"
    " and `:741`, `demo/components/instrument/transport/TransportDock.vue:443`, `:448` and `:454`, and"
    " `demo/scenes/cube/CubeTarget.css:62`). Each is named only while a scene swap runs"
    " (`:root:active-view-transition-type(kf-page)`), so each rides your own pair"
    " (`demo/app/App.vue:537-538`, glass's dock spring on its own clock), which needs nothing; glass's"
    " default never reaches them."
)

KF_SWAP = """

Your scene swap's fades, delays and fold trades sit on `--vt-duration`, which `demo/app/App.vue:537` sets to `--route-lateral-clock`, glass's dock clock. That clock goes from 0.21 s to 0.43 s at 11.1.2, so each of these lines doubles in length:

- `demo/styles/dock-swap.css:96` and `:102-103`: a seat with no partner leaves over 0.4 of the clock, and one arrives after 0.4 of it, over 0.6 (84 ms, and 126 ms after 84; at 11.1.2, 172 ms, and 258 ms after 172).
- `:108` and `:112`: a traded seat's old face leaves over 0.4 on `--ease-out`, and its new face arrives over 0.75 after 0.25 (84 ms, and 158 ms after 53; at 11.1.2, 172 ms, and 323 ms after 108).
- `:135`, `:140`, `:245` and `:252`: a fold's trade, linear over the clock, the old image out from 25 % to 65 % of it and the live dock in from 30 % to 70 % (out 53 to 137 ms and in 63 to 147 ms; at 11.1.2, out 108 to 280 ms and in 129 to 301 ms).
- `demo/styles/page-swap.css:65` and `:69`: the page parts leave over 0.45 on `--ease-out`, and arrive over 0.7 after 0.3 (95 ms, and 147 ms after 63; at 11.1.2, 194 ms, and 301 ms after 129).

The glides beside them (`dock-swap.css:204`, `:226`, `:239`, `:246` and `:253`, the page parts' group at `page-swap.css:60-61`, and the die) are the dock spring on its own clock and move as they do now: half the glide at 76 ms and 0.9 of it at 158 ms on both. The fold's trade is where the change shows. Today the two images stand at 0.39 and 0.41 at the glide's middle and the trade is over by 147 ms, as the comment at `dock-swap.css:127-132` asks. At 11.1.2 it has not begun at the glide's middle, the two stand at 0.36 and 0.45 when the glide is at 0.9, and the open dock's words still show at 0.09 at 214 ms, when the capsule is all but a circle: the frame that comment was written against. glass moved its own fades and delays of this kind to the length their clock had on 11.1.1. Give these a clock of your own beside the pair, `--kf-swap-clock: calc(0.21s * var(--motion-tempo))` at `App.vue:537`, read it in place of `--vt-duration` on these ten lines, and keep `--vt-duration` for the glides. The trade then runs as it does today."""
KF_ANCHOR = (
    "reaching half its travel when it did and easing into its end a little later."
)

DK_OLD = (
    "The correspondence's leave (`src/scripture/correspond.ts:177`) reads the panel's exit clock, which"
    " keeps its length. None of your lines plays a spring easing over another length. Read at your master"
    " on 29 November."
)
DK_NEW = """The correspondence's leave (`src/scripture/correspond.ts:177`) reads the panel's exit clock, which keeps its length.

Your page clock plays glass's world spring over lengths of its own. `src/styles.css:50-52` sets `--page-clock` to 382 ms, its exit to 229 ms, and `--page-ease` to `--route-world-spring`, glass's name for `--spring-world`. That spring's own clock is 0.57 s today and 0.72 s at 11.1.2, so every line on `--page-ease` runs the spring 1.26 times as fast at the bump (above):

- `src/App.vue:68-69`, the arriving page's fade and slide (382 ms, after 229 ms), and `:78-79`, the leaving page's (229 ms);
- `src/App.vue:99`, the dock's own view-transition group (382 ms);
- `src/styles.css:236` and `:240`, the crossing's `dk-page-out` (229 ms) and `dk-page-in` (382 ms, after 229 ms);
- `src/pages/ScripturePage.vue:1692` and `:1729`, and `src/scripture/PhraseTray.vue:272` (382 ms);
- `src/scripture/reader.css:526`, the folio number's and the surah name's fade (191 ms);
- in script: `src/shell/lateral.ts:29`, a view's arrival (382 ms); `src/scripture/turn.ts:191`, the words' waves, through `--turn-ease` (`reader.css:552`; 180 and 191 ms); and `src/pages/PortraitsPage.vue:188`, the portraits' glide (382 and 229 ms).

At the page clock the largest move within 16.7 ms goes from 0.12 to 0.15 of the travel, and 0.9 of it comes at 158 ms instead of 200; at the exit clock from 0.20 to 0.25 (0.9 at 95 ms instead of 120); in the turn's waves from 0.25 to 0.31 (0.9 at 75 ms instead of 94). None comes near 0.4 in a frame, and each line stays within 0.126 of its path today. There are two ways back to today's motion. The world spring on its own clock, `--spring-world-duration`, plays it as it plays today but nearly doubles each length, to 0.72 s, which puts each line furthest from today (0.21 to 0.56 off). A bezier at the line's own length keeps its timing: `--ease-out` stays within 0.135 of today's path, 0.01 to 0.02 on average. As the lines stand they are about as close to today as that bezier, so leaving them is your call. The dock group's comment (`App.vue:94-96`) holds each step near a tenth; at 11.1.2 that step is 0.15. Your bezier for the turn where `linear()` is not parsed, `cubic-bezier(0.22, 1, 0.36, 1)` (`reader.css:547`), is 0.246 off it.

`src/styles/phi.css:31` sets `--route-route-clock: 382ms`. On 11.1.1 that is the route cut's fade; at 11.1.2 the cut reads a fixed clock of its own, so the setting reaches nothing. Your pages cross with `lateral` (`src/shell/pageTransition.ts:83`), which has no root fade, so nothing you show changes either way, and the line can go. The gloss's reveal (`src/shell/Gloss.vue:185-186`) sets `--ease-out` over 220 ms of its own and needs nothing. Read at your master on 29 November."""

HEADER_OLD = (
    "Its third to seventh rounds corrected the earlier blocks in place where they had said less than, or"
    " other than, what the release does, and its seventh added a block for glass's own lines that play a"
    " spring over another length."
)
HEADER_NEW = (
    "Its third to eighth rounds corrected the earlier blocks in place where they had said less than, or"
    " other than, what the release does; its seventh added a block for glass's own lines that play a"
    " spring over another length, and its eighth read each site's lines through glass's other names for a"
    " spring and its clock."
)

edit("SITES.md", [
    (HEADER_OLD, HEADER_NEW, 1),
    (RULE_END, RULE_END + ALIASES, 8),
    (CASCADE_OLD, CASCADE_NEW, 8),
    (PILLS_OLD, PILLS_NEW, 1),
    (KF_ANCHOR, KF_ANCHOR + KF_SWAP, 1),
    (DK_OLD, DK_NEW, 1),
])

# STUDY.md
ST_ITEM4_OLD = (
    "and the scroll cascade's range, 57 % of the entry where it was 45 %. The sites' lines of this kind"
    " are named in their notes (fourier's five press lines and its page seats' slot, colour's picker press"
    " and overture landings, keyframes' lane drop, atlas's focus rim, Home Assistant's rise and avatar fade)."
)
ST_ITEM4_NEW = (
    "and the scroll cascade's range, 57 % of the entry where it was 45 %, with its column stagger, 7.6 % a"
    " column where it was 6 %. All of this holds through glass's other names for a spring and its clock"
    " (the route, entrance and reveal registers, `--transition-liquid-spatial`, `--dock-resize-spring`,"
    " `--field-control-ease`, `--tab-indicator-duration`) and through a site's own names for them, and a"
    " fade, a delay or a bezier on one of those clocks runs as much longer as the clock. The sites' lines"
    " of this kind are named in their notes (fourier's five press lines and its page seats' slot, colour's"
    " picker press and overture landings, keyframes' lane drop, daraksha's page clock, which plays the"
    " world spring through `--page-ease` over 382 ms and less on every page crossing, view arrival,"
    " scripture turn and the dock's own group, atlas's focus rim, Home Assistant's rise and avatar fade),"
    " and so are the fades and delays on a spring's clock (among them keyframes' scene swap, on the dock"
    " clock through `--vt-duration`)."
)
ST_KF_OLD = (
    "Its drill's fades (`demo/components/instrument/pane/channel-controls/ChannelOptions.vue:479-494`) read"
    " the present clock, which 11.1.2 lengthens; they want a clock of their own at 0.20 s."
)
ST_KF_NEW = (
    ST_KF_OLD
    + " Its scene swap's fades, delays and fold trades (`demo/styles/dock-swap.css:96-112`, `:135`, `:140`,"
    " `:245`, `:252`, `demo/styles/page-swap.css:65`, `:69`) read `--vt-duration`, which it sets to glass's"
    " dock clock, so they double; at 11.1.2 the fold's trade has not begun at the glide's middle and still"
    " shows the open dock's words as the capsule becomes a circle. They want a clock of their own at"
    " 0.21 s, `--kf-swap-clock: calc(0.21s * var(--motion-tempo))`, with `--vt-duration` kept for the"
    " glides. Its lane drop (`demo/scenes/sequence/SequenceTarget.css:192`) plays the panel spring over"
    " 0.2 s and wants `--ease-out` there."
)
ST_DK_OLD = (
    "- The fission seat moves into glass at 11.2.0, as daraksha's own note says, and glass carries \"the main"
    " plate holds while the seat leaves\" as a requirement."
)
ST_DK_NEW = (
    "- Its page clock plays glass's world spring through `--page-ease` (`src/styles.css:50-52`) over 382,"
    " 229, 191 and 180 ms, on every page crossing, view arrival, scripture turn and the dock's own"
    " view-transition group, so at 11.1.2 each runs the spring 1.26 times as fast: the largest step within"
    " 16.7 ms goes from 0.12 to 0.15 at the page clock and from 0.25 to 0.31 in the turn's waves, and each"
    " line stays within 0.126 of its path today. The spring's own clock would nearly double each length;"
    " `--ease-out` at the line's length stays within 0.135. Leaving them is daraksha's call; its note names"
    " the lines.\n"
    "- Its `--route-route-clock: 382ms` (`src/styles/phi.css:31`) reaches nothing at 11.1.2 and can go.\n"
    + ST_DK_OLD
)
edit("STUDY.md", [
    (ST_ITEM4_OLD, ST_ITEM4_NEW, 1),
    (ST_KF_OLD, ST_KF_NEW, 1),
    (ST_DK_OLD, ST_DK_NEW, 1),
])
print("notes edited")
