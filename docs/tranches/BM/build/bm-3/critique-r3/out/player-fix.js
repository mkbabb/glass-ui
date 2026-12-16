(function() {
	//#region \0rolldown/runtime.js
	var __esmMin = (fn, res, err) => () => {
		if (err) throw err[0];
		try {
			return fn && (res = fn(fn = 0)), res;
		} catch (e) {
			throw err = [e], e;
		}
	};
	//#endregion
	//#region ../../pkgs/node_modules/@mkbabb/keyframes.js/dist/sequence-D3AzY05y.js
	function A$1(e, t, n, r) {
		if (t < 1) return {
			regime: "under",
			w: e,
			z: t,
			wd: n,
			decay: Math.exp(-t * e * r),
			cos: Math.cos(n * r),
			sin: Math.sin(n * r)
		};
		if (t === 1) return {
			regime: "critical",
			w: e,
			decay: Math.exp(-e * r),
			t: r
		};
		let i = e * Math.sqrt(t * t - 1), a = -t * e + i, o = -t * e - i;
		return {
			regime: "over",
			r1: a,
			r2: o,
			e1: Math.exp(a * r),
			e2: Math.exp(o * r)
		};
	}
	function j$1(e, t, n, r = {
		x: 0,
		v: 0
	}) {
		if (n.regime === "under") {
			let { w: i, z: a, wd: o, decay: s, cos: c, sin: l } = n, u = e, d = (t + a * i * e) / o;
			return r.x = s * (u * c + d * l), r.v = s * ((d * o - u * a * i) * c - (u * o + d * a * i) * l), r;
		}
		if (n.regime === "critical") {
			let { w: i, decay: a, t: o } = n, s = e, c = t + i * e;
			return r.x = a * (s + c * o), r.v = a * (c - i * (s + c * o)), r;
		}
		let { r1: i, r2: a, e1: o, e2: s } = n, c = (t - a * e) / (i - a), l = e - c;
		return r.x = c * o + l * s, r.v = c * i * o + l * a * s, r;
	}
	function L(e, t, n, r, i) {
		let a, o;
		if (r < 1) {
			let s = r * n, c = t + s * e, l = Math.hypot(e, c / i), u = Math.abs(e), d = Math.abs(c), f = Math.abs(c - s * e), p = i * i * u + s * d, m = 1 / i;
			a = (e, t) => {
				let r = Math.exp(-s * e), i = Math.min(t, m);
				return [r * Math.min(l, u + d * i), r * Math.min(l * n, f + p * i)];
			}, o = 1 / Math.max(s, i);
		} else if (r === 1) {
			let r = e, i = t + n * e, s = Math.abs(i), c = Math.abs(r), l = Math.abs(i - n * r);
			a = (e, t) => {
				let r = Math.exp(-n * e);
				return [r * (c + s * t), r * (l + n * s * t)];
			}, o = 1 / n;
		} else {
			let i = n * Math.sqrt(r * r - 1), s = -r * n + i, c = -r * n - i, l = (t - c * e) / (s - c), u = e - l, d = Math.abs(l), f = Math.abs(u), p = Math.abs(e), m = Math.abs(t), h = Math.abs(t - c * e);
			a = (e, t) => {
				let n = Math.exp(s * e), r = Math.exp(c * e), i = n * Math.min(d, h * t);
				return [Math.min(d * n + f * r, p * r + i), Math.min(d * -s * n + f * -c * r, m * r + -s * i)];
			}, o = 1 / Math.max(-s, s - c);
		}
		return {
			bound: (e) => a(e, e),
			supBound: (e, t) => a(e, e + t),
			onset: o
		};
	}
	function R(e, t, n, r, i, a) {
		let o = 2 * Math.PI / n, s = r < 1 ? o * Math.sqrt(1 - r * r) : 0, { bound: c, supBound: l, onset: u } = L(e, t, o, r, s), d = (e) => {
			let [t, n] = c(e);
			return t < i && n < a;
		}, f = u, p = Math.max(n, u);
		for (; !d(p);) {
			if (p > pe * n) return Infinity;
			f = p, p *= 2;
		}
		for (let e = 0; e < 30; e++) {
			let e = (f + p) / 2;
			d(e) ? p = e : f = e;
		}
		let m = {
			x: 0,
			v: 0
		}, h = (n) => {
			j$1(e, t, A$1(o, r, s, n), m);
		}, g = (e) => (h(e), !(Math.abs(m.x) < i && Math.abs(m.v) < a)), _ = (e, t) => {
			h(e);
			let [n, s] = l(e, t), c = o * o * n + 2 * r * o * s;
			return Math.abs(m.x) + t * s < i && Math.abs(m.v) + t * c < a;
		}, v = (e, t, n) => {
			if (_(e, t - e)) return null;
			if (n === 0) return g(e) ? [e, t] : null;
			let r = (e + t) / 2;
			return v(r, t, n - 1) ?? v(e, r, n - 1);
		}, y = n / de;
		for (let e = p; e > 0;) {
			let t = Math.max(0, e - y), n = v(t, e, fe);
			if (n) {
				let [e, t] = n;
				for (let n = 0; n < 40; n++) {
					let n = (e + t) / 2;
					g(n) ? e = n : t = n;
				}
				return t;
			}
			e = t;
		}
		return 0;
	}
	var O, de, fe, pe;
	//#endregion
	//#region ../../pkgs/node_modules/@mkbabb/keyframes.js/dist/keyframes.js
	__esmMin((() => {
		O = {
			response: .5,
			dampingFraction: .86,
			initial: 0,
			initialVelocity: 0,
			settleThreshold: .001,
			velocitySettleThreshold: .001,
			respectReducedMotion: !1
		};
		de = 4096;
		fe = 20;
		pe = 2 ** 32;
	}))();
	var A = 16;
	var te = 10;
	var ne = 2 ** -30;
	var j = 1e4;
	function M(e) {
		let t = e.response ?? O.response, n = e.dampingFraction ?? O.dampingFraction, r = e.initial ?? O.initial, i = e.initialVelocity ?? O.initialVelocity, a = e.settleThreshold ?? O.settleThreshold, o = e.velocitySettleThreshold ?? O.velocitySettleThreshold, { target: s, tolerance: c } = e, u = (e, t) => {
			throw RangeError(`springKeyframes: ${e}; got ${t}.`);
		};
		(!(t > 0) || !Number.isFinite(t)) && u("response must be finite and > 0", t), (!(n >= 0) || !Number.isFinite(n)) && u("dampingFraction must be finite and >= 0", n), (!(c > 0) || !Number.isFinite(c)) && u("tolerance must be finite and > 0", c), (!(a > 0) || !Number.isFinite(a)) && u("settleThreshold must be finite and > 0", a), o > 0 || u("velocitySettleThreshold must be > 0 (Infinity allowed)", o), Number.isFinite(r) || u("initial must be finite", r), Number.isFinite(s) || u("target must be finite", s), Number.isFinite(i) || u("initialVelocity must be finite", i);
		let d = r - s, f = 2 * Math.PI / t, p = n < 1 ? f * Math.sqrt(1 - n * n) : 0, m = {
			x: 0,
			v: 0
		}, h = (e) => j$1(d, i, A$1(f, n, p, e), m), g = (e) => s + h(e).x, _ = R(d, i, t, n, Math.min(a, c / 2), o);
		if (_ === Infinity) throw RangeError(n === 0 ? "springKeyframes: an undamped spring never settles." : "springKeyframes: this spring never settles in floating-point arithmetic (damped so hard its slow root rounds to 0).");
		let v = (e) => {
			if (Number.isNaN(e) && u("at(t) needs a number", e), e <= 0) return {
				value: r,
				velocity: i
			};
			if (e >= _) return {
				value: s,
				velocity: 0
			};
			let t = h(e);
			return {
				value: s + t.x,
				velocity: t.v
			};
		};
		if (_ === 0) return {
			offsets: [0, 1],
			values: [r, s],
			duration: _,
			at: v
		};
		let b = L(d, i, f, n, p), S = (e, t) => {
			let [r, i] = b.supBound(e, t);
			return f * f * r + 2 * n * f * i;
		}, C = (e, t, n, r) => {
			let i = (n - e) / A, a = 0;
			for (let o = 0; o <= A; o++) {
				let s = o === A ? n : e + o * i, c = t + (r - t) * o / A;
				a = Math.max(a, Math.abs(g(s) - c));
			}
			return a + i * i / 8 * S(e, n - e) <= c;
		}, w = [0], T = [r], D = _ * ne, O$1 = 0, k = r, M = _ / 16;
		for (;;) {
			let e = _ - O$1, t = (t) => t >= e ? C(O$1, k, _, s) : C(O$1, k, O$1 + t, g(O$1 + t)), n, r, i = Math.min(M, e);
			if (t(i)) {
				for (n = i, r = e; n < e;) {
					if (i = Math.min(2 * n, e), !t(i)) {
						r = i;
						break;
					}
					n = i;
				}
				if (n >= e) {
					w.push(_), T.push(s);
					break;
				}
			} else {
				for (;;) {
					if (r = i, i /= 2, i < D) throw RangeError(`springKeyframes: tolerance ${c} is below what floating point resolves for this spring.`);
					if (t(i)) break;
				}
				n = i;
			}
			for (let e = 0; e < te; e++) {
				let e = (n + r) / 2;
				t(e) ? n = e : r = e;
			}
			if (!(O$1 + n < _)) {
				w.push(_), T.push(s);
				break;
			}
			if (O$1 += n, k = g(O$1), w.push(O$1), T.push(k), M = n, w.length > j) throw RangeError(`springKeyframes: this spring needs more than ${j} keyframes to stay within tolerance ${c} over its ${Number(_.toPrecision(3))} s span.`);
		}
		let N = w.map((e) => e / _);
		return N[N.length - 1] = 1, {
			offsets: N,
			values: T,
			duration: _,
			at: v
		};
	}
	2 * Math.PI;
	typeof Intl < "u" && Intl.Segmenter;
	new Set(/* @__PURE__ */ "article.aside.blockquote.button.details.dialog.fieldset.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.img.input.li.main.menu.meter.nav.ol.optgroup.option.output.progress.search.section.select.summary.table.td.textarea.th.tr.ul".split("."));
	//#endregion
	//#region src/composables/motion/core/motionTempo.ts
	/** The identity tempo — no time scaling (the `@property` initial-value). */
	var MOTION_TEMPO_IDENTITY = 1;
	/**
	* The `:root` tempo, one shared value. Every element-agnostic spring reads it at
	* construction, and a scene mounts dozens of them (one per pressable control); a
	* `getComputedStyle` read inside a mounting task forces the whole new scene's style.
	* So the first spring of a batch reads it, and the springs built after it in the same
	* synchronous run (a render flush mounts a whole scene in one) share that read. The
	* value is let go at the next microtask, so the next batch reads the cascade again:
	* whatever changed the tempo (a class, a rule inserted into a sheet, a width query, a
	* stylesheet that finished loading) is seen by the next spring built, as when every
	* spring read for itself. A change to an attribute on `<html>` within the same run (a
	* class, a `style`, a `data-*` theme) is seen at once. No timer is left behind.
	*/
	var rootTempo = null;
	var observer = null;
	function markStale() {
		rootTempo = null;
	}
	function watchHtml() {
		if (observer || typeof MutationObserver === "undefined") return;
		observer = new MutationObserver(markStale);
		observer.observe(document.documentElement, { attributes: true });
	}
	function readTempo(source) {
		const raw = getComputedStyle(source).getPropertyValue("--motion-tempo").trim();
		const t = Number.parseFloat(raw);
		return Number.isFinite(t) && t > 0 ? t : MOTION_TEMPO_IDENTITY;
	}
	/**
	* Read the effective `--motion-tempo` off `el` (or `:root` when omitted). Returns a
	* positive multiplier (the identity `1` off-DOM, on a malformed value, or on any
	* value ≤ 0). Read once at spring construction — a tempo change is a settings-level
	* knob (a re-mount picks it up), never a per-frame read. The `:root` value is shared
	* within one synchronous run: one read however many springs it builds.
	*/
	function motionTempo(el) {
		if (typeof window === "undefined" || typeof getComputedStyle !== "function") return MOTION_TEMPO_IDENTITY;
		if (el) return readTempo(el);
		if (observer?.takeRecords().length) markStale();
		if (rootTempo === null) {
			watchHtml();
			rootTempo = readTempo(document.documentElement);
			queueMicrotask(markStale);
		}
		return rootTempo;
	}
	//#endregion
	//#region src/composables/motion/spring/springPresets.ts
	/**
	* The six rows. Every row owns exactly ONE job; no job is owned twice; no row
	* ships without a rider. The names match the `--spring-*` CSS tokens AND the CSS
	* consumers that read `var(--spring-press)` etc. directly, so a rename is a
	* clean break across the library and its consumers, never an alias.
	*
	* Exactly one row rebounds and it is the fired deploy — the measured corpus
	* ceiling is a clip edge, and a celebration's liveliness belongs to the LIGHT
	* channel (engageEnvelopes), never to a geometry bounce.
	*
	* Every figure describing these rows is GENERATED — the register mirror in
	* scheme-spring.css is emitted from this table by scripts/regen-spring-tokens.mjs.
	* Nothing here states a settle, a peak, or a clock in prose.
	*/
	var SPRING_PRESETS = [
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
	/** Lookup one Glass semantic spring preset by name. */
	function springPreset(name) {
		const row = SPRING_PRESETS.find((p) => p.name === name);
		if (!row) throw new Error(`Unknown spring preset: ${name}`);
		return row;
	}
	//#endregion
	//#region ../../critique-r3/playSpring.fix.ts
	/** A played `translate` ends within half a pixel of its rest, sampled to a quarter. */
	var PIXEL_REST = .5;
	/** Reduce Motion: a fade of an opacity change, and each half of the dip. */
	var REDUCED_FADE_MS = 150;
	var REDUCED_HALF_MS = 100;
	function reduced() {
		return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
	}
	function sample(options) {
		const { row, from, to, property, velocity = 0 } = options;
		const preset = springPreset(row);
		const response = preset.response * motionTempo();
		const size = Math.max(Math.abs(to - from), Math.abs(velocity) * response / (2 * Math.PI), .001);
		const settleThreshold = property === "translate" ? PIXEL_REST : preset.settleBand * size;
		return M({
			response,
			dampingFraction: preset.dampingFraction,
			initial: from,
			initialVelocity: velocity,
			target: to,
			tolerance: settleThreshold / 2,
			settleThreshold,
			velocitySettleThreshold: Number.POSITIVE_INFINITY
		});
	}
	function keep(el, property, value, animation) {
		el.style.setProperty(property, value);
		animation.cancel();
		for (const own of el.getAnimations()) if (own.transitionProperty === property) own.cancel();
	}
	/**
	* Play `row`'s spring on `el` from `from` to `to`, leaving at `velocity`. The animation
	* starts in this frame; when it finishes, its end value is committed to the node's own
	* style and the animation is dropped, so it holds nothing and hides no later transition.
	* Under Reduce Motion the movement is dropped and a fade kept: an opacity change fades over
	* 150 ms, and a `translate` or `scale` change dips, fading out where it is, landing while
	* hidden and fading back in, 100 ms each way.
	*/
	function playSpring(el, options) {
		if (reduced()) return playReduced(el, options);
		const { property, format, to, from, clamp } = options;
		const kf = sample(options);
		const held = (value) => !clamp ? value : to >= from ? Math.min(value, to) : Math.max(value, to);
		const frames = kf.offsets.map((offset, i) => ({
			offset,
			[property]: format(held(kf.values[i]))
		}));
		const animation = el.animate(frames, {
			duration: kf.duration * 1e3,
			easing: "linear",
			fill: "forwards"
		});
		if (document.timeline) animation.startTime = document.timeline.currentTime;
		let left = null;
		const end = (value) => {
			left = value;
			keep(el, property, format(value), animation);
		};
		animation.finished.then(() => end(held(kf.values[kf.values.length - 1])), () => {});
		const state = () => {
			if (left !== null) return {
				value: left,
				velocity: 0
			};
			const at = kf.at(Number(animation.currentTime ?? 0) / 1e3);
			const value = held(at.value);
			return {
				value,
				velocity: value === at.value ? at.velocity : 0
			};
		};
		return {
			animation,
			state,
			retarget(next) {
				const now = state();
				animation.cancel();
				return playSpring(el, {
					...options,
					from: now.value,
					to: next,
					velocity: now.velocity
				});
			},
			stop() {
				if (left === null) end(state().value);
			}
		};
	}
	function playReduced(el, options) {
		return options.property === "opacity" ? fadeReduced(el, options) : dipReduced(el, options);
	}
	/** An opacity change fades over 150 ms; a retarget fades on from the opacity drawn now. */
	function fadeReduced(el, options) {
		const { format, from, to } = options;
		const animation = el.animate([{ opacity: format(from) }, { opacity: format(to) }], {
			duration: REDUCED_FADE_MS,
			easing: "ease-out",
			fill: "forwards"
		});
		animation.finished.then(() => keep(el, "opacity", format(to), animation), () => {});
		const drawn = () => Number(getComputedStyle(el).opacity);
		return {
			animation,
			state: () => ({
				value: drawn(),
				velocity: 0
			}),
			retarget(next) {
				const now = drawn();
				animation.cancel();
				return fadeReduced(el, {
					...options,
					from: now,
					to: next
				});
			},
			stop: () => keep(el, "opacity", format(drawn()), animation)
		};
	}
	/**
	* A move dips: the body fades out where it is, lands while hidden and fades back in, 100 ms
	* each way. The node's own opacity is never written: the dip fades out from the opacity
	* drawn as it starts and back in to the node's own, whatever a class has made it by then,
	* and its end commits the moved property alone. A dip that takes over mid-dip fades out
	* from where the last one is drawn, at the place it is drawn, over the share of a half that
	* is left.
	*/
	function dipReduced(el, options, shown = getComputedStyle(el).opacity || "1", out = REDUCED_HALF_MS) {
		const { property, format, from, to } = options;
		const total = out + REDUCED_HALF_MS;
		const swap = out / total;
		const animation = el.animate([
			{
				offset: 0,
				opacity: shown,
				[property]: format(from),
				easing: "ease-in-out"
			},
			{
				offset: swap,
				opacity: 0,
				[property]: format(from)
			},
			{
				offset: swap,
				opacity: 0,
				[property]: format(to),
				easing: "ease-in-out"
			},
			{
				offset: 1,
				[property]: format(to)
			}
		], {
			duration: total,
			fill: "forwards"
		});
		let left = null;
		let back = null;
		const place = () => left ?? (Number(animation.currentTime ?? total) < out ? from : to);
		animation.finished.then(() => {
			left = to;
			keep(el, property, format(to), animation);
		}, () => {});
		const now = () => {
			const at = place();
			const drawn = Number(getComputedStyle(el).opacity);
			animation.cancel();
			back?.cancel();
			return {
				at,
				drawn,
				own: Number(getComputedStyle(el).opacity)
			};
		};
		return {
			animation,
			state: () => ({
				value: place(),
				velocity: 0
			}),
			retarget(next) {
				const { at, drawn, own } = now();
				const share = own > 0 ? Math.min(1, drawn / own) : 0;
				return dipReduced(el, {
					...options,
					from: at,
					to: next
				}, String(drawn), REDUCED_HALF_MS * share);
			},
			stop() {
				if (left !== null) return;
				const { at, drawn, own } = now();
				left = at;
				keep(el, property, format(at), animation);
				if (own > 0 && drawn < own) back = el.animate([{
					offset: 0,
					opacity: String(drawn),
					easing: "ease-in-out"
				}], { duration: REDUCED_HALF_MS * (1 - drawn / own) });
			}
		};
	}
	//#endregion
	//#region ../../critique-r3/player-fix-entry.ts
	window.playSpring = playSpring;
	//#endregion
})();
