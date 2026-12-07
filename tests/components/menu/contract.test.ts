import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import {
    ContextMenu,
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@glass/components/menu";

const mounted: Array<ReturnType<typeof mount>> = [];

afterEach(async () => {
    vi.useRealTimers();
    while (mounted.length) mounted.pop()?.unmount();
    // reka's FocusScope restores focus on unmount from a zero-delay timer. Let it land
    // here: a non-modal menu (the default since U/B7 D-2) dismisses on focus outside,
    // so a restore landing in the next test closes that test's menu.
    await new Promise((resolve) => setTimeout(resolve, 0));
});

function mountMenu(trigger: "click" | "context" = "click") {
    const Host = defineComponent({
        components: {
            ContextMenu,
            DropdownMenu,
            DropdownMenuCheckboxItem,
            DropdownMenuContent,
            DropdownMenuItem,
            DropdownMenuRadioGroup,
            DropdownMenuRadioItem,
            DropdownMenuSub,
            DropdownMenuSubContent,
            DropdownMenuSubTrigger,
            DropdownMenuTrigger,
        },
        setup() {
            return {
                checked: ref(false),
                open: ref(false),
                radio: ref("one"),
                executed: ref<string[]>([]),
            };
        },
        template: `
            <component
                :is="'${trigger}' === 'click' ? 'DropdownMenu' : 'ContextMenu'"
                v-bind="'${trigger}' === 'click' ? { open } : {}"
                @update:open="open = $event"
            >
                <DropdownMenuTrigger as-child>
                    <button type="button">Open commands</button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem @select="executed.push('first')">First command</DropdownMenuItem>
                    <DropdownMenuCheckboxItem v-model="checked">Grid</DropdownMenuCheckboxItem>
                    <DropdownMenuRadioGroup v-model="radio">
                        <DropdownMenuRadioItem value="one">One</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="two">Two</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                    <DropdownMenuItem disabled @select="executed.push('disabled')">Disabled</DropdownMenuItem>
                    <DropdownMenuSub>
                        <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
                        <DropdownMenuSubContent>
                            <DropdownMenuItem @select="executed.push('nested')">Nested command</DropdownMenuItem>
                        </DropdownMenuSubContent>
                    </DropdownMenuSub>
                </DropdownMenuContent>
            </component>
        `,
    });
    const wrapper = mount(Host, {
        attachTo: document.body,
        global: { stubs: { teleport: false } },
    });
    mounted.push(wrapper);
    return wrapper;
}

async function openClickMenu(wrapper: ReturnType<typeof mount>) {
    const trigger = wrapper.get("button");
    trigger.element.focus();
    await trigger.trigger("click");
    await nextTick();
    await nextTick();
    await vi.waitFor(() =>
        expect(
            document.body.querySelector('[role="menu"][data-state="open"]'),
        ).not.toBeNull(),
    );
    return trigger;
}

describe("DropdownMenu contract", () => {
    it("rejects menu parts without an owning root", () => {
        expect(() => mount(DropdownMenuItem)).toThrow(
            "Menu parts must be used within DropdownMenu or ContextMenu",
        );
    });

    it("keeps the click branch to one portaled menu and restores focus on execute", async () => {
        const wrapper = mountMenu();
        const trigger = await openClickMenu(wrapper);
        const menus = document.body.querySelectorAll(
            '[role="menu"][data-state="open"]',
        );

        expect(menus).toHaveLength(1);
        expect(
            document.body.querySelectorAll('[data-slot="menu-content"]'),
        ).toHaveLength(1);
        expect(wrapper.element.contains(menus[0]!)).toBe(false);

        (document.body.querySelector('[role="menuitem"]') as HTMLElement).click();
        await nextTick();
        expect((wrapper.vm as unknown as { executed: string[] }).executed).toEqual([
            "first",
        ]);
        expect((wrapper.vm as unknown as { open: boolean }).open).toBe(false);
        await vi.waitFor(() => expect(document.activeElement).toBe(trigger.element));
    });

    it("closes on the current page's row and sends it no select", async () => {
        const Host = defineComponent({
            components: { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger },
            setup() {
                return { open: ref(false), executed: ref<string[]>([]) };
            },
            template: `
                <DropdownMenu :open="open" @update:open="open = $event">
                    <DropdownMenuTrigger as-child>
                        <button type="button">Sections</button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem aria-current="page" @select="executed.push('here')">Introduction</DropdownMenuItem>
                        <DropdownMenuItem @select="executed.push('next')">Methods</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            `,
        });
        const wrapper = mount(Host, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        mounted.push(wrapper);
        await openClickMenu(wrapper);

        const [current] = document.body.querySelectorAll<HTMLElement>('[role="menuitem"]');
        expect(current!.getAttribute("aria-current")).toBe("page");
        current!.click();
        await nextTick();
        const vm = wrapper.vm as unknown as { executed: string[]; open: boolean };
        expect(vm.executed).toEqual([]);
        expect(vm.open).toBe(false);
    });

    it("reads the current page's row from a render function's ariaCurrent too", async () => {
        const executed: string[] = [];
        const Host = defineComponent(() => () =>
            h(DropdownMenu, {}, () => [
                h(DropdownMenuTrigger, { asChild: true }, () => h("button", { type: "button" }, "Sections")),
                h(DropdownMenuContent, {}, () => [
                    h(DropdownMenuItem, { ariaCurrent: "page", onSelect: () => executed.push("here") }, () => "Introduction"),
                ]),
            ]),
        );
        const wrapper = mount(Host, { attachTo: document.body, global: { stubs: { teleport: false } } });
        mounted.push(wrapper);
        await openClickMenu(wrapper);
        document.body.querySelector<HTMLElement>('[role="menuitem"]')!.click();
        await nextTick();
        expect(executed).toEqual([]);
    });

    it("keeps the context branch to one pointer-anchored portal", async () => {
        const wrapper = mountMenu("context");
        const trigger = wrapper.get("button");
        trigger.element.focus();
        await trigger.trigger("contextmenu", {
            button: 2,
            clientX: 40,
            clientY: 60,
        });
        await nextTick();
        await nextTick();
        await vi.waitFor(() =>
            expect(
                document.body.querySelector('[role="menu"][data-state="open"]'),
            ).not.toBeNull(),
        );

        expect(
            document.body.querySelectorAll('[role="menu"][data-state="open"]'),
        ).toHaveLength(1);
        expect(
            document.body.querySelectorAll('[data-slot="menu-content"]'),
        ).toHaveLength(1);

        document.body
            .querySelector<HTMLElement>('[data-slot="menu-content"]')!
            .dispatchEvent(
                new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
            );
        await nextTick();
        expect((wrapper.vm as unknown as { open: boolean }).open).toBe(false);
        await vi.waitFor(() => expect(document.activeElement).toBe(trigger.element));
    });

    it("honors default and controlled open state in the click branch", async () => {
        const DefaultHost = defineComponent({
            components: {
                DropdownMenu,
                DropdownMenuContent,
                DropdownMenuItem,
                DropdownMenuTrigger,
            },
            setup() {
                return {};
            },
            template: `
                <DropdownMenu default-open>
                    <DropdownMenuTrigger as-child>
                        <button type="button">Default menu</button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>Default command</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            `,
        });
        const defaultWrapper = mount(DefaultHost, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        mounted.push(defaultWrapper);
        await nextTick();
        await nextTick();

        expect(
            document.body.querySelectorAll('[role="menu"][data-state="open"]'),
        ).toHaveLength(1);

        defaultWrapper.unmount();
        mounted.pop();

        const ControlledHost = defineComponent({
            components: {
                DropdownMenu,
                DropdownMenuContent,
                DropdownMenuItem,
                DropdownMenuTrigger,
            },
            setup() {
                return { open: ref(true) };
            },
            template: `
                <DropdownMenu v-model:open="open">
                    <DropdownMenuTrigger as-child>
                        <button type="button">Controlled menu</button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>Controlled command</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            `,
        });
        const controlledWrapper = mount(ControlledHost, {
            attachTo: document.body,
            global: { stubs: { teleport: false } },
        });
        mounted.push(controlledWrapper);
        await nextTick();
        await nextTick();

        expect(
            document.body.querySelectorAll('[role="menu"][data-state="open"]'),
        ).toHaveLength(1);

        (controlledWrapper.vm as unknown as { open: boolean }).open = false;
        await nextTick();
        await nextTick();
        expect(
            document.body.querySelectorAll('[role="menu"][data-state="open"]'),
        ).toHaveLength(0);

        (controlledWrapper.vm as unknown as { open: boolean }).open = true;
        await nextTick();
        await nextTick();
        expect(
            document.body.querySelectorAll('[role="menu"][data-state="open"]'),
        ).toHaveLength(1);
    });

    it.each(["click", "context"] as const)(
        "renders the default %s trigger as a non-submitting button",
        (trigger) => {
            const Host = defineComponent({
                components: { ContextMenu, DropdownMenu, DropdownMenuTrigger },
                setup: () => ({
                    root: trigger === "click" ? "DropdownMenu" : "ContextMenu",
                }),
                template: `
                    <form>
                        <component :is="root">
                            <DropdownMenuTrigger>Open</DropdownMenuTrigger>
                        </component>
                    </form>
                `,
            });
            const wrapper = mount(Host);
            mounted.push(wrapper);
            expect(wrapper.get("button").attributes("type")).toBe("button");
        },
    );

    it("keeps context long-press on the native touch path", async () => {
        vi.useFakeTimers();
        const wrapper = mountMenu("context");
        const trigger = wrapper.get("button");

        await trigger.trigger("pointerdown", {
            pointerType: "touch",
            clientX: 24,
            clientY: 36,
        });
        await nextTick();
        await vi.advanceTimersByTimeAsync(700);
        await nextTick();

        expect((wrapper.vm as unknown as { open: boolean }).open).toBe(true);
        expect(
            document.body.querySelectorAll('[role="menu"][data-state="open"]'),
        ).toHaveLength(1);
    });

    it("preserves keyboard roving focus and typeahead", async () => {
        const wrapper = mountMenu();
        const trigger = wrapper.get("button");
        trigger.element.focus();
        await trigger.trigger("keydown", { key: "ArrowDown" });
        await nextTick();
        await nextTick();
        await vi.waitFor(() =>
            expect(
                document.body.querySelector('[role="menu"][data-state="open"]'),
            ).not.toBeNull(),
        );

        const menu = document.body.querySelector<HTMLElement>(
            '[role="menu"][data-state="open"]',
        )!;
        menu.focus();
        menu.dispatchEvent(
            new KeyboardEvent("keydown", { key: "Home", bubbles: true }),
        );
        await nextTick();
        expect(document.activeElement?.textContent).toContain("First command");

        document.activeElement?.dispatchEvent(
            new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
        );
        await nextTick();
        expect(document.activeElement?.textContent).toContain("Grid");

        document.activeElement?.dispatchEvent(
            new KeyboardEvent("keydown", { key: "m", bubbles: true }),
        );
        await nextTick();
        expect(document.activeElement?.textContent).toContain("More");
    });

    it("preserves checkbox/radio roles and rejects disabled execution", async () => {
        const wrapper = mountMenu();
        await openClickMenu(wrapper);

        const checkbox = document.body.querySelector<HTMLElement>(
            '[role="menuitemcheckbox"]',
        )!;
        checkbox.click();
        await nextTick();
        expect((wrapper.vm as unknown as { checked: boolean }).checked).toBe(true);

        const radioWrapper = mountMenu();
        await openClickMenu(radioWrapper);
        const radios = Array.from(
            document.body.querySelectorAll<HTMLElement>('[role="menuitemradio"]'),
        ).filter(
            (radio) =>
                (radio.closest('[role="menu"]') as HTMLElement | null)?.dataset
                    .state === "open",
        );
        radios[1]!.click();
        await nextTick();
        expect((radioWrapper.vm as unknown as { radio: string }).radio).toBe("two");

        const disabledWrapper = mountMenu();
        await openClickMenu(disabledWrapper);
        const disabled = Array.from(
            document.body.querySelectorAll<HTMLElement>('[role="menuitem"]'),
        ).find((item) => item.textContent?.includes("Disabled"))!;
        disabled.click();
        expect(
            (disabledWrapper.vm as unknown as { executed: string[] }).executed,
        ).toEqual([]);
    });

    it("layers one submenu portal and keeps submenu/root keyboard ownership", async () => {
        const wrapper = mountMenu();
        const trigger = await openClickMenu(wrapper);
        const subTrigger = document.body.querySelector<HTMLElement>(
            '[data-slot="menu-sub-trigger"]',
        )!;
        subTrigger.focus();
        subTrigger.dispatchEvent(
            new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
        );
        await nextTick();
        await nextTick();

        expect(
            document.body.querySelectorAll('[role="menu"][data-state="open"]'),
        ).toHaveLength(2);
        expect(
            document.body.querySelectorAll('[data-slot="menu-sub-content"]'),
        ).toHaveLength(1);

        document.body
            .querySelector<HTMLElement>('[data-slot="menu-sub-content"]')!
            .dispatchEvent(
                new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }),
            );
        await nextTick();
        expect(
            document.body.querySelectorAll('[role="menu"][data-state="open"]'),
        ).toHaveLength(1);

        document.activeElement?.dispatchEvent(
            new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
        );
        await nextTick();
        expect((wrapper.vm as unknown as { open: boolean }).open).toBe(false);
        await vi.waitFor(() => expect(document.activeElement).toBe(trigger.element));
    });

    it("does not publish a consumer-wrappable portal", async () => {
        const surface = await import("@glass/components/menu");
        expect(surface).not.toHaveProperty("DropdownMenuPortal");
    });
});
