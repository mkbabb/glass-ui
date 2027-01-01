import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { nextTick, watch } from "vue";

// `useGlobalDark` is a module-level singleton, so every case imports a fresh copy
// of the module. The system scheme is a stubbed `prefers-color-scheme` query.
async function freshUseGlobalDark() {
    vi.resetModules();
    const mod = await import("@glass/composables/dark/useGlobalDark");
    return mod.useGlobalDark;
}

// A Map-backed store: Node's own localStorage is disabled in this environment.
function memoryStorage(): Storage {
    const items = new Map<string, string>();
    return {
        get length() {
            return items.size;
        },
        clear: () => items.clear(),
        getItem: (k) => items.get(k) ?? null,
        key: (i) => [...items.keys()][i] ?? null,
        removeItem: (k) => void items.delete(k),
        setItem: (k, v) => void items.set(k, String(v)),
    };
}

let systemDark = false;
const originalMatchMedia = window.matchMedia;
let localStorage: Storage;

beforeEach(() => {
    localStorage = memoryStorage();
    Object.defineProperty(window, "localStorage", { value: localStorage, configurable: true });
    document.documentElement.className = "";
    systemDark = false;
    window.matchMedia = ((query: string) => ({
        matches: query.includes("prefers-color-scheme: dark") ? systemDark : false,
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
    })) as typeof window.matchMedia;
});

afterEach(() => {
    window.matchMedia = originalMatchMedia;
});

describe("useGlobalDark({ storageKey })", () => {
    it("reads and writes the given key, not the default one", async () => {
        // A browser that holds `auto` under the default key, on a light system.
        localStorage.setItem("vueuse-color-scheme", "auto");
        const useGlobalDark = await freshUseGlobalDark();
        const { isDark } = useGlobalDark({ storageKey: "site-theme", initialValue: "dark" });
        await nextTick();
        expect(isDark.value).toBe(true);
        expect(localStorage.getItem("site-theme")).toBe("dark");
        expect(localStorage.getItem("vueuse-color-scheme")).toBe("auto");
    });

    it("throws on a conflicting second key and accepts a matching one", async () => {
        const useGlobalDark = await freshUseGlobalDark();
        useGlobalDark({ storageKey: "site-theme" });
        expect(() => useGlobalDark({ storageKey: "site-theme" })).not.toThrow();
        expect(() => useGlobalDark({ storageKey: "other-theme" })).toThrow(/storageKey/);
    });

    it("keeps the default key when none is given", async () => {
        localStorage.setItem("vueuse-color-scheme", "dark");
        const useGlobalDark = await freshUseGlobalDark();
        const { isDark } = useGlobalDark();
        expect(isDark.value).toBe(true);
    });
});

describe("useGlobalDark toggles with an initialValue", () => {
    it("stores the concrete mode when a toggle lands on the system scheme", async () => {
        systemDark = true;
        const useGlobalDark = await freshUseGlobalDark();
        const { isDark, toggleDark } = useGlobalDark({ initialValue: "dark" });
        expect(isDark.value).toBe(true);
        toggleDark();
        await nextTick();
        expect(localStorage.getItem("vueuse-color-scheme")).toBe("light");
        toggleDark();
        await nextTick();
        expect(isDark.value).toBe(true);
        expect(localStorage.getItem("vueuse-color-scheme")).toBe("dark");
    });

    it("resolves a stored auto to the system scheme", async () => {
        systemDark = true;
        localStorage.setItem("vueuse-color-scheme", "auto");
        const useGlobalDark = await freshUseGlobalDark();
        const { isDark } = useGlobalDark({ initialValue: "light" });
        expect(isDark.value).toBe(true);
    });

    it("stores auto without an initialValue when a toggle lands on the system scheme", async () => {
        systemDark = true;
        const useGlobalDark = await freshUseGlobalDark();
        const { isDark, toggleDark } = useGlobalDark();
        expect(isDark.value).toBe(true);
        toggleDark();
        toggleDark();
        await nextTick();
        expect(isDark.value).toBe(true);
        expect(localStorage.getItem("vueuse-color-scheme")).toBe("auto");
    });
});

