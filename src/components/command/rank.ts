import {
    computed,
    defineComponent,
    inject,
    nextTick,
    provide,
    shallowReactive,
    watch,
    type ComputedRef,
    type InjectionKey,
    type ShallowRef,
} from "vue";
import { injectComboboxRootContext, injectListboxRootContext } from "reka-ui";
import { matchText } from "../../composables/search/match";

/* THE PALETTE'S RANKING. Without a host filter, Command filters and ranks its own rows
 * with the library's fuzzy matcher: a row that does not match the query is hidden and
 * taken out of the keyboard's reach (hidden and disabled, so it stays registered with
 * reka and keeps its place in the host's order); the rows that match are ordered by score
 * with CSS `order`, ties in the host's order; and their matched letters are marked with
 * the CSS Custom Highlight API, so the host's row markup is never rewritten. Reka's
 * keyboard walks the DOM, so while a query ranks the rows the arrow keys walk them as
 * they are drawn (`step`). A host that filters for itself (`ignore-filter`) gets none of
 * this. */

export interface RankedRow {
    /** The row's element, once it has rendered. */
    el: ShallowRef<HTMLElement | undefined>;
    /** The text the query is matched against. */
    text: ShallowRef<string>;
    /** The group it sits in, or null outside a group. */
    group: symbol | null;
}

export interface RowMatch {
    score: number;
    matches: number[];
}

export interface CommandRanker {
    /** Whether Command ranks at all (no host filter). */
    active: ComputedRef<boolean>;
    /** The trimmed query while ranking, else "". */
    query: ComputedRef<string>;
    register(row: RankedRow): () => void;
    /** The row's match, null when it does not match; undefined while no query ranks. */
    match(row: RankedRow): RowMatch | null | undefined;
    /** The row's place among the matches (1 is first); undefined while no query ranks. */
    rank(row: RankedRow): number | undefined;
    /** How many rows of a group match. */
    matchedIn(group: symbol): number;
    /** Whether nothing shows: no row matches the query, or there are no rows. */
    none: ComputedRef<boolean>;
    /** Moves the highlight one step through the rows as drawn; true when it handled the key. */
    step(event: KeyboardEvent): boolean;
}

const COMMAND_RANKER: InjectionKey<CommandRanker> = Symbol("command-ranker");
export const COMMAND_GROUP: InjectionKey<symbol> = Symbol("command-group");

function hostOrder(a: RankedRow, b: RankedRow): number {
    const x = a.el.value;
    const y = b.el.value;
    if (!x || !y || x === y) return 0;
    return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}

/** The rows a key can reach, in the order they are drawn. */
function drawn(rows: Iterable<RankedRow>): HTMLElement[] {
    const out: { el: HTMLElement; top: number; left: number }[] = [];
    for (const row of rows) {
        const el = row.el.value;
        if (!el || !el.isConnected || el.dataset.disabled === "") continue;
        const box = el.getBoundingClientRect();
        out.push({ el, top: box.top, left: box.left });
    }
    out.sort((a, b) => a.top - b.top || a.left - b.left);
    return out.map((r) => r.el);
}

const STEPS = new Set(["ArrowDown", "ArrowUp", "Home", "End", "PageDown", "PageUp"]);

