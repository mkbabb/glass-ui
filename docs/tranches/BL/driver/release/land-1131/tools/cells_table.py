#!/usr/bin/env python3
"""cells_table.py <engine>...: a copy of the WCAG lane's tools/table.py, reading the lane's
cure (design/wcag-1131/logs/cells.cure.all.*.json) against the landing's head
(readings/cells.fix.all.*.json, the head's src built as dist-fix, read at fine 1440, fine
390 and coarse 390). Each cell: the lane's cure -> the head."""
import json, sys, os
L = '/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/logs'
H = '/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1131/readings'
def load(label, engine, s='all'):
    p = f'{H}/cells.fix.{s}.{engine}.json' if label == 'cure' else f'{L}/cells.cure.{s}.{engine}.json'
    return json.load(open(p)) if os.path.exists(p) else None
def lo(recs, f):
    vals = [f(r) for r in recs]
    vals = [v for v in vals if v is not None]
    return min(vals) if vals else None
def g(path):
    def f(r):
        x = r
        for k in path:
            if not isinstance(x, dict) or k not in x: return None
            x = x[k]
        return x
    return f
ROWS = [
    ('G-1 pill edge vs track, on the page (3:1)', g(['g1', 'edgeMin'])),
    ('G-1 pill edge vs track, in a glass Card (3:1)', g(['g1Card', 'edgeMin'])),
    ('G-1 pill fill vs track, on the page', g(['g1', 'fill'])),
    ('G-2 card label (4.5:1)', g(['g2', 'cardLabel', 'drawn'])),
    ('G-2 header cell (4.5:1)', g(['g2', 'header', 'drawn'])),
    ('G-3 Input placeholder, rest', g(['g3', 'rest', 'drawn'])),
    ('G-3 Input placeholder, hover', g(['g3', 'hover', 'drawn'])),
    ('G-3 Input placeholder, focus', g(['g3', 'focus', 'drawn'])),
    ('G-3 Textarea placeholder', g(['g3', 'textarea', 'drawn'])),
    ('G-3 Command field placeholder', g(['g3', 'command', 'drawn'])),
    ('G-6 error line on the page', g(['g6', 'errorPage', 'drawn'])),
    ('G-6 error line on a glass Card', g(['g6', 'errorCard', 'drawn'])),
    ('G-6 error line in a Popover', g(['g6', 'errorPopover', 'drawn'])),
    ('G-6 quiet destructive Button words', g(['g6', 'buttonQuiet', 'drawn'])),
    ('G-6 text destructive Button words', g(['g6', 'buttonText', 'drawn'])),
    ('G-6 destructive Badge label on its fill', g(['g6', 'badge', 'drawn'])),
    ('G-6 destructive Button words, primary, page', g(['g6', 'page', 'buttonPrimary', 'drawn'])),
    ('G-6 destructive Button words, secondary, page', g(['g6', 'page', 'buttonSecondary', 'drawn'])),
    ('G-6 the same, primary hovered, page (fine)', g(['g6', 'page', 'buttonPrimaryHover', 'drawn'])),
    ('G-6 the same, secondary hovered, page (fine)', g(['g6', 'page', 'buttonSecondaryHover', 'drawn'])),
    ('G-6 destructive Button words, primary, glass Card', g(['g6', 'card', 'buttonPrimary', 'drawn'])),
    ('G-6 destructive Button words, secondary, glass Card', g(['g6', 'card', 'buttonSecondary', 'drawn'])),
    ('G-6 the same, primary hovered, glass Card (fine)', g(['g6', 'card', 'buttonPrimaryHover', 'drawn'])),
    ('G-6 the same, secondary hovered, glass Card (fine)', g(['g6', 'card', 'buttonSecondaryHover', 'drawn'])),
    ('G-4 Select rim vs page', g(['g45', 'selectRimVsPage'])),
    ('G-5 checkbox edge vs page', g(['g45', 'checkboxEdgeVsPage'])),
]
GROUNDS = [('light', 'glass'), ('light', 'atlas-paper'), ('light', 'audit-tint'), ('dark', 'glass'), ('dark', 'atlas-paper')]
def fmt(v): return '–' if v is None else f'{v:.2f}'
for engine in sys.argv[1:]:
    b, c = load('base', engine), load('cure', engine)
    if not b or not c:
        print(f'\n({engine}: no readings)\n'); continue
    print(f'\n**{engine}** ({c.get("version") or "?"}); each cell is the WCAG lane\'s cure → the head, the lowest of the three pointers.\n')
    print('| reading | ' + ' | '.join(f'{t} {gr}' for t, gr in GROUNDS) + ' |')
    print('|---|' + '---|' * len(GROUNDS))
    for name, f in ROWS:
        cells = []
        for t, gr in GROUNDS:
            sel = lambda d: [r for r in d['results'] if r.get('cell', '').startswith(f'{t} {gr} ') and 'error' not in r]
            cells.append(f'{fmt(lo(sel(b), f))} → {fmt(lo(sel(c), f))}')
        print(f'| {name} | ' + ' | '.join(cells) + ' |')
    print('\nOverlays, alone on the page (the lowest of fine 1280 and coarse 390): an open glass Dialog or bottom Sheet holding a field with its error line, a Command field, a SegmentedTabs and the destructive Button and Badge; the title for scale.\n')
    print('| overlay | reading | light glass | light atlas-paper | dark glass | dark atlas-paper |')
    print('|---|---|---|---|---|---|')
    for ov in ['dialog-default', 'dialog-strong', 'sheet-default', 'sheet-strong']:
        for rname, path in [('error line', ['g6', 'errorOverlay', 'drawn']), ('Command placeholder', ['g6', 'commandOverlay', 'drawn']),
                            ('pill edge vs track (3:1)', ['g1', 'edgeMin']),
                            ('destructive Button words, primary', ['g6', 'buttonPrimary', 'drawn']), ('destructive Button words, secondary', ['g6', 'buttonSecondary', 'drawn']),
                            ('the same, primary hovered (fine)', ['g6', 'buttonPrimaryHover', 'drawn']), ('the same, secondary hovered (fine)', ['g6', 'buttonSecondaryHover', 'drawn']),
                            ('quiet destructive Button words', ['g6', 'buttonQuiet', 'drawn']), ('destructive Badge label', ['g6', 'badge', 'drawn']),
                            ('title', ['g6', 'titleOverlay', 'drawn'])]:
            cells = []
            for t, gr in [('light', 'glass'), ('light', 'atlas-paper'), ('dark', 'glass'), ('dark', 'atlas-paper')]:
                sel = lambda d: [r for r in d['results'] if r.get('cell', '').startswith(f'{t} {gr}+{ov} ') and 'error' not in r]
                e = lambda d: lo(sel(d), g(path))
                cells.append(f'{fmt(e(b))} → {fmt(e(c))}')
            print(f'| {ov.replace("-", ", ")} scrim | {rname} | ' + ' | '.join(cells) + ' |')
    crashed = sum(1 for d in (b, c) for r in d['results'] if r.get('crashed'))
    errs = sum(1 for d in (b, c) for r in d['results'] if 'error' in r)
    print(f'\nCells: {len(b["results"])} on the lane\'s cure and {len(c["results"])} on the head; {crashed} crashed, {errs} errored.')
    cc = [r.get('coarse') for r in c['results'] if 'coarse-390' in r.get('cell', '')]
    print(f'`(pointer: coarse)` matched in {sum(1 for x in cc if x)} of {len(cc)} coarse cells.')
    m = load('mix', engine, 'mix')
    if m:
        print(f'\nThe mixed `--foreground` on `dist-mix` ({engine}): the pill edge vs track, on the page and in a Card; a turn cell turns the scheme 600 ms after load and is read in the scheme it turned to.\n')
        print('| cell | scheme read | page | Card | crashed |')
        print('|---|---|---|---|---|')
        for r in m['results']:
            if 'error' in r:
                print(f"| {r['cell']} | – | – | – | {r.get('crashed')} (error) |"); continue
            print(f"| {r['cell']} | {'dark' if r['g1'].get('dark') else 'light'} | {fmt(r['g1'].get('edgeMin'))} | {fmt((r.get('g1Card') or {}).get('edgeMin'))} | {r.get('crashed')} |")
