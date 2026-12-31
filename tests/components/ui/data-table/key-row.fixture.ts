// The page the key-row witness drives: a table of sixty rows in one of the boxes a site puts
// one in, each at a width its columns run past, so a sideways move would show.

import "../../presentations/presentations.fixture.css";
import { createApp, h, ref } from "vue";
import { DataTable } from "@glass/components/data-table";

/** `box` scrolls its rows in a box of its own, `page` with the page, `pinned` with the page
 *  under a header the site pins to the window; `smooth` is a box with `scroll-behavior`. */
export type Kind = "box" | "page" | "pinned" | "smooth";

const SHEET = `
    body { margin: 0; }
    main { padding: 200px 24px 400px; }
    .box, .smooth { block-size: 420px; }
    .smooth .data-table-viewport { scroll-behavior: smooth; }
    html:has(.smooth) { scroll-behavior: smooth; }
    .pinned .table-container { overflow: visible; }
    .data-table td, .data-table th { white-space: nowrap; }
`;
const COLUMNS = Array.from({ length: 14 }, (_, i) => ({ key: `c${i}`, label: `Column ${i}`, sortable: i === 0 }));
const ROWS = Array.from({ length: 60 }, (_, r) => ({
    _id: `r${r}`,
    ...Object.fromEntries(COLUMNS.map((c, i) => [c.key, `Row ${r}, value ${i}`])),
}));

export function mount(kind: Kind, cards: boolean, dark: boolean): void {
    document.documentElement.classList.toggle("dark", dark);
    document.head.appendChild(document.createElement("style")).textContent = SHEET;
    const selected = ref<PropertyKey | null>(null);
    const host = document.body.appendChild(document.createElement("main"));
    createApp(() =>
        h("div", { class: kind }, [
            h(DataTable, {
                columns: cards ? COLUMNS.slice(0, 4) : COLUMNS,
                rows: ROWS,
                ariaLabel: "Rows",
                selectable: true,
                responsive: cards,
                cardBreakpoint: 4000,
                selectedRowId: selected.value,
                "onUpdate:selectedRowId": (id: PropertyKey) => void (selected.value = id),
            }),
        ]),
    ).mount(host);
}
