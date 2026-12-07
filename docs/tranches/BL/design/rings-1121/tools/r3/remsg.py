# r3/remsg.py <tree> <base>: rebuild the row commits over <base> with round 3's messages, keeping
# each commit's tree and author, then point the checked-out branch at the new head (same tree).
import subprocess, sys

T, BASE = sys.argv[1], sys.argv[2]
MSG = {
"143": """143: the light Chip is its fill and rim, an icon Chip keeps its glyph, and a static Chip takes its tone

In light a Chip carried the floating rung's veil, the rim and the capsule's lift together, heavy beside the dark Chip; it now takes the quiet rung and no lift (tokens only), and its resting words read 4.6:1 on a card and 6.5:1 on the page. An icon Chip took SIZE's inline padding over the icon shape's p-0, so a 48 px Chip drew an 8 px glyph; it takes its box and type from ICON_SIZE alone and its glyph takes the glyph rung. --glass-fill-tinted was declared on :root only, so it resolved against the root's empty tint and no static Chip's tone reached its plate; it is declared on a static .glass-chip and on .glass-atom as well. A Chip a person can press shows its tone as its selected band and keeps no tint over it, as before.""",
"145": """145: a Badge's md rung steps, and disabled, destructive and muted words read

At a wide window --type-caption and --control-label compute within 0.2 px, so sm and md drew the same 59x24 box; md's block leg is 6 px, a 28 px box between sm's 24 and lg's 34. A disabled Button's ink at 0.5 read 2.6 to 3.1:1 in light; at 0.6 it reads 3.1 and up. The destructive tone's quiet and text words read 4.4:1 on a light page and 3.4:1 on a light card; in light the ink is drawn 30 % toward the page's ink and reads 4.7:1 and up, and a quiet destructive Button keeps that ink hovered and while on. A Slider's marks read 2.1:1 on the track in light and 2.7:1 in dark at 34 %; the Slider seats the full ink as the marks' default (13:1 and up in both), so a site's --value-mark-color still wins. LabeledField's description takes the strong muted rung in light, 6.1:1. A Chip's resting ink moves from a utility class into its own rule, which the utility outranked, so a selected Chip's words take its accent ink. The selected Chip's flood lies under the words: laid over them it washed a dark ink to 2.7 to 3.2:1 in light, and they read 5.3:1 and up now. In dark a selected Chip's words take the page's ink: a concrete tone's ink is solved against the light card and read 1.1:1 over the dark band.""",
"236": """236: every focus ring tweens its ink in and out

Every rule that draws a keyboard ring rests it as a clear outline of its own width and place, and tweens its ink over --duration-instant on --ease-standard as focus comes and goes, where it cut in one frame. The resting style reads --_focus-ring-rest: solid, or none under forced colours, where the forced palette would paint the clear outline. The rings: .focus-ring and .interactive-item; the disclosure and menu triggers; the popover plate and a ring on any glass rung; the field; the Switch, Checkbox and Radio face; the Slider's track and thumbs; the sortable handle; a Timeline mark; SegmentedTabs; FadingScroll, whose four edge bands open with the ring; a selectable Card; the command field and palette; the Dialog's close; the input bar; DarkModeToggle; the enlarged view's trigger; DataTable rows, cards and sort headers; Constellation; the music staff's window. A control that writes its own transition list carries the outline-color leg: the Button and its press list, the Chip, .tap-squish, .control-surface, the glass rungs, the menu row, the disclosure group trigger, the tab and the transition-control utility. After a pointer opens a list, its row's ring rests clear rather than at none, which reset its colour to the words' ink, so the first key fades it in. Under reduced motion a ring's ink still fades, since it moves nothing: the reduced-motion layer gives each ring a colour leg, and each control's reduced list carries one. The dock's ring and the Blob's painted ring are left as they are.""",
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
