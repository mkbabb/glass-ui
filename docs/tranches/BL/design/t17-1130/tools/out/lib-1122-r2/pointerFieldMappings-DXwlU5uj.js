//#region src/composables/motion/pointer/pointerFieldMappings.ts
function e(e, t, n) {
	return e < t ? t : e > n ? n : e;
}
var t = .09, n = .6, r = .35;
function i(t, n = {}) {
	let r = n.leadK ?? .09, i = n.stretchGain ?? .6, a = n.stretchMax ?? .35, o = e((t.attractor.x + t.velocity.x * r) * 2 - 1, -1, 1), s = e((t.attractor.y + t.velocity.y * r) * 2 - 1, -1, 1), c = -(t.acceleration.x * t.velocity.x + t.acceleration.y * t.velocity.y);
	return {
		x: o,
		y: s,
		stretch: e(Math.max(0, c) * i + t.burst * .1, 0, a)
	};
}
var a = .25;
function o(t, n = {}) {
	let r = e(n.strength ?? .8, 0, 1), i = e(t.engagement * r, 0, 1), a = e(t.burst * (n.amplitude ?? 0), 0, 1);
	return {
		cx: t.attractor.x,
		cy: t.attractor.y,
		strength: i + (1 - i) * a,
		radius: n.radius ?? .25
	};
}
function s(e) {
	return {
		x: e.attractor.x,
		y: e.attractor.y,
		engagement: e.engagement,
		burst: e.burst,
		velX: e.velocity.x,
		velY: e.velocity.y
	};
}
function c(e) {
	return {
		position: e.position.value,
		smoothedPosition: e.smoothedPosition.value,
		attractor: e.attractor.value,
		velocity: e.velocity.value,
		acceleration: e.acceleration.value,
		burst: e.burst.value,
		engagement: e.engagement.value
	};
}
//#endregion
export { o as a, c, r as i, t as n, i as o, n as r, s, a as t };
