import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import { FourierField } from "@glass/components/fourier-field";

// The test window has no WebGPU (and no WebGL2 context), which is the case the row names.
describe("FourierField without WebGPU", () => {
    it("marks its host and sends `unpainted` once, with the renderer's status", async () => {
        expect("gpu" in navigator && (navigator as { gpu?: unknown }).gpu).toBeFalsy();
        const unpainted = vi.fn();
        const wrapper = mount(FourierField, {
            attachTo: document.body,
            props: { interactive: false, onUnpainted: unpainted },
        });
        await vi.waitFor(() => expect(unpainted).toHaveBeenCalledTimes(1), { timeout: 3000 });
        await nextTick();
        const host = wrapper.get(".fourier-field").element;
        expect(host.hasAttribute("data-unpainted")).toBe(true);
        const [status] = unpainted.mock.calls[0]!;
        expect(status).toMatchObject({ phase: "error", engine: "webgpu", adapter: "WebGPU unavailable" });
        expect(String(status.error)).toMatch(/WebGPU/);
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(unpainted).toHaveBeenCalledTimes(1);
        wrapper.unmount();
    });
});
