import re
def sub(p,pairs):
    s=open(p).read()
    for a,b,*n in pairs:
        c=s.count(a); want=n[0] if n else 1
        assert c==want,(p,a[:70],c)
        s=s.replace(a,b)
    open(p,'w').write(s)
C='src/components/'
FC='''
    /* Forced colours: the ring in the system's ink. */
    @media (forced-colors: active) {
        %s {
            %s
        }
    }
}
'''
def forced(p,sel,decl):
    s=open(p).read().rstrip(); assert s.endswith('}'); s=s[:-1].rstrip()+'\n'+FC%(sel,decl); open(p,'w').write(s)
RING='outline: 2px solid Highlight;\n            outline-offset: var(--focus-ring-offset);'
INK='outline-color: Highlight;'
sub(C+'card/styles.css',[
 ('        border-radius: var(--radius-ctx);\n        color: var(--card-foreground);\n    }','''        border-radius: var(--radius-ctx);
    }

    /* A card also wears a glass rung's class, and the two sheets load in either order. The
       class written twice outranks the rung for the properties both set. */
    .card.card {
        color: var(--card-foreground);
    }'''),
 ('    .card {\n        --glass-border-rung','    .card.card {\n        --glass-border-rung'),
 ('        --card-cast: var(--glass-material-rim), var(--card-cast-rung);\n','        --card-cast: var(--glass-material-rim), var(--card-cast-rung);\n    }\n\n    .card.card {\n'),
])
forced(C+'card/styles.css','.card[role="option"]:focus-visible',INK)
sub(C+'command/styles.css',[('''        border-radius: var(--radius-card);
        color: var(--popover-foreground);
''',''),('''        --radius-inset: var(--overlay-pad);
    }
''','''        --radius-inset: var(--overlay-pad);
    }

    /* The plate also wears a glass rung's class, and the two sheets load in either order. */
    .command.command {
        border-radius: var(--radius-card);
        color: var(--popover-foreground);
    }
''')])
s=open(C+'command/styles.css').read()
s=s.replace('''        /* The palette is a PLATE, so it takes the surface role through `--radius-card`,
           the corner the Select listbox and the menu family read. */
        /* It publishes that corner and its list's pad to the relay, so a row inside it
           stays concentric with it, as a row in a menu does. */
''','''        /* The palette is a PLATE, so it takes the surface role through `--radius-card`,
           the corner the Select listbox and the menu family read. It publishes that corner
           and its list's pad to the relay, so a row inside it stays concentric with it, as a
           row in a menu does. */
''')
open(C+'command/styles.css','w').write(s)
forced(C+'command/styles.css','.command__input-wrapper[data-register="field"]:has(.command__input:focus-visible)',INK)
sub(C+'configurator/styles.css',[('    .configurator-shell {\n        backdrop-filter: none;\n','''    /* Written twice, so it outranks the glass rung on the same element whichever loads last. */
    .configurator-shell.configurator-shell {
        backdrop-filter: none;
    }

    .configurator-shell {
''')])
sub(C+'music-staff/styles.css',[('''    .music-staff__window {
        position: relative;''','''    .music-staff .music-staff__window {
        position: relative;'''),('''    .music-staff__window {
        outline: 2px''','''    .music-staff .music-staff__window {
        outline: 2px'''),('    .music-staff__window:focus-visible {','    .music-staff .music-staff__window:focus-visible {')])
sub(C+'data-table/styles.css',[('    .data-table-card,\n    .data-table-state {\n        border: 1px','''    /* A card also wears the quiet rung, whose sheet may load after this one. */
    .data-table-card.data-table-card,
    .data-table-state {
        border: 1px''')])
forced(C+'data-table/styles.css','.data-table-card.data-table-row-interactive[data-state="selected"]','border-color: Highlight;')
s=open(C+'data-table/styles.css').read(); s=s.replace("    /* Forced colours: the ring in the system's ink. */","    /* A selected card's mark is its border here, since its inner band is a shadow. */"); open(C+'data-table/styles.css','w').write(s)
D=C+'_shared/disclosure/disclosure.css'
sub(D,[('    .disclosure-trigger {\n        border-radius','''    /* A trigger also wears `.focus-ring` and, in a row, `.interactive-item`. Their sheet
       loads in either order with this one, so the class is written twice here. */
    .disclosure-trigger.disclosure-trigger {
        border-radius'''),('    .disclosure-trigger:focus-visible {\n        outline: var','    .disclosure-trigger.disclosure-trigger:focus-visible {\n        outline: var'),('        .disclosure-trigger:focus-visible {\n            outline-color','        .disclosure-trigger.disclosure-trigger:focus-visible {\n            outline-color')])
M=C+'_shared/menu/menu.css'
s=open(M).read()
s=s.replace('/* Imported after utilities.css so menu state wins at equal specificity. */','''/* A row also wears `.interactive-item` (utilities/base.css), whose sheet may load before or
   after this one. Where the two set one property, this file writes the row's class twice. */''')
s=s.replace('''        min-block-size: max(2rem, var(--touch-target, 2.75rem));
        /* THE FULL''','''        min-block-size: max(2rem, var(--touch-target, 2.75rem));
        translate: 0 0;
    }

    .glass-menu-row.glass-menu-row {
        /* THE FULL''')
a=s.index('           `transition` is a SHORTHAND'); b=s.index('           whatever base.css declares.')
s=s[:a]+'''           `transition` is a SHORTHAND: it RESETS the property list. On every row that
           composes both classes (rowClass.ts, the four DropdownMenu items, CommandItem)
           this list is the one that paints, and any leg missing here is a leg with zero
           frames '''+s[b:].lstrip()
