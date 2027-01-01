import { Comment, Fragment, getCurrentInstance, type VNode } from "vue";

/** In development a comment beside a template's one root makes a fragment of the two. */
const DEV_ROOT_FRAGMENT = 2048;

function rootOf(tree: VNode): VNode {
    if (tree.type !== Fragment || !(tree.patchFlag & DEV_ROOT_FRAGMENT)) return tree;
    const nodes = tree.children as VNode[];
    return nodes.find((node) => node.type !== Comment) ?? tree;
}

/** The scopes of a slot's `:slotted` rules, which Vue's types leave out. */
type Slotted = { slotScopeIds?: string[] | null };

/**
 * The scope attributes Vue puts on this component's root for the `<style scoped>` of the
 * templates that use it. A part whose `class` lands on a box inside its root binds them on
 * that box, so a site's scoped rule for the class still finds it. Call it in setup.
 */
export function useScopeAttrs(): Record<string, ""> {
    const scopes: Record<string, ""> = {};
    let instance = getCurrentInstance();
    // On a server a compiled wrapper keeps no tree to walk, and Vue hands the scopes the
    // wrapper stands in down to its root as attributes.
    for (const name of Object.keys(instance?.attrs ?? {}))
        if (name.startsWith("data-v-")) scopes[name] = "";
    while (instance) {
        const { vnode, parent }: typeof instance = instance;
        if (vnode.scopeId) scopes[vnode.scopeId] = "";
        for (const id of (vnode as Slotted).slotScopeIds ?? []) scopes[id] = "";
        // A wrapper whose one root is this part hands on the scope it stands in.
        if (!parent?.subTree || rootOf(parent.subTree) !== vnode) break;
        instance = parent;
    }
    return scopes;
}
