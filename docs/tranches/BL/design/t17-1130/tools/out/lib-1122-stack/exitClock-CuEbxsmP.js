function e(e, t) {
	return Math.min(Math.max(0, e - t), 33.333333333333336);
}
function t(e) {
	if (e.trim() === "linear") return (e) => e;
	let t = /cubic-bezier\(([^)]+)\)/.exec(e);
	if (!t) return null;
	let [n, r, i, a] = t[1].split(",").map(Number), o = (e, t, n) => 3 * (1 - n) ** 2 * n * e + 3 * (1 - n) * n * n * t + n ** 3;
	return (e) => {
		let t = 0, s = 1;
		for (let r = 0; r < 30; r++) {
			let r = (t + s) / 2;
			o(n, i, r) < e ? t = r : s = r;
		}
		return o(r, a, (t + s) / 2);
	};
}
var n = (e) => e.endsWith("ms") ? parseFloat(e) : parseFloat(e) * 1e3;
function r(e) {
	if (typeof document > "u") return null;
	let r = e ?? document.body;
	if (!r) return null;
	let i = document.createElement("div");
	i.style.cssText = "position:absolute;visibility:hidden;transition-duration:var(--duration-control);transition-timing-function:var(--ease-standard)", r.appendChild(i);
	let a = getComputedStyle(i), o = n(a.transitionDuration.trim()), s = t(a.transitionTimingFunction);
	return i.remove(), o > 0 && s ? {
		ms: o,
		ease: s
	} : null;
}
function i(e, r, i = 1, a) {
	if (typeof document > "u") return null;
	let o = a?.getRootNode(), s = typeof ShadowRoot < "u" && o instanceof ShadowRoot ? o : document.body;
	if (!s) return null;
	let c = document.createElement("div");
	c.style.cssText = `position:absolute;visibility:hidden;transition-duration:var(--spring-${e}-exit-duration);transition-timing-function:var(--exit-curve)`, s.appendChild(c);
	let l = getComputedStyle(c), u = n(l.transitionDuration.trim()) * i, d = r ? Math.min(u, 150) : u, f = t(l.transitionTimingFunction);
	return c.remove(), d > 0 && f ? {
		ms: d,
		ease: f
	} : null;
}
function a(t, n, r) {
	let i = 0, a = performance.now(), o = 0, s = (c) => {
		o += e(c, a), a = Math.max(c, a);
		let l = Math.min(1, o / t.ms);
		if (n(t.ease(l)), l < 1) {
			i = requestAnimationFrame(s);
			return;
		}
		i = requestAnimationFrame(() => {
			i = 0, r();
		});
	};
	return i = requestAnimationFrame(s), () => {
		i && cancelAnimationFrame(i), i = 0;
	};
}
//#endregion
export { a as i, i as n, r, e as t };
