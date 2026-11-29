// Critic round 1: what the Command field shows at mount and after a blur, with the
// write-back defaults as each tree ships them.
import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick, ref } from "vue";
import { Command, CommandInput, CommandItem, CommandList } from "@glass/components/command";

describe("critic: Command field defaults", () => {
    it("mount seed and blur reset", async () => {
        const Host = defineComponent({
            components: { Command, CommandInput, CommandItem, CommandList },
            setup() {
                const term = ref("");
                return { term };
            },
            template: `
                <div>
                    <Command model-value="Wake">
                        <CommandInput v-model="term" />
                        <CommandList>
                            <CommandItem value="Wake" text-value="Wake">Wake</CommandItem>
                            <CommandItem value="Durham" text-value="Durham">Durham</CommandItem>
                        </CommandList>
                    </Command>
                    <button data-out>out</button>
                </div>`,
        });
        const w = mount(Host, { attachTo: document.body });
        await nextTick();
        await nextTick();
        const input = w.get("input").element as HTMLInputElement;
        const atMount = { field: input.value, term: (w.vm as unknown as { term: string }).term };
        input.focus();
        await w.get("input").setValue("Dur");
        await nextTick();
        vi.useFakeTimers({ toFake: ["setTimeout"] });
        (w.get("[data-out]").element as HTMLButtonElement).focus();
        input.dispatchEvent(new FocusEvent("blur"));
        await nextTick();
        vi.runAllTimers();
        await nextTick();
        vi.useRealTimers();
        const afterBlur = { field: input.value, term: (w.vm as unknown as { term: string }).term };
        (await import("node:fs")).writeFileSync(process.env.CRITIC_OUT!, JSON.stringify({ atMount, afterBlur }));
        w.unmount();
        expect(true).toBe(true);
    });
});
