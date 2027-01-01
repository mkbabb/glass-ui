<script setup lang="ts" generic="T extends Record<string, any>">
import {
    computed,
    h,
    mergeProps,
    nextTick,
    onBeforeUnmount,
    onBeforeUpdate,
    onMounted,
    onUpdated,
    ref,
    useId,
    useSlots,
    watch,
    type FunctionalComponent,
} from "vue";
import { useResizeObserver } from "../../composables/dom/useResizeObserver";
import {
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableEmpty,
} from "../table";
import { Skeleton } from "../skeleton";
import type { DataTableColumn, DataTableProps, DataTableSort } from "./types";
import {
    useDataTableRowIdentity,
    type RowEntry,
} from "./composables/useDataTableRowIdentity";
import { useDataTableResponsive } from "./composables/useDataTableResponsive";
import { useDataTableFit } from "./composables/useDataTableFit";
import { revealRow } from "./composables/revealRow";
import { cn } from "../_shared/class-names";
import { FOCUSABLE_SELECTOR } from "../_shared/focus";
import { installPress } from "../../composables/motion/engage/engageMarks";

const props = withDefaults(defineProps<DataTableProps<T>>(), {
    status: "ready",
    filtered: false,
    rowKey: "_id",
    selectable: false,
    responsive: false,
    cardBreakpoint: 640,
    fit: false,
});

const emit = defineEmits<{
    "update:sort": [sort: DataTableSort];
    "update:selectedRowId": [id: PropertyKey];
    "update:tabbableRowId": [id: PropertyKey];
    select: [row: T];
    fold: [columns: DataTableColumn<T>[]];
}>();

const slots = useSlots();
const hasRowActions = computed(() => !!slots["row-actions"]);
const hasCaption = computed(() => !!slots.caption);
const captionId = `${useId()}-caption`;
const tableRole = computed(
    () =>
        props.role ??
        (props.selectable || props.tabbableRowId !== undefined ? "grid" : undefined),
);
const renderedState = computed(() => {
    if (props.status === "error") return "error";
    if (props.status === "loading" && props.rows.length === 0) return "loading";
    if (props.rows.length === 0) return props.filtered ? "filtered-empty" : "empty";
    return props.status;
});

// The root owns measurement; the composable derives only the projection.
const rootRef = ref<HTMLElement | null>(null);
const rootWidth = ref(0);
// A content-sized host (inline-block, flex item, `auto` grid track, fit-content) sizes
// the root to the projection it renders. When the table is narrower than the breakpoint
// and the cards wider, each projection's own width asks for the other, and the two
// alternate every frame. So a projection change measures the root it just rendered: a
// width that would take the projection straight back is the change's own echo, and is
// held. Only a different width, a change from outside, decides again.
let heldWidth = Number.NaN;
useResizeObserver(rootRef, (rect) => {
    if (Math.abs(rect.width - heldWidth) < 1) return;
    heldWidth = Number.NaN;
    rootWidth.value = rect.width;
});

const { isCard, cardAt, headerColumn, bodyColumns } = useDataTableResponsive<T>({
    columns: () => props.columns,
    responsive: () => props.responsive,
    cardBreakpoint: () => props.cardBreakpoint,
    containerWidth: rootWidth,
});

/** The root's content-box width, as the observer reports it (`clientWidth` is
 *  untransformed and excludes border and scrollbar). */
function contentWidth(el: HTMLElement): number {
    const cs = getComputedStyle(el);
    return el.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
}

watch(
    isCard,
    (card) => {
        const el = rootRef.value;
        if (!el) return;
        const width = contentWidth(el);
        heldWidth = cardAt(width) === card ? Number.NaN : width;
    },
    { flush: "post" },
);

// The projection is taken from the root's width as it mounts, before its first paint;
// the observer, which reports from the next frame, then follows the root's changes.
onMounted(() => {
    if (props.responsive && rootRef.value) rootWidth.value = contentWidth(rootRef.value);
});

