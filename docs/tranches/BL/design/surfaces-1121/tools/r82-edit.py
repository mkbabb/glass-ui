# Row 82: the condensing title glides its offset as well as its scale. Applied to a tree's
# src/components/card/scroll.css (argument: the tree's root).
import sys
p = sys.argv[1] + '/src/components/card/scroll.css'
s = open(p).read()
old_a = '''    .card-header--shrink > [data-slot="card-title"] {
        font-size: calc(var(--type-body) * 2.058);
        transform-origin: 0 50%;
    }'''
new_a = '''    .card-header--shrink > [data-slot="card-title"] {
        font-size: calc(var(--type-body) * 2.058);
        transform-origin: 0 50%;
        /* How far the title's centre moves when the header condenses: the padding the
           header gives up, and half the height the smaller rung gives up. */
        --_title-shift: calc(
            var(--card-pad) - var(--card-gap) +
                (2.058 - 1.618) / 2 * var(--type-body) * var(--type-leading-body)
        );
    }'''
old_b = '''    @keyframes card-title-condense {
        from {
            scale: 1.272;
        }
        to {
            scale: 1;
        }
    }

    @keyframes card-title-release {
        from {
            scale: 0.786151;
        }
        to {
            scale: 1;
        }
    }'''
new_b = '''    @keyframes card-title-condense {
        from {
            scale: 1.272;
            translate: 0 var(--_title-shift);
        }
        to {
            scale: 1;
            translate: 0 0;
        }
    }

    @keyframes card-title-release {
        from {
            scale: 0.786151;
            translate: 0 calc(var(--_title-shift) * -1);
        }
        to {
            scale: 1;
            translate: 0 0;
        }
    }'''
assert s.count(old_a) == 1 and s.count(old_b) == 1
s = s.replace(old_a, new_a).replace(old_b, new_b)
s = s.replace('''    /* THE GLIDE. The box is already correct the instant the threshold is crossed;
       the glyphs travel to it on the compositor from the size they just left —''', '''    /* THE GLIDE. The box is already correct the instant the threshold is crossed;
       the glyphs travel to it on the compositor from the size and the place they
       just left —''')
open(p, 'w').write(s)
print('ok')
