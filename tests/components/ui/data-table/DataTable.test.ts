import { mount, type VueWrapper } from "@vue/test-utils";
import { defineComponent, h, markRaw, nextTick, type Component, type PropType } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import DataTable from "@glass/components/data-table/DataTable.vue";
import type { DataTableColumn } from "@glass/components/data-table/types";

interface Row {
    _id?: string;
    slug?: string;
    name: string;
    absoluteIndex?: number;
    meta?: {
        id: string;
    };
}

const StickyNameCell = defineComponent({
    props: {
        row: {
            type: Object as PropType<Row>,
            required: true,
        },
    },
    setup(props) {
        const initialName = props.row.name;

        return () => h("span", `${initialName}->${props.row.name}`);
    },
});

const NestedButtonCell = defineComponent({
    template: '<button type="button" data-nested-action>Open</button>',
});

const columns: DataTableColumn[] = [
    {
        key: "name",
        label: "Name",
        component: markRaw(StickyNameCell),
    },
];

function mountTable(rows: Row[], props: Record<string, unknown> = {}) {
    return mount(DataTable as Component, {
        attachTo: document.body,
        props: {
            columns,
            rows,
            ...props,
        },
    });
}

function rowText(wrapper: VueWrapper, index: number): string {
    return wrapper.findAll("tbody tr")[index]?.text() ?? "";
}