// THE VIEWPORT. Each projection scrolls its rows in one element, which fills the
// root's block size; a host reads it through `viewportRef` (a virtualizer, a scroll
// restorer). The sticky header and first column hold against it.
const viewportEl = ref<HTMLElement | null>(null);

// The fit runs on the table only: the cards stack every column.
const rulerRef = ref<HTMLElement | null>(null);
const {
    shown: shownColumns,
    folded: foldedColumns,
    foldStyle,
    foldContent,
    foldSlot,
} = useDataTableFit<T>({
    enabled: () => props.fit && !isCard.value,
    columns: () => props.columns,
    ruler: rulerRef,
    viewport: viewportEl,
});

/** A moving column's content, clipped at the cell's edge and kept at its own width, so it
 *  never rewraps or holds the column open; any other cell's content, as it is. */
const FoldClip: FunctionalComponent<{ size?: string }> = ({ size }, { slots }) => {
    const content = slots.default?.() ?? [];
    if (size === undefined) return content.length === 1 ? content[0] : content;
    return h("div", { class: "data-table-fold" }, [
        h("div", { class: "data-table-fold-content", style: { inlineSize: size } }, content),
    ]);
};
const tableColumns = computed(() => (isCard.value ? props.columns : shownColumns.value));
watch(
    () => foldedColumns.value.map((col) => col.key).join("\u0000"),
    () => emit("fold", foldedColumns.value),
);

/** The cards hold rows: the card viewport then carries the table's role. */
const cardRows = computed(() => props.status !== "error" && props.rows.length > 0);

const logicalColumnCount = computed(
    () => props.ariaColCount ?? tableColumns.value.length + (hasRowActions.value ? 1 : 0),
);
const logicalRowCount = computed(
    () => props.ariaRowCount ?? (tableRole.value ? props.rows.length + 1 : undefined),
);

watch(viewportEl, (el) => props.viewportRef?.(el), { flush: "post", immediate: true });
onBeforeUnmount(() => props.viewportRef?.(null));

// The sticky parts take their ground only once rows pass beneath them, so a table at rest
// paints exactly as it does unscrolled.
function markScrolled(el: HTMLElement): void {
    el.toggleAttribute("data-scrolled-block", el.scrollTop > 0);
    el.toggleAttribute("data-scrolled-inline", Math.abs(el.scrollLeft) > 0);
}
const onViewportScroll = (event: Event): void =>
    markScrolled(event.currentTarget as HTMLElement);
watch(viewportEl, (el, previous) => {
    previous?.removeEventListener("scroll", onViewportScroll);
    if (!el) return;
    el.addEventListener("scroll", onViewportScroll, { passive: true });
    markScrolled(el);
});

// Stable identity validation stays separate from rendering and interaction.
const { rowEntries } = useDataTableRowIdentity<T>({
    rows: () => props.rows,
    rowKey: () => props.rowKey,
    getRowId: computed(() => props.getRowId),
});

const rowEls = new Map<PropertyKey, HTMLElement>();

function setRowEl(entry: RowEntry<T>, index: number, value: unknown): void {
    const candidate = value as { $el?: unknown } | null;
    const el = value instanceof HTMLElement ? value : candidate?.$el;
    const rowEl = el instanceof HTMLElement ? el : null;
    if (rowEl) rowEls.set(entry.key, rowEl);
    else rowEls.delete(entry.key);
    props.rowRef?.(rowEl, entry.row, index);
}

let focusedRowKey: PropertyKey | null = null;
onBeforeUpdate(() => {
    const focused = Array.from(rowEls).find(([, el]) => el === document.activeElement);
    focusedRowKey = focused?.[0] ?? null;
});
onUpdated(() => {
    if (focusedRowKey !== null) rowEls.get(focusedRowKey)?.focus();
    focusedRowKey = null;
});

