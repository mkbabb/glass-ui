import {
    computed,
    inject,
    provide,
    shallowRef,
    watch,
    type ComputedRef,
    type InjectionKey,
    type ShallowRef,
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
 * and the content hides the page itself, at every level, as aria-hidden hides one: in each
 * shadow root on the way up, everything beside the path to the content; then everything in
 * `body` beside the path's outermost host. A live region and a script stay at every level,
 * with their ancestors. The modal's own reads (the scrim, `aria-modal`, the page's keyboard, the
 * outside press) take the declared modality from `useDialogRoot`.
 */

interface DialogModal {
    modal: ComputedRef<boolean>;
    /** The box the content is drawn in where that isn't the site's target. */
    host: ShallowRef<Node | undefined>;
}
const DIALOG_MODAL: InjectionKey<DialogModal> = Symbol("glass-dialog-modal");

/**
 * The shadow root `node` sits in, or null in the document. Read by the node's own fields,
 * not the DOM's global constructors, so a server render, which has none, reads null.
 */
function shadowRootOf(node: unknown): ShadowRoot | null {
    const root = (node as Node | null | undefined)?.getRootNode?.();
    // 11 is a document fragment's node type; of those, only a shadow root has a host.
    return root?.nodeType === 11 && "host" in root ? (root as ShadowRoot) : null;
}

/**
 * The element reka's portal puts its content in: the ConfigProvider's `teleportTo` where it
 * is an element, else null, for `body` (a selector names an element of the document). It is
 * known from the content's setup, before the content renders, so a surface reads the tree it
 * will be drawn in from its first open.
 */
export function useTeleportTarget(): () => Node | null {
    const config = injectConfigProviderContext(null);
    return () => {
        const to = config?.teleportTo?.value;
        return typeof to === "object" && to !== null ? to : null;
    };
}

/** Whether the content is drawn inside a shadow root: in `host`, or in the site's target. */
function useInShadow(host: () => Node | undefined): ComputedRef<boolean> {
    const target = useTeleportTarget();
    return computed(() => shadowRootOf(host() ?? target()) !== null);
}

/** Called by the dialog root with the modality it was declared with, for its content to
 *  read. Returns the modality for reka: not modal where the content is in a shadow root. */
export function provideDialogModal(modal: ComputedRef<boolean>): ComputedRef<boolean> {
    const host = shallowRef<Node>();
    provide(DIALOG_MODAL, { modal, host });
    const inShadow = useInShadow(() => host.value);
    return computed(() => modal.value && !inShadow.value);
}

/** reka's dialog root, its `modal` the declared one where a glass root declared it. */
export function useDialogRoot(): NonNullable<ReturnType<typeof injectDialogRootContext>> {
    const root = injectDialogRootContext();
    const declared = inject(DIALOG_MODAL, null)?.modal;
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

/**
 * aria-hidden's hide within one tree (`scope`, a shadow root or `body`): `target`, each live
 * region and each script in it stay whole, their ancestors stay and are descended into, and
 * every other element is hidden.
 */
function hideBeside(scope: ParentNode, target: Element, hidden: Element[]): void {
    const whole = new Set<Element>([target, ...Array.from(scope.querySelectorAll("[aria-live], script"))]);
    const kept = new Set<Node>();
    for (const el of whole)
        for (let n: Node | null = el; n && n !== scope && !kept.has(n); n = n.parentNode) kept.add(n);
    const descend = (parent: ParentNode) => {
        for (const el of Array.from(parent.children)) {
            if (!kept.has(el)) {
                hold(el);
                hidden.push(el);
            } else if (!whole.has(el)) descend(el);
        }
    };
    descend(scope);
}

/**
 * Hides from assistive tech everything outside `content`, at each level from the shadow root
 * the content sits in up to `body`, beside the path to it. Returns the undo.
 */
function hideOutside(content: Element): () => void {
    const hidden: Element[] = [];
    for (let target: Element = content; ; ) {
        const root = shadowRootOf(target);
        hideBeside(root ?? target.ownerDocument.body, target, hidden);
        if (!root) break;
        target = root.host;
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
    /** The box the content is drawn in where that isn't the site's target. */
    host: () => HTMLElement | undefined;
}): {
    focusOutside: (event: Event) => void;
    pointerDownOutside: (event: Event) => void;
} {
    const root = inject(DIALOG_MODAL, null);
    // The root reads it before it renders the content, so reka's content is of the right kind.
    watch(o.host, (to) => root && (root.host.value = to), { immediate: true, flush: "sync" });
    const inShadow = useInShadow(o.host);
    const active = () => o.modal() && inShadow.value;
    watch(
        () => (active() ? o.content() : null),
        (el, _, onCleanup) => {
            if (el?.isConnected && shadowRootOf(el)) onCleanup(hideOutside(el));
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
