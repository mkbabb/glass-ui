import {
    Comment,
    Fragment,
    h,
    isVNode,
    Text,
    type FunctionalComponent,
    type VNodeArrayChildren,
    type VNodeChild,
} from "vue";

/* A fragment's children are whatever its author passed until Vue mounts them: a string, a
 * number, null, a boolean and an array are all children here, as they are to Vue. */

/** What a list or a fragment holds, or undefined for any other child. */
function inside(node: VNodeChild): VNodeArrayChildren | undefined {
    if (Array.isArray(node)) return node;
    if (!isVNode(node) || node.type !== Fragment) return undefined;
    return Array.isArray(node.children) ? node.children : [node.children as string | null];
}

/** The text of a child that is text alone, at any depth of fragment ("" for an empty one),
 *  or undefined for one that holds an element or a component. */
function words(node: VNodeChild): string | undefined {
    const list = inside(node);
    if (list) {
        const all = list.map((child) => words(child as VNodeChild));
        return all.includes(undefined) ? undefined : all.join("");
    }
    if (isVNode(node)) {
        if (node.type === Comment) return "";
        return node.type === Text ? String(node.children) : undefined;
    }
    return node == null || typeof node === "boolean" ? "" : String(node);
}

/** The same children, each run of text in one span. An element or a component is left as
 *  it is, and a fragment that holds one is looked into. */
function hold(list: VNodeArrayChildren): VNodeArrayChildren {
    const out: VNodeArrayChildren = [];
    let run: VNodeArrayChildren = [];
    let said = "";
    const close = () => {
        if (said.trim()) out.push(h("span", run));
        else out.push(...run);
        run = [];
        said = "";
    };
    for (const item of list) {
        const node = item as VNodeChild;
        const text = words(node);
        if (text !== undefined) {
            run.push(node);
            said += text;
            continue;
        }
        close();
        const kids = inside(node);
        const key = isVNode(node) ? (node.key ?? undefined) : undefined;
        out.push(kids ? h(Fragment, { key }, hold(kids)) : node);
    }
    close();
    return out;
}

/** The label of a `shape="line"` item. An ellipsis is drawn only on an element, so text
 *  written straight into the item's slot takes one here. The item hands its slot over from
 *  its own render, so a label that changes is drawn again. */
export const LineLabel: FunctionalComponent = (_, { slots }) => hold(slots.default?.() ?? []);