const skeletonRows = Array.from({ length: 5 }, (_, index) => index);

function getNestedValue(obj: unknown, key: string): unknown {
    return key.split(".").reduce<unknown>((o, k) => {
        if (o == null || typeof o !== "object") return undefined;
        return (o as Record<string, unknown>)[k];
    }, obj);
}

function getCellValue(row: T, col: DataTableColumn<T>): string {
    const raw = getNestedValue(row, col.key);
    if (col.formatter) return col.formatter(raw, row);
    return raw == null ? "—" : String(raw);
}

const cellWidth = (col: DataTableColumn<T>) =>
    col.width ? { inlineSize: col.width } : undefined;

/** A card cell's role, the one its column takes in the table. */
function cardCellRole(col?: DataTableColumn<T>): string {
    if (col?.rowHeader) return "rowheader";
    return tableRole.value === "grid" ? "gridcell" : "cell";
}

function toggleSort(col: DataTableColumn<T>) {
    if (!col.sortable) return;
    const current = props.sort;
    if (current?.key === col.key) {
        emit("update:sort", {
            key: col.key,
            direction: current.direction === "asc" ? "desc" : "asc",
        });
    } else {
        emit("update:sort", { key: col.key, direction: "asc" });
    }
}

function ariaSort(
    col: DataTableColumn<T>,
): "none" | "ascending" | "descending" | undefined {
    if (!col.sortable) return undefined;
    if (props.sort?.key !== col.key) return "none";
    return props.sort.direction === "asc" ? "ascending" : "descending";
}

function sortIndicator(col: DataTableColumn<T>): string {
    if (!col.sortable) return "";
    if (props.sort?.key !== col.key) return " ↕";
    return props.sort.direction === "asc" ? " ↑" : " ↓";
}

function isSelected(entry: RowEntry<T>): boolean {
    return Object.is(props.selectedRowId, entry.key);
}

function selectRow(entry: RowEntry<T>): void {
    emit("update:selectedRowId", entry.key);
    emit("update:tabbableRowId", entry.key);
    emit("select", entry.row);
    rowEls.get(entry.key)?.focus({ preventScroll: true });
}

// A click that lands on a nested CONTROL belongs to that control, not the row. The probe
// is the shared `FOCUSABLE_SELECTOR` (_shared/focus.ts) — the same sequential-focus set
// the disclosures hand focus to, so a row's "is this a control" answer can never drift
// from the repo's one definition. Its `:not([disabled])` arms matter here: a disabled
// control is inert, so a click on it is a click on the ROW, and `selectRow` may then
// move focus (to the row) without ever targeting a disabled element.
function onRowClick(event: MouseEvent, entry: RowEntry<T>): void {
    if (!(event.target instanceof Element)) return;
    const nestedControl = event.target.closest(FOCUSABLE_SELECTOR);
    if (!nestedControl || nestedControl === event.currentTarget) selectRow(entry);
}

function onRowKeydown(event: KeyboardEvent, entry: RowEntry<T>): void {
    if (event.target !== event.currentTarget) return;
    if (["Enter", " "].includes(event.key)) {
        if (!props.selectable) return;
        event.preventDefault();
        selectRow(entry);
        return;
    }
    const edge =
        event.key === "Home"
            ? 0
            : event.key === "End"
              ? rowEntries.value.length - 1
              : -1;
    const delta = event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0;
    if (edge < 0 && delta === 0) return;
    const current = rowEntries.value.findIndex(({ key }) => Object.is(key, entry.key));
    const nextIndex = Math.max(
        0,
        Math.min(rowEntries.value.length - 1, edge >= 0 ? edge : current + delta),
    );
    const next = rowEntries.value[nextIndex];
    if (!next) return;
    event.preventDefault();
    emit("update:tabbableRowId", next.key);
    void nextTick(() => {
        const row = rowEls.get(next.key);
        if (!row) return;
        // The focus scrolls nothing itself: the browser's own reveal puts a row under the
        // sticky header and moves the table sideways.
        row.focus({ preventScroll: true });
        revealRow(row);
    });
}

