//#region src/components/fourier-field/math.ts
function e(e, t, n) {
	return {
		index: e,
		coefficient: [t, n],
		amplitude: Math.hypot(t, n),
		phase: Math.atan2(n, t)
	};
}
function t(e, t, n) {
	let r = [[0, 0]], i = 0, a = 0, o = n ?? e.length;
	for (let n = 0; n < o && n < e.length; n++) {
		let o = e[n], s = 2 * Math.PI * o.index * t, c = Math.cos(s), l = Math.sin(s);
		i += o.coefficient[0] * c - o.coefficient[1] * l, a += o.coefficient[0] * l + o.coefficient[1] * c, r.push([i, a]);
	}
	return r;
}
function n(e, t, n) {
	let r = 0, i = 0, a = n ?? e.length;
	for (let n = 0; n < a && n < e.length; n++) {
		let a = e[n], o = 2 * Math.PI * a.index * t, s = Math.cos(o), c = Math.sin(o);
		r += a.coefficient[0] * s - a.coefficient[1] * c, i += a.coefficient[0] * c + a.coefficient[1] * s;
	}
	return [r, i];
}
function r(t) {
	let n = t.length;
	if (n === 0) return [];
	let r = [0], i = Math.floor(n / 2);
	for (let e = 1; e <= i; e++) r.push(e), e !== n - e && r.push(-e);
	let a = [];
	for (let i of r) {
		let r = 0, o = 0;
		for (let e = 0; e < n; e++) {
			let [a, s] = t[e], c = -2 * Math.PI * i * e / n, l = Math.cos(c), u = Math.sin(c);
			r += a * l - s * u, o += a * u + s * l;
		}
		a.push(e(i, r / n, o / n));
	}
	return a;
}
function i(t, n = .5) {
	let r = Math.min(Math.max(n, 0), 1), i = 2 + Math.round(r * 22), a = .06 + r * .34, o = .62 + t() * .18, s = o * (.34 + t() * .3), c = t() * Math.PI * 2, l = t() * Math.PI * 2, u = [e(1, o * Math.cos(c), o * Math.sin(c)), e(-1, s * Math.cos(l), s * Math.sin(l))];
	for (let n = 0; n < i; n++) {
		let r = 2 + Math.floor(n / 2), i = n % 2 == 0 ? r : -r, o = a / r * (.4 + t() * .6), s = t() * Math.PI * 2;
		u.push(e(i, o * Math.cos(s), o * Math.sin(s)));
	}
	return u;
}
function a(t) {
	return t.map((t) => {
		let n = 2 * Math.PI * t.phase;
		return e(t.index, t.mag * Math.cos(n), t.mag * Math.sin(n));
	});
}
var o = {
	trefoil: [{
		index: 1,
		mag: .72,
		phase: 0
	}, {
		index: -2,
		mag: .34,
		phase: 0
	}],
	quatrefoil: [{
		index: 1,
		mag: .7,
		phase: 0
	}, {
		index: -3,
		mag: .3,
		phase: 0
	}],
	pentafoil: [{
		index: 1,
		mag: .7,
		phase: 0
	}, {
		index: -4,
		mag: .26,
		phase: 0
	}],
	hexafoil: [{
		index: 1,
		mag: .68,
		phase: 0
	}, {
		index: -5,
		mag: .24,
		phase: 0
	}],
	spiro: [
		{
			index: 1,
			mag: .64,
			phase: 0
		},
		{
			index: -4,
			mag: .28,
			phase: .12
		},
		{
			index: 7,
			mag: .1,
			phase: .33
		}
	]
}, s = Object.keys(o);
//#endregion
export { o as FOURIER_FIGURES, s as FOURIER_FIGURE_KEYS, e as comp, r as dftFromPoints, i as makeEllipticSpectrum, a as makeHarmonicFigure, n as partialSumAt, t as positionsAt };