s=s.replace('''scale var(--transition-liquid-spatial-duration) var(--transition-liquid-spatial);
        translate: 0 0;
    }''','''scale var(--transition-liquid-spatial-duration) var(--transition-liquid-spatial);
    }''',1)
s=s.replace('''        [data-open-input="pointer"] .glass-menu-row:focus-visible,
        .glass-menu-row[data-highlighted] {
            outline''','''        [data-open-input="pointer"] .glass-menu-row:focus-visible,
        .glass-menu-row.glass-menu-row[data-highlighted] {
            outline''')
s=s.replace('''        .glass-menu-row {
            /* PRM''','''        .glass-menu-row.glass-menu-row {
            /* PRM''')
open(M,'w').write(s)
sub(C+'toggle-group/styles.css',[('        .toggle-group__item {\n            border: 1px solid ButtonText;','        .toggle-group__item.toggle-group__item {\n            border: 1px solid ButtonText;')])
sub(C+'number-field/styles.css',[('        grid-column: 1 / -1;\n        font-family: var(--font-mono);\n','        grid-column: 1 / -1;\n'),('''        text-align: center;
    }
''','''        text-align: center;
    }

    /* Over the field's own `font-family: inherit`, whose sheet may load last. */
    .number-field > .number-field__input {
        font-family: var(--font-mono);
    }
''')])
sub(C+'deck/styles/capture.css',[('    [data-deck-capture="export"] .deck-slide {\n        border-radius: 0;','    [data-deck-capture="export"] .deck-slide.deck-slide {\n        border-radius: 0;')])
sub(C+'chip/accent-tone.css',[('        --accent-band-strength: 18%;\n        --accent-edge-strength','        --accent-edge-strength'),('''@layer components {
    .accent-tone {''','''@layer components {
    /* The Chip's own strength (glass/glass-chip.css) outranks this one. */
    :where(.accent-tone) {
        --accent-band-strength: 18%;
    }

    .accent-tone {''')])
forced(C+'dark-mode-toggle/dark-mode-toggle.css','.dark-mode-toggle-button:focus-visible',RING)
forced(C+'sortable-list/styles.css','.sortable-handle:focus-visible',INK)
forced(C+'dialog/styles.css','[data-slot="dialog-close"]:focus-visible',INK)
forced(C+'_shared/field/control.css','.field-control:focus-visible',RING)
G='src/styles/glass/'
sub(G+'glass-capsule.css',[('    .glass-capsule {\n','''    :where(.glass-capsule) {
''')])
s=open(G+'glass-capsule.css').read()
s=s.replace('''       alpha. */
    :where(.glass-capsule) {''','''       alpha.

       It weighs nothing: a part that composes the capsule keeps its own corner and fill,
       whichever of the two sheets loads last. */
    :where(.glass-capsule) {'''); open(G+'glass-capsule.css','w').write(s)
s=open(G+'overlay-plate.css').read()
s=s.replace('''    .menu__trigger {
        outline: var(--focus-ring-width) var(--_focus-ring-rest) transparent;
        outline-offset: var(--focus-ring-width);
    }
    :where(.menu__trigger) {
''','''    :where(.menu__trigger) {
        outline: var(--focus-ring-width) var(--_focus-ring-rest) transparent;
        outline-offset: var(--focus-ring-width);
''')
a=s.index("        /* The trigger's KEYBOARD FOCUS INDICATOR"); b=s.index("        outline: var(--focus-ring-width) solid var(--focus-ring-color);\n        outline-offset: var(--focus-ring-width);\n        border-radius: var(--radius-control);")
s=s[:a]+'''        /* The trigger's keyboard ring, on `outline`, which nothing else on it competes for
           and forced colours keep. It restates `.focus-ring:focus-visible`
           (utilities/base.css). The rule weighs one pseudo-class, so a dock's trigger, whose
           ring and corner the dock's own sheet states, keeps those whichever sheet loads
           last. */
'''+s[b:]
s=s.replace("    .menu__trigger:focus-visible {\n        /* The trigger's","    :where(.menu__trigger):focus-visible {\n        /* The trigger's").replace('''        outline: var(--focus-ring-width) solid var(--focus-ring-color);
        outline-offset: var(--focus-ring-width);
        border-radius: var(--radius-control);
    }''','''        outline: var(--focus-ring-width) solid var(--focus-ring-color);
        outline-offset: var(--focus-ring-width);
    }
    :where(.menu__trigger:focus-visible) {
        border-radius: var(--radius-control);
    }''')
open(G+'overlay-plate.css','w').write(s)
A='src/styles/utilities/a11y-overrides.css'; s=open(A).read()
a=s.index('        .dock-icon-button:focus-visible,\n        .dock-tab'); b=s.index('        .input-pill:focus,\n        .input-pill:focus-visible {')
s=s[:a]+'''        /* The dock states its own ring, so its controls are written twice here to outrank
           it whichever sheet loads last. */
        .dock-icon-button.dock-icon-button:focus-visible,
        .dock-tab-button.dock-tab-button:focus-visible,
        .dock-select-trigger.dock-select-trigger:focus-visible,
        .dock-dropdown-trigger.dock-dropdown-trigger:focus-visible,
        .menu__trigger:focus-visible,
'''+s[b:]
a=s.index('        /* Every other ring takes the same'); b=s.index('        .fading-scroll:focus-visible,\n        .popover')
s=s[:a]+'''        /* These take the same system ink and keep their own place: several are drawn inside
           their control, where a ring moved outside would be cut. A part with a sheet of its
           own keys its ring there. */
'''+s[b:]
a=s.index("        /* A selected card's mark is its border here"); b=s.index('        /* Structural edges borne ONLY')
s=s[:a]+s[b:]
open(A,'w').write(s)