const tabbableKey = computed<PropertyKey | null>(() => {
    if (props.tabbableRowId !== undefined) {
        return rowEntries.value.some(({ key }) => Object.is(key, props.tabbableRowId))
            ? props.tabbableRowId
            : null;
    }
    if (!props.selectable) return null;
    const selected = rowEntries.value.find(({ key }) =>
        Object.is(key, props.selectedRowId),
    );
    return selected?.key ?? rowEntries.value[0]?.key ?? null;
});

function rowInteraction(entry: RowEntry<T>): Record<string, unknown> {
    if (!props.selectable) return {};
    const selected = isSelected(entry);
    return {
        class: "data-table-row-interactive",
        "aria-selected": selected,
        "data-engagement": "chosen",
        "data-state": selected ? "selected" : undefined,
        onClick: (event: MouseEvent) => onRowClick(event, entry),
    };
}

function rowBindings(entry: RowEntry<T>, index: number): Record<string, unknown> {
    const attrs = {
        ...props.getRowAttrs?.(entry.row, index),
    } as Record<string, unknown>;
    if (props.getRowIndex) attrs["aria-rowindex"] = props.getRowIndex(entry.row, index);
    const focusable = props.selectable || props.tabbableRowId !== undefined;
    const roving = focusable
        ? {
              class: "focus-ring",
              tabindex: Object.is(tabbableKey.value, entry.key) ? 0 : -1,
              onFocus: () => emit("update:tabbableRowId", entry.key),
              onKeydown: (event: KeyboardEvent) => onRowKeydown(event, entry),
          }
        : {};
    return mergeProps(attrs, rowInteraction(entry), roving);
}

installPress();
</script>

