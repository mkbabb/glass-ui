import { type Component, type Ref } from "vue";
/** How the menu is anchored: a button (`DropdownMenu`) or a region (`ContextMenu`). */
export type MenuTrigger = "click" | "context";
export type MenuPart = "Trigger" | "Portal" | "Content" | "Item" | "CheckboxItem" | "RadioItem" | "RadioGroup" | "Group" | "Separator" | "Label" | "Sub" | "SubTrigger" | "SubContent" | "ItemIndicator";
/** The live root state a part needs: open, modal, and the root's own close channel. */
export interface MenuRootState {
    readonly open: Readonly<Ref<boolean>>;
    readonly modal: Readonly<Ref<boolean>>;
    onOpenChange: (open: boolean) => void;
}
/** One reka menu family: its anchoring, its primitives, and its root-context reader. */
export interface MenuFamily {
    readonly trigger: MenuTrigger;
    readonly parts: Readonly<Record<MenuPart, Component>>;
    /** Read the reka root context. Call it in a part's setup, inside the root. */
    readonly injectRoot: () => MenuRootState | null;
}
export declare function provideMenuFamily(family: MenuFamily): void;
export declare function useMenuFamily(): MenuFamily;
export declare function useMenuPart(part: MenuPart): Component;
