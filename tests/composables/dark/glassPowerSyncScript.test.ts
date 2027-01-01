import { afterEach, describe, expect, it, vi } from "vitest";
import {
    confirmGlassPower,
    GLASS_POWER_ATTRIBUTE,
    glassPowerSyncScript,
} from "@glass/composables/dark/glassPowerSyncScript";

const root = document.documentElement;
const mark = () => root.getAttribute(GLASS_POWER_ATTRIBUTE);
const run = () => new Function(glassPowerSyncScript())();
const adapter = (answer: () => Promise<unknown>) =>
    vi.stubGlobal("navigator", { ...navigator, gpu: { requestAdapter: answer } });

afterEach(() => {
    root.removeAttribute(GLASS_POWER_ATTRIBUTE);
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("the low-power glass mark", () => {
    it("marks a browser with no WebGL", () => {
        vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
        run();
        expect(mark()).toBe("low");
    });

    it("leaves a browser with WebGL alone, and releases the probe's context", () => {
        const loseContext = vi.fn();
        const gl = { getExtension: () => ({ loseContext }) };
        vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(gl as never);
        run();
        expect(mark()).toBeNull();
        expect(loseContext).toHaveBeenCalledOnce();
    });

    it("keeps the blur where the probe throws", () => {
        vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(() => {
            throw new Error("refused");
        });
        expect(run).not.toThrow();
        expect(mark()).toBeNull();
    });

    it("lifts the mark after mount where a WebGPU adapter answers, and only there", async () => {
        root.setAttribute(GLASS_POWER_ATTRIBUTE, "low");
        adapter(async () => null);
        expect(await confirmGlassPower()).toBe(true);
        expect(mark()).toBe("low");
        adapter(() => Promise.reject(new Error("no adapter")));
        expect(await confirmGlassPower()).toBe(true);
        adapter(async () => ({}));
        expect(await confirmGlassPower()).toBe(false);
        expect(mark()).toBeNull();
    });

    it("never adds the mark itself", async () => {
        adapter(async () => null);
        expect(await confirmGlassPower()).toBe(false);
        expect(mark()).toBeNull();
    });
});