function createRanker(hostFilters: () => boolean): CommandRanker {
    const root = injectComboboxRootContext();
    const listbox = injectListboxRootContext();
    const rows = shallowReactive(new Set<RankedRow>());

    const active = computed(() => !hostFilters());
    const query = computed(() => (active.value ? root.filterSearch.value.trim() : ""));

    const matches = computed(() => {
        const out = new Map<RankedRow, RowMatch | null>();
        const q = query.value;
        if (!q) return out;
        for (const row of rows) out.set(row, matchText(q, row.text.value));
        return out;
    });

    const ranks = computed(() => {
        const out = new Map<RankedRow, number>();
        if (!query.value) return out;
        const found = [...rows].filter((row) => matches.value.get(row));
        found.sort(
            (a, b) => matches.value.get(b)!.score - matches.value.get(a)!.score || hostOrder(a, b),
        );
        found.forEach((row, i) => out.set(row, i + 1));
        return out;
    });

    const perGroup = computed(() => {
        const out = new Map<symbol, number>();
        for (const row of ranks.value.keys()) {
            if (row.group) out.set(row.group, (out.get(row.group) ?? 0) + 1);
        }
        return out;
    });

    function step(event: KeyboardEvent): boolean {
        if (!query.value || !root.open.value || !STEPS.has(event.key)) return false;
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return false;
        const list = drawn(ranks.value.keys());
        if (list.length === 0) return true;
        const at = list.indexOf(listbox.highlightedElement.value as HTMLElement);
        const last = list.length - 1;
        const to =
            event.key === "Home" || event.key === "PageUp"
                ? 0
                : event.key === "End" || event.key === "PageDown"
                  ? last
                  : event.key === "ArrowDown"
                    ? at < 0
                        ? 0
                        : Math.min(at + 1, last)
                    : at < 0
                      ? last
                      : Math.max(at - 1, 0);
        listbox.changeHighlight(list[to]);
        return true;
    }

    // A new query highlights the first row as drawn, as reka's own filter does.
    watch(query, () => {
        void nextTick(() => {
            if (!root.open.value) return;
            const first = drawn(query.value ? ranks.value.keys() : rows)[0];
            if (first) listbox.changeHighlight(first);
        });
    });

    return {
        active,
        query,
        register(row) {
            rows.add(row);
            return () => rows.delete(row);
        },
        match: (row) => (query.value ? (matches.value.get(row) ?? null) : undefined),
        rank: (row) => ranks.value.get(row),
        matchedIn: (group) => perGroup.value.get(group) ?? 0,
        none: computed(() => (query.value ? ranks.value.size === 0 : rows.size === 0)),
        step,
    };
}

/** Provides the ranking to everything inside the palette's root. */
export const CommandRankScope = defineComponent({
    name: "CommandRankScope",
    props: { hostFilters: { type: Boolean, default: false } },
    setup(props, { slots }) {
        const ranker = createRanker(() => props.hostFilters);
        provide(COMMAND_RANKER, ranker);
        return () => slots.default?.();
    },
});

export function useCommandRanker(): CommandRanker | null {
    return inject(COMMAND_RANKER, null);
}

/* THE MARKS. One highlight for every palette on the page; a row adds its ranges and takes
 * them back. Engines without the Highlight API rank and filter the same and mark nothing. */
const MARK = "glass-command-match";
let marks: Highlight | null = null;

function markSet(): Highlight | null {
    if (marks) return marks;
    if (typeof CSS === "undefined" || !("highlights" in CSS) || typeof Highlight === "undefined") {
        return null;
    }
    marks = new Highlight();
    CSS.highlights.set(MARK, marks);
    return marks;
}

/* A row's drawn text is its text with the shortcut left out: the keys beside a label are
 * not part of what the query finds, nor of what it marks. Where the text passes from one
 * element into another it reads a space, as a row drawn as a number and a name in two
 * spans reads as two words, so the name still starts a word. */
const SHORTCUT = '[data-slot="command-shortcut"]';

/** Each text node of the row with its offset in the drawn text. */
function* textRuns(el: HTMLElement): Generator<[Text, number]> {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const keys = node.parentElement?.closest(SHORTCUT);
            return keys && el.contains(keys) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        },
    });
    let offset = 0;
    let last: Text | null = null;
    for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
        if (
            last &&
            node.parentElement !== last.parentElement &&
            /\S$/.test(last.data) &&
            /^\S/.test(node.data)
        ) {
            offset += 1;
        }
        yield [node, offset];
        offset += node.data.length;
        if (node.data) last = node;
    }
}

/** The row's drawn text, its shortcut left out and a space between its elements' text. */
export function drawnText(el: HTMLElement): string {
    let out = "";
    for (const [node, at] of textRuns(el)) out += " ".repeat(at - out.length) + node.data;
    return out;
}

/** Marks `indices` (positions in `drawnText(el)`) and returns a function that unmarks them. */
export function markLetters(el: HTMLElement, indices: number[]): () => void {
    const set = markSet();
    if (!set || indices.length === 0) return () => {};
    const ranges: Range[] = [];
    const wanted = new Set(indices);
    for (const [node, offset] of textRuns(el)) {
        const text = node.data;
        for (let i = 0; i < text.length; i++) {
            if (!wanted.has(offset + i)) continue;
            const range = new Range();
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            ranges.push(range);
        }
    }
    for (const range of ranges) set.add(range);
    return () => {
        for (const range of ranges) set.delete(range);
    };
}

