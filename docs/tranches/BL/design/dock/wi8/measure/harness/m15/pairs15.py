# pairs15.py: the fifteenth pass, H.4 (RU-448, RU-449, RU-475, RU-479). Every plant RULINGS-14 retires or replaces, the line it was
# laid for, and the plant that bites on this source for that line; a line left with none is printed as unwitnessed, not GREEN.
# A pair is taken only where the fourteenth's measure of the same source (715 src files equal) reads it biting: `c` by its
# counter (logs/m14m/bites.*.txt), `t` by MEASURE-14 M3's table, `h` read there by hand, `15` by this pass's logs/m15.
import os, re
L = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "logs", "m14m")
T = "".join(open(os.path.join(L, f)).read() for f in ("bites.chromium-partial.txt", "bites.webkit.txt"))
P = [  # retired, the line, the pair, how it was read in Chromium and in WebKit ("-" not claimed there), a note
    ("g2-curve", "G-2: the corner on the plate through a travel", "s14-capcorner", "t", "t", "the same corner under a host's 999px"),
    ("g4-scroll", "G-4: the run's rest with its destination", "ru293-g4all", "h", "h", "RU-405"),
    ("g6-overflow", "G-6: the reach of a fitting run's seats", "g6-flow", "c", "c", ""),
    ("touchcure", "RU-72: a finger's press on a sheet's trigger and scrim", "g8-trigger", "c", "c", "its select-touch cell has no other plant: that cell unwitnessed"),
    ("ru190-ends12", "RU-190: the ends concentric (conc)", None, "", "", ""),
    ("ru237-ignore", "RU-237: the inline density input", None, "", "", ""),
    ("ha3pitch", "RU-251, RU-400: w-ha's seats at one pitch", "s14-mark", "t", "t", ""),
    ("ru194-atrest", "RU-194: a window resize at rest", "ru422-nostale", "t", "t", ""),
    ("ru195-hasempty", "RU-195: no :has(:empty) walk (Chromium's insert cell)", None, "", "", ""),
    ("ru213-cross", "RU-213: a one-line pill's corner by its cross", "ru324-nomin2", "t", "t", ""),
    ("s12-crossbefore", "RU-270: the same corner read with the cross behind it", "ru324-nomin2", "t", "t", ""),
    ("s12-facesunset", "RU-272: the posture faces known from mount", None, "", "", ""),
    ("ru224-keep", "RU-224: the leftover outside the plate", "ru224-even", "h", "h", "with s12-noshed"),
    ("ru273-squarefill", "RU-273: a seat's painted corner at the run's end", None, "", "", ""),
    ("ru273-squaremark", "RU-273: the mark's painted corner at the run's end", None, "", "", ""),
    ("ru311-mixtokens", "RU-311: the edge tokens in WebKit 2311", "s14-static", "-", "t", "read in 2311"),
    ("s12-halt", "RU-287: a press halts the run where it shows", "ru222-nohold", "h", "h", ""),
    ("s12-legcross", "RU-286, hard cell 5: the leg's length", "ru211-floor", "h", "-", "Chromium decides (RU-449)"),
    ("s12-rects", "RU-279, G-11: no box read in the trigger frame", "s13-callback", "t", "-", ""),
    ("s4-cureqhover", "RU-94: the current step off the hover's, in light", "g15-onestep", "c", "c", "in dark the build's own form (RU-419)"),
    ("ru346-ghosts", "RU-346 (2): a fitting run's root is its content and its 8 px ends", None, "", "", "cannot fail on this build; part (1), the root where the run sheds, is GREEN by ru346-window in both"),
    ("ru324-nomin", "RU-324: the pill host's one-row rule", "ru324-nomin2", "t", "t", ""),
    ("s14-arm", "RU-407: the pinned arm", None, "", "", "no line rests on it: the arm is out"),
    ("s13-guard", "menupress", "rex-8ae5c93d2", "t", "t", "9 and 10 menus against 4 (RU-479)"),
    ("s13-guard", "expandpress", None, "", "", "it cannot fail on this build (RU-351)"),
    ("s13-guard", "pressprobe, its cells that fold the dock", None, "", "", "the click lands exactly when the seat is under the pointer at the release"),
    ("s13-race", "dblpress", "s13-race+s13-guard+s13-waits", "15", "15", "6 of 24 second presses act on a hidden capsule seat in each engine, the tip 0 (logs/m15/race-dblpress.*)"),
    ("hc3", "hard cell 3: the plate's edge off the root while nothing travels", None, "", "", "RU-448's replacement p15-hc3 moves neither p10-edge-fine, -390 nor the toolbar cell in either engine (logs/m15/hc3*)"),
    ("(owed)", "RU-292: ringd, the current seat's ring uncut", None, "", "", "the reserve at 0 (p15-ringd) cuts no ring at 1440 (both engines), 340 or 280 (Chromium)"),
]
CHR = [("hard cell 5", "ru211-floor"), ("the current word's carriage", "fill1"), ("the glide to a tabbed seat", "ru239-stand"), ("the dark words", "s14-darkstep")]
WK = [("RU-239: the settle after a press that stopped a glide", "ru239-settle"), ("RU-260: the leading corner", "ru260-arms")]
bad = 0
def seen(p, eng, how):
    global bad
    if how == "c" and not re.search(rf"^{re.escape(p)}\s+{eng}\s+bites\b", T, re.M): bad += 1; return "NOT IN THE COUNTER'S LIST"
    return {"c": "bites (counted)", "t": "bites (M3's table)", "h": "bites (read by hand)", "15": "bites (logs/m15)", "-": "not claimed", "": ""}[how]
print("| retired | the line | the plant that bites | Chromium | WebKit | |\n|---|---|---|---|---|---|")
for r, line, p, c, w, note in P: print(f"| `{r}` | {line} | {f'`{p}`' if p else '**none: unwitnessed**' if r != 's14-arm' else 'none needed'} | {seen(p, 'chromium', c)} | {seen(p, 'webkit', w)} | {note} |")
print("\nChromium decides, WebKit printed (RU-449): " + "; ".join(f"{a} (`{b}`)" for a, b in CHR)); print("WebKit decides (RU-448): " + "; ".join(f"{a} (`{b}`)" for a, b in WK)); print("Kept as a pair: `g8-nohold` with `ru255-noportal`.")
print(f"{bad} pairs not found" if bad else "every counted pair found in the banked lists")
