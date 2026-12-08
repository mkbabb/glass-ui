import { computed as e, nextTick as t, onMounted as n, onUnmounted as r, ref as i, watch as a } from "vue";
//#region src/composables/motion/morph/useSelectionIndicator.ts
function o(e) {
	let { containerRef: o, indicatorRef: c, buttonRefs: l, options: u, model: d, vertical: f } = e, p = i({
		left: "0px",
		top: "0px",
		width: "0px",
		height: "0px",
		translate: "0px 0px",
		opacity: "0"
	});
	function m() {
		if (!c.value) return;
		let e = u.value.findIndex((e) => e.value === d.value), n = o.value;
		if (e < 0) {
			p.value = {
				...p.value,
				opacity: "0"
			};
			return;
		}
		if (!n || !l.value[e]) {
			p.value = {
				...p.value,
				opacity: "0"
			};
			return;
		}
		let r = l.value[e], i = n.getBoundingClientRect(), a = r.getBoundingClientRect();
		if (a.width === 0 || a.height === 0) {
			h = !1, p.value = {
				...p.value,
				opacity: "0"
			};
			return;
		}
		let f = s(i.width, n.offsetWidth), m = s(i.height, n.offsetHeight), v = (a.left - i.left) / f - n.clientLeft + n.scrollLeft, y = (a.top - i.top) / m - n.clientTop + n.scrollTop, b = a.width / f, x = a.height / m, S = {
			left: "0px",
			top: "0px",
			width: `${b}px`,
			height: `${x}px`,
			translate: `${v}px ${y}px`,
			opacity: "1"
		};
		!h || !_ || g ? (h = _, g = !0, p.value = {
			...S,
			transition: "none"
		}, t(() => {
			if (!g) return;
			g = !1, c.value?.offsetWidth;
			let { transition: e, ...t } = p.value;
			p.value = t;
		})) : p.value = S;
	}
	let h = !1, g = !1, _ = !0;
	function v() {
		m();
	}
	a(() => d.value, () => t(v)), a(() => u.value, () => t(v), { deep: !0 }), a(() => f.value, () => t(v));
	let y = null, b = null;
	function x(e) {
		let t = e[e.length - 1];
		t && (_ = t.isIntersecting, _ ? v() : h = !1);
	}
	return a(o, (e) => {
		y?.disconnect(), b?.disconnect(), e ? (y = new ResizeObserver(v), y.observe(e), typeof IntersectionObserver == "function" && (b = new IntersectionObserver(x), b.observe(e)), t(v)) : v();
	}, { flush: "post" }), n(() => {
		t(v);
	}), r(() => {
		y?.disconnect(), b?.disconnect();
	}), { singleSliderStyle: p };
}
function s(e, t) {
	return t > 0 && Math.abs(e - t) >= 1 ? e / t : 1;
}
//#endregion
//#region src/components/tabs/composables/useTabRovingFocus.ts
var c = /* @__PURE__ */ new Set([
	"auto",
	"scroll",
	"overlay"
]);
function l(e) {
	let t = e.ownerDocument, n = t.scrollingElement ?? t.documentElement, r = getComputedStyle(t.documentElement), i = r.overflowX === "visible" && r.overflowY === "visible", a = n;
	for (let r = u(e); r && r !== n && !(r === t.body && i); r = u(r)) {
		let { overflowX: e, overflowY: t, position: n } = getComputedStyle(r);
		if (c.has(e) && r.scrollWidth > r.clientWidth || c.has(t) && r.scrollHeight > r.clientHeight) {
			a = r;
			break;
		}
		if (n === "fixed") return;
	}
	let o = getComputedStyle(a), s = a === n ? i ? getComputedStyle(t.body) : r : o, l = (e) => a === n ? e !== "hidden" && e !== "clip" : c.has(e), f = a === n ? null : a.getBoundingClientRect(), p = f ? f.left + a.clientLeft : 0, m = f ? f.top + a.clientTop : 0, h = a.clientWidth, g = a.clientHeight, _ = (e, t) => e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0, v = e.getBoundingClientRect(), y = l(s.overflowX) ? d(v.left - p - _(o.scrollPaddingLeft, h), v.right - p - h + _(o.scrollPaddingRight, h)) : 0, b = l(s.overflowY) ? d(v.top - m - _(o.scrollPaddingTop, g), v.bottom - m - g + _(o.scrollPaddingBottom, g)) : 0;
	(y !== 0 || b !== 0) && a.scrollBy({
		left: y,
		top: b
	});
}
function u(e) {
	return e.assignedSlot ?? e.parentElement ?? e.getRootNode().host ?? null;
}
function d(e, t) {
	return e < 0 == t > 0 ? 0 : e < 0 ? Math.max(e, t) : Math.min(e, t);
}
function f(t) {
	let { stripOptions: n, stripValue: r, isVertical: o, activation: s, buttonRefs: c, select: u } = t, d = e(() => {
		let e = n.value.findIndex((e) => e.value === r.value);
		return e >= 0 && !n.value[e]?.disabled ? e : n.value.findIndex((e) => !e.disabled);
	}), f = i(d.value);
	a(e(() => [r.value ?? "", ...n.value.map((e) => `${e.value}:${e.disabled ? "1" : "0"}`)].join("\0")), () => {
		let e = typeof document > "u" ? null : document.activeElement, t = c.value.findIndex((t, r) => t === e && !n.value[r]?.disabled);
		f.value = t >= 0 ? t : d.value;
	}, { flush: "post" });
	let p = e(() => s.value === "manual" && f.value >= 0 && !n.value[f.value]?.disabled ? f.value : d.value);
	function m(e) {
		return e === p.value ? 0 : -1;
	}
	function h(e) {
		let t = n.value[e];
		if (!t || t.disabled) return;
		f.value = e;
		let r = c.value[e];
		r && (r.focus({ preventScroll: !0 }), l(r)), s.value === "automatic" && u(t.value, e);
	}
	function g(e, t) {
		let r = n.value.length;
		if (r !== 0) for (let i = 1; i <= r; i++) {
			let a = (e + t * i + r * i) % r, o = n.value[a];
			if (o && !o.disabled) {
				h(a);
				return;
			}
		}
	}
	function _(e) {
		let t = n.value.length, r = e === "first" ? Array.from({ length: t }, (e, t) => t) : Array.from({ length: t }, (e, n) => t - 1 - n);
		for (let e of r) {
			let t = n.value[e];
			if (t && !t.disabled) {
				h(e);
				return;
			}
		}
	}
	function v(e) {
		let t = c.value.indexOf(e.target), r = t >= 0 && !n.value[t]?.disabled ? t : p.value, i = o.value ? "ArrowDown" : "ArrowRight", a = o.value ? "ArrowUp" : "ArrowLeft", l = e.currentTarget, d = l ? getComputedStyle(l).direction : "", m = l?.closest("[dir]")?.getAttribute("dir")?.toLowerCase(), h = !o.value && (d === "rtl" || m === "rtl") ? -1 : 1;
		switch (e.key) {
			case i:
				e.preventDefault(), g(r, h);
				break;
			case a:
				e.preventDefault(), g(r, h === 1 ? -1 : 1);
				break;
			case "Home":
				e.preventDefault(), _("first");
				break;
			case "End":
				e.preventDefault(), _("last");
				break;
			case "Enter":
			case " ": {
				if (s.value !== "manual") break;
				e.preventDefault();
				let t = n.value[r];
				t && !t.disabled && (f.value = r, u(t.value, r));
				break;
			}
			default: break;
		}
	}
	return {
		activeIndex: d,
		rovingTabindex: m,
		onStripKeydown: v
	};
}
//#endregion
//#region src/composables/motion/morph/useSelectionGroup.ts
function p(e, t) {
	return e == null ? t : typeof e == "object" && "value" in e ? e.value : e;
}
function m(t) {
	let { options: n, model: r, containerRef: i, buttonRefs: a, indicatorRef: s, vertical: c } = t, u = e(() => p(t.mode, "single")), d = e(() => p(t.role, u.value === "multiple" ? "group" : "radiogroup")), m = e(() => c?.value ?? !1), h = e(() => p(t.activation, "automatic")), g = e(() => {
		let e = r.value;
		return e == null ? [] : Array.isArray(e) ? e : [e];
	});
	function _(e) {
		return g.value.includes(e);
	}
	let v = e(() => g.value[0]), { singleSliderStyle: y } = o({
		containerRef: i,
		indicatorRef: s ?? { value: null },
		buttonRefs: a,
		options: n,
		model: v,
		vertical: m
	});
	function b(e, t) {
		if (n.value[t]?.disabled) return;
		if (u.value === "multiple") {
			let t = Array.isArray(r.value) ? [...r.value] : [], n = t.indexOf(e);
			n >= 0 ? t.splice(n, 1) : t.push(e), r.value = t;
		} else r.value = e;
		let i = a.value[t];
		i && l(i);
	}
	let { rovingTabindex: x, onStripKeydown: S } = f({
		stripOptions: n,
		stripValue: v,
		isVertical: m,
		activation: h,
		buttonRefs: a,
		select: b
	});
	function C(e) {
		let t = _(e), n = d.value;
		return n === "radiogroup" ? {
			role: "radio",
			"aria-checked": t ? "true" : "false"
		} : n === "tablist" ? {
			role: "tab",
			"aria-selected": t ? "true" : "false"
		} : { "aria-pressed": t ? "true" : "false" };
	}
	return {
		activeValues: g,
		isSelected: _,
		select: b,
		rovingTabindex: x,
		onKeydown: S,
		singleSliderStyle: y,
		groupRole: d,
		itemAttrs: C
	};
}
//#endregion
export { o as n, m as t };
