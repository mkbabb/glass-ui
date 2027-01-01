// What in a dock is a place: the fold (dockStill.ts), the ink (controls/seat.css) and the lens
// (useDockLens.ts) each ask here.
//
// A place is a seat in a row of which one is chosen. `aria-current` says it: the places are the
// seats beside it of its own kind (links with links, buttons with buttons) that open no menu, and
// a switch is none unless the chosen seat is one too. Without it, a row of two or more that can
// all be pressed, one of them on, is a set of places. Any other seat that is on is a tool. A row
// ends at a separator.
import { onBeforeUnmount, onMounted, type Ref } from "vue";
import { DOCK_SEAT_ATTR } from "../constants";

export const SEATS = `[${DOCK_SEAT_ATTR}], a[href], button`;
export const CURRENT = '[aria-current]:not([aria-current="false"])';
const ON = '[aria-pressed="true"]';

/** The places of the row in which `chosen` is the chosen one; none where it is no place. */
export function placesBeside(chosen: Element): HTMLElement[] {
    const row: HTMLElement[] = [];
    for (const el of chosen.parentElement?.children ?? []) {
        if (el.matches(".dock-separator")) {
            if (row.includes(chosen as HTMLElement)) break;
            row.length = 0;
        } else if (el instanceof HTMLElement && el.matches(SEATS) && !el.hasAttribute("data-dock-leaving")) row.push(el);
    }
    if (chosen.matches(CURRENT)) {
        const [link, pressed] = [chosen.matches("a"), chosen.matches("[aria-pressed]")];
        return row.filter((el) => el === chosen || (el.matches("a") === link && !el.matches("[aria-haspopup], [aria-expanded]") && (pressed || !el.matches("[aria-pressed]"))));
    }
    const set = row.length > 1 && row.every((el) => el.matches("[aria-pressed]")) && row.filter((el) => el.matches(ON)).length === 1;
    return set && chosen.matches(ON) ? row : [];
}

/** The chosen place among these. */
export const chosenOf = (all: readonly HTMLElement[]): HTMLElement | undefined =>
    all.find((el) => el.matches(CURRENT)) ?? all.find((el) => el.matches(ON) && placesBeside(el).length > 0);

/** Mark the dock's places, for the quieter ink of the ones not chosen. */
export function useDockPlaces(root: Ref<HTMLElement | null>): void {
    function mark(): void {
        const el = root.value;
        if (!el) return;
        const places = new Set([...el.querySelectorAll(`${CURRENT}, ${ON}`)].filter((seat) => seat.matches(SEATS)).flatMap(placesBeside));
        for (const was of el.querySelectorAll<HTMLElement>("[data-dock-place]")) if (!places.has(was)) was.removeAttribute("data-dock-place");
        for (const now of places) if (!now.hasAttribute("data-dock-place")) now.setAttribute("data-dock-place", "");
    }
    let changes: MutationObserver | null = null;
    onMounted(() => {
        mark();
        changes = new MutationObserver(mark);
        if (root.value) changes.observe(root.value, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-current", "aria-pressed"] });
    });
    onBeforeUnmount(() => changes?.disconnect());
}
