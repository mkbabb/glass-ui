#!/usr/bin/env python3
"""rows.py: cut rows/*.patch and cure.patch from logs/cure2.wip.patch (the tree's diff over
v11.3.0, round 2). The test file's hunks split by row: the seated-red row goes with row 5's
test (row 7), the Button's row with row 8, the rest with row 6. Row 9, the ratchet, is cut
when the tree's diff carries .bundle-ratchet."""
import os, re
D = '/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131'
s = open(D + '/logs/cure2.wip.patch').read()
blocks = [b for b in re.split(r'(?=^diff --git )', s, flags=re.M) if b.startswith('diff --git')]
by = {re.match(r'diff --git a/(\S+)', b).group(1): b for b in blocks}
TEST = 'tests/styles/contrast-computed.test.ts'
head, *hunks = re.split(r'(?=^@@ )', by[TEST], flags=re.M)
seat = [h for h in hunks if 'the seated red is no lighter' in h]
button = [h for h in hunks if "a destructive glass Button's words take the ink" in h]
rest = [h for h in hunks if h not in seat and h not in button]
assert len(seat) == 1 and len(button) == 1 and len(rest) == len(hunks) - 2
part = {'unit': head + ''.join(rest), 'unit-seat': head + ''.join(seat), 'unit-button': head + ''.join(button)}
# row 8's test alone, for the check that its pin is red on v11.3.0's source
open(D + '/logs/unit-button.diff', 'w').write(part['unit-button'])
ROWS = [
 ('1-pill-edge', ['src/components/tabs/styles/segmented.css'], None,
  'fix(tabs): edge the selected pill so the choice shows at 3:1',
  "The selected SegmentedTabs pill stood off its track by its fill alone,\n"
  "1.0:1 to 1.6:1 in light and dark. Its 1 px rim is now an edge of\n"
  "--foreground, one color-mix() deep, as a checkbox draws its edge: at the\n"
  "perimeter rung in dark, and at a 0.72 share in light, where a light glass\n"
  "Dialog's plate, darker than the page, read the perimeter rung at 1.9:1.\n"
  "Read by pixels against the track, on the page, a glass Card and a glass\n"
  "Dialog, in Chromium and WebKit, it stands at 3.3:1 or more in light and\n"
  "4.0:1 or more in dark. The pill keeps its size, its label weight and its\n"
  "clock; the edge replaces the rim it was drawn with."),
 ('2-table-ink', ['src/components/data-table/styles.css', 'src/components/data-table/DataTable.vue'], None,
  'fix(data-table): the card labels and the header cells take the strong muted ink',
  "A DataTable card's field labels and the header cells read the muted ink,\n"
  "under 4.5:1 in the header on glass's own page and in the labels over a\n"
  "tinted page. The labels and the header row now read the strong muted\n"
  "rung, and DataTable hands its header cells the strong rung's colour\n"
  "utility, which replaces the cells' own muted one; a column's headerClass\n"
  "still wins. The header row is the desktop table's too, so desktop table\n"
  "headers darken slightly."),
 ('3-placeholder', ['src/components/_shared/field/control.css', 'src/components/command/styles.css'], None,
  'fix(field): placeholders take the on-glass muted ink',
  "A field's placeholder sits on the field's own fill but took the muted\n"
  "ink of the surface around the field: 4.62:1 in light and 4.55:1 in dark\n"
  "on glass's own page, 4.35:1 on a site's dark paper, the same on the\n"
  "resting, hovered and focused fill. It now takes the on-glass muted ink\n"
  "made for that fill: 5.6:1 in light and 6.0:1 in dark. The Command\n"
  "field's fill is the translucent quiet glass, which darkens what is under\n"
  "it, so its placeholder takes the strong rung of that surface's muted\n"
  "ink: 4.2:1 becomes 6.4:1 on the light page, and a light glass Dialog's\n"
  "seated ink still holds there. The palette's input is unchanged."),
 ('4-error-red', ['src/styles/tokens/color-radius.css', 'src/styles/tokens/light-dark.css',
                  'src/styles/tokens/dark-arm.css', 'DESIGN.md', 'tests-visual/dark-semantic-contrast.spec.ts'], None,
  'fix(tokens): darken the light error red so it reads at 4.5:1 on glass',
  "The light --destructive, hsl(0 72% 50%), read 3.6:1 as a field's error\n"
  "line on a resting glass card and 3.3:1 in a popover. It is now\n"
  "oklch(0.48 0.19 27.5), the same hue a step darker, in both declaring\n"
  "files: 4.6:1 or more on the page, the card and the popover, on glass's\n"
  "paper and on a warm cream one. The cream label on the destructive\n"
  "Badge's red fill goes from 4.7:1 to 6.9:1. The dark arm is unchanged.\n"
  "DESIGN.md's token table, a dark-arm comment and a visual test's message\n"
  "that quoted the old red follow."),
 ('5-dialog-red', ['src/styles/glass/surface-axis.css'], None,
  'fix(dialog): seat the error red beside the light plate\'s muted ink',
  "The light glass Dialog's plate sits over the scrim, so it is darker than\n"
  "the page, and the firm plate is set for the darkest ground it takes.\n"
  "Both already seat a deeper muted ink. They now seat the error red beside\n"
  "it, oklch(0.36 0.13 27.5), no lighter than that ink: a field's error\n"
  "line in a light glass Dialog reads 5.4:1 to 6.3:1, from 2.3:1 to 2.7:1.\n"
  "It is seated on the element, so it also stands over a red a site sets\n"
  "at its root."),
 ('6-unit-rows', None, 'unit',
  'test(styles): hold the colour rows\' forms and the red on the resting plate',
  "The pill's edge and its light share, the DataTable's strong rung on its\n"
  "header cells and card labels, the placeholders' inks, and the error red\n"
  "on the resting plate by computation. The comment figures for the light\n"
  "red are restated and held, and the field placeholder leaves the table\n"
  "of registers that read the muted ink. Needs rows 1 to 4."),
 ('7-unit-dialog-red', None, 'unit-seat',
  'test(styles): hold the seated red against the seated muted ink',
  "The red the light Dialog and the firm plate seat is no lighter than the\n"
  "muted ink they seat. Needs row 5."),
 ('8-button-ink', ['src/components/button/styles.css'], 'unit-button',
  'fix(button): the destructive glass arms\' words take an ink set for the plate',
  "A destructive Button in a glass emphasis (secondary, the default, and\n"
  "primary) drew its words in the red at full chroma over the red-tinted\n"
  "plate: 1.4:1 to 3.1:1 in light and 3.6:1 to 5.6:1 in dark, at rest and\n"
  "hovered, on the page and a glass Card. The words now take an ink of their\n"
  "own through a private seam beside the quiet arm's. In light it is the\n"
  "page's ink, since the red drawn even 90% toward it read under 4.5:1 on a\n"
  "hovered plate over a card; in dark it is the quiet arm's engaged ink, 30%\n"
  "toward the page's ink. They read 4.7:1 and up in light (6.0:1 and up at\n"
  "rest) and 4.6:1 and up in dark, at rest and hovered, on the page, a card\n"
  "and a glass Dialog. The plate and its edge keep the red; the quiet, text\n"
  "and chromeless arms are unchanged."),
 ('9-ratchet', ['.bundle-ratchet'], None,
  'chore(build): bundle-ratchet rebind {R0} -> {R1} ({RD} B: {RWHAT}; measured by npm pack after the build of the committed tree)',
  "The package's unpacked bytes, which the ratchet holds by equality, move\n"
  "with rows 1 to 5 and 8; nothing else in the package changes."),
]
FIG = {}
if os.path.exists(D + '/logs/rows-figures.txt'):
    for line in open(D + '/logs/rows-figures.txt'):
        k, _, v = line.rstrip('\n').partition('=')
        if k: FIG[k] = v.replace('\\n', '\n')
date = 'Wed, 16 Dec 2026 05:30:00 -0500'
seen, cure = set(), []
for name, files, unit, subj, body in ROWS:
    if files and any(f not in by for f in files):
        print('skip', name); continue
    diff = ''.join(by[f] for f in files) if files else ''
    if files: seen.update(files)
    if unit: diff += part[unit]; seen.add(TEST)
    subj, body = subj.format(**FIG), body.format(**FIG)
    hdr = (f'From 0000000000000000000000000000000000000000 Mon Sep 17 00:00:00 2001\n'
           f'From: Mike Babb <mike7400@gmail.com>\nDate: {date}\nSubject: [PATCH] {subj}\n\n{body}\n---\n')
    open(f'{D}/rows/{name}.patch', 'w').write(hdr + diff + '-- \n2.50.0\n\n')
    cure.append(diff)
assert seen == set(by), set(by) - seen
open(D + '/cure.patch', 'w').write(s)
print('rows cut:', len(cure), 'files:', len(by))
