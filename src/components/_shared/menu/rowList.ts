import { inject, provide } from "vue";

const rowListKey = Symbol("glass-row-list");

/**
 * A menu and a Command go from row to row by what is in the page, and Enter takes the row they
 * stand on. A Collapsible or an Accordion among their rows leaves the page while closed,
 * whatever it is asked.
 */
export function provideRowList(): void {
    provide(rowListKey, true);
}

export function useInRowList(): boolean {
    return inject(rowListKey, false);
}
