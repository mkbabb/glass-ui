from ed import *
D="src/components/_shared/disclosure/disclosure.css"
p=T+D; s=open(p).read()
i=s.index("/* The disclosure travels by its height"); j=s.index("@layer components.glass {",i)
s=s[:i]+"""/* The disclosure travels by its height alone: the edge moves and the content keeps its
   full opacity, so nothing fades in a region the reader is about to read. */
"""+s[j:]
i=s.index("    .disclosure-content {\n"); j=s.index("    /* CLOSED AND STILL IN THE PAGE.",i)
s=s[:i]+"""    /* THE ONE HEIGHT ENGINE. The region is a one-row grid that clips: the row is `1fr` open and
       `0fr` closed, and `1fr` of a row with nothing else in it is the content's own height, so
       nothing is measured and a region at rest follows its content. The body is laid out at
       its final size from the first frame and only the clip's edge travels. A transition
       starts from the value on screen, so a press mid-way turns the motion round where it
       stands. The row's floor is 0 rather than `auto`: WebKit keeps an `auto`-floored row at
       its old height when only the width changes. `overflow: clip` makes no scroll container,
       so neither a script nor focus scrolls the body inside the region.
       The body holds the padding, the gap and whatever a site's class gives it, so all of it
       opens and closes with the height. */
    .disclosure-content {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: minmax(0, 1fr);
        overflow: clip;
        color: var(--muted-foreground-strong);
        font-size: var(--type-small);
        line-height: var(--type-leading-small);
    }

    .disclosure-content[data-state="closed"] {
        grid-template-rows: minmax(0, 0fr);
    }

    /* The region moves only while its state is changing (`region.ts` writes `data-armed`).
       One that mounts open, or that a hidden tab shows again, is already where it
       belongs. */
    .disclosure-content[data-armed] {
        transition: grid-template-rows var(--spring-present-duration) var(--spring-present);
    }

    /* The first frame of a region that enters the page as it opens. */
    @starting-style {
        .disclosure-content[data-armed][data-state="open"] {
            grid-template-rows: minmax(0, 0fr);
        }
    }

    .disclosure-content > .disclosure-content-body {
        align-self: start;
        min-inline-size: 0;
    }

    /* `--collapsible-gap` is the space between the trigger and the content: the body's own top
       padding, so it lies inside the clip and opens and closes with the height (a `gap` on
       the root appears in one frame when the region mounts). `:where()` holds the rule at
       zero specificity, so a padding the consumer gives the content in this layer or a later
       one sets that space instead; unset, the gap falls back to `revert-layer`, handing the
       property to the layers beneath, so a padding declared in an earlier layer (`base`)
       stands as well. */
    :where(.disclosure-content[data-disclosure="collapsible"] > .disclosure-content-body) {
        padding-block-start: var(--collapsible-gap, revert-layer);
    }

"""+s[j:]
i=s.index("    /* OPENED BY A FIND"); j=s.index("@layer components.glass {\n    @media (prefers-reduced-motion",i)
s=s[:i]+"""    /* OPENED BY A FIND OR A FAILED CHECK (`found.ts`). The browser scrolls to the words as it
       shows them, so the region has its full height from that frame and fades in. */
    .disclosure-content[data-found] {
        grid-template-rows: minmax(0, 1fr);
        transition: none;
    }

    .disclosure-content[data-found] > .disclosure-content-body {
        animation: disclosure-found var(--duration-control) var(--ease-standard);
    }

    .disclosure-content[data-disclosure="accordion"] > .disclosure-content-body {
        padding: 0 0.25rem 1rem;
    }
}

@keyframes disclosure-found {
    from {
        opacity: 0;
    }
}

"""+s[j:]
i=s.index("        .disclosure-content {\n            animation-duration: 150ms"); j=s.index("    @media (forced-colors: active)",i)
s=s[:i]+"""        /* The region does not grow or shrink: it is at its full height from the first frame of
           the way in to the last of the way out, and fades. `!important`, since the shared
           reduced-motion rule is in a later layer. */
        .disclosure-content[data-armed] {
            transition:
                opacity 150ms var(--exit-curve),
                grid-template-rows 0s linear !important;
        }

        .disclosure-content[data-armed][data-state="closed"] {
            opacity: 0;
            transition:
                opacity 150ms var(--exit-curve),
                grid-template-rows 0s linear 150ms !important;
        }

        @starting-style {
            .disclosure-content[data-armed][data-state="open"] {
                opacity: 0;
                grid-template-rows: minmax(0, 1fr);
            }
        }
    }

"""+s[j:]
open(p,"w").write(s)
F="src/components/_shared/disclosure/found.ts"
ed(F,("""            (a) => (a as CSSAnimation).animationName === "disclosure-close" && a.playState === "running",
""","""            (a) => (a as CSSTransition).transitionProperty === "grid-template-rows" && a.playState === "running",
"""),
("        // Ahead of reka's own listener on the same element, which would toggle the region.\n        if (!opens) event.stopImmediatePropagation();\n",""),
("    /** Whether the region should open; reka's own regions open themselves on it. */","    /** Whether the region should open. */"))
# configurator layer
C="src/components/configurator/ConfiguratorLayer.vue"
p=T+C; s=open(p).read()
i=s.index(" * Recursion-free reveal"); j=s.index(" */\nconst props",i)
s=s[:i]+""" * The body opens and closes on the Accordion's and the Collapsible's own height engine
 * (`_shared/disclosure/region.ts`): a grid row, with nothing measured and no scroller.
"""+s[j:]
i=s.index("/* CLOSED, THE BODY CAN BE THE BROWSER'S"); j=s.index("</script>",i)
print(s[i:j])
open(p,"w").write(s)