class NarrowResizeObserver {
    constructor(private readonly callback: ResizeObserverCallback) {}
    observe(target: Element) {
        this.callback(
            [
                {
                    target,
                    contentRect: { width: 320, height: 240 },
                } as ResizeObserverEntry,
            ],
            this as unknown as ResizeObserver,
        );
    }
    unobserve() {}
    disconnect() {}
}

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("DataTable interaction semantics", () => {
    it("keeps sortable-header focus and exposes truthful aria-sort", async () => {
        const sortableColumns: DataTableColumn[] = [
            { key: "name", label: "Name", sortable: true },
        ];
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], {
            columns: sortableColumns,
            sort: { key: "name", direction: "asc" },
        });
        const head = wrapper.find("thead th");
        const command = head.find("button");

        expect(command.text()).toContain("Name");
        expect(head.attributes("aria-sort")).toBe("ascending");
        (command.element as HTMLButtonElement).focus();
        await command.trigger("click");
        expect(wrapper.emitted("update:sort")?.at(-1)?.[0]).toEqual({
            key: "name",
            direction: "desc",
        });
        await wrapper.setProps({ sort: { key: "name", direction: "desc" } });

        expect(head.attributes("aria-sort")).toBe("descending");
        expect(document.activeElement).toBe(command.element);
    });

    it("leaves rows noninteractive unless controlled selection is enabled", async () => {
        const wrapper = mountTable([{ _id: "1", name: "Ada" }]);
        const row = wrapper.find("tbody tr");

        expect(row.attributes("tabindex")).toBeUndefined();
        expect(row.attributes("aria-selected")).toBeUndefined();
        expect(row.classes()).not.toContain("cursor-pointer");
        expect(row.classes()).not.toContain("hover:bg-muted/50");
        expect(row.classes()).not.toContain("data-[state=selected]:bg-muted");
        await row.trigger("click");
        expect(wrapper.emitted("select")).toBeUndefined();
    });

    it("does not turn a nested button click into row selection", async () => {
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], {
            columns: [
                {
                    key: "name",
                    label: "Name",
                    component: markRaw(NestedButtonCell),
                },
            ],
            selectable: true,
            selectedRowId: null,
        });

        await wrapper.find("[data-nested-action]").trigger("click");
        expect(wrapper.emitted("update:selectedRowId")).toBeUndefined();
        expect(wrapper.emitted("select")).toBeUndefined();
    });

    it("selects when a visible cell descendant is clicked", async () => {
        const ada = { _id: "1", name: "Ada" };
        const wrapper = mountTable([ada], {
            selectable: true,
            selectedRowId: null,
        });

        await wrapper.find("tbody td span").trigger("click");
        expect(wrapper.emitted("update:selectedRowId")?.at(-1)?.[0]).toBe("1");
        expect(wrapper.emitted("select")?.at(-1)?.[0]).toStrictEqual(ada);
    });

    it("selects from keyboard through stable row identity and retains focus", async () => {
        const ada = { _id: "1", name: "Ada" };
        const grace = { _id: "2", name: "Grace" };
        const wrapper = mountTable([ada, grace], {
            selectable: true,
            selectedRowId: "1",
        });
        const rows = wrapper.findAll("tbody tr");

        expect(rows[0].classes()).toContain("data-table-row-interactive");
        expect(rows[0].attributes("aria-selected")).toBe("true");
        expect(rows[1].attributes("aria-selected")).toBe("false");
        expect(rows.map((row) => row.attributes("tabindex"))).toEqual(["0", "-1"]);
        (rows[1].element as HTMLElement).focus();
        await rows[1].trigger("keydown", { key: "Enter" });

        expect(wrapper.emitted("update:selectedRowId")?.at(-1)?.[0]).toBe("2");
        expect(wrapper.emitted("select")?.at(-1)?.[0]).toStrictEqual(grace);

        await wrapper.setProps({ rows: [grace, ada], selectedRowId: "2" });
        const movedGrace = wrapper.findAll("tbody tr")[0];
        expect(movedGrace.attributes("aria-selected")).toBe("true");
        expect(document.activeElement).toBe(movedGrace.element);
    });

    it("moves the sole mounted tab stop without owning off-window navigation", async () => {
        const wrapper = mountTable(
            [
                { _id: "1", name: "Ada" },
                { _id: "2", name: "Grace" },
                { _id: "3", name: "Katherine" },
            ],
            { selectable: true, selectedRowId: "1", tabbableRowId: "1" },
        );
        const rows = wrapper.findAll("tbody tr");

        (rows[0].element as HTMLElement).focus();
        await rows[0].trigger("keydown", { key: "ArrowDown" });
        expect(wrapper.emitted("update:tabbableRowId")?.at(-1)?.[0]).toBe("2");

        await wrapper.setProps({ tabbableRowId: "2" });
        expect(rows.map((row) => row.attributes("tabindex"))).toEqual(["-1", "0", "-1"]);
        expect(document.activeElement).toBe(rows[1].element);
    });

    it("roves a focus-only virtual shell without turning rows into selectors", async () => {
        const wrapper = mountTable(
            [
                { _id: "40", name: "Ada" },
                { _id: "41", name: "Grace" },
            ],
            { tabbableRowId: "40" },
        );
        const rows = wrapper.findAll("tbody tr");

        expect(rows.map((row) => row.attributes("tabindex"))).toEqual(["0", "-1"]);
        expect(rows[0].attributes("aria-selected")).toBeUndefined();
        await rows[0].trigger("keydown", { key: "ArrowDown" });
        expect(wrapper.emitted("update:tabbableRowId")?.at(-1)?.[0]).toBe("41");

        await rows[0].trigger("keydown", { key: "Enter" });
        expect(wrapper.emitted("select")).toBeUndefined();
        expect(wrapper.emitted("update:selectedRowId")).toBeUndefined();
    });

    it("projects cards on the first observation when the laid-out box already reads narrow (O-119 g)", async () => {
        // The platform delivers its first observation after `observe` returns, at the
        // next rendering update, never inside the call.
        class LaterNarrowResizeObserver extends NarrowResizeObserver {
            observe(target: Element) {
                queueMicrotask(() => super.observe(target));
            }
        }
        vi.stubGlobal("ResizeObserver", LaterNarrowResizeObserver);
        // The engine has laid the root out at the width its first observation carries.
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
            width: 320,
            height: 240,
        } as DOMRect);
        const wrapper = mountTable(
            [
                { _id: "1", name: "Ada" },
                { _id: "2", name: "Grace" },
            ],
            { responsive: true },
        );

        await vi.waitFor(() => expect(wrapper.find(".data-table-cards").exists()).toBe(true));
        expect(wrapper.find("table").exists()).toBe(false);
    });

    it("settles in a content-sized host whose table is narrow and whose cards are wide (critique-3 F-4)", async () => {
        // The host sizes the root to its content: 412 px as a table, 763 px as cards.
        // Each width asks for the other projection; the root's own observer reports
        // the width the projection just produced.
        const width = (el: Element) => (el.querySelector(".data-table-cards") ? 763 : 412);
        let observer: { cb: ResizeObserverCallback; target: Element } | null = null;
        class HostResizeObserver {
            constructor(private readonly cb: ResizeObserverCallback) {}
            observe(target: Element) {
                observer = { cb: this.cb, target };
            }
            unobserve() {}
            disconnect() {}
        }
        const report = () => {
            const { cb, target } = observer!;
            cb(
                [{ target, contentRect: { width: width(target), height: 100 } } as ResizeObserverEntry],
                {} as ResizeObserver,
            );
        };
        vi.stubGlobal("ResizeObserver", HostResizeObserver);
        vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(function (
            this: HTMLElement,
        ) {
            return this.classList.contains("data-table") ? width(this) : 0;
        });
        vi.spyOn(window, "getComputedStyle").mockReturnValue({
            paddingLeft: "0px",
            paddingRight: "0px",
        } as CSSStyleDeclaration);
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], { responsive: true });
        const view = () => (wrapper.find(".data-table-cards").exists() ? "cards" : "table");
        await vi.waitFor(() => expect(observer).not.toBeNull());

        // The first observation: 412 px, under the breakpoint, takes the cards.
        report();
        await vi.waitFor(() => expect(view()).toBe("cards"));
        // The cards' own 763 px echo does not take the table back, however often it repeats.
        for (let i = 0; i < 4; i++) {
            report();
            await new Promise((r) => requestAnimationFrame(r));
            await wrapper.vm.$nextTick();
            expect(view()).toBe("cards");
        }
    });

    it("projects the same controlled selection contract onto responsive cards, as a grid", async () => {
        vi.stubGlobal("ResizeObserver", NarrowResizeObserver);
        const wrapper = mountTable(
            [
                { _id: "1", name: "Ada" },
                { _id: "2", name: "Grace" },
            ],
            { responsive: true, selectable: true, selectedRowId: "2" },
        );

        await vi.waitFor(() =>
            expect(wrapper.find('.data-table-cards[role="grid"]').exists()).toBe(true),
        );
        const cards = wrapper.findAll('.data-table-card[role="row"]');
        expect(cards).toHaveLength(2);
        expect(cards[1].attributes("aria-selected")).toBe("true");
        expect(cards[0].find('[role="gridcell"]').exists()).toBe(true);

        await cards[0].trigger("keydown", { key: " " });
        expect(wrapper.emitted("update:selectedRowId")?.at(-1)?.[0]).toBe("1");
    });

    it("keeps the table's role, header row, rows and cells in the card projection", async () => {
        vi.stubGlobal("ResizeObserver", NarrowResizeObserver);
        const wrapper = mount(DataTable as Component, {
            attachTo: document.body,
            props: {
                columns: [
                    { key: "name", label: "Name", rowHeader: true },
                    { key: "slug", label: "Slug" },
                ],
                rows: [
                    { _id: "1", name: "Ada", slug: "ada" },
                    { _id: "2", name: "Grace", slug: "grace" },
                ],
                responsive: true,
            },
            slots: { caption: "Pioneers" },
        });

        await vi.waitFor(() => expect(wrapper.find(".data-table-cards").exists()).toBe(true));
        const table = wrapper.get('.data-table-cards[role="table"]');
        const caption = table.get('[role="caption"]');
        expect(caption.text()).toBe("Pioneers");
        expect(table.attributes("aria-labelledby")).toBe(caption.attributes("id"));
        expect(table.attributes("aria-colcount")).toBe("2");
        expect(
            table.findAll('[role="columnheader"]').map((head) => head.text()),
        ).toEqual(["Name", "Slug"]);
        const rows = table.findAll('.data-table-card[role="row"]');
        expect(rows).toHaveLength(2);
        expect(rows[0].get('[role="rowheader"]').text()).toBe("Ada");
        const cell = rows[0].get('[role="cell"]');
        expect(cell.text()).toContain("ada");
        expect(cell.get(".data-table-card-label").attributes("aria-hidden")).toBe("true");
        wrapper.unmount();
    });

    it("keeps caller-windowed row indices and counts in responsive cards", async () => {
        vi.stubGlobal("ResizeObserver", NarrowResizeObserver);
        const wrapper = mountTable(
            [
                { _id: "40", name: "Ada", absoluteIndex: 42 },
                { _id: "41", name: "Grace", absoluteIndex: 43 },
            ],
            {
                responsive: true,
                selectable: true,
                ariaRowCount: 101,
                tabbableRowId: "41",
                getRowIndex: (row: Row) => row.absoluteIndex!,
                getRowAttrs: (row: Row) => ({
                    "data-absolute-index": row.absoluteIndex,
                }),
            },
        );

        await vi.waitFor(() =>
            expect(wrapper.find('.data-table-cards[role="grid"]').exists()).toBe(true),
        );
        const cards = wrapper.findAll("[data-absolute-index]");
        expect(wrapper.find("table").exists()).toBe(false);
        expect(wrapper.get('.data-table-cards[role="grid"]').attributes("aria-rowcount")).toBe("101");
        expect(cards.map((card) => card.attributes("aria-rowindex"))).toEqual([
            "42",
            "43",
        ]);
        expect(cards.map((card) => card.attributes("data-absolute-index"))).toEqual([
            "42",
            "43",
        ]);
        expect(cards.map((card) => card.attributes("tabindex"))).toEqual(["-1", "0"]);
    });

    it("projects caller-windowed row semantics without owning the window", async () => {
        const rows: Row[] = [
            { _id: "40", name: "Ada", absoluteIndex: 42 },
            { _id: "41", name: "Grace", absoluteIndex: 43 },
        ];
        const rowRef = vi.fn();
        const wrapper = mountTable(rows, {
            ariaRowCount: 101,
            tabbableRowId: "41",
            getRowIndex: (row: Row) => row.absoluteIndex!,
            getRowAttrs: (row: Row) => ({
                "data-absolute-index": row.absoluteIndex,
            }),
            rowRef,
        });
        const mountedRows = wrapper.findAll("tbody tr");

        expect(wrapper.find("table").attributes("aria-rowcount")).toBe("101");
        expect(mountedRows.map((row) => row.attributes("aria-rowindex"))).toEqual([
            "42",
            "43",
        ]);
        expect(mountedRows.map((row) => row.attributes("tabindex"))).toEqual([
            "-1",
            "0",
        ]);
        expect(rowRef).toHaveBeenCalledWith(mountedRows[0].element, rows[0], 0);
        expect(rowRef).toHaveBeenCalledWith(mountedRows[1].element, rows[1], 1);

        await wrapper.setProps({ rows: [rows[1]] });
        expect(rowRef).toHaveBeenCalledWith(null, rows[0], 0);
    });

    it("places grid semantics on the native table without changing the wrapper", () => {
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], {
            role: "grid",
            ariaLabel: "Schools",
            ariaColCount: 4,
        });
        const table = wrapper.find("table");

        expect(table.attributes()).toMatchObject({
            role: "grid",
            "aria-label": "Schools",
            "aria-colcount": "4",
        });
        expect(table.element.parentElement?.hasAttribute("role")).toBe(false);
        expect(wrapper.find("thead tr").attributes("aria-rowindex")).toBe("1");
    });

    it("keeps an empty grid's placeholder outside the logical row count", () => {
        const wrapper = mountTable([], {
            role: "grid",
            ariaLabel: "Schools",
            ariaColCount: 1,
            ariaRowCount: 1,
        });

        expect(wrapper.find("table").attributes("aria-rowcount")).toBe("1");
        expect(wrapper.find("tbody tr").attributes("role")).toBe("presentation");
    });

    it("distinguishes loading, filtered-empty, and error states", async () => {
        const wrapper = mountTable([], { status: "loading" });
        expect(wrapper.attributes("data-state")).toBe("loading");
        expect(wrapper.attributes("aria-busy")).toBe("true");

        await wrapper.setProps({ status: "ready", filtered: true });
        expect(wrapper.attributes("data-state")).toBe("filtered-empty");
        expect(wrapper.text()).toContain("No matching rows");

        await wrapper.setProps({ status: "error", filtered: false });
        expect(wrapper.attributes("data-state")).toBe("error");
        expect(wrapper.find('[role="alert"]').text()).toContain("Unable to load data");
    });
});

