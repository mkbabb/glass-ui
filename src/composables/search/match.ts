/**
 * The engine's matcher — builds a flat searchable index from items and scores queries
 * with VSCode-style fuzzy matching. Pure functions, no Vue reactivity.
 *
 * [2026-08-25 · BK #42 W-SEARCH] Landed here from
 * `src/components/search/composables/fuzzySearchIndex.ts`. The name lost its
 * `fuzzySearchIndex` prefix with the directory: under `composables/search/` the words
 * "search" and "fuzzy" are the path, and a file called `search/fuzzySearchIndex.ts`
 * says them twice.
 */
import type { SearchableItem, SearchResult } from "./types";

// ── Internal index entry ────────────────────────────────────

interface IndexEntry<T extends SearchableItem> {
    item: T;
    /** Pre-lowercased fields, built once at index time. */
    _lc: {
        label: string;
        text: string;
        type: string;
    };
}

/** Opaque index handle. */
export type SearchIndex<T extends SearchableItem = SearchableItem> = IndexEntry<T>[];

// ── Fuzzy matching (VSCode-style subsequence scorer) ─────────

const SEPARATORS = " \t\n\r-_./\\:()[]{},;'\"!?&+#@$%*|<>=~`";

/**
 * The text in lower case at its own length, so a place in one is the same place in the
 * other: a letter whose lower case is longer ("İ" lowers to "i" and a combining dot) keeps
 * that case's first unit.
 */
function foldCase(text: string): string {
    const lower = text.toLowerCase();
    if (lower.length === text.length) return lower;
    let out = "";
    for (const ch of text) {
        const l = ch.toLowerCase();
        out += l.length === ch.length ? l : l.slice(0, ch.length);
    }
    return out;
}

/** A word starts at the text's start, after a separator, or at a lower→upper step. */
function startsWord(text: string, i: number): boolean {
    if (i === 0) return true;
    const prev = text[i - 1];
    if (SEPARATORS.includes(prev)) return true;
    const ch = text[i];
    return ch >= "A" && ch <= "Z" && prev >= "a" && prev <= "z";
}

/** One alignment: the pattern's first letter at `from`, the rest taken greedily after it. */
function align(
    pattern: string,
    lower: string,
    text: string,
    from: number,
): { score: number; matches: number[] } | null {
    const matches: number[] = [];
    let score = 0;
    let prev = -2;
    let pi = 0;
    for (let ti = from; ti < lower.length && pi < pattern.length; ti++) {
        if (pattern[pi] !== lower[ti]) continue;
        let cs = 1;
        if (prev === ti - 1) cs += 5;
        else if (prev >= 0) cs -= 3;
        if (ti === 0) cs += 8;
        else if (SEPARATORS.includes(text[ti - 1])) cs += 7;
        else if (startsWord(text, ti)) cs += 6;
        score += cs;
        matches.push(ti);
        prev = ti;
        pi++;
    }
    if (pi < pattern.length) return null;
    // The whole pattern as one run from a word's start: a word typed outranks the same
    // letters gathered from across the text, and a whole word outranks a word it begins.
    const last = matches[matches.length - 1];
    const run = last - matches[0] === matches.length - 1;
    if (run && startsWord(text, matches[0])) {
        score += 2 * matches.length;
        const next = text[last + 1];
        if (next === undefined || SEPARATORS.includes(next) || startsWord(text, last + 1)) score += 4;
    }
    return { score, matches };
}

/**
 * Scores a fuzzy subsequence match of `pattern` against `text`, ignoring case.
 * Every letter of the pattern must appear in the text in order, and the match must hold
 * on to something: its first letter starts a word, or its letters are one run. Letters
 * scattered from the middle of words are no match. Returns null for no match, otherwise
 * the score and the matched positions in `text`.
 *
 * Each letter scores 1, plus 5 when it follows the last matched letter, plus 8 at the
 * text's start, 7 after a separator or 6 at a lower→upper step; each gap between
 * matched letters costs 3; the whole pattern as one run from a word's start adds 2 a
 * letter, and 4 more when the run is the whole word; each character of the text past the
 * pattern's length costs 0.1. The first
 * letter is tried at every word start it can take and at its first place, and the best
 * alignment that holds counts.
 */
export function fuzzyMatch(
    pattern: string,
    text: string,
): { score: number; matches: number[] } | null {
    const pLen = pattern.length;
    const tLen = text.length;
    if (pLen === 0) return { score: 0, matches: [] };
    if (pLen > tLen) return null;

    const p = foldCase(pattern);
    const lower = foldCase(text);
    let best: { score: number; matches: number[] } | null = null;
    const first = lower.indexOf(p[0]);
    if (first < 0) return null;
    for (let i = first; i <= tLen - pLen; i++) {
        if (lower[i] !== p[0]) continue;
        if (i !== first && !startsWord(text, i) && !lower.startsWith(p, i)) continue;
        const m = align(p, lower, text, i);
        if (!m) break;
        // The floor is each alignment's own: one that does not hold is never the best, so
        // a worse alignment that holds still matches.
        const held =
            startsWord(text, m.matches[0]) || m.matches[pLen - 1] - m.matches[0] === pLen - 1;
        if (!held) continue;
        if (!best || m.score > best.score) best = m;
    }
    if (!best) return null;

    best.score -= Math.max(0, (tLen - pLen) * 0.1);
    return best;
}

/** Below this length a token must match as typed; from it, one letter may be wrong. */
const FORGIVE_FROM = 5;

/**
 * One token against one text. A token of five letters or more that does not match may
 * still match with one of its letters left out (a swapped pair, a wrong letter, one too
 * many), at half its score.
 */
