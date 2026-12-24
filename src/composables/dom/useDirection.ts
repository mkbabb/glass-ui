import {
    getCurrentInstance,
    onMounted,
    onScopeDispose,
    readonly,
    shallowRef,
    type Ref,
} from "vue";
import type { Direction } from "../../components/_shared/primitive";

/** Whether `el` lays out from the right now, by a `dir` attribute or a CSS `direction`. */
export function isRtl(el: Element | null | undefined): boolean {
    return el ? getComputedStyle(el).direction === "rtl" : false;
}

// One observer of `dir` per tree (a document or a shadow root), shared by every part in it.
const trees = new WeakMap<Node, { observer: MutationObserver; readers: Set<() => void> }>();

function watchTree(root: Node, read: () => void): () => void {
    let tree = trees.get(root);
    if (!tree) {
        const readers = new Set<() => void>();
        const observer = new MutationObserver(() => {
            for (const reader of [...readers]) reader();
        });
        tree = { observer, readers };
        trees.set(root, tree);
        observer.observe(root, { attributes: true, attributeFilter: ["dir"], subtree: true });
    }
    tree.readers.add(read);
    return () => {
        tree.readers.delete(read);
        if (tree.readers.size > 0) return;
        tree.observer.disconnect();
        trees.delete(root);
    };
}

/**
 * The direction of the place this component is mounted in: its parent element's, since a
 * part that writes its own `dir` would otherwise read its own answer back. `ltr` until it
 * mounts, then the page's, and again whenever a `dir` attribute changes in its tree or in a
 * tree that hosts it. `target` reads that element instead, for a part whose own box writes
 * no `dir`, so a `dir` a site puts on the part itself is heard too.
 */
export function useDirection(
    target?: () => Element | null | undefined,
): Readonly<Ref<Direction>> {
    const direction = shallowRef<Direction>("ltr");
    const instance = getCurrentInstance();
    const stops: (() => void)[] = [];

    onMounted(() => {
        const node = (target ? target() : instance?.subTree.el) as Node | null | undefined;
        if (!node) return;
        const read = (): void => {
            const parent = target ? node : node.parentNode;
            const place = parent instanceof ShadowRoot ? parent.host : parent;
            if (place instanceof Element) direction.value = isRtl(place) ? "rtl" : "ltr";
        };
        read();
        for (let root = node.getRootNode(); ; root = (root as ShadowRoot).host.getRootNode()) {
            stops.push(watchTree(root, read));
            if (!(root instanceof ShadowRoot)) break;
        }
    });
    onScopeDispose(() => {
        for (const stop of stops) stop();
    });

    return readonly(direction);
}
