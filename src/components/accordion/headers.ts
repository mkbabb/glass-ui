import { onScopeDispose } from "vue";
import type { injectAccordionRootContext } from "reka-ui";
import { shown } from "../_shared/focus";

type Root = NonNullable<ReturnType<typeof injectAccordionRootContext>>;
const accordions = new WeakMap<Root, Set<() => boolean>>();

/**
 * What the arrow keys, Home and End move among. reka asks the Accordion's element for every
 * item of any collection in it, a RadioGroup's and a nested Accordion's included, and gives
 * focus to the next one. Where closed content stays in the page that is often a control
 * nobody can reach, and the key does nothing. So reka is answered with this Accordion's own
 * headers as soon as one item keeps its content, and otherwise with what it asks for, less
 * what can't be reached.
 */
export function useAccordionHeaders(root: Root, keepsContent: () => boolean): void {
    let items = accordions.get(root);
    if (!items) {
        const all = (items = new Set());
        accordions.set(root, all);
        const { parentElement } = root;
        const querySelectorAll = (asked: string): Element[] => {
            const el = parentElement.value;
            if (!el) return [];
            const own = [...all].some((keeps) => keeps());
            const found = [...el.querySelectorAll(own ? '[data-slot="accordion-trigger"]' : asked)];
            return found.filter((at) => shown(at) && (!own || at.closest('[data-slot="accordion"]') === el));
        };
        root.parentElement = {
            get value() {
                return parentElement.value && { querySelectorAll };
            },
        } as unknown as typeof parentElement;
    }
    items.add(keepsContent);
    onScopeDispose(() => items.delete(keepsContent));
}