describe("DataTable viewport, caption, row headers and widths", () => {
    it("names the table with its caption slot, above the header", () => {
        const wrapper = mount(DataTable as Component, {
            attachTo: document.body,
            props: { columns, rows: [{ _id: "1", name: "Ada" }] },
            slots: { caption: "Pioneers" },
        });
        const table = wrapper.get("table");
        expect(table.element.firstElementChild?.tagName).toBe("CAPTION");
        expect(table.get("caption").text()).toBe("Pioneers");
        wrapper.unmount();
    });

    it("renders a row-header column as th scope=row", () => {
        const wrapper = mountTable([{ _id: "1", name: "Ada", slug: "ada" }], {
            columns: [
                { key: "name", label: "Name", rowHeader: true },
                { key: "slug", label: "Slug" },
            ],
        });
        const cells = wrapper.get("tbody tr").element.children;
        expect(cells[0].tagName).toBe("TH");
        expect(cells[0].getAttribute("scope")).toBe("row");
        expect(cells[0].textContent).toBe("Ada");
        expect(cells[1].tagName).toBe("TD");
        wrapper.unmount();
    });

    it("gives a column's cells its width", () => {
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], {
            columns: [{ key: "name", label: "Name", width: "16rem" }],
        });
        expect((wrapper.get("thead th").element as HTMLElement).style.inlineSize).toBe("16rem");
        expect((wrapper.get("tbody td").element as HTMLElement).style.inlineSize).toBe("16rem");
        wrapper.unmount();
    });

    it("hands its viewport to the host, and the cards' when it projects them", async () => {
        const viewportRef = vi.fn();
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], { viewportRef });
        await nextTick();
        const container = wrapper.get('[data-slot="table-container"]').element;
        expect(viewportRef).toHaveBeenLastCalledWith(container);
        expect(container.classList).toContain("data-table-viewport");

        vi.stubGlobal("ResizeObserver", NarrowResizeObserver);
        const cards = mountTable([{ _id: "1", name: "Ada" }], {
            responsive: true,
            viewportRef,
        });
        await vi.waitFor(() =>
            expect(viewportRef).toHaveBeenLastCalledWith(cards.get(".data-table-cards").element),
        );
        wrapper.unmount();
        cards.unmount();
    });

    it("tells the host when its viewport leaves", async () => {
        const viewportRef = vi.fn();
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], { viewportRef });
        await nextTick();
        wrapper.unmount();
        expect(viewportRef).toHaveBeenLastCalledWith(null);
    });

    it("keeps the sentinel inside the cards' viewport in the loading, empty and error states", async () => {
        vi.stubGlobal("ResizeObserver", NarrowResizeObserver);
        for (const props of [{ status: "loading" }, {}, { status: "error" }]) {
            const wrapper = mount(DataTable as Component, {
                attachTo: document.body,
                props: { columns, rows: [], responsive: true, ...props },
                slots: { sentinel: '<div data-sentinel></div>' },
            });
            await vi.waitFor(() => expect(wrapper.find(".data-table-card, .data-table-state").exists()).toBe(true));
            const sentinel = wrapper.get("[data-sentinel]").element;
            expect(sentinel.parentElement?.matches(".data-table-cards.data-table-viewport")).toBe(true);
            wrapper.unmount();
        }
    });

    it("gives the cards a viewport in every state, so a host can read it before any row exists", async () => {
        vi.stubGlobal("ResizeObserver", NarrowResizeObserver);
        const viewportRef = vi.fn();
        const wrapper = mount(DataTable as Component, {
            attachTo: document.body,
            props: { columns, rows: [], responsive: true, viewportRef },
        });
        await vi.waitFor(() => expect(wrapper.find(".data-table-state").exists()).toBe(true));
        const viewport = wrapper.get(".data-table-cards.data-table-viewport").element;
        expect(viewportRef).toHaveBeenLastCalledWith(viewport);
        expect(viewport.contains(wrapper.get(".data-table-state").element)).toBe(true);
        expect(viewport.getAttribute("role")).toBeNull();

        // The rows arrive in the same viewport, which then carries the table's role.
        await wrapper.setProps({ rows: [{ _id: "1", name: "Ada" }] });
        expect(wrapper.get(".data-table-cards").element).toBe(viewport);
        expect(viewport.getAttribute("role")).toBe("table");
        expect(wrapper.findAll('.data-table-card[role="row"]')).toHaveLength(1);
        wrapper.unmount();
    });

    it("takes its projection from the root's width as it mounts, before any report", async () => {
        class SilentResizeObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
        }
        vi.stubGlobal("ResizeObserver", SilentResizeObserver);
        vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(function (
            this: HTMLElement,
        ) {
            return this.classList.contains("data-table") ? 320 : 0;
        });
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], { responsive: true });
        await nextTick();
        expect(wrapper.find(".data-table-cards").exists()).toBe(true);
        expect(wrapper.find("table").exists()).toBe(false);
        wrapper.unmount();

        // Without `responsive` the root is not read, and the table stands.
        const table = mountTable([{ _id: "1", name: "Ada" }]);
        await nextTick();
        expect(table.find("table").exists()).toBe(true);
        table.unmount();
    });

    it("puts the sentinel inside the viewport, after the rows", () => {
        const wrapper = mount(DataTable as Component, {
            attachTo: document.body,
            props: { columns, rows: [{ _id: "1", name: "Ada" }] },
            slots: { sentinel: '<div data-sentinel></div>' },
        });
        const sentinel = wrapper.get("[data-sentinel]").element;
        expect(sentinel.parentElement?.matches('[data-slot="table-container"]')).toBe(true);
        wrapper.unmount();
    });

    it("marks each scrolled axis, so the sticky parts take a ground only then", async () => {
        const wrapper = mountTable([{ _id: "1", name: "Ada" }]);
        await nextTick();
        const viewport = wrapper.get('[data-slot="table-container"]').element as HTMLElement;
        expect(viewport.hasAttribute("data-scrolled-block")).toBe(false);
        viewport.scrollTop = 40;
        viewport.dispatchEvent(new Event("scroll"));
        expect(viewport.hasAttribute("data-scrolled-block")).toBe(true);
        expect(viewport.hasAttribute("data-scrolled-inline")).toBe(false);
        viewport.scrollTop = 0;
        viewport.scrollLeft = 24;
        viewport.dispatchEvent(new Event("scroll"));
        expect(viewport.hasAttribute("data-scrolled-block")).toBe(false);
        expect(viewport.hasAttribute("data-scrolled-inline")).toBe(true);
        wrapper.unmount();
    });
});

