// One voice a sequence. A stage, a rail of dots and a counter can each say "Slide 3 of 8",
// and a page often shows two of them over one sequence, so each step was read twice. The
// sequence's root provides the roll; the first speaker on it says the step and the others
// keep quiet. A part outside any sequence speaks for itself, and so does one that turns out
// to follow another: a rail of photos on a slide, whose count is its own or whose step has
// once differed from the first speaker's.

import {
    computed,
    inject,
    onBeforeUnmount,
    provide,
    shallowReactive,
    shallowRef,
    watch,
    type ComputedRef,
    type InjectionKey,
} from "vue";

/** What a speaker follows: how many members, and which one it is on. */
export interface Step {
    count: number;
    index: number;
}

type Roll = Map<symbol, () => Step>;

const ROLL: InjectionKey<Roll> = Symbol("glass-step-announcer");

/** Provide the sequence's roll (its root). A sequence inside another keeps its own. */
export function provideStepAnnouncer(): Roll {
    const roll: Roll = shallowReactive(new Map());
    provide(ROLL, roll);
    return roll;
}

/**
 * Whether this part says the step. `step` is what it follows, `wants` whether it would
 * speak at all.
 */
export function useStepAnnouncer(
    step: () => Step,
    wants: () => boolean = () => true,
    roll: Roll | null = inject(ROLL, null),
): ComputedRef<boolean> {
    const me = Symbol();
    /** The speakers this part has been seen out of step with: each follows another sequence. */
    const others = shallowRef<ReadonlySet<symbol>>(new Set());
    watch(wants, (next) => (next ? roll?.set(me, step) : roll?.delete(me)), {
        immediate: true,
        flush: "sync",
    });
    onBeforeUnmount(() => roll?.delete(me));

    /** The speakers ahead of this one that count what it counts. */
    const ahead = computed(() => {
        const before: [symbol, () => Step][] = [];
        for (const [who, theirs] of roll ?? []) {
            if (who === me) break;
            if (theirs().count === step().count) before.push([who, theirs]);
        }
        return before;
    });
    // Read once the page has settled: a rail's step comes to it through its parent's render.
    watch(
        () => ahead.value.filter(([, theirs]) => theirs().index !== step().index).map(([who]) => who),
        (apart) => {
            if (apart.some((who) => !others.value.has(who))) others.value = new Set([...others.value, ...apart]);
        },
        { immediate: true, flush: "post" },
    );
    return computed(() => wants() && ahead.value.every(([who]) => others.value.has(who)));
}
