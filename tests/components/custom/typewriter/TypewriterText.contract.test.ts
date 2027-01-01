import { mount } from "@vue/test-utils";
import { effectScope, nextTick, type EffectScope } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import TypewriterText from "@glass/components/typewriter/TypewriterText.vue";
import { useTypewriter } from "@glass/components/typewriter/composables/useTypewriter";

let scope: EffectScope;

beforeEach(() => {
    scope = effectScope();
});

afterEach(() => {
    scope.stop();
    vi.useRealTimers();
    vi.restoreAllMocks();
});

describe("TypewriterText contract", () => {
    it("renders ordinary text without a glyph interaction API", async () => {
        vi.useFakeTimers();
        const component = TypewriterText as unknown as { props: Record<string, unknown> };
        expect(component.props).not.toHaveProperty("interactive");

        const wrapper = mount(TypewriterText, {
            props: {
                text: "plain text",
                cursorVisible: false,
                errorRate: 0,
                ngramSize: 20,
                respectReducedMotion: false,
            },
        });
        await vi.runAllTimersAsync();

        expect(wrapper.get(".tw-visual").attributes("data-typed")).toBe("plain text");
        expect(wrapper.find(".tw-char--interactive").exists()).toBe(false);
        expect(wrapper.emitted("start")).toHaveLength(1);
        expect(wrapper.emitted("complete")).toHaveLength(1);

        await wrapper.get(".tw-root").trigger("click");
        await vi.runAllTimersAsync();
        expect(wrapper.get(".tw-visual").attributes("data-typed")).toBe("plain text");
    });

    it("reveals and positions whole graphemes", async () => {
        vi.useFakeTimers();
        const family = "👨‍👩‍👧‍👦";
        const typewriter = scope.run(() => useTypewriter({
            text: `A${family}B`,
            ngramSize: 1,
            variance: 0,
            errorRate: 0,
            firstAnimationSpeedFactor: 1,
            respectReducedMotion: false,
        }))!;

        const typing = typewriter.startTyping();
        expect(typewriter.displayText.value).toBe("A");
        await vi.runOnlyPendingTimersAsync();
        expect(typewriter.displayText.value).toBe(`A${family}`);
        await vi.runAllTimersAsync();
        await typing;
        expect(typewriter.displayText.value).toBe(`A${family}B`);

        typewriter.setCharPosition(2);
        expect(typewriter.displayText.value).toBe(`A${family}`);
        expect(typewriter).not.toHaveProperty("backspaceToPosition");
    });

    it("preserves interruption, reset, pause, and resume", async () => {
        vi.useFakeTimers();
        const typewriter = scope.run(() => useTypewriter({
            text: "first",
            ngramSize: 1,
            variance: 0,
            errorRate: 0,
            respectReducedMotion: false,
        }))!;

        void typewriter.startTyping();
        typewriter.pause();
        expect(typewriter.isTyping.value).toBe(false);

        typewriter.updateText("second");
        typewriter.reset();
        expect(typewriter.displayText.value).toBe("");

        typewriter.resume();
        await vi.runAllTimersAsync();
        expect(typewriter.displayText.value).toBe("second");
        expect(typewriter.isTyping.value).toBe(false);
    });

    it("resets word positioning to the first word's graphemes", () => {
        const typewriter = scope.run(() => useTypewriter({
            words: [{ text: "A👨‍👩‍👧‍👦B" }, { text: "stale" }],
        }))!;

        typewriter.forceWord(1, 5);
        typewriter.reset();
        typewriter.setCharPosition(2);

        expect(typewriter.displayText.value).toBe("A👨‍👩‍👧‍👦");
    });

    it("completes immediately with the same callback under reduced motion", async () => {
        const onComplete = vi.fn();
        vi.spyOn(window, "matchMedia").mockReturnValue({
            matches: true,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        } as unknown as MediaQueryList);
        const typewriter = scope.run(() =>
            useTypewriter({ text: "complete", onComplete }),
        )!;

        await typewriter.startTyping();

        expect(typewriter.displayText.value).toBe("complete");
        expect(typewriter.isTyping.value).toBe(false);
        expect(onComplete).toHaveBeenCalledOnce();
    });

    it("settles an active pass when reduced motion turns on", async () => {
        vi.useFakeTimers();
        let listener: ((event: MediaQueryListEvent) => void) | undefined;
        vi.spyOn(window, "matchMedia").mockReturnValue({
            matches: false,
            addEventListener: vi.fn(
                (_type: string, next: (event: MediaQueryListEvent) => void) => {
                    listener = next;
                },
            ),
            removeEventListener: vi.fn(),
        } as unknown as MediaQueryList);
        const onComplete = vi.fn();
        const typewriter = scope.run(() => useTypewriter({
            text: "complete",
            ngramSize: 1,
            onComplete,
        }))!;

        const originalTyping = typewriter.startTyping();
        expect(typewriter.isTyping.value).toBe(true);
        expect(vi.getTimerCount()).toBeGreaterThan(0);
        expect(listener).toBeTypeOf("function");
        listener!({ matches: true } as MediaQueryListEvent);
        await nextTick();

        expect(typewriter.displayText.value).toBe("complete");
        expect(typewriter.isTyping.value).toBe(false);
        expect(vi.getTimerCount()).toBe(0);
        expect(onComplete).toHaveBeenCalledOnce();

        await vi.runAllTimersAsync();
        await originalTyping;

        expect(typewriter.displayText.value).toBe("complete");
        expect(typewriter.isTyping.value).toBe(false);
        expect(vi.getTimerCount()).toBe(0);
        expect(onComplete).toHaveBeenCalledOnce();
    });
});
