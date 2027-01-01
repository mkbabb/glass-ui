// The published part stylesheets: one `dist/styles/<part>.css` for each name below,
// exported as `@mkbabb/glass-ui/styles/<part>`.
//
// The name is the part's, not the path of a source file. A stylesheet that moves inside
// `src/` changes its line here and no path under `dist/`.
//
// A sheet carries, in order: the files listed here, the `<style>` blocks of the part's
// templates, and the utilities its class strings name (vite.part-sheets.ts). Every rule
// has one home, so a page that loads two parts never loads a rule twice: a part drawn
// with another (a Select's rows are the menu's) loads the other's sheet beside its own.

import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const COMPONENTS = resolve(dirname(fileURLToPath(import.meta.url)), "../../src/components");

/** Part → its stylesheet files under `src/components/`, in the order the sheets cascade. */
export const PART_SHEETS = {
    // The lens of a strip or of a dock's places (composables/motion/morph/lens.ts).
    lens: ["_shared/lens.css"],
    "dark-mode-toggle": ["dark-mode-toggle/dark-mode-toggle.css"],
    dock: ["dock/styles/index.css", "dock/styles/controls.css"],
    card: ["card/styles.css", "card/scroll.css"],
    "feedback-tone": ["_shared/feedback/feedback-tone.css"],
    "dot-ring": ["_shared/feedback/dot-ring.css"],
    menu: ["_shared/menu/rows.css", "_shared/menu/menu.css"],
    button: ["button/styles.css"],
    tabs: ["tabs/styles/segmented.css"],
    sheet: ["sheet/styles.css"],
    dialog: ["dialog/styles.css"],
    slider: ["slider/styles.css"],
    progress: ["progress/liquid-fill.css"],
    "scroll-progress-rim": ["scroll-progress-rim/styles.css"],
    table: ["table/styles.css"],
    carousel: ["carousel/styles.css"],
    chip: ["chip/accent-tone.css", "chip/glass-chip.css"],
    configurator: ["configurator/styles.css"],
    deck: ["deck/styles/index.css"],
    metric: ["metric/styles.css"],
    "music-staff": ["music-staff/styles.css"],
    select: ["select/styles.css"],
    "sortable-list": ["sortable-list/styles.css"],
    "text-mark": ["text-mark/text-mark.css"],
    // The rest have no file of their own here: their templates' `<style>` blocks, their
    // utilities, or both.
    accordion: [],
    alert: [],
    aurora: [],
    avatar: [],
    badge: [],
    blob: [],
    checkbox: [],
    command: [],
    constellation: [],
    "data-table": [],
    disclosure: [],
    easing: [],
    "expandable-container": [],
    field: [],
    "fourier-field": [],
    grounds: [],
    "infinite-scroll": [],
    label: [],
    "labeled-field": [],
    "number-field": [],
    "pager-dots": [],
    "radio-group": [],
    separator: [],
    skeleton: [],
    "status-dot": [],
    switch: [],
    timeline: [],
    toast: [],
    "toggle-group": [],
    typewriter: [],
};

/** Shared source folders whose styles are a part's own. Any other shared module's utilities
    are the foundation's. */
const SHARED_OWNERS = {
    "_shared/disclosure": "disclosure",
    "_shared/feedback": "dot-ring",
    "_shared/field": "field",
    "_shared/menu": "menu",
};

/** The parts whose plate another sheet draws: class strings that name its rules. */
export const PART_NEEDS = {
    alert: ["feedback-tone"],
    command: ["menu"],
    dock: ["lens"],
    select: ["menu"],
    tabs: ["lens"],
    toast: ["feedback-tone"],
};

const file = (id) => id.split("?", 1)[0];

const OWNER_OF_FILE = new Map(
    Object.entries(PART_SHEETS).flatMap(([part, files]) =>
        files.map((path) => [resolve(COMPONENTS, path), part]),
    ),
);

/** The absolute stylesheet files a part's sheet opens with. */
export const partFiles = (part) => (PART_SHEETS[part] ?? []).map((path) => resolve(COMPONENTS, path));

/** The part a source module belongs to, or null when it is the foundation's. */
export function partOf(id) {
    const path = file(id);
    const listed = OWNER_OF_FILE.get(path);
    if (listed) return listed;
    const rel = relative(COMPONENTS, path).split(sep);
    if (rel[0] === ".." || rel.length < 2) return null;
    if (rel[0] === "_shared") return SHARED_OWNERS[`_shared/${rel[1]}`] ?? null;
    return rel[0];
}

/** Whether a stylesheet is one a part's sheet opens with. */
export const isPartFile = (id) => OWNER_OF_FILE.has(file(id));
