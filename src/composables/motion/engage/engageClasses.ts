// What each component is to a hand: every directory under `src/components/` declares one of
// nine classes, and what it renders carries it as `data-engagement`: the root, or the part
// that is pressed on its own (a trigger, an item, a tab). A static part carries no mark.

/** The nine classes. */
export type EngageClass =
    | "pressed"
    | "chosen"
    | "held"
    | "dragged"
    | "disclosed"
    | "presented"
    | "field"
    | "ambient"
    | "static";

/** What each class answers with. A press shows on the first three rows' own parts. */
export const ENGAGE_CLASSES: Readonly<Record<EngageClass, string>> = {
    pressed: "a command: its tone deepens while the press lasts",
    chosen: "a state: the state's own mark changes",
    disclosed: "a trigger: what it opens appears",
    held: "a value under the hand: it stays engaged until the hand leaves",
    dragged: "a body that follows the hand and settles without passing its rest",
    presented: "a surface that arrives over the page",
    field: "text entry: the caret and the focus ring answer",
    ambient: "a picture that moves by itself and takes no press",
    static: "nobody presses it: it reports, labels or lays out",
} as const;

/** Each directory's class. */
export const ENGAGE_MEMBERS = {
    accordion: "disclosed",
    alert: "static",
    aurora: "ambient",
    avatar: "static",
    badge: "static",
    blob: "ambient",
    button: "pressed",
    card: "static",
    carousel: "dragged",
    checkbox: "chosen",
    chip: "chosen",
    collapsible: "disclosed",
    command: "field",
    configurator: "static",
    constellation: "ambient",
    "dark-mode-toggle": "chosen",
    "data-table": "static",
    deck: "dragged",
    dialog: "presented",
    dock: "held",
    "dot-ring": "static",
    easing: "static",
    "expandable-container": "disclosed",
    "fading-scroll": "static",
    "fourier-field": "ambient",
    grounds: "ambient",
    handmark: "static",
    "infinite-scroll": "static",
    input: "field",
    label: "static",
    "labeled-field": "static",
    menu: "disclosed",
    metric: "static",
    "music-staff": "static",
    "number-field": "held",
    "pager-dots": "chosen",
    popover: "disclosed",
    progress: "static",
    "radio-group": "chosen",
    "scroll-progress-rim": "static",
    select: "disclosed",
    separator: "static",
    sheet: "presented",
    skeleton: "static",
    slider: "held",
    "sortable-list": "dragged",
    "status-dot": "static",
    surface: "static",
    switch: "chosen",
    table: "static",
    tabs: "chosen",
    "text-mark": "static",
    textarea: "field",
    timeline: "static",
    toast: "presented",
    "toggle-group": "chosen",
    tooltip: "presented",
    typewriter: "static",
} as const satisfies Readonly<Record<string, EngageClass>>;
