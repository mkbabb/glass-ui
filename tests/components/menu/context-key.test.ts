// Shift+F10 is the keyboard's right press: it opens the context menu of the part that has
// focus, through the same `contextmenu` event.
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick } from "vue";
import { ContextMenu, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@glass/components/menu";

afterEach(() => {
    document.body.innerHTML = "";
});

function region(root: typeof ContextMenu | typeof DropdownMenu, props: Record<string, unknown> = {}) {
    const heard = vi.fn();
    const Host = defineComponent(() => () =>
        h("div", { onContextmenu: heard }, h(root as never, {}, () => [
            h(DropdownMenuTrigger, { asChild: true, ...props }, () => h("div", { tabindex: 0 }, [h("button", { id: "in" }, "Row")])),
            h(DropdownMenuContent, { "aria-label": "Actions" }, () => h(DropdownMenuItem, {}, () => "Copy")),
        ])));
    mount(Host, { attachTo: document.body });
    const press = (init: KeyboardEventInit) => {
        const event = new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init });
        document.querySelector("#in")!.dispatchEvent(event);
        return event;
    };
    return { heard, press };
}

describe("a context menu opens from the keyboard", () => {
    it("Shift+F10 sends one `contextmenu` from the focused element", async () => {
        const { heard, press } = region(ContextMenu);
        expect(press({ key: "F10", shiftKey: true }).defaultPrevented).toBe(true);
        await nextTick();
        await nextTick();
        expect(heard).toHaveBeenCalledTimes(1);
        expect((heard.mock.calls[0]![0] as Event).target).toBe(document.querySelector("#in"));
    });

    it("answers no other key, no held key, no disabled region and no click menu", () => {
        const { heard, press } = region(ContextMenu);
        press({ key: "F10" });
        press({ key: "F10", shiftKey: true, ctrlKey: true });
        press({ key: "F10", shiftKey: true, repeat: true });
        expect(heard).not.toHaveBeenCalled();
        document.body.innerHTML = "";
        const off = region(ContextMenu, { disabled: true });
        off.press({ key: "F10", shiftKey: true });
        expect(off.heard).not.toHaveBeenCalled();
        document.body.innerHTML = "";
        const click = region(DropdownMenu);
        click.press({ key: "F10", shiftKey: true });
        expect(click.heard).not.toHaveBeenCalled();
    });
});
