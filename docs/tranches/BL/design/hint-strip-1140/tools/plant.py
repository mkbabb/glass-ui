#!/usr/bin/env python3
# plant.py <name> <tree>: writes one plant into the tree's working files (on a branch made
# from cure). Each plant removes one part of the cure, so a cell that reads it turns red.
#   nocover    the hint's cover reading: a hint takes the pointer only at its cap
#   noplace    the reading at each placement: read once at placed and at a resize only
#   masktrack  the feather on the strip itself, as one element that scrolls and paints
#   nobridge   no bridge over the gap between a hint that takes the pointer and its trigger
import sys
name, tree = sys.argv[1], sys.argv[2]

def edit(path, old, new):
    p = f"{tree}/{path}"
    s = open(p).read()
    assert old in s, (path, old[:60])
    open(p, "w").write(s.replace(old, new, 1))

if name == "nocover":
    edit("src/components/tooltip/TooltipContent.vue",
         "const next = capped || coversTrigger(plate);",
         "const next = capped;")
elif name == "noplace":
    edit("src/components/tooltip/TooltipContent.vue",
         'placement.observe(wrapper, { attributes: true, attributeFilter: ["style"] });',
         "")
elif name == "masktrack":
    edit("src/components/tabs/styles/segmented.css",
         """        .segmented-tabs[data-overflow]:not(.segmented-tabs--vertical) > .segmented-tabs__port {
            margin-block: calc(-1 * var(--_strip-pad));
            padding-block: var(--_strip-pad);
            mask-image: linear-gradient(""",
         """        .segmented-tabs[data-overflow]:not(.segmented-tabs--vertical) {
            mask-image: linear-gradient(""")
    edit("src/components/tabs/styles/segmented.css",
         """            mask-size: var(--_strip-window) 100%;
            mask-repeat: no-repeat;
            animation: segmented-port-window linear both;
            animation-timeline: scroll(nearest inline);
            transition:""",
         """            transition:""")
    edit("src/components/tabs/styles/segmented.css",
         """        .segmented-tabs__port[data-fade-start] {
            --fade-start: var(--fade-scroll-width);
        }

        .segmented-tabs__port[data-fade-end] {
            --fade-end: var(--fade-scroll-width);
        }""",
         """        .segmented-tabs:has(> .segmented-tabs__port[data-fade-start]) {
            --fade-start: var(--fade-scroll-width);
        }

        .segmented-tabs:has(> .segmented-tabs__port[data-fade-end]) {
            --fade-end: var(--fade-scroll-width);
        }""")
elif name == "nobridge":
    edit("src/components/tooltip/TooltipContent.vue",
         'wrapper?.style.setProperty("--_hint-gap", `${props.sideOffset}px`);',
         "")
else:
    sys.exit(f"no plant {name}")
print(f"planted {name}")