<template>
    <div
        data-slot="data-table"
        ref="rootRef"
        :class="cn('data-table', props.class)"
        :data-state="renderedState"
        :data-fit="fit && !isCard ? '' : undefined"
        :aria-busy="status === 'loading' || undefined"
    >
        <!-- ── Card projection (responsive, narrow container) ────────── -->
        <!-- One viewport in every state, as the table's container is, so a host that reads
             it (a virtualizer that waits for its scroller) has it before any row exists. -->
        <div
            v-if="isCard"
            ref="viewportEl"
            class="data-table-cards data-table-viewport"
            :role="cardRows ? (tableRole ?? 'table') : undefined"
            :aria-label="cardRows ? ariaLabel : undefined"
            :aria-labelledby="cardRows && !ariaLabel && hasCaption ? captionId : undefined"
            :aria-colcount="cardRows ? logicalColumnCount : undefined"
            :aria-rowcount="cardRows ? logicalRowCount : undefined"
        >
            <div
                v-if="status === 'error'"
                class="data-table-state glass-quiet"
                role="alert"
            >
                <slot name="error">Unable to load data</slot>
            </div>

            <!-- Loading skeleton -->
            <template v-else-if="status === 'loading' && rows.length === 0">
                <div
                    v-for="i in skeletonRows"
                    :key="'skel-card-' + i"
                    class="data-table-card glass-quiet"
                >
                    <Skeleton class="data-table-card-skeleton-title" />
                    <Skeleton class="h-3 w-3/4" />
                </div>
            </template>

            <!-- Data cards. They keep the table's semantics: the same role, a header row
                 for assistive technology, one row per card and one cell per field. A
                 field's visible label is hidden from that tree, where its column header
                 already names it. -->
            <template v-else-if="rows.length > 0">
                <div
                    v-if="hasCaption"
                    :id="captionId"
                    role="caption"
                    class="data-table-caption text-small text-muted-foreground"
                >
                    <slot name="caption" />
                </div>
                <div role="rowgroup" class="sr-only">
                    <div role="row" :aria-rowindex="tableRole === 'grid' ? 1 : undefined">
                        <div
                            v-for="col in columns"
                            :key="col.key"
                            role="columnheader"
                            :aria-sort="ariaSort(col)"
                        >
                            {{ col.label }}
                        </div>
                        <div v-if="hasRowActions" role="columnheader" />
                    </div>
                </div>
                <div role="rowgroup" class="data-table-card-list">
                    <div
                        v-for="(entry, index) in rowEntries"
                        :key="entry.key"
                        :ref="(el) => setRowEl(entry, index, el)"
                        v-bind="rowBindings(entry, index)"
                        role="row"
                        class="data-table-card glass-quiet"
                    >
                        <div :role="cardCellRole(headerColumn)" class="data-table-card-title">
                            <component
                                v-if="headerColumn?.component"
                                :is="headerColumn.component"
                                :value="getNestedValue(entry.row, headerColumn.key)"
                                :row="entry.row"
                            />
                            <template v-else-if="headerColumn">
                                {{ getCellValue(entry.row, headerColumn) }}
                            </template>
                        </div>

                        <div v-if="bodyColumns.length > 0" class="data-table-card-fields">
                            <div
                                v-for="col in bodyColumns"
                                :key="col.key"
                                :role="cardCellRole(col)"
                                class="data-table-card-field"
                            >
                                <span class="data-table-card-label" aria-hidden="true">{{
                                    col.label
                                }}</span>
                                <span
                                    :class="cn('data-table-card-value', col.class)"
                                    :data-align="col.align ?? 'left'"
                                >
                                    <component
                                        v-if="col.component"
                                        :is="col.component"
                                        :value="getNestedValue(entry.row, col.key)"
                                        :row="entry.row"
                                    />
                                    <template v-else>{{
                                        getCellValue(entry.row, col)
                                    }}</template>
                                </span>
                            </div>
                        </div>

                        <div
                            v-if="hasRowActions"
                            :role="cardCellRole()"
                            class="data-table-actions"
                            @click.stop
                        >
                            <slot name="row-actions" :row="entry.row" />
                        </div>
                    </div>
                </div>
            </template>

            <!-- Empty state -->
            <div v-else class="data-table-state glass-quiet">
                <slot v-if="filtered" name="filtered-empty">No matching rows</slot>
                <slot v-else name="empty">No rows yet</slot>
            </div>
            <slot name="sentinel" />
        </div>

        <!-- ── Tabular layout (default + wide container) ─────────────── -->
        <div
            v-else
            ref="viewportEl"
            data-slot="table-container"
            class="table-container data-table-viewport"
        >
            <table
                data-slot="table"
                class="w-full text-small"
                :role="tableRole"
                :aria-label="ariaLabel"
                :aria-colcount="logicalColumnCount"
                :aria-rowcount="logicalRowCount"
            >
                <TableCaption v-if="hasCaption" class="data-table-caption mt-0">
                    <slot name="caption" />
                </TableCaption>
                <TableHeader>
                    <TableRow
                        class="data-table-header-row"
                        :aria-rowindex="tableRole === 'grid' ? 1 : undefined"
                    >
                        <TableHead
                            v-for="col in tableColumns"
                            :key="col.key"
                            :class="['text-muted-foreground-strong', col.headerClass]"
                            :style="foldStyle(col, 'head') ?? cellWidth(col)"
                            :data-fold="foldSlot(col)"
                            :data-align="col.align ?? 'left'"
                            :aria-sort="ariaSort(col)"
                        >
                            <FoldClip :size="foldContent(col, 'head')">
                                <button
                                    v-if="col.sortable"
                                    data-engagement="pressed"
                                    type="button"
                                    class="data-table-sort focus-ring"
                                    @click="toggleSort(col)"
                                >
                                    <span
                                        >{{ col.label
                                        }}<span aria-hidden="true">{{ sortIndicator(col) }}</span></span
                                    >
                                </button>
                                <template v-else>{{ col.label }}</template>
                            </FoldClip>
                        </TableHead>
                        <!-- Trailing actions column header (auto when row-actions slot is provided) -->
                        <TableHead v-if="hasRowActions" class="data-table-actions-cell" />
                    </TableRow>
                </TableHeader>

                <TableBody>
                    <TableEmpty
                        v-if="status === 'error'"
                        :colspan="tableColumns.length + (hasRowActions ? 1 : 0)"
                        :role="tableRole === 'grid' ? 'presentation' : undefined"
                    >
                        <span role="alert"
                            ><slot name="error">Unable to load data</slot></span
                        >
                    </TableEmpty>

                    <!-- Loading skeleton -->
                    <template v-else-if="status === 'loading' && rows.length === 0">
                        <TableRow v-for="i in skeletonRows" :key="'skel-' + i">
                            <TableCell
                                v-for="col in tableColumns"
                                :key="col.key"
                                :data-align="col.align ?? 'left'"
                            >
                                <Skeleton class="data-table-cell-skeleton" />
                            </TableCell>
                            <TableCell v-if="hasRowActions" class="data-table-actions-cell">
                                <Skeleton class="data-table-action-skeleton" />
                            </TableCell>
                        </TableRow>
                    </template>

                    <!-- Data rows -->
                    <template v-else-if="rows.length > 0">
                        <TableRow
                            v-for="(entry, index) in rowEntries"
                            :key="entry.key"
                            :ref="(el) => setRowEl(entry, index, el)"
                            v-bind="rowBindings(entry, index)"
                        >
                            <component
                                :is="col.rowHeader ? 'th' : TableCell"
                                v-for="col in tableColumns"
                                :key="col.key"
                                :scope="col.rowHeader ? 'row' : undefined"
                                :class="
                                    col.rowHeader
                                        ? cn('table-cell align-middle data-table-row-header', col.class)
                                        : col.class
                                "
                                :style="foldStyle(col, 'body') ?? cellWidth(col)"
                                :data-fold="foldSlot(col)"
                                :data-align="col.align ?? 'left'"
                            >
                                <FoldClip :size="foldContent(col, 'body')">
                                    <component
                                        v-if="col.component"
                                        :is="col.component"
                                        :value="getNestedValue(entry.row, col.key)"
                                        :row="entry.row"
                                    />
                                    <template v-else>{{
                                        getCellValue(entry.row, col)
                                    }}</template>
                                </FoldClip>
                            </component>
                            <TableCell
                                v-if="hasRowActions"
                                class="data-table-actions-cell"
                                @click.stop
                            >
                                <slot name="row-actions" :row="entry.row" />
                            </TableCell>
                        </TableRow>
                    </template>

                    <!-- Empty state -->
                    <TableEmpty
                        v-else
                        :colspan="tableColumns.length + (hasRowActions ? 1 : 0)"
                        :role="tableRole === 'grid' ? 'presentation' : undefined"
                    >
                        <slot v-if="filtered" name="filtered-empty">No matching rows</slot>
                        <slot v-else name="empty">No rows yet</slot>
                    </TableEmpty>
                </TableBody>
            </table>
            <slot name="sentinel" />
            <!-- The ruler `fit` measures: every column at its own width, shown or folded,
                 on a track as wide as the viewport. -->
            <div
                v-if="fit"
                ref="rulerRef"
                class="data-table-ruler text-small font-medium"
                aria-hidden="true"
            >
                <span
                    v-for="col in columns"
                    :key="col.key"
                    class="table-head"
                    :data-column="col.key"
                    :style="cellWidth(col)"
                    >{{ col.label }}{{ sortIndicator(col) }}</span
                >
                <span v-if="hasRowActions" class="data-table-actions-cell" data-actions />
            </div>
        </div>
    </div>
</template>

<style src="./styles.css"></style>