// happy-dom has no view transitions, so a turn here takes the colour form on a page that
// holds glass's sheet, whose clock the root carries.
describe("useGlobalDark without view transitions", () => {
    beforeEach(() => document.documentElement.style.setProperty("--_theme-turn", "0.2s"));
    afterEach(() => document.documentElement.removeAttribute("style"));

    it("lands at once on a page without glass's sheet", async () => {
        document.documentElement.removeAttribute("style");
        document.documentElement.removeAttribute("data-glass-theme-turn");
        const { isDark, toggleDark } = (await freshUseGlobalDark())();
        await new Promise((r) => requestAnimationFrame(() => r(null)));
        toggleDark();
        expect(isDark.value).toBe(true);
        expect(document.documentElement.classList.contains("dark")).toBe(true);
        expect(document.documentElement.hasAttribute("data-glass-theme-turn")).toBe(false);
    });

    it("turns isDark with the class and the scheme, after both", async () => {
        const { isDark, toggleDark } = (await freshUseGlobalDark())();
        const root = document.documentElement;
        const seen: unknown[] = [];
        watch(isDark, (dark) => seen.push([dark, root.classList.contains("dark"), root.style.colorScheme]), {
            flush: "sync",
        });
        toggleDark();
        expect(seen).toEqual([[true, true, "dark"]]);
    });

    it("marks a turn for the colour transition, and not the first apply", async () => {
        document.documentElement.removeAttribute("data-glass-theme-turn");
        const useGlobalDark = await freshUseGlobalDark();
        const { isDark, toggleDark } = useGlobalDark();
        await nextTick();
        const root = document.documentElement;
        expect(root.hasAttribute("data-glass-theme-turn")).toBe(false);
        // A write before the first frame lands as part of the first apply.
        await new Promise((r) => requestAnimationFrame(() => r(null)));
        toggleDark();
        expect(root.getAttribute("data-glass-theme-turn")).toBe("color");
        await nextTick();
        expect(isDark.value).toBe(true);
        expect(root.classList.contains("dark")).toBe(true);
        expect(root.style.colorScheme).toBe("dark");
    });

    // A browser starts its crossfade from the page's change, which the class makes: the
    // `color-scheme` write is for Safari's custom properties, and the turn starts, lands and
    // ends without it.
    it("crosses with the color-scheme write out", async () => {
        const root = document.documentElement;
        const style = Object.getOwnPropertyDescriptor(root.style, "colorScheme");
        Object.defineProperty(root.style, "colorScheme", { configurable: true, get: () => "", set: () => {} });
        const matches = vi.spyOn(root, "matches").mockReturnValue(false);
        vi.stubGlobal("CSS", { ...globalThis.CSS, supports: (q: string) => q.startsWith("selector(") });
        const doc = document as unknown as Record<string, unknown>;
        const marks: unknown[] = [];
        let end = (): void => {};
        doc.getAnimations = () => [];
        doc.startViewTransition = (arg: { update: () => Promise<void> }) => {
            marks.push(root.getAttribute("data-glass-theme-turn"));
            const updated = arg.update();
            return { ready: updated, updateCallbackDone: updated, finished: new Promise<void>((r) => (end = r)), skipTransition: () => {} };
        };
        const { isDark, toggleDark } = (await freshUseGlobalDark())();
        await new Promise((r) => requestAnimationFrame(() => r(null)));
        toggleDark();
        await nextTick();
        expect(marks, "one crossfade, marked as it starts").toEqual(["view"]);
        expect([isDark.value, root.classList.contains("dark"), root.style.colorScheme]).toEqual([true, true, ""]);
        end();
        await new Promise((r) => setTimeout(r, 0));
        expect(root.hasAttribute("data-glass-theme-turn"), "the turn ends").toBe(false);
        delete doc.startViewTransition;
        delete doc.getAnimations;
        matches.mockRestore();
        vi.unstubAllGlobals();
        if (style) Object.defineProperty(root.style, "colorScheme", style);
        else delete (root.style as unknown as Record<string, unknown>).colorScheme;
    });

    // A busy phone gives the script no frame while its screen crosses, and the crossfade's
    // clock then reads 0 at a second press. Turned back from 0 it would end at once.
    it("turns a crossing back from what its clock says a frame later, where it still reads 0", async () => {
        const root = document.documentElement;
        const matches = vi.spyOn(root, "matches").mockReturnValue(false);
        vi.stubGlobal("CSS", { ...globalThis.CSS, supports: (q: string) => q.startsWith("selector(") });
        const doc = document as unknown as Record<string, unknown>;
        const effect = { target: root, pseudoElement: "::view-transition-old(root)", getTiming: () => ({}), getKeyframes: () => [] };
        const fade = { effect, currentTime: 0, finished: new Promise(() => {}), updatePlaybackRate: vi.fn() };
        doc.getAnimations = () => [fade];
        doc.startViewTransition = (arg: { update: () => Promise<void> }) => ({ ready: arg.update(), finished: new Promise(() => {}) });
        const frame = () => new Promise((r) => requestAnimationFrame(() => r(null)));
        const { toggleDark } = (await freshUseGlobalDark())();
        await frame();
        toggleDark();
        await new Promise((r) => setTimeout(r, 0));
        fade.updatePlaybackRate.mockClear();
        toggleDark();
        expect(fade.updatePlaybackRate).not.toHaveBeenCalled();
        fade.currentTime = 90;
        await frame();
        expect(fade.updatePlaybackRate.mock.calls).toEqual([[-1]]);
        toggleDark();
        expect(fade.updatePlaybackRate).toHaveBeenLastCalledWith(1);
        delete doc.startViewTransition;
        delete doc.getAnimations;
        matches.mockRestore();
        vi.unstubAllGlobals();
    });

    it("drains onFlipSettled once per flip, after the class lands", async () => {
        const useGlobalDark = await freshUseGlobalDark();
        const { toggleDark, onFlipSettled } = useGlobalDark();
        await nextTick();
        const seen: [boolean, boolean][] = [];
        onFlipSettled((dark) => seen.push([dark, document.documentElement.classList.contains("dark")]));
        toggleDark();
        await nextTick();
        await new Promise((r) => requestAnimationFrame(() => r(null)));
        await new Promise((r) => setTimeout(r, 20));
        expect(seen).toEqual([[true, true]]);
    });
});