describe("DataTable fit", () => {
    /** A moving column's frame, as its header cell carries it: its width or opacity; "" once
     *  the column rests. */
    function foldOf(viewport: HTMLElement, slot: string | undefined, property = "inline-size"): string {
        const cell = viewport.querySelector<HTMLElement>(`thead th[data-fold="${slot}"]`);
        return cell?.style.getPropertyValue(property) ?? "";
    }

    // The ruler's own entry carries the viewport's inline size, each column's span its
    // width; the root reads wide, so the table projection stands.
    function fitObserver(room: { value: number }, widths: Record<string, number>) {
        const observers: { cb: ResizeObserverCallback; targets: Element[] }[] = [];
        class FitResizeObserver {
            private readonly record: { cb: ResizeObserverCallback; targets: Element[] };
            constructor(cb: ResizeObserverCallback) {
                this.record = { cb, targets: [] };
                observers.push(this.record);
            }
            observe(target: Element) {
                this.record.targets.push(target);
            }
            unobserve() {}
            disconnect() {
                this.record.targets = [];
            }
        }
        const sizeOf = (target: Element): number => {
            const el = target as HTMLElement;
            if (el.dataset.column !== undefined) return widths[el.dataset.column] ?? 0;
            if (el.classList.contains("data-table-ruler")) return room.value;
            return 1200;
        };
        const deliver = () => {
            for (const { cb, targets } of observers) {
                if (targets.length === 0) continue;
                cb(
                    targets.map((target) => {
                        const size = sizeOf(target);
                        const box = [{ inlineSize: size, blockSize: 0 }];
                        return {
                            target,
                            contentRect: { width: size, height: 0 },
                            borderBoxSize: box,
                            contentBoxSize: box,
                        } as unknown as ResizeObserverEntry;
                    }),
                    {} as ResizeObserver,
                );
            }
        };
        vi.stubGlobal("ResizeObserver", FitResizeObserver);
        return deliver;
    }

    const fitColumns: DataTableColumn[] = ["a", "b", "c", "d"].map((key) => ({
        key,
        label: key.toUpperCase(),
        width: "200px",
    }));

    it("shows the leading columns that fit the viewport and reports the rest", async () => {
        const room = { value: 640 };
        const deliver = fitObserver(room, { a: 200, b: 200, c: 200, d: 200 });
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], {
            columns: fitColumns,
            fit: true,
        });
        await nextTick();
        expect(wrapper.attributes("data-fit")).toBe("");
        expect(wrapper.findAll(".data-table-ruler [data-column]")).toHaveLength(4);

        deliver();
        await nextTick();
        // The first measure folds at once: nothing it folds was ever seen.
        expect(wrapper.findAll("thead th").map((th) => th.text())).toEqual(["A", "B", "C"]);
        expect(wrapper.find(".data-table-fold").exists()).toBe(false);
        expect(
            (wrapper.emitted("fold")?.at(-1)?.[0] as DataTableColumn[]).map((col) => col.key),
        ).toEqual(["d"]);

        // A narrower viewport keeps the first column however little room there is. The
        // report is made as the fold starts; the folding columns leave once they close.
        room.value = 150;
        deliver();
        await nextTick();
        expect(
            (wrapper.emitted("fold")?.at(-1)?.[0] as DataTableColumn[]).map((col) => col.key),
        ).toEqual(["b", "c", "d"]);
        await vi.waitFor(() =>
            expect(wrapper.findAll("thead th").map((th) => th.text())).toEqual(["A"]),
        );

        // The ruler still measures the folded columns, so a wider viewport brings them back.
        expect(wrapper.findAll(".data-table-ruler [data-column]")).toHaveLength(4);
        room.value = 900;
        deliver();
        await nextTick();
        expect(wrapper.findAll("thead th")).toHaveLength(4);
        expect(wrapper.emitted("fold")?.at(-1)?.[0]).toEqual([]);
        await vi.waitFor(() => expect(wrapper.find(".data-table-fold").exists()).toBe(false));
        wrapper.unmount();
    });

    it("closes a folding column on a spring, and opens a returning one the same way", async () => {
        const room = { value: 640 };
        const deliver = fitObserver(room, { a: 200, b: 200, c: 200, d: 200 });
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], {
            columns: fitColumns,
            fit: true,
        });
        await nextTick();
        deliver();
        await nextTick();
        const viewport = wrapper.get('[data-slot="table-container"]').element as HTMLElement;
        const width = () => foldOf(viewport, "0");
        // Each sample: the moving column's width and opacity, one per frame, while it moves.
        const sample = async (frames: number) => {
            const out: { px: number; o: number }[] = [];
            for (let i = 0; i < frames && width() !== ""; i++) {
                out.push({
                    px: parseFloat(width()),
                    o: parseFloat(foldOf(viewport, "0", "opacity")),
                });
                await new Promise((resolve) => setTimeout(resolve, 0));
            }
            return out;
        };

        // 590 px holds two columns: C folds, from the 190 px the first two leave it.
        room.value = 590;
        deliver();
        await nextTick();
        const head = wrapper.findAll("thead th")[2];
        expect(head.text()).toBe("C");
        expect(head.attributes("data-fold")).toBe("0");
        expect(head.attributes("style")).toMatch(/inline-size: 190px/);
        expect(head.find(".data-table-fold .data-table-fold-content").exists()).toBe(true);
        // The frame is the moving column's own: its cells carry it, as properties no
        // descendant inherits; the viewport and the other columns' cells carry nothing.
        const cells = wrapper.findAll("tbody td").map((td) => td.element as HTMLElement);
        expect(viewport.getAttribute("style") ?? "").not.toMatch(/--data-table-fold/);
        expect(cells[2].style.opacity).not.toBe("");
        expect(cells[2].style.getPropertyValue("inline-size")).toBe("190px");
        expect(cells[1].style.opacity).toBe("");
        const out = await sample(400);
        expect(out.length).toBeGreaterThan(5);
        expect(out[0].px).toBeLessThanOrEqual(190);
        for (let i = 1; i < out.length; i++) {
            expect(out[i].px).toBeLessThanOrEqual(out[i - 1].px + 1e-9);
            expect(out[i].o).toBeLessThanOrEqual(out[i - 1].o + 1e-9);
        }
        expect(out.at(-1)!.px).toBeLessThan(1);
        await vi.waitFor(() => expect(wrapper.findAll("thead th")).toHaveLength(2));

        // 640 px holds three again: C opens from nothing to its 200 px.
        room.value = 640;
        deliver();
        await nextTick();
        expect(wrapper.findAll("thead th")).toHaveLength(3);
        const back = await sample(400);
        expect(back[0].px).toBe(0);
        for (let i = 1; i < back.length; i++) expect(back[i].px).toBeGreaterThanOrEqual(back[i - 1].px - 1e-9);
        expect(back.at(-1)!.px).toBeGreaterThan(199);
        await vi.waitFor(() => expect(wrapper.find(".data-table-fold").exists()).toBe(false));
        expect(wrapper.findAll("thead th")).toHaveLength(3);
        expect(viewport.querySelector("[data-fold]")).toBeNull();
        for (const cell of wrapper.findAll("th, td")) {
            expect((cell.element as HTMLElement).style.opacity).toBe("");
            expect((cell.element as HTMLElement).style.getPropertyValue("padding-inline-start")).toBe("");
        }
        wrapper.unmount();
    });

    it("eases columns to a new declared width, and folds a column from the width it had", async () => {
        const room = { value: 640 };
        const widths = { a: 200, b: 200, c: 200, d: 200 };
        const deliver = fitObserver(room, widths);
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], {
            columns: fitColumns,
            fit: true,
        });
        await nextTick();
        deliver();
        await nextTick();
        expect(wrapper.findAll("thead th")).toHaveLength(3);
        const viewport = wrapper.get('[data-slot="table-container"]').element as HTMLElement;
        const slotOf = (index: number) => wrapper.findAll("thead th")[index].attributes("data-fold");

        // Every column re-declared at 220 px: two fit. A and B ease from 200 to 220; C folds
        // from its 200 px, never from the 220 it was given.
        Object.assign(widths, { a: 220, b: 220, c: 220, d: 220 });
        await wrapper.setProps({ columns: fitColumns.map((col) => ({ ...col, width: "220px" })) });
        await nextTick();
        deliver();
        await nextTick();
        const b = slotOf(1);
        const c = slotOf(2);
        expect(b).toBeDefined();
        expect(c).toBeDefined();
        expect(wrapper.findAll("thead th")[1].find(".data-table-fold").exists()).toBe(false);
        const px = (slot: string | undefined) => parseFloat(foldOf(viewport, slot));
        const out: { b: number; c: number }[] = [];
        for (let i = 0; i < 400 && foldOf(viewport, b) !== ""; i++) {
            out.push({ b: px(b), c: px(c) });
            await new Promise((resolve) => setTimeout(resolve, 0));
        }
        expect(out.length).toBeGreaterThan(5);
        expect(out[0].b).toBeLessThan(205);
        expect(out[0].c).toBeLessThanOrEqual(200);
        for (let i = 1; i < out.length; i++) {
            expect(out[i].b).toBeGreaterThanOrEqual(out[i - 1].b - 1e-9);
            if (!Number.isNaN(out[i].c)) expect(out[i].c).toBeLessThanOrEqual(out[i - 1].c + 1e-9);
        }
        expect(out.at(-1)!.b).toBeGreaterThan(219);
        await vi.waitFor(() => expect(wrapper.findAll("thead th")).toHaveLength(2));
        await vi.waitFor(() => expect(wrapper.find("thead th[data-fold]").exists()).toBe(false));
        wrapper.unmount();
    });

    it("holds a re-declared column at the width it had until the ruler reports", async () => {
        const room = { value: 640 };
        const widths = { a: 200, b: 200, c: 200, d: 200 };
        const deliver = fitObserver(room, widths);
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], {
            columns: fitColumns,
            fit: true,
        });
        await nextTick();
        deliver();
        await nextTick();
        const viewport = wrapper.get('[data-slot="table-container"]').element as HTMLElement;
        const held = () =>
            wrapper.findAll("thead th").map((th) => {
                const slot = th.attributes("data-fold");
                return slot === undefined ? null : foldOf(viewport, slot);
            });

        // The render that applies 210 px paints every shown column at its 200 px, however
        // late the ruler's report comes.
        Object.assign(widths, { a: 210, b: 210, c: 210, d: 210 });
        await wrapper.setProps({ columns: fitColumns.map((col) => ({ ...col, width: "210px" })) });
        expect(held()).toEqual(["200px", "200px", "200px"]);
        expect(viewport.hasAttribute("data-folding")).toBe(true);
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(held()).toEqual(["200px", "200px", "200px"]);

        // The report starts the ease from there, to the 210 px it measures.
        deliver();
        await nextTick();
        await vi.waitFor(() => expect(held()).toEqual([null, null, null]));
        expect(wrapper.findAll("thead th")).toHaveLength(3);
        expect(viewport.hasAttribute("data-folding")).toBe(false);

        // A declaration the ruler measures at the same width holds until the report, then
        // lets go without moving.
        await wrapper.setProps({ columns: fitColumns.map((col) => ({ ...col, width: "calc(200px + 10px)" })) });
        expect(held()).toEqual(["210px", "210px", "210px"]);
        deliver();
        await nextTick();
        expect(held()).toEqual([null, null, null]);
        expect(viewport.hasAttribute("data-folding")).toBe(false);
        wrapper.unmount();
    });

    it("measures nothing and folds nothing without fit", async () => {
        const deliver = fitObserver({ value: 100 }, { a: 200, b: 200, c: 200, d: 200 });
        const wrapper = mountTable([{ _id: "1", name: "Ada" }], { columns: fitColumns });
        deliver();
        await nextTick();
        expect(wrapper.find(".data-table-ruler").exists()).toBe(false);
        expect(wrapper.findAll("thead th")).toHaveLength(4);
        expect(wrapper.emitted("fold")).toBeUndefined();
        wrapper.unmount();
    });
});

