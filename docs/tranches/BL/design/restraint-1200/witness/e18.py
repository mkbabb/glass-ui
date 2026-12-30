from ed import *
ed("src/components/configurator/styles.css",("""    .configurator-preset-chip {
        border-radius: var(--radius-control);
    }
    @media (hover: hover) {
        .configurator-preset-chip:hover {""","""    .configurator-preset-chip {
        border-radius: var(--radius-control);
        transition:
            background-color var(--duration-control) var(--ease-standard),
            outline-color var(--duration-instant) var(--ease-standard);
    }
    @media (hover: hover) {
        .configurator-preset-chip:not(.is-active):hover {"""),("""    .configurator-preset-chip:is(:active, [data-press]) {
        background-color: color-mix(in oklab, var(--glass-capsule-rest), var(--foreground) 16%);
    }
    .configurator-preset-chip.is-active {
        /* the selected rung, in ink, via the documented override hook (NO new composite). */
        --glass-capsule-fill: color-mix(
            in oklab,
            var(--foreground) calc(var(--fill-selected) * 100%),
            transparent
        );
    }
""","""    .configurator-preset-chip:not(.is-active):is(:active, [data-press]) {
        background-color: color-mix(in oklab, var(--glass-capsule-rest), var(--foreground) 16%);
    }
    .configurator-preset-chip.is-active {
        /* the selected rung, in ink, via the documented override hook (NO new composite);
           a pointer and a press add their step over it. */
        --_preset-fill: var(--fill-selected);
        --glass-capsule-fill: color-mix(
            in oklab,
            var(--foreground) calc(var(--_preset-fill) * 100%),
            transparent
        );
    }
    @media (hover: hover) {
        .configurator-preset-chip.is-active:hover {
            --_preset-fill: calc(var(--fill-selected) + var(--fill-hover));
        }
    }
    .configurator-preset-chip.is-active:is(:active, [data-press]) {
        --_preset-fill: calc(2 * var(--fill-selected));
    }
"""))
