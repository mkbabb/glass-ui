//#region src/components/blob/types.ts
var e = {
	geometry: {
		canvasSize: 200,
		bodyRadius: .22,
		satelliteCount: 3,
		satelliteRadius: .082,
		orbitRadius: .17,
		eccentricity: .05
	},
	satellites: {
		mergeDuration: 1800,
		absorbedDuration: [2e3, 4e3],
		emergeDuration: 2200,
		orbitDuration: [8e3, 14e3]
	},
	membrane: {
		smoothK: .05,
		merge: "circular",
		noiseAmp: .038,
		noiseFreq: 3.5,
		noiseSpeed: .08,
		warpAmp: .35,
		pulseFreq: .3,
		pulseAmp: .008
	},
	color: {
		paletteStops: [
			"#b5947f",
			"#d4b27d",
			"#dad6b1"
		],
		hueRange: 5,
		satShift: 0,
		brightnessShift: 0,
		colorNoiseFreq: 2,
		colorNoiseSpeed: .05,
		lightnessFloor: .15
	},
	surface: {
		lit: !0,
		shadow: !0,
		shadowSoftness: 16,
		rimColor: "#8c694e",
		lightDir: [
			.4,
			.7,
			.6
		],
		specStrength: .16,
		specShininess: 20,
		rimPower: 2.5,
		rimStrength: .32,
		iridescence: .09,
		iridHue: 85,
		iridSpeed: .06,
		sssScale: .1,
		sssPower: 2,
		coreGlow: .06,
		fissionAmp: 0
	},
	interaction: {
		pointerAttraction: .35,
		pointerStrength: .1,
		stretch: .5,
		clickImpulse: .5
	},
	morphT: 1,
	quality: "full",
	tempo: 1
}, t = Symbol("blobConfig"), n = [.12, .2], r = .15;
function i(e = r) {
	let [t, i] = n;
	return Math.min(i, Math.max(t, Number.isFinite(e) ? e : r));
}
var a = {
	...e,
	geometry: {
		...e.geometry,
		satelliteCount: 4,
		orbitRadius: .3,
		satelliteRadius: .1,
		eccentricity: .04
	},
	membrane: {
		...e.membrane,
		smoothK: .06
	},
	color: {
		...e.color,
		lightnessFloor: r
	}
};
//#endregion
export { e as a, i, n, t as o, r, a as t };