describe("DataTable row identity", () => {
    it("rejects rows with missing identity", () => {
        expect(() => mountTable([{ name: "Ada" }])).toThrow(
            "Row 0 has no stable identity",
        );
    });

    it("uses getRowId for stable identity across immutable row updates", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const wrapper = mountTable(
            [
                { slug: "ada", name: "Ada" },
                { slug: "grace", name: "Grace" },
            ],
            {
                getRowId: (row: Row) => row.slug,
            },
        );

        await wrapper.setProps({
            rows: [
                { slug: "grace", name: "Grace" },
                { slug: "ada", name: "Ada" },
            ],
        });

        expect(rowText(wrapper, 0)).toContain("Grace->Grace");
        expect(rowText(wrapper, 1)).toContain("Ada->Ada");
        expect(warn).not.toHaveBeenCalled();
    });

    it("uses nested rowKey values for stable identity across immutable row updates", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const wrapper = mountTable(
            [
                { meta: { id: "ada" }, name: "Ada" },
                { meta: { id: "grace" }, name: "Grace" },
            ],
            {
                rowKey: "meta.id",
            },
        );

        await wrapper.setProps({
            rows: [
                { meta: { id: "grace" }, name: "Grace" },
                { meta: { id: "ada" }, name: "Ada" },
            ],
        });

        expect(rowText(wrapper, 0)).toContain("Grace->Grace");
        expect(rowText(wrapper, 1)).toContain("Ada->Ada");
        expect(warn).not.toHaveBeenCalled();
    });

    it("rejects duplicate row identities", () => {
        const rows: Row[] = [
            { _id: "same", name: "Ada" },
            { _id: "same", name: "Grace" },
        ];
        expect(() => mountTable(rows)).toThrow("Duplicate row identity same");
    });
});
