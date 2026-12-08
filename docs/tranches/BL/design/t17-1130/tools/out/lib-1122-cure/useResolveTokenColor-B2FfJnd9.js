//#region src/composables/dom/useResolveTokenColor.ts
function e(e, t) {
	if (!e.includes("var(") || typeof window > "u" || !t) return e;
	let n = t.style.color;
	t.style.color = e;
	let r = getComputedStyle(t).color;
	return t.style.color = n, r || e;
}
function t(t = 256) {
	let n = /* @__PURE__ */ new Map();
	return {
		resolve(r, i) {
			let a = n.get(r);
			if (a !== void 0) return a;
			let o = e(r, i);
			return n.size >= t && n.clear(), n.set(r, o), o;
		},
		invalidate() {
			n.clear();
		}
	};
}
//#endregion
export { e as n, t };
