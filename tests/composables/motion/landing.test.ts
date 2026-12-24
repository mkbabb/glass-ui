// A thrown body lands at its rest and never passes it, however hard the throw.
import { SpringProgress } from "@mkbabb/keyframes.js";
import { describe, expect, it } from "vitest";
import {
    LANDING_DAMPING,
    landingVelocity,
} from "@glass/composables/motion/spring/landing";
import { springPreset } from "@glass/composables/motion/spring/springPresets";

const { response, dampingFraction } = springPreset("dock");

/** The furthest a unit travel goes past its end. */
function past(damping: number, velocity: number): number {
    const spring = new SpringProgress({
        response,
        dampingFraction: damping,
        initial: 0,
        initialVelocity: velocity,
    });
    spring.target = 1;
    let most = 0;
    for (let t = 0; t < 2; t += 0.002) most = Math.max(most, spring.tickToTime(t));
    spring.dispose();
    return most - 1;
}

describe("a landing", () => {
    it("never passes its rest, at any speed the hand gives it", () => {
        for (const speed of [0, 5, 10, 20, 40, 100, 1000]) {
            const seeded = landingVelocity(speed, 1, response);
            expect(past(LANDING_DAMPING, seeded), `speed ${speed}`).toBeLessThan(1e-3);
        }
        // The row's own damping, unheld, throws the body a fifth of its travel too far.
        expect(past(dampingFraction, 40)).toBeGreaterThan(0.15);
    });

    it("keeps a slow throw's velocity toward the rest", () => {
        expect(landingVelocity(5, 1, response)).toBe(5);
        expect(landingVelocity(-400, -1, response)).toBeCloseTo((-2 * Math.PI) / response, 10);
    });

    it("carries nothing on from the rest, or from past it", () => {
        expect(landingVelocity(400, 0, response)).toBe(0);
        expect(landingVelocity(-400, 0, response)).toBe(0);
        expect(landingVelocity(400, -1, response)).toBe(0);
        expect(landingVelocity(-400, 1, response)).toBe(0);
    });
});
