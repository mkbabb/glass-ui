//#region src/composables/motion/spring/springPresets.ts
var e = [
	{
		name: "press",
		response: .2,
		dampingFraction: .8,
		settleBand: .02,
		comment: "A responsive press that lands dead. The liveliness is the squish, and the light is the acknowledgement."
	},
	{
		name: "present",
		response: .22,
		dampingFraction: 1,
		settleBand: .02,
		comment: "The anchored materialization — a menu, plate, toast, or orb born from its anchor: front-loaded attack, monotone decay, dead landing."
	},
	{
		name: "dock",
		response: .3,
		dampingFraction: .88,
		settleBand: .02,
		comment: "The coordinated travel — member FLIP, the selection lens, indicator glide: fast attack, dead landing."
	},
	{
		name: "panel",
		response: .4,
		dampingFraction: .71,
		settleBand: .005,
		comment: "The fired deploy — the long axis of an anisotropic stroke, the extent morph; the one row whose rebound is intrinsic, arriving mid-clock."
	},
	{
		name: "bloom",
		response: .42,
		dampingFraction: .9,
		settleBand: .005,
		comment: "The room-sized growth — a surface expanding to fill a sheet or a screen: big, patient, dead-landing."
	},
	{
		name: "world",
		response: .48,
		dampingFraction: 1,
		settleBand: .005,
		comment: "The world's recession — under-layer travel and scroll choreography, critically damped; a world that rings reads as an earthquake."
	}
];
function t(t) {
	let n = e.find((e) => e.name === t);
	if (!n) throw Error(`Unknown spring preset: ${t}`);
	return n;
}
//#endregion
export { t as n, e as t };
