// A bigger move takes longer: the landing time at each travel, from the spring's 267 ms.
import { expect, it } from "vitest";
import { paceOf } from "@glass/components/_shared/overlay/grow-clock";

it.each([
    [0, 227],
    [395, 227],
    [500, 241],
    [756, 267],
    [1000, 286],
    [1250, 303],
    [1846, 334],
    [4000, 334],
])("lands %i px of travel in %i ms", (travel, ms) => {
    expect(Math.round(267 * paceOf(travel))).toBe(ms);
    // The edge that goes farthest says, whichever way it goes.
    expect(paceOf(-travel, travel / 2, 0)).toBe(paceOf(travel));
});
