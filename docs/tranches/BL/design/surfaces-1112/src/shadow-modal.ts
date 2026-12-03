import {
    computed,
    inject,
    provide,
    watch,
    type ComputedRef,
    type InjectionKey,
} from "vue";
import { injectConfigProviderContext, injectDialogRootContext } from "reka-ui";

/**
 * A modal inside shadow roots.
 *
 * reka's modal content hides the page with aria-hidden's `hideOthers(content)`, which looks
 * for the content under `document.body` and reaches through one shadow root only. Two shadow
 * roots deep it logs, finds nothing to keep, and hides every child of `body`, the open
 * content's own host among them, so a screen reader hears nothing. Its trap listens on the
 * document, where a focus inside a shadow root reads as the host, so there it traps nothing.
 *
 * So where the content will land in a shadow root, the root hands reka a non-modal dialog
 * and the content hides the page itself, at every level: in each shadow root on the way up,
 * everything beside the path to the content; then everything in `body` beside the path's
 * outermost host. The modal's own reads (the scrim, `aria-modal`, the shortcut barrier, the
 * outside press) take the declared modality from `useDialogRoot`.
 */

const DIALOG_MODAL: InjectionKey<ComputedRef<boolean>> = Symbol("glass-dialog-modal");

/**
 * Whether reka's portal puts its content inside a shadow root: its target is the
 * ConfigProvider's `teleportTo`, else `body`.
 */
export function useInShadow(): ComputedRef<boolean> {
    const config = injectConfigProviderContext(null);
    return computed(() => {
        const to = config?.teleportTo?.value;
        return to instanceof Element && to.getRootNode() instanceof ShadowRoot;
    });
}

/** Called by the dialog root: the modality it was declared with, for its content to read. */
export function provideDialogModal(modal: ComputedRef<boolean>): void {
    provide(DIALOG_MODAL, modal);
}

/** reka's dialog root, its `modal` the declared one where a glass root declared it. */
export function useDialogRoot(): NonNullable<ReturnType<typeof injectDialogRootContext>> {
    const root = injectDialogRootContext();
    const declared = inject(DIALOG_MODAL, null);
    return declared ? { ...root, modal: declared as unknown as typeof root.modal } : root;
}

// How many open modals hide each element, and the elements that were hidden before the first.
const holds = new WeakMap<Element, number>();
const already = new WeakSet<Element>();

function hold(el: Element): void {
    const n = holds.get(el) ?? 0;
    if (n === 0) {
        const value = el.getAttribute("aria-hidden");
        if (value !== null && value !== "false") already.add(el);
        else el.setAttribute("aria-hidden", "true");
    }
    holds.set(el, n + 1);
}

function release(el: Element): void {
    const n = (holds.get(el) ?? 1) - 1;
    if (n > 0) return void holds.set(el, n);
    holds.delete(el);
    if (!already.delete(el)) el.removeAttribute("aria-hidden");
}

// A live region and a script stay, as aria-hidden keeps them.
const kept = (el: Element) =>
    el.matches("[aria-live], script") || el.querySelector("[aria-live]") !== null;

/**
 * Hides from assistive tech everything outside `content`: at each level, from the shadow root
 * the content sits in up to `body`, every element beside the path to it. Returns the undo.
 */
export function hideOutside(content: Element): () => void {
    const hidden: Element[] = [];
    let node: Element = content;
    for (;;) {
        const root = node.getRootNode();
        const top: Node = root instanceof ShadowRoot ? root : node.ownerDocument.body;
        for (let at: Element = node; at !== top && at.parentNode; ) {
            const parent: ParentNode = at.parentNode;
            for (const el of Array.from(parent.children))
                if (el !== at && !kept(el)) {
                    hold(el);
                    hidden.push(el);
                }
            if (parent === top || !(parent instanceof Element)) break;
            at = parent;
        }
        if (!(root instanceof ShadowRoot)) break;
        node = root.host;
    }
    return () => hidden.splice(0).forEach(release);
}

/**
 * The content's half: while a modal's content is mounted inside a shadow root, the page is
 * hidden at every level, a focus outside closes nothing, and a right press outside closes
 * nothing, as reka's modal content holds.
 */
export function useShadowModal(o: {
    modal: () => boolean;
    content: () => Element | null;
}): {
    focusOutside: (event: Event) => void;
    pointerDownOutside: (event: Event) => void;
} {
    const inShadow = useInShadow();
    const active = () => o.modal() && inShadow.value;
    watch(
        () => (active() ? o.content() : null),
        (el, _, onCleanup) => {
            if (el?.isConnected && el.getRootNode() instanceof ShadowRoot) onCleanup(hideOutside(el));
        },
        { flush: "post" },
    );
    return {
        focusOutside: (event) => {
            if (active()) event.preventDefault();
        },
        pointerDownOutside: (event) => {
            const press = (event as CustomEvent<{ originalEvent: PointerEvent }>).detail?.originalEvent;
            if (active() && press && (press.button === 2 || (press.button === 0 && press.ctrlKey)))
                event.preventDefault();
        },
    };
}
