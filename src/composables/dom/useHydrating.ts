import {
    getCurrentInstance,
    onMounted,
    shallowRef,
    type ComponentInternalInstance,
    type Ref,
} from "vue";

const LIVE: Readonly<Ref<boolean>> = shallowRef(false);

/**
 * Vue sets a vnode's `el` before setup when it hydrates, and so does a vnode kept from an
 * earlier mount, which Vue clones with its old `el`. Only a server's markup gives every
 * component above one too while none of them has mounted, up to the root, to the lazy part
 * whose chunk came in, or to the component whose awaited setup did.
 */
function overServerMarkup(instance: ComponentInternalInstance): boolean {
    let at = instance;
    while (at.vnode.el && !at.isMounted) {
        if (!at.parent) return true;
        // What `defineAsyncComponent` returns; it makes a new vnode at each render.
        if ("__asyncLoader" in (at.parent.type as object)) return true;
        at = at.parent;
        // A component whose own setup was awaited hydrates after its parent has mounted. It
        // keeps its `asyncDep` for good, so once it has mounted itself its later children are
        // made on the page.
        if (at.vnode.el && !at.isMounted && (at as { asyncDep?: unknown }).asyncDep) return true;
    }
    return false;
}

/**
 * True while the calling component takes over a server's markup, false once it is mounted;
 * always false for a component made on the page.
 *
 * A server cannot know the visitor's theme, pointer or motion setting, so the first
 * client render has to repeat what the server drew. Vue does not correct an attribute,
 * class or style that differs then: it stays wrong until its value next changes. Read the
 * setting through this and the true value lands as the component mounts.
 *
 * A lazy part that is handed such a value as a prop loses its server markup when the value
 * turns before its chunk comes: Vue draws it anew. Read the value inside the part, or hand
 * it over once the chunk is in.
 *
 * Call it in setup.
 */
export function useHydrating(): Readonly<Ref<boolean>> {
    const instance = getCurrentInstance();
    if (!instance || !overServerMarkup(instance)) return LIVE;
    const hydrating = shallowRef(true);
    onMounted(() => (hydrating.value = false));
    return hydrating;
}
