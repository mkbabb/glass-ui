// The FourierField's clock as a pointer enters: the shipped pointer field and clock,
// stepped at 60 Hz as useFourierField's onFrame steps them. The pointer last rested at
// the field's centre; the hand enters at the left edge drifting right at 0.3 widths/s,
// so the hand itself asks the clock to run a little faster. Records the clock's rate on
// every frame of the first 600 ms, twice: with the enter as the base handles it (the
// field's flag only), and with the cure's enter, which seats the field at the entry point
// (the event's position, then the field's own reset) before the flag. Copied into
// <tree>/tests/__bl/ by unit.sh.
import { it } from "vitest";
import { writeFileSync } from "node:fs";
import { usePointerVelocityField } from "../../src/composables/motion/pointer/usePointerVelocityField";
import { createFourierClock } from "../../src/components/fourier-field/clock";

it("enter", () => {
    const out: Record<string, unknown> = {};
    for (const seat of [false, true])
    for (const [name, enterX, drift] of [
        ["enter-left-drift-right", 0.02, 0.3],
        ["enter-right-drift-left", 0.98, -0.3],
        ["enter-left-still", 0.02, 0],
    ] as const) {
        const label = `${seat ? "seated" : "base"}:${name}`;
        const pointer = usePointerVelocityField({ respectReducedMotion: false });
        const clock = createFourierClock();
        const dtMs = 1000 / 60;
        // Settle the field at rest at the centre.
        pointer.setPointer(0.5, 0.5);
        for (let i = 0; i < 120; i++) pointer.tick(dtMs);
        for (let i = 0; i < 60; i++) {
            clock.step({ dt: dtMs / 1000, speed: 1, scrubVelocity: 0, burst: 0, engaged: false, frozen: false });
        }
        if (seat) {
            pointer.setPointer(enterX, 0.5);
            pointer.reset();
        }
        pointer.onPointerEnter();
        const rates: number[] = [];
        let x = enterX;
        for (let i = 0; i < 36; i++) {
            pointer.setPointer(x, 0.5);
            x += (drift * dtMs) / 1000;
            pointer.tick(dtMs);
            const engaged = pointer.active.value;
            rates.push(
                clock.step({
                    dt: dtMs / 1000,
                    speed: 1,
                    scrubVelocity: engaged ? pointer.velocity.value.x : 0,
                    burst: engaged ? pointer.burst.value : 0,
                    engaged,
                    frozen: false,
                }),
            );
        }
        const base = 1 / 16;
        out[label] = {
            restRate: base,
            stoppedFrames: rates.filter((r) => r === 0).length,
            firstStopped: rates.findIndex((r) => r === 0),
            minRate: Math.min(...rates),
            maxRate: Math.max(...rates),
            maxStepChange: Math.max(...rates.map((r, i) => Math.abs(r - (i ? rates[i - 1]! : base)))),
            rates: rates.map((r) => +r.toFixed(4)),
        };
    }
    writeFileSync(process.env.BL_OUT!, JSON.stringify(out, null, 1));
});
