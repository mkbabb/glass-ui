#!/usr/bin/env python3
"""table_r3.py: round 3's readings as Markdown, from logs/cells.<label>.<set>.<engine>.json.
The wedding set (the admin's own sheet over glass) and the atlas set (atlas's own recolour and
elevation over glass): v11.3.0 -> cure, the lowest of fine 1280 and coarse 390, per engine.
The edge rows give the drawn colour of the Remove button's 1 px edge on its left side."""
import json, os
L = '/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/logs'


def load(label, s, engine):
    p = f'{L}/cells.{label}.{s}.{engine}.json'
    return json.load(open(p)) if os.path.exists(p) else None


def get(r, path):
    for k in path:
        if not isinstance(r, dict) or k not in r:
            return None
        r = r[k]
    return r


def lo(recs, path):
    v = [get(r, path) for r in recs]
    v = [x for x in v if isinstance(x, (int, float))]
    return min(v) if v else None


def fmt(a, b):
    f = lambda x: '-' if x is None else f'{x:.2f}'
    return f'{f(a)} → {f(b)}'


def wedding(engine):
    b, c = load('base', 'wedding', engine), load('cure', 'wedding', engine)
    if not b or not c:
        return
    out = [f'**{engine}** ({c.get("version")}), the wedding admin\'s sheet over glass; v11.3.0 → cure.', '',
           '| reading | light | dark |', '|---|---|---|']
    rows = [
        ('page tabs, pill edge vs track (3:1)', 'wedding-page', ['pill', 'edgeMin']),
        ('reply editor tabs, pill edge vs track (3:1)', 'wedding-editor', ['pill', 'edgeMin']),
        ('number field placeholder, in a glass card', 'wedding-page', ['number', 'drawn']),
        ('confirm, error line (reads `--alert`)', 'wedding-confirm', ['error', 'drawn']),
        ('confirm, Remove words at rest', 'wedding-confirm', ['words', 'drawn']),
        ('confirm, Remove words hovered (fine)', 'wedding-confirm', ['wordsHover', 'drawn']),
        ('confirm, title', 'wedding-confirm', ['title', 'drawn']),
    ]
    for name, page, path in rows:
        cells = []
        for theme in ('light', 'dark'):
            sel = lambda d: [r for r in d['results'] if r['cell'].startswith(f'{theme} {page} ')]
            cells.append(fmt(lo(sel(b), path), lo(sel(c), path)))
        out.append(f'| {name} | {cells[0]} | {cells[1]} |')
    edge = []
    for theme in ('light', 'dark'):
        pair = []
        for d in (b, c):
            recs = [r for r in d['results'] if r['cell'].startswith(f'{theme} wedding-confirm ')]
            sides = [r['edge']['sides'][0] for r in recs if r.get('edge') and not r['edge'].get('missing')]
            pair.append('/'.join(sorted({s['edge'] for s in sides})) + f' on {"/".join(sorted({s["plate"] for s in sides}))}')
        edge.append(f'{pair[0]} → {pair[1]}')
    out.append(f'| confirm, Remove edge (left side) on its plate | {edge[0]} | {edge[1]} |')
    n = sum(len(d['results']) for d in (b, c))
    bad = sum(1 for d in (b, c) for r in d['results'] if r.get('crashed') is True or isinstance(r.get('error'), str))
    out += ['', f'Cells: {n}; crashed or errored: {bad}.', '']
    print('\n'.join(out))


def atlas(engine):
    b, c = load('base', 'atlas', engine), load('cure', 'atlas', engine)
    if not b or not c:
        return
    out = [f'**{engine}** ({c.get("version")}), atlas\'s recolour and elevation over glass; v11.3.0 → cure.', '',
           '| reading | light, atlas page | light, data-plate tint | dark, atlas page |', '|---|---|---|---|']
    rows = [
        ('pill edge vs track, page (3:1)', ['g1', 'edgeMin']),
        ('pill edge vs track, glass Card (3:1)', ['g1Card', 'edgeMin']),
        ('DataTable card label', ['g2', 'cardLabel', 'drawn']),
        ('DataTable header cell', ['g2', 'header', 'drawn']),
        ('Input placeholder, rest', ['g3', 'rest', 'drawn']),
        ('Input placeholder, focus', ['g3', 'focus', 'drawn']),
        ('Command field placeholder', ['g3', 'command', 'drawn']),
        ('error line, page', ['g6', 'errorPage', 'drawn']),
        ('error line, glass Card', ['g6', 'errorCard', 'drawn']),
        ('error line, Popover', ['g6', 'errorPopover', 'drawn']),
        ('destructive Badge label', ['g6', 'badge', 'drawn']),
        ('destructive Button words, primary, Card', ['g6', 'card', 'buttonPrimary', 'drawn']),
        ('the same, primary hovered, Card (fine)', ['g6', 'card', 'buttonPrimaryHover', 'drawn']),
        ('the same, secondary hovered, Card (fine)', ['g6', 'card', 'buttonSecondaryHover', 'drawn']),
    ]
    cols = [('light', 'atlas'), ('light', 'atlas-data-plate'), ('dark', 'atlas')]
    for name, path in rows:
        cells = []
        for theme, g in cols:
            sel = lambda d: [r for r in d['results'] if r['cell'].startswith(f'{theme} {g} ')]
            cells.append(fmt(lo(sel(b), path), lo(sel(c), path)))
        out.append(f'| {name} | ' + ' | '.join(cells) + ' |')
    out += ['', 'An open glass Dialog, default scrim:', '', '| reading | light | dark |', '|---|---|---|']
    for name, path in [('error line', ['g6', 'errorOverlay', 'drawn']), ('pill edge vs track (3:1)', ['g1', 'edgeMin']),
                       ('destructive Button words, primary', ['g6', 'buttonPrimary', 'drawn']),
                       ('quiet destructive Button words', ['g6', 'buttonQuiet', 'drawn']), ('title', ['g6', 'titleOverlay', 'drawn'])]:
        cells = []
        for theme in ('light', 'dark'):
            sel = lambda d: [r for r in d['results'] if r['cell'].startswith(f'{theme} atlas+dialog-default ')]
            cells.append(fmt(lo(sel(b), path), lo(sel(c), path)))
        out.append(f'| {name} | {cells[0]} | {cells[1]} |')
    n = sum(len(d['results']) for d in (b, c))
    bad = sum(1 for d in (b, c) for r in d['results'] if r.get('crashed') is True or isinstance(r.get('error'), str))
    out += ['', f'Cells: {n}; crashed or errored: {bad}.', '']
    print('\n'.join(out))


for e in ('chromium', 'webkit'):
    wedding(e)
for e in ('chromium', 'webkit'):
    atlas(e)
