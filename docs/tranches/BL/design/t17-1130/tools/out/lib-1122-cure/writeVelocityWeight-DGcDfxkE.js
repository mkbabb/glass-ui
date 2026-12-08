//#region src/composables/motion/core/writeVelocityWeight.ts
var e = .618, t = /* @__PURE__ */ new WeakMap();
function n(n, r) {
	if (!n) return;
	let i = r < 0 ? 0 : r > 1 ? 1 : r, a = e + (1 - e) * i;
	n.style.setProperty("--flex-vel", i.toFixed(4)), n.style.setProperty("--motion-weight", a.toFixed(4)), t.set(n, {
		weight: a,
		flexVel: i
	});
}
function r(n) {
	let r = t.get(n);
	if (r) return r;
	let i = getComputedStyle(n), a = Number.parseFloat(i.getPropertyValue("--motion-weight")), o = Number.parseFloat(i.getPropertyValue("--flex-vel"));
	return {
		weight: Number.isFinite(a) ? a < 0 ? 0 : a : e,
		flexVel: Number.isFinite(o) ? o < 0 ? 0 : o > 1 ? 1 : o : 0
	};
}
function i(t, n, r) {
	if (r <= 1) return r < 1 ? 1 : r;
	let i = t + (1 - t) * n, a = 1 + (r - 1) * (i / e);
	return a < 1 ? 1 : a;
}
function a(t, n) {
	if (n <= 1) return n < 1 ? 1 : n;
	let { weight: a, flexVel: o } = t ? r(t) : {
		weight: e,
		flexVel: 0
	};
	return i(a, o, n);
}
//#endregion
export { n as a, r as i, i as n, a as r, e as t };
