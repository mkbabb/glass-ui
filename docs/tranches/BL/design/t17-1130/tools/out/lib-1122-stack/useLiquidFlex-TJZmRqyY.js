import { computed as e, ref as t } from "vue";
//#region src/composables/motion/spring/useLiquidFlex.ts
function n(n) {
	let { axis: r } = n, i = n.squishK ?? 1.6, a = n.squishLaw ?? "tanh", o = () => typeof n.maxStretch == "function" ? n.maxStretch() : n.maxStretch ?? 1.14, s = () => typeof n.from == "function" ? n.from() : n.from, c = () => typeof n.to == "function" ? n.to() : n.to, l = t(0), u = t(0);
	function d(e) {
		let t = e < 0 ? 0 : e > 1 ? 1 : e;
		u.value = Math.abs(t - l.value), l.value = t;
	}
	function f(e) {
		u.value = e < 0 ? 0 : e;
	}
	let p = e(() => {
		let e = s();
		return e + (c() - e) * l.value;
	}), m = e(() => {
		let e = o(), t = a === "linear" ? 1 + u.value * (e - 1) : 1 + Math.tanh(u.value * i) * (e - 1);
		return t > e ? e : t;
	}), h = e(() => ({ [r]: `${p.value}px` })), g = e(() => ({ "--stretch": String(m.value) })), _ = e(() => {
		let e = a === "linear" ? u.value : Math.tanh(u.value * i);
		return e < 0 ? 0 : e > 1 ? 1 : e;
	});
	return {
		t: l,
		size: p,
		stretch: m,
		sizeStyle: h,
		stretchStyle: g,
		flexVel: _,
		velStyle: e(() => ({ "--flex-vel": _.value.toFixed(4) })),
		drive: d,
		squish: f
	};
}
//#endregion
export { n as t };
