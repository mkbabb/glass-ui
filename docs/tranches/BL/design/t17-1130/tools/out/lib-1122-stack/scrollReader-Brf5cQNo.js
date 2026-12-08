//#region src/composables/motion/scroll/scrollReader.ts
function e(e) {
	return e instanceof HTMLElement ? e : typeof document < "u" ? document : null;
}
function t(e) {
	return e instanceof HTMLElement ? e.scrollTop : typeof window < "u" && (window.scrollY || window.pageYOffset) || 0;
}
function n(e) {
	if (e instanceof HTMLElement) return Math.max(0, e.scrollHeight - e.clientHeight);
	if (typeof document < "u" && typeof window < "u") {
		let e = document.documentElement;
		return Math.max(0, e.scrollHeight - window.innerHeight);
	}
	return 0;
}
function r(r, i) {
	let a = e(r), o = 0;
	function s() {
		if (!o) {
			if (typeof requestAnimationFrame != "function") {
				i(l);
				return;
			}
			o = requestAnimationFrame(() => {
				o = 0, i(l);
			});
		}
	}
	function c() {
		a?.removeEventListener("scroll", s), o && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(o), o = 0;
	}
	let l = {
		target: a,
		position: () => t(r),
		extent: () => n(r),
		schedule: s,
		stop: c
	};
	return a?.addEventListener("scroll", s, { passive: !0 }), l;
}
//#endregion
export { r as t };
