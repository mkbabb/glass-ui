"""notes2.py: round 8's second edits to SITES.md and STUDY.md, after notes.py, each passage replaced
whole. Every replacement asserts how many times its old text occurs, so a passage that moved is
caught, not skipped. Run from the record folder.

- daraksha: the page clock's two cures stated as cures (the own clock does not bring today's motion
  back; it is the farther of the two).
- atlas: its live line moved on 30 November (a fast-forward to 13f7c6e); every line the note cites is
  read there, two new fades on the bloom clock join the list, and the phone bar's window now reads the
  panel row.
- Home Assistant: its master moved after 29 November (55eeb0351), with nothing changed under frontend/.
"""
import sys


def edit(path, pairs):
    text = open(path).read()
    for old, new, count in pairs:
        n = text.count(old)
        if n != count:
            sys.exit(f"{path}: expected {count} of {old[:70]!r}, found {n}")
        text = text.replace(old, new)
    open(path, "w").write(text)


DK_OLD = (
    "None comes near 0.4 in a frame, and each line stays within 0.126 of its path today. There are two"
    " ways back to today's motion. The world spring on its own clock, `--spring-world-duration`, plays it"
    " as it plays today but nearly doubles each length, to 0.72 s, which puts each line furthest from"
    " today (0.21 to 0.56 off)."
)
DK_NEW = (
    "None reaches 0.4 within 16.7 ms, and each line stays within 0.126 of its path today. Each line has"
    " the two cures above. The world spring's own clock, `--spring-world-duration`, would nearly double"
    " each length, to 0.72 s, and so puts each line furthest from today (0.21 to 0.56 off)."
)

ALIASES_OLD = (
    "`--transition-liquid-spatial`, `--dock-resize-spring`, `--field-control-ease` and"
    " `--tab-indicator-duration`. A fade, a delay or a bezier on one of those clocks runs as much longer"
    " as the clock."
)
ALIASES_NEW = (
    "`--transition-liquid-spatial` and its `-duration`, `--field-control-ease` and"
    " `--field-control-duration`, `--dock-resize-spring`, `--dock-motion-resize`, `--dock-press-spring`,"
    " `--tab-indicator-duration` and `--ease-scroll-spring`. A fade, a delay or a bezier on one of those"
    " clocks runs as much longer as the clock."
)

edit("SITES.md", [
    (ALIASES_OLD, ALIASES_NEW, 8),
    (DK_OLD, DK_NEW, 1),
    # atlas
    ("(`charts/frame/ChartFrame.css:438-476`, `editorial/StoryCard.vue:352`), so this needs nothing more.",
     "(`charts/frame/ChartFrame.css:440-478`, `editorial/StoryCard.vue:352`), so this needs nothing more.", 1),
    ("press 0.12 s (`--duration-control`), present 0.20 s (`--duration-fast`), dock 0.21 s and bloom 0.37 s,"
     " each times `--motion-tempo`. Yours want the same. The lines below are read on your live line as it"
     " stands on 29 November, after the dropdown work merged:",
     "press 0.12 s (`--duration-control`), present 0.20 s (`--duration-fast`), dock 0.21 s, panel 0.45 s"
     " (`--duration-slow`) and bloom 0.37 s, each times `--motion-tempo`. Yours want the same. The lines"
     " below are read on your live line as it stands on 1 December:", 1),
    ("- Fades on the present clock: `charts/frame/VizPlate.css:130` and `:136`,",
     "- Fades on the present clock: `charts/frame/VizPlate.css:88` and `:94`,", 1),
    ("- On the bloom clock with `--ease-standard`: `charts/geo/GeoChoropleth.css:18-19`.",
     "- On the bloom clock with `--ease-standard`: `charts/geo/GeoChoropleth.css:22-23`, and the fade and"
     " `visibility` of a figure's annotations (`charts/legend/VizTextOverlay.vue:248-249`) and of a scene's"
     " captions (`charts/scene/ChapterStage.vue:347-348`). Their 360 ms fallbacks apply only without"
     " glass's tokens.", 1),
    ("In script, where `surfaceClock()` (`motion/rule.ts:105-128`) reads a row's `--spring-<row>-duration`"
     " for a timer or a fade. Each wants a clock of its own at the length below, times the tempo:"
     " `--duration-control` and `--duration-fast` give 0.12 and 0.20 s, and 0.21 and 0.37 s have no glass"
     " token, so they are atlas's own constants.",
     "In script, where `surfaceClock()` (`motion/rule.ts:107-130`) reads a row's `--spring-<row>-duration`"
     " for a timer or a fade. Each wants a clock of its own at the length below, times the tempo:"
     " `--duration-control`, `--duration-fast` and `--duration-slow` give 0.12, 0.20 and 0.45 s, and 0.21"
     " and 0.37 s have no glass token, so they are atlas's own constants.", 1),
    ("  - The swap's timer, `platform/chrome/dock/Dock.vue:361`, which ends the swap `Dock.css:314` plays:"
     " 0.21 s, with it. The bar's return window, `:500`, is the bar's slide as it is seen: 0.21 s, where it"
     " would stay open 0.43 s.",
     "  - The swap's timer, `platform/chrome/dock/Dock.vue:366`, which ends the swap `Dock.css:314` plays:"
     " 0.21 s, with it.\n"
     "  - The phone bar's return window, `Dock.vue:518`, now reads the panel row's clock, which the bar's"
     " slide rides (`Dock.css:360`, the panel spring on its own clock, which needs nothing). The window is"
     " the slide as it is seen: 0.45 s, where it would stay open 0.67 s.", 1),
    ("`editorial/DashboardHero.vue:228-230` and `editorial/CrownFigure.vue:118-121`",
     "`editorial/DashboardHero.vue:247-249` and `editorial/CrownFigure.vue:114-117`", 1),
    ("  - The landing wait, `Dock.vue:384`, waits", "  - The landing wait, `Dock.vue:389`, waits", 1),
    ("The same holds for the other waits on an exit clock, `Dock.vue:375` and",
     "The same holds for the other waits on an exit clock, `Dock.vue:380` and", 1),
    # Home Assistant
    ("A spring curve on its own clock needs nothing, such as the dot's bloom (`tabs.css:126-128`). Read at"
     " your master on 29 November.",
     "A spring curve on its own clock needs nothing, such as the dot's bloom (`tabs.css:126-128`). Read at"
     " your master on 1 December.", 1),
])

edit("STUDY.md", [
    ("(the route, entrance and reveal registers, `--transition-liquid-spatial`, `--dock-resize-spring`,"
     " `--field-control-ease`, `--tab-indicator-duration`)",
     "(the route, entrance and reveal registers, `--transition-liquid-spatial`, `--field-control-ease`,"
     " `--dock-resize-spring`, `--dock-motion-resize`, `--dock-press-spring`, `--tab-indicator-duration`,"
     " `--ease-scroll-spring`)", 1),
    ("Done on atlas's live line: the lift holds while glass's dock morphs (`charts/frame/ChartFrame.css:438-476`,",
     "Done on atlas's live line: the lift holds while glass's dock morphs (`charts/frame/ChartFrame.css:440-478`,", 1),
])
print("notes edited")