function matchToken(token: string, text: string): { score: number; matches: number[] } | null {
    const exact = fuzzyMatch(token, text);
    if (exact || token.length < FORGIVE_FROM) return exact;
    let best: { score: number; matches: number[] } | null = null;
    for (let i = 0; i < token.length; i++) {
        const m = fuzzyMatch(token.slice(0, i) + token.slice(i + 1), text);
        if (m && (!best || m.score > best.score)) best = m;
    }
    if (best) best.score = best.score / 2;
    return best;
}

/**
 * A whole query against one text: every whitespace token must match (AND); the score is
 * their sum and the positions their union, in order. Null when any token does not match.
 */
export function matchText(
    query: string,
    text: string,
): { score: number; matches: number[] } | null {
    const tokens = query.trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return { score: 0, matches: [] };
    let score = 0;
    const matches = new Set<number>();
    for (const token of tokens) {
        const m = matchToken(token, text);
        if (!m) return null;
        score += m.score;
        for (const i of m.matches) matches.add(i);
    }
    return { score, matches: [...matches].sort((a, b) => a - b) };
}

type Field = "label" | "type" | "text";
const FIELD_WEIGHT: Record<Field, number> = { label: 12, type: 10, text: 3 };

/**
 * Scores one query against one entry. Each token finds its best field on its own, so a
 * query may name the label and the text together ("ingress raleigh"); the entry matches
 * when every token does, and scores the sum of each token's best weighted score.
 *
 * A present match keeps its place however low it ranks: a score may be negative (the
 * excess-length term is unbounded), and only a token that matches nowhere drops the
 * entry.
 */
function scoreEntry<T extends SearchableItem>(
    tokens: string[],
    entry: IndexEntry<T>,
): { score: number; indices: Record<Field, number[]> } | null {
    let score = 0;
    const found: Record<Field, Set<number>> = {
        label: new Set(),
        type: new Set(),
        text: new Set(),
    };
    for (const token of tokens) {
        let best: { scaled: number; field: Field; matches: number[] } | null = null;
        for (const field of ["label", "type", "text"] as const) {
            const text = entry._lc[field];
            if (!text) continue;
            const m = matchToken(token, text);
            if (!m) continue;
            const scaled = m.score * FIELD_WEIGHT[field];
            if (!best || scaled > best.scaled) best = { scaled, field, matches: m.matches };
        }
        if (!best) return null;
        score += best.scaled;
        for (const i of best.matches) found[best.field].add(i);
    }
    const sorted = (set: Set<number>) => [...set].sort((a, b) => a - b);
    return {
        score,
        indices: { label: sorted(found.label), type: sorted(found.type), text: sorted(found.text) },
    };
}

// ── Index construction ───────────────────────────────────────

/** Build a search index from a list of items. */
export function buildIndex<T extends SearchableItem>(items: T[]): SearchIndex<T> {
    return items.map((item) => ({
        item,
        _lc: {
            label: foldCase(item.label),
            text: foldCase(item.text),
            type: foldCase(item.type ?? ""),
        },
    }));
}

// ── Search function ──────────────────────────────────────────

type CachedResults = SearchResult<SearchableItem>[];

/** Query result cache scoped by index instance. */
let _cacheByIndex: WeakMap<object, Map<string, CachedResults>> = new WeakMap();

function getCache<T extends SearchableItem>(
    index: SearchIndex<T>,
): Map<string, SearchResult<T>[]> {
    let cache = _cacheByIndex.get(index) as Map<string, SearchResult<T>[]> | undefined;

    if (!cache) {
        cache = new Map<string, SearchResult<T>[]>();
        _cacheByIndex.set(index, cache as unknown as Map<string, CachedResults>);
    }

    return cache;
}

/** Search the index for items matching `query`. */
export function searchIndex<T extends SearchableItem>(
    index: SearchIndex<T>,
    query: string,
    maxResults = 30,
): SearchResult<T>[] {
    const q = foldCase(query).trim();
    if (!q) {
        return [];
    }

    const cache = getCache(index);
    const cached = cache.get(q);
    if (cached) return cached.slice(0, maxResults);

    if (cache.size > 200) cache.clear();

    const tokens = q.split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return [];

    // Narrow from the prefix's results, except on the keystroke that brings a token to
    // the length where one wrong letter is forgiven: that token may now match rows the
    // shorter one did not.
    let candidates: IndexEntry<T>[] = index;
    if (q.length > 1 && !tokens.some((t) => t.length === FORGIVE_FROM)) {
        const prefix = q.slice(0, -1);
        const prefixResults = cache.get(prefix);
        if (prefixResults) {
            // Re-wrap previous results back into IndexEntry form
            candidates = prefixResults.map((r: SearchResult<T>) => ({
                item: r.item,
                _lc: {
                    label: foldCase(r.item.label),
                    text: foldCase(r.item.text),
                    type: foldCase(r.item.type ?? ""),
                },
            }));
        }
    }

    const scored: SearchResult<T>[] = [];
    for (const entry of candidates) {
        const m = scoreEntry(tokens, entry);
        if (m) {
            scored.push({
                item: entry.item,
                score: m.score,
                matchIndices: m.indices.label,
                textIndices: m.indices.text,
                typeIndices: m.indices.type,
            });
        }
    }

    scored.sort((a, b) => b.score - a.score);
    cache.set(q, scored);
    return scored.slice(0, maxResults);
}

/** Clear search caches. Pass an index to clear only that instance. */
export function clearSearchCache(index?: SearchIndex): void {
    if (index) {
        _cacheByIndex.delete(index);
        return;
    }

    _cacheByIndex = new WeakMap();
}
