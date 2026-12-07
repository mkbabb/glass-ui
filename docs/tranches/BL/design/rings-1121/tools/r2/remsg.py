# remsg.py <tree> <base>: rebuild the row commits over <base> with round 2's messages, keeping
# each commit's tree and author, then point the checked-out branch at the new head (same tree).
import subprocess, sys

T, BASE = sys.argv[1], sys.argv[2]

MSG = {
"137": """137: every focus ring painted through --focus-ring-shadow is an outline

The Slider's track and spectrum thumb, the SortableList handle, the Timeline's marks, a selected DataTable card, a popover's plate, the input bar and the dark mode toggle drew a 30 % shadow ring (about 2:1). Each now draws the house outline. A box-shadow that listed another layer keeps it: the spectrum thumb its shadow, an invalid slider its inset edge. A selected DataTable card is marked inside its edge, by its border in the ring's ink and a 2 px inset band at the perimeter rung, so its outline stays the keyboard ring and a selected card shows focus as any card does. --focus-ring-shadow, --shadow-focus-ring and --dock-ring stay defined.""",
"138": """138: a focus ring follows its control's round shape

A pager dot's ring drew a square round the dot's cell, and a Timeline mark took its round corner only on focus. Both are round at rest now, so the ring follows the shape and focus changes no shape.""",
"142": """142: a disabled Switch's thumb and face recede

A disabled Switch differed from a live one only by a softer edge: its mark is its thumb, which painted the card colour with a lift and never read the mark ink, and the off fill did not change. On a disabled Switch the thumb's plate takes the disabled rung's 45 % and drops its lift, and an unchecked face's fill recedes to 45 %, as the checked fill already does; the same face rule covers an unchecked Checkbox. The thumb's list gains background-color and box-shadow legs on the face's clock (and a reduced-motion list with the two), so the change tweens both ways. The box and the seat stay.""",
"144": """144: a pressed quiet Button shows it is on, and a sort header answers a pointer

A quiet Button painted nothing for aria-pressed, so a toggle that was on looked off. It now takes the persistent fill under its tone's ink, and a pointer and a press each add their step over it as they do over the clear fill: 0.12, 0.17 and 0.24 at rest, hovered and held, where off reads 0, 0.05 and 0.12. A DataTable's sort header had no hover; on a fine pointer it now takes the transient fill and the full ink, tweened.""",
"147": """147: under reduced motion a pressed Button's fill step reads

With no squish under reduced motion, a primary or secondary Button's press is its fill step, and that step read 1.6 to 2.4 in oklab (x100) past the hover in both schemes, and in light only as far from rest on a coarse pointer, which has no hover. In light the press now takes the hover's step and two veil rungs more on every pointer; the hover's step is declared once on .button and read by both. A host fill hides the veil, so in light a host-filled primary's press steps that fill 16 % toward the foreground, twice its hover's 8 %. In dark the press lifts 16 % toward the foreground, twice the hover's 8 %.""",
"145": """145: a Badge's md rung steps, and disabled, destructive and muted words read

At a wide window --type-caption and --control-label compute within 0.2 px, so sm and md drew the same 59x24 box; md's block leg is 6 px, a 28 px box between sm's 24 and lg's 34. A disabled Button's ink at 0.5 read 2.6 to 3.1:1 in light; at 0.6 it reads 3.1 and up. The destructive tone's quiet and text words read 4.4:1 on a light page and 3.4:1 on a light card; in light the ink is drawn a quarter toward the page's ink and reads 4.8:1 and up, and a destructive quiet toggle that is on keeps that ink over its tinted fill. A Slider's marks read 2.1:1 on the track in light and 2.7:1 in dark at 34 %; the Slider seats the full ink as the marks' default (13:1 and up in both), so a site's --value-mark-color still wins. LabeledField's description takes the strong muted rung in light, 6.1:1. A Chip's resting ink moves from a utility class into its own rule, which the utility outranked, so a selected Chip's label takes its accent ink (3.2:1 before, 6.4:1 now in light).""",
"236": """236: every focus ring tweens its ink in and out

Every rule that draws a keyboard ring rests it as a clear outline of its own width and place, and tweens its ink over --duration-instant on --ease-standard as focus comes and goes, where it cut in one frame. The resting style reads --_focus-ring-rest: solid, or none under forced colours, where the forced palette would paint the clear outline. The rings: .focus-ring and .interactive-item; the disclosure and menu triggers; the popover plate and a ring on any glass rung; the field; the Switch, Checkbox and Radio face; the Slider's track and thumbs; the sortable handle; a Timeline mark; SegmentedTabs; FadingScroll, whose four edge bands open with the ring; a selectable Card; the command field and palette; the Dialog's close; the input bar; DarkModeToggle; the enlarged view's trigger; DataTable rows, cards and sort headers; Constellation; the music staff's window. A control that writes its own transition list carries the outline-color leg: the Button and its press list, the Chip, .tap-squish, .control-surface, the glass rungs, the menu row, the disclosure group trigger, the tab and the transition-control utility. Under reduced motion a ring's ink still fades, since it moves nothing: the reduced-motion layer gives each ring a colour leg, and each control's reduced list carries one. The dock's ring and the Blob's painted ring are left as they are.""",
}

def git(*a, input=None):
    return subprocess.run(["git", "-C", T, *a], check=True, capture_output=True, text=True, input=input).stdout.strip()

shas = git("rev-list", "--reverse", f"{BASE}..HEAD").split()
parent = BASE
for s in shas:
    subj = git("log", "-1", "--format=%s", s)
    row = subj.split(":")[0]
    msg = MSG.get(row) or git("log", "-1", "--format=%B", s)
    env = {}
    for k, f in (("GIT_AUTHOR_NAME", "%an"), ("GIT_AUTHOR_EMAIL", "%ae"), ("GIT_AUTHOR_DATE", "%ad")):
        env[k] = git("log", "-1", f"--format={f}", "--date=raw", s)
    import os
    e = dict(os.environ, **env, GIT_COMMITTER_NAME="rings", GIT_COMMITTER_EMAIL="rings@local")
    tree = git("rev-parse", f"{s}^{{tree}}")
    parent = subprocess.run(["git", "-C", T, "commit-tree", tree, "-p", parent], check=True, capture_output=True, text=True, input=msg + "\n", env=e).stdout.strip()
    print(row, parent[:7])
old = git("rev-parse", "HEAD")
assert git("rev-parse", f"{parent}^{{tree}}") == git("rev-parse", f"{old}^{{tree}}")
branch = git("symbolic-ref", "--short", "HEAD")
git("update-ref", f"refs/heads/{branch}", parent, old)
print("head", parent[:7], "on", branch)
