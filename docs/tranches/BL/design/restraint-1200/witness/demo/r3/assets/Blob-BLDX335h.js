import{Ht as e,J as t,Rt as n,_ as r,_n as i,b as a,er as o,ft as s,g as c,k as l,mt as u,pn as d,vn as f,xn as p,y as m}from"./runtime-core.esm-bundler-BKdLzFmX.js";import{r as h}from"./engageMarks-_X89Cz1V.js";import{t as g}from"./useResolveTokenColor-CbeaPdov.js";import{n as _}from"./sequence-D3AzY05y-ijXBnHFw.js";import{t as v}from"./exitClock-DpSszV8V.js";import{a as y,l as b}from"./rendererStatus-Dr0r8WC4.js";import{o as x,t as S}from"./color-UAVgltfz.js";import{t as C}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{r as w,t as T}from"./useGpuSubstrate-BLzwyElF.js";import{n as E,t as D}from"./prng-BDOtoIJe.js";import{n as O}from"./budget-a5_y5ygy.js";import{n as k,o as A,r as j,s as M,t as N}from"./color.glsl-jzDfpKRK.js";import{n as P,r as F,t as I}from"./color.wgsl-BsU0ssO_.js";var L={geometry:{canvasSize:200,bodyRadius:.22,satelliteCount:3,satelliteRadius:.082,orbitRadius:.17,eccentricity:.05},satellites:{mergeDuration:1800,absorbedDuration:[2e3,4e3],emergeDuration:2200,orbitDuration:[8e3,14e3]},membrane:{smoothK:.05,merge:`circular`,noiseAmp:.038,noiseFreq:3.5,noiseSpeed:.08,warpAmp:.35,pulseFreq:.3,pulseAmp:.008},color:{paletteStops:[`#b5947f`,`#d4b27d`,`#dad6b1`],hueRange:5,satShift:0,brightnessShift:0,colorNoiseFreq:2,colorNoiseSpeed:.05,lightnessFloor:.15},surface:{lit:!0,shadow:!0,shadowSoftness:16,rimColor:`#8c694e`,lightDir:[.4,.7,.6],specStrength:.16,specShininess:20,rimPower:2.5,rimStrength:.32,iridescence:.09,iridHue:85,iridSpeed:.06,sssScale:.1,sssPower:2,coreGlow:.06,fissionAmp:0},interaction:{pointerAttraction:.35,pointerStrength:.1,stretch:.5,clickImpulse:.5},morphT:1,quality:`full`,tempo:1},R=Symbol(`blobConfig`),z=1/1.6,B=.5,V={idle:{valence:0,arousal:.35},happy:{valence:.8,arousal:.6},curious:{valence:.3,arousal:.5},sleepy:{valence:-.1,arousal:.1},excited:{valence:.7,arousal:1}},H=(e,t,n)=>e+(t-e)*n;function U({valence:e,arousal:t}){return{orbitSpeedScale:H(.4,2.2,t),wobbleScale:H(.5,2,t),pulseFreq:H(.15,1.5,t),pulseAmp:H(.008,.05,t),noiseAmp:H(.015,.045,t),hueRange:H(3,25,t*.6+(e*.5+.5)*.4),satShift:H(-.05,.1,e*.5+.5),brightnessShift:H(-.03,.08,e*.5+.5),smoothK:H(.85,1.35,t),pointerAttraction:H(-.2,.6,e*.5+.5)*(.7+.15*t),mergeRate:H(2,.3,t),iridScale:H(.55,1.35,t)}}var W={idle:U(V.idle),happy:U(V.happy),curious:U(V.curious),sleepy:U(V.sleepy),excited:U(V.excited)},G={idle:1500,happy:1200,curious:800,sleepy:2500,excited:600},ee=6e3,te=.35,K=.85,ne=.2,re=.015,ie=.02,ae=.01,oe=.015,q=.75,se=2e3,ce=.4,le=.18,ue=5200,de=`uResolution.uTime.uBaseColor.uPointer.uPointerActive.uPointerAttraction.uPointerStrength.uBodyRadius.uPulsePhase.uPulseAmp.uNoiseAmp.uNoiseFreq.uNoiseSpeed.uWarpAmp.uSmoothK.uMerge.uStage.uMorphT.uMaxReach.uLit.uRimColor.uLightDir.uSpecStrength.uSpecShininess.uRimPower.uRimStrength.uShadow.uShadowSoftness.uIridescence.uIridHue.uIridSpeed.uSssScale.uSssPower.uCoreGlow.uHueRange.uSatShift.uBrightnessShift.uColorNoiseFreq.uColorNoiseSpeed.uStopCount.uSatCount.uSatColorActive.uTrailCount.uVelocity.uStretch`.split(`.`);function fe(e){return e<.5?2*e*e:1-2*(1-e)*(1-e)}function pe(e){return e*e}function me(e){return 1-(1-e)*(1-e)}var he=.3;function ge(e){let t=e<0?0:e>1?1:e;if(t<.3){let e=t/he;return-.06*Math.sin(e*Math.PI)}if(t<.55){let e=(t-he)/.25;return(1-(1-e)*(1-e)*(1-e))*1.12}let n=(t-.55)/.45;return 1+Math.cos(n*Math.PI)*.12*(1-n)}function _e(e,t,n){let r=(e,t)=>e+(t-e)*n;return{orbitSpeedScale:r(e.orbitSpeedScale,t.orbitSpeedScale),wobbleScale:r(e.wobbleScale,t.wobbleScale),pulseFreq:r(e.pulseFreq,t.pulseFreq),pulseAmp:r(e.pulseAmp,t.pulseAmp),noiseAmp:r(e.noiseAmp,t.noiseAmp),hueRange:r(e.hueRange,t.hueRange),satShift:r(e.satShift,t.satShift),brightnessShift:r(e.brightnessShift,t.brightnessShift),smoothK:r(e.smoothK,t.smoothK),pointerAttraction:r(e.pointerAttraction,t.pointerAttraction),mergeRate:r(e.mergeRate,t.mergeRate),iridScale:r(e.iridScale,t.iridScale)}}function ve(){let e=f(`idle`),t=f({...W.idle}),n={...W.idle},r={...W.idle},a=0,o=0,s=!1,c=0,l=!1,u=!1,d=0;function p(i,c={}){(c.source??`manual`)===`manual`&&(l=!0),!(i===e.value&&!s)&&(e.value=i,n={...t.value},r=W[i],o=G[i],a=0,s=!0)}function m(e){d=e.idleMs;let t=e.pointerActive&&!u;if(u=e.pointerActive,l&&(e.clicked||t)&&(l=!1),!l){if(e.clicked){c=900,p(`excited`,{source:`auto`});return}c>0||(e.pointerActive?p(`curious`,{source:`auto`}):e.idleMs>6e3?p(`sleepy`,{source:`auto`}):p(`idle`,{source:`auto`}))}}function h(){return s||c>0||l&&e.value!==`idle`?!1:!(!l&&e.value!==`sleepy`&&d<6e3)}function g(){return s||c>0||l||e.value===`sleepy`?1/0:Math.max(0,ee-d)}function _(e){if(c>0&&(c=Math.max(0,c-e)),!s)return;a+=e;let i=Math.min(a/o,1),l=fe(i);t.value=_e(n,r,l),i>=1&&(s=!1)}return{currentMood:i(e),params:i(t),setMood:p,update:m,tick:_,isSettled:h,nextAutoMoodMs:g}}function ye(t,n={}){let{hitRadius:r}=n,a=f({x:0,y:0}),o=f({x:0,y:0}),c=f(!1),l=f(0),u=0,d=0,p={response:.18,dampingFraction:1},m=new _(p),h=new _(p),g=Array.from({length:15},()=>({x:0,y:0,radius:0})),v=0,y=0,b=0,x=0;function S(){return(r?r():1/0)*(1+Math.max(0,b))}function C(e,n){let r=t.value;if(!r)return!1;let i=r.getBoundingClientRect();if(i.width===0||i.height===0)return!1;let a=(e-i.left)/i.width*2-1,o=(n-i.top)/i.height*2-1;return Math.hypot(a,o)<=S()}function w(e){let n=t.value;if(!n)return;let r=n.getBoundingClientRect();u=(e.clientX-r.left)/r.width*2-1,d=(e.clientY-r.top)/r.height*2-1,c.value=Math.hypot(u,d)<=S()}function T(){c.value=!1}let E=null;e(t,e=>{E&&=(E(),null),e&&(e.addEventListener(`pointermove`,w),e.addEventListener(`pointerleave`,T),E=()=>{e.removeEventListener(`pointermove`,w),e.removeEventListener(`pointerleave`,T)})},{immediate:!0}),s(()=>E?.());function D(e=16){let t=Math.min(e,50),n=t/1e3;c.value?M=0:M+=Math.min(e,50);let r=c.value?u:0,i=c.value?d:0;if(m.target=r,h.target=i,m.tickDt(t),h.tickDt(t),a.value={x:m.value,y:h.value},o.value={x:m.velocity,y:h.velocity},b!==0||x!==0){let e=-324*b-2*te*18*x;x+=e*n,b+=x*n,b<-.9&&(b=-.9),Math.abs(b)<1e-4&&Math.abs(x)<1e-4&&(b=0,x=0)}l.value=b;let s=Math.hypot(m.velocity,h.velocity);c.value||s>.05?(v=(v+1)%15,g[v].x=m.value,g[v].y=h.value,y=Math.min(y+1,15)):y>0&&(y=Math.max(0,y-1))}function O(e){let t=[];for(let n=0;n<y;n++){let r=(v-n+30)%15,i=g[r];t.push({x:i.x,y:i.y,radius:e*(1-n/15)})}return{sources:t,count:y}}let k=!1;function A(e){x+=e*18,k=!0}function j(){let e=k;return k=!1,e}let M=0;function N(){m.reset(0,0),h.reset(0,0),m.target=0,h.target=0,a.value={x:0,y:0},o.value={x:0,y:0},b=0,x=0,l.value=0,y=0}function P(){return!(c.value||Math.hypot(m.velocity,h.velocity)>.001||Math.abs(m.value)>.001||Math.abs(h.value)>.001||y>0||b!==0||x!==0)}return{pointer:i(a),velocity:i(o),active:i(c),rawPointer:()=>({x:u,y:d}),pulse:i(l),idleMs:()=>M,tick:D,trailSources:O,click:A,consumeClick:j,rest:N,isAtRest:P,hitTest:C}}function be(e,t,n,r,i){let a=t/4*Math.PI*2+(e()-.5)*Math.PI,o=n*(K+e()*ne),s=r*(.3+e()*.7);return{phase:`orbiting`,phaseStart:i,phaseDuration:6e3+e()*1e4,timeOrigin:i,angularSpeed:.08+e()*.16,phaseOffset:a,baseRadiusX:o*(1-s),baseRadiusY:o*(1+s),wobbleAmp1:re+e()*ie,wobbleFreq1:.08+e()*.22,wobbleAmp2:ae+e()*oe,wobbleFreq2:.18+e()*.32,pertXAmp:.03+e()*.05,pertXFreq:.06+e()*.18,pertXPhase:e()*Math.PI*2,pertYAmp:.03+e()*.05,pertYFreq:.07+e()*.17,pertYPhase:e()*Math.PI*2,startX:0,startY:0,endX:0,endY:0,fissioning:!1,snapFired:!1}}function J(e,t,n,r){let i=(t-e.timeOrigin)/1e3,a=e.angularSpeed*n*i+e.phaseOffset,o=r*(e.wobbleAmp1*Math.sin(e.wobbleFreq1*i)+e.wobbleAmp2*Math.sin(e.wobbleFreq2*i+1.3));return{x:(e.baseRadiusX+o)*Math.cos(a)+e.pertXAmp*Math.sin(e.pertXFreq*i+e.pertXPhase),y:(e.baseRadiusY+o)*Math.sin(a)+e.pertYAmp*Math.cos(e.pertYFreq*i+e.pertYPhase)}}function xe(e,t,n,r,i){e.timeOrigin=i,e.angularSpeed=.08+t()*.16,e.phaseOffset=t()*Math.PI*2;let a=n*(K+t()*ne),o=r*(.3+t()*.7);e.baseRadiusX=a*(1-o),e.baseRadiusY=a*(1+o),e.wobbleAmp1=re+t()*ie,e.wobbleFreq1=.08+t()*.22,e.wobbleAmp2=ae+t()*oe,e.wobbleFreq2=.18+t()*.32,e.pertXAmp=.03+t()*.05,e.pertXFreq=.06+t()*.18,e.pertXPhase=t()*Math.PI*2,e.pertYAmp=.03+t()*.05,e.pertYFreq=.07+t()*.17,e.pertYPhase=t()*Math.PI*2}function Y(e,t,n){return t+e()*(n-t)}function X(e){return e<0?0:e>1?1:e}function Z(e,t,n){return e+(t-e)*n}function Q(e,t,n,r){e.phase=t,e.phaseStart=n,e.phaseDuration=r}function Se(e,t){let n=E(D(t+`goo`)),r=[],i=[],a=[],o=-1/0,s=e.geometry.orbitRadius,c=NaN,l=-1,u=new Set,d=new Map,f=!1,p=null;function m(){let t=e.geometry.orbitRadius;if(t!==s&&s>0){let e=t/s;for(let t of r)t.baseRadiusX*=e,t.baseRadiusY*=e;s=t}}function h(t,o){let s=be(n,r.length,e.geometry.orbitRadius,e.geometry.eccentricity,t);o?Q(s,`absorbed`,t,0):f&&d.set(s,0),r.push(s),i.push({x:0,y:0,radius:e.geometry.satelliteRadius,opacity:0,fissioning:!1}),a.push({x:0,y:0,start:0})}function g(e){u.delete(r[e]),d.delete(r[e]),r.splice(e,1),i.splice(e,1),a.splice(e,1),l===e?l=-1:l>e&&l--}function _(t,n){let a=e.geometry.satelliteCount,o=r.length-u.size;for(let e of u){if(o>=a)break;u.delete(e),o++}for(;o<a;o++)h(t,f&&!n);for(let s=r.length-1;s>=0&&o>a;s--){let a=r[s];if(u.has(a)||(o--,u.add(a),n||d.has(a)||a.phase===`merging`||a.phase===`absorbed`))continue;let c=i[s],f=Math.hypot(c.x,c.y),p=f>.01?.08/f:0;a.startX=c.x,a.startY=c.y,a.endX=c.x*p,a.endY=c.y*p,a.fissioning=!1,l===s&&(l=-1),Q(a,`merging`,t,e.satellites.mergeDuration)}for(let e=r.length-1;e>=0;e--){let t=r[e];u.has(t)&&(n&&t.phase!==`absorbed`&&!d.has(t)&&d.set(t,1),(t.phase===`absorbed`||d.get(t)===0)&&g(e))}f=!0}function v(e){for(let[t,n]of d){let r=+!u.has(t),i=e/120,a=r>n?Math.min(1,n+i):Math.max(0,n-i);a===1?d.delete(t):d.set(t,a)}}function y(t,s,u=!1,f=0){_(t,u),v(f),m();let h=s.orbitSpeedScale;if(h!==c&&Number.isFinite(c))for(let e of r)e.phaseOffset+=e.angularSpeed*(c-h)*((t-e.timeOrigin)/1e3);c=h;let g=r.length,y=s.mergeRate,b=e.geometry.satelliteRadius,x=e.satellites.mergeDuration,S=e.satellites.emergeDuration,C=e.satellites.orbitDuration,w=e.satellites.absorbedDuration,T=e.surface.fissionAmp??0,E=Math.max(0,Math.min(1,(2-y)/1.7)),D=Math.max(0,Math.min(1,T*(.4+.6*E))),O=ce-le;for(let c=0;c<g;c++){let u=r[c],f=t-u.phaseStart,m=X(u.phaseDuration>0?f/u.phaseDuration:1);switch(u.phase){case`orbiting`:if(m>=1)if(t-o<3e3*y)u.phaseStart=t,u.phaseDuration=Y(n,C[0],C[1]);else if(D>0&&l<0&&n()<D*.75){let e=i[c];u.startX=e.x,u.startY=e.y,u.fissioning=!0,u.snapFired=!1,l=c,Q(u,`fissioning`,t,ue),o=t}else{let e=J(u,t,s.orbitSpeedScale,s.wobbleScale);u.startX=e.x,u.startY=e.y;let n=Math.hypot(e.x,e.y),r=n>.01?.08/n:0;u.endX=e.x*r,u.endY=e.y*r,Q(u,`merging`,t,x),o=t}break;case`fissioning`:if(m>=1){u.fissioning=!1,l===c&&(l=-1);let e=a[c];e.x=i[c].x,e.y=i[c].y,e.start=t,Q(u,`orbiting`,t,Y(n,C[0],C[1]))}break;case`merging`:m>=1&&Q(u,`absorbed`,t,Y(n,w[0],w[1]));break;case`absorbed`:if(m>=1){xe(u,n,e.geometry.orbitRadius,e.geometry.eccentricity,t);let r=J(u,t+3e3,s.orbitSpeedScale,s.wobbleScale);u.endX=r.x,u.endY=r.y;let i=Math.hypot(r.x,r.y),a=i>.01?.08/i:0;u.startX=r.x*a,u.startY=r.y*a,Q(u,`emerging`,t,S)}break;case`emerging`:if(m>=1){let e=a[c];e.x=u.endX,e.y=u.endY,e.start=t,u.timeOrigin=t,u.phaseOffset=Math.atan2(u.endY,u.endX),Q(u,`orbiting`,t,Y(n,C[0],C[1]))}break}let h,g,_,v;switch(u.phase){case`orbiting`:{let e=J(u,t,s.orbitSpeedScale,s.wobbleScale),n=a[c],r=t-n.start;if(n.start>0&&r<2e3){let t=X(r/se),i=t*t*(3-2*t);h=Z(n.x,e.x,i),g=Z(n.y,e.y,i)}else h=e.x,g=e.y;_=q,v=1;break}case`merging`:{let e=pe(X((t-u.phaseStart)/u.phaseDuration));h=Z(u.startX,u.endX,e),g=Z(u.startY,u.endY,e);let n=X((t-u.phaseStart)/u.phaseDuration);_=n>.85?Z(q,0,(n-.85)/.15):q,v=Z(1,.65,e);break}case`absorbed`:h=0,g=0,_=0,v=.5;break;case`emerging`:{let e=me(X((t-u.phaseStart)/u.phaseDuration));h=Z(u.startX,u.endX,e),g=Z(u.startY,u.endY,e);let n=X((t-u.phaseStart)/u.phaseDuration);_=n<.1?Z(0,q,n/.1):q,v=Z(.65,1,e);break}case`fissioning`:{let e=X((t-u.phaseStart)/u.phaseDuration),n=ge(e),r=X(e/he),i=r*r*(3-2*r),a=Z(Math.hypot(u.startX,u.startY),le+O*n,i),o=J(u,t,s.orbitSpeedScale,s.wobbleScale),c=Math.hypot(o.x,o.y),l=c>1e-4?o.x/c:Math.cos(u.phaseOffset),d=c>1e-4?o.y/c:Math.sin(u.phaseOffset);h=l*a,g=d*a,_=q,v=Z(1,Z(.78,1,X(n)),i),!u.snapFired&&e>=.42&&(u.snapFired=!0,p?.(Math.min(.4,.18+.22*D)));break}}let T=i[c];T.x=h,T.y=g,T.radius=b*v,T.opacity=_*(d.get(u)??1),T.fissioning=u.fissioning}}function b(){for(let e of r)e.phaseOffset+=(n()-.5)*.6,e.pertXPhase+=n()*Math.PI,e.pertYPhase+=n()*Math.PI}function x(e){n=E(D(e+`goo`))}function S(e){p=e}function C(){for(let e of r)if(e.phase!==`orbiting`)return!1;return!0}function w(e){let t=1/0;for(let e of r){let n=e.phaseStart+e.phaseDuration;n<t&&(t=n)}return t===1/0?e+3e4:t}return{sources:i,tick:y,nudge:b,reseed:x,onPinch:S,isQuiescent:C,nextEventMs:w,fading:()=>d.size>0}}var Ce=`#version 300 es

in vec2 aPosition;
out vec2 vUv;

void main() {
    vUv = 0.5 * (aPosition + 1.0);
    gl_Position = vec4(aPosition, 0.0, 1.0);
}`,we=`// --- SDF ---

float sdCircle(vec2 p, vec2 center, float radius) {
    return length(p - center) - radius;
}

// Value and gradient circle: returns vec3(d, dd/dx, dd/dy). The circle
// gradient is the UNIT radial direction (p - center)/length(p - center) (the
// eikonal property holds EXACTLY for a circle), guarded at the degenerate centre.
// This is the keystone of the analytic-gradient smin: carrying the gradient
// through the scene field DELETES the per-pixel 4-tap normal (4 full sceneDist
// evals, each running 3-octave FBM + the sat/trail loops).
vec3 sdgCircle(vec2 p, vec2 center, float radius) {
    vec2 d = p - center;
    float len = length(d);
    vec2 grad = len > 1e-6 ? d / len : vec2(0.0, 1.0);
    return vec3(len - radius, grad);
}

// IQ 2024 quadratic-polynomial smin, NORMALIZED so k is a blend band in distance
// units. The k *= 4.0 pre-scale makes the h*h*k*0.25 poly's effective blend width
// equal to k (the un-normalized form's width was 0.25*k).
float sminQuadratic(float a, float b, float k) {
    k *= 4.0;
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
}

// IQ circular smin — a quarter-circle fillet at the seam (rounder than the
// quadratic). The k *= 1.0/(1.0-sqrt(0.5)) factor normalizes k to the same
// blend-band units so the merge axis swaps shape without re-tuning uSmoothK.
float sminCircular(float a, float b, float k) {
    k *= 1.0 / (1.0 - sqrt(0.5));
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - k * 0.5 * (1.0 + h - sqrt(1.0 - h * (h - 2.0)));
}

// Config-gated merge dispatch — uMerge 0 = quadratic, 1 = circular.
float smin(float a, float b, float k) {
    if (uMerge > 0.5) return sminCircular(a, b, k);
    return sminQuadratic(a, b, k);
}

// Value and gradient smin. a/b are vec3(dist, grad.xy); the blended
// gradient is mix(a.yz, b.yz, w) with the interpolation weight w the distance
// blend uses (IQ's vec2-smin insight). This propagates the analytic gradient
// through the merge so the surface normal reads the field gradient DIRECTLY — no
// finite-difference tap. The blend weight matches each variant.
vec3 sminQuadraticG(vec3 a, vec3 b, float k) {
    k *= 4.0;
    float h = max(k - abs(a.x - b.x), 0.0) / k;
    float m = h * h * k * 0.25;
    // h-weight that selects which surface dominates (0 → a, 1 → b).
    float w = (a.x < b.x) ? 0.5 * h * h : 1.0 - 0.5 * h * h;
    float dist = min(a.x, b.x) - m;
    vec2 grad = mix(a.yz, b.yz, w);
    return vec3(dist, grad);
}

vec3 sminCircularG(vec3 a, vec3 b, float k) {
    k *= 1.0 / (1.0 - sqrt(0.5));
    float h = max(k - abs(a.x - b.x), 0.0) / k;
    float m = k * 0.5 * (1.0 + h - sqrt(1.0 - h * (h - 2.0)));
    float w = (a.x < b.x) ? 0.5 * h : 1.0 - 0.5 * h;
    float dist = min(a.x, b.x) - m;
    vec2 grad = mix(a.yz, b.yz, w);
    return vec3(dist, grad);
}

vec3 sminG(vec3 a, vec3 b, float k) {
    if (uMerge > 0.5) return sminCircularG(a, b, k);
    return sminQuadraticG(a, b, k);
}`,Te=`// --- Noise ---

float hash21(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

// IQ analytic-derivative gradient noise — value in .x, ANALYTIC gradient
// (d/dx, d/dy) in .yz, from one eval. The quintic fade has a continuous 2nd
// derivative so the gradient is smooth (a cubic smoothstep fade would crease it).
// (Inigo Quilez, https://iquilezles.org/articles/gradientnoise/.)
vec3 noised(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    // Quintic fade + its derivative.
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);

    // Per-corner gradient vectors from the hash (centred to [-1, 1]).
    vec2 ga = -1.0 + 2.0 * vec2(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(7.3, 0.0)));
    vec2 gb = -1.0 + 2.0 * vec2(hash21(i + vec2(1.0, 0.0)), hash21(i + vec2(8.3, 0.0)));
    vec2 gc = -1.0 + 2.0 * vec2(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(7.3, 1.0)));
    vec2 gd = -1.0 + 2.0 * vec2(hash21(i + vec2(1.0, 1.0)), hash21(i + vec2(8.3, 1.0)));

    float va = dot(ga, f - vec2(0.0, 0.0));
    float vb = dot(gb, f - vec2(1.0, 0.0));
    float vc = dot(gc, f - vec2(0.0, 1.0));
    float vd = dot(gd, f - vec2(1.0, 1.0));

    // Value, remapped to [0,1] so it drops in as the valueNoise.
    float n = va + u.x * (vb - va) + u.y * (vc - va) + u.x * u.y * (va - vb - vc + vd);
    float value = 0.5 + 0.5 * n;

    // Analytic gradient (chain rule through the bilinear blend + the fade).
    vec2 grad =
        ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd) +
        du * (vec2(u.y, u.x) * (va - vb - vc + vd) + vec2(vb, vc) - va);
    return vec3(value, 0.5 * grad);
}

// Rotated-octave FBM over the analytic gradient noise: a fixed ~0.5 rad 2x2
// rotation between octaves breaks the axis-aligned banding. The rotation CONSTANT
// is spliced from the shared chunk; the loops below
// stay blob-local (param octaves + the LIQUID lacunarity/persistence, per §3a).`,Ee=1.8,De=.42,Oe=`float fbm(vec2 p, int octaves) {
    float value = 0.0;
    float amp = 0.5;
    float freq = 1.0;
    for (int i = 0; i < 4; i++) {
        if (i >= octaves) break;
        value += amp * noised(p * freq).x;
        p = FBM_ROT * p;
        freq *= ${Ee.toFixed(1)};
        amp *= ${De.toFixed(2)};
    }
    return value;
}

// FBM with analytic gradient. Returns vec3(value, ∂/∂x, ∂/∂y). The
// gradient accumulates noised()'s analytic gradient per octave, chain-ruled
// through the per-octave frequency scale AND the FBM_ROT rotation: octave i samples
// at R^i · (freq·p), so the gradient w.r.t. the ORIGINAL p picks up freq and
// the accumulated rotation transpose (R^T)^i. The keystone feed for the
// analytic surface normal — it DELETES the per-pixel 4-tap finite difference.
vec3 fbmG(vec2 p, int octaves) {
    float value = 0.0;
    vec2 grad = vec2(0.0);
    float amp = 0.5;
    float freq = 1.0;
    // The accumulated octave rotation R^i — its transpose maps the i-th octave's
    // local gradient back into the ORIGINAL p frame. Seeded at identity (octave 0).
    mat2 rotAccum = mat2(1.0, 0.0, 0.0, 1.0);
    vec2 pp = p;
    for (int i = 0; i < 4; i++) {
        if (i >= octaves) break;
        vec3 n = noised(pp * freq);
        value += amp * n.x;
        // d(value)/dp = amp · freq · (R^i)^T · noised.yz  (the rotated chain rule).
        grad += amp * freq * (transpose(rotAccum) * n.yz);
        pp = FBM_ROT * pp;
        freq *= ${Ee.toFixed(1)};
        amp *= ${De.toFixed(2)};
        rotAccum = FBM_ROT * rotAccum;
    }
    return vec3(value, grad);
}

// One domain-warp pass with the ANALYTIC GRADIENT carried (warp-Jacobian
// APPROXIMATION per the SOTA deepening [2]: the warp is low-frequency, so the
// gradient of the OUTER fbm dominates and the warp-offset Jacobian is dropped —
// the error is sub-perceptible and full autodiff is overfit for one blob).
vec3 fbmWarpedG(vec2 p, int octaves, float warpAmp) {
    if (warpAmp <= 0.0) return fbmG(p, octaves);
    vec2 q = vec2(fbm(p + vec2(0.0, 0.0), octaves), fbm(p + vec2(5.2, 1.3), octaves));
    return fbmG(p + warpAmp * (q - 0.5), octaves);
}
`,ke=`// Edit #4's gamut step — hue-preserving inward chroma clamp. If the linear result
// is out of [0,1], bisect chroma toward 0 (L + h fixed) until in gamut. Preserves
// hue exactly (only C shrinks). 16 steps resolve C to < 2^-16 of its span.
bool inGamut(vec3 lin) {
    return all(greaterThanEqual(lin, vec3(0.0))) && all(lessThanEqual(lin, vec3(1.0)));
}
vec3 gamutClampOklch(vec3 lch) {
    vec3 lin = oklabToLinearSrgb(oklchToOklab(lch));
    if (inGamut(lin)) return lch;
    float lo = 0.0;
    float hi = lch.y;
    for (int i = 0; i < 16; i++) {
        float mid = 0.5 * (lo + hi);
        vec3 test = vec3(lch.x, mid, lch.z);
        if (inGamut(oklabToLinearSrgb(oklchToOklab(test)))) {
            lo = mid;
        } else {
            hi = mid;
        }
    }
    return vec3(lch.x, lo, lch.z);
}`,Ae=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uBaseColor;

// Multi-stop palette — 2-4 in-family OKLCh stops (uploaded GAMMA sRGB, like
// uBaseColor). uStopCount <= 1 falls back to uBaseColor (the single-color default,
// zero regression). MAX_BLOB_STOPS is a compile-time #define.
#define MAX_BLOB_STOPS 4
uniform int uStopCount;
uniform vec3 uPalette[MAX_BLOB_STOPS];

// Pointer
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uPointerAttraction;
uniform float uPointerStrength;

// Main body
uniform float uBodyRadius;

// Pulsation
uniform float uPulsePhase;
uniform float uPulseAmp;

// Surface noise
uniform float uNoiseAmp;
uniform float uNoiseFreq;
uniform float uNoiseSpeed;

// Gooey
uniform float uSmoothK;
uniform float uMerge;   // 0 = quadratic smin, 1 = circular smin (rounder menisci)

// The stripped-surface gate. 1.0 = the flat shadowless fill-only floor; 0.0 = the
// dressed pipeline. It is derived from the single uMorphT surface scalar.
uniform float uStage;

// The blob-to-meatball shading-morph scalar. 0.0 = the flat blob
// fill (byte-identical to the STAGE-1 floor), 1.0 = the fully-dressed lit meatball; the
// in-between LERPS the surface shading (NOT the geometry — the smin field is shared). The
// renderer clamps it from config.morphT. Animating 0 to 1 gets the live morph.
uniform float uMorphT;

// The pre-FBM bounding-discard radius in UV space. main() early-outs
// to a transparent write for any fragment OUTSIDE this radius BEFORE the two 3-octave
// FBM calls + the OKLCh round-trip. The renderer uploads it PADDED by every
// outward-expanding term (body + eccentric orbit + sat radius + smin band + FBM edge
// amplitude + click-pulse + a lean/squash safety pad) so it NEVER clips the wet
// meniscus (IQ: inflate the bound to match any outward op).
uniform float uMaxReach;

// Membrane — domain-warp strength on the FBM edge displacement (0 = plain fbm).
uniform float uWarpAmp;

// Lit glass surface — gated behind uLit so the flat fill stays default.
uniform float uLit;             // 0 = flat fill (default), 1 = lit droplet
uniform vec3 uRimColor;         // Fresnel rim tint (GAMMA sRGB, via the /color leaf)
uniform vec3 uLightDir;         // normalized light direction (x, y, z)
uniform float uSpecStrength;    // Blinn-Phong specular weight
uniform float uSpecShininess;   // specular exponent (16-64, tight glint)
uniform float uRimPower;        // Fresnel/Schlick exponent (~2-3)
uniform float uRimStrength;     // Fresnel rim weight

// The procedural 2D SDF soft-shadow march, the GLSL twin of
// the WGSL res.z/res.w lanes). uShadow gates the IQ rmshadows soft contact shadow that
// FOLLOWS the irregular silhouette; uShadowSoftness is the penumbra hardness (4-48).
uniform float uShadow;          // 0 = no shadow, 1 = the soft contact shadow ON
uniform float uShadowSoftness;  // penumbra hardness (inverse light-source size, 4-48)

// Iridescence + fake subsurface — translucent-gel read.
uniform float uIridescence;     // warm-pearl rim sheen weight (0 = off)
uniform float uIridHue;         // base hue (radians) the cosine palette biases toward (warm)
uniform float uIridSpeed;       // animated-thickness scroll for the iridescent t
uniform float uSssScale;        // fast-SSS back-light weight
uniform float uSssPower;        // fast-SSS exponent
uniform float uCoreGlow;        // thickness-driven inner-luminosity lift

// Color perturbation (perceptually uniform — OKLCh L/C/h)
uniform float uHueRange;        // degrees of hue swing (converted to radians)
uniform float uSatShift;        // OKLCh chroma swing
uniform float uBrightnessShift; // OKLCh lightness bias
uniform float uColorNoiseFreq;
uniform float uColorNoiseSpeed;

// Satellites (max 4)
#define MAX_SATS 4
uniform int uSatCount;
uniform vec2 uSatPos[MAX_SATS];
uniform float uSatRadius[MAX_SATS];
uniform float uSatOpacity[MAX_SATS];

// The per-satellite explicit-shade seam widens the GL color contract for the hero blob.
// uSatColorActive == 0 is the default (the derived
// palette shade, UNCHANGED): blendSatColor() early-returns and touches
// nothing. When a consumer supplies explicit per-satellite shades (uSatColor[i], GAMMA
// sRGB, at uSatColorAmt[i] weight — typically 1) the fragment blends the base palette
// OKLCh toward each satellite's shade, weighted by that satellite's smin-field proximity
// at this pixel. The body keeps the derived base (the ask is per-SATELLITE).
uniform int uSatColorActive;
uniform vec3 uSatColor[MAX_SATS];
uniform float uSatColorAmt[MAX_SATS];

// Pointer trail — a decaying-radius pseudopod toward the cursor. uTrail is a
// COMPILE-TIME-SIZED array (GLSL ES 3.00 forbids a uniform-sized array) with a
// DYNAMIC break on uTrailCount, mirroring the satellite loop. Later samples paint
// smaller metaballs (r *= 1 - i/N) so the trail tapers into a tail.
#define TRAIL_N 15
uniform int uTrailCount;
uniform vec2 uTrailPos[TRAIL_N];
uniform float uTrailRadius[TRAIL_N];

// Velocity-driven volume-preserving squash-and-stretch.
uniform vec2 uVelocity;   // smoothed pointer velocity (motion direction + speed)
uniform float uStretch;   // squash-stretch magnitude (0 = off)

const float PI = 3.141592653589793;
`,je=`
`,Me=Ae+je+Te+`
${N}

`+Oe+je+we+`

// --- Color (Ottosson OKLab/OKLCh — value.js EXACT constants, transposed) ---
//
// The OETF (srgbToLinear/linearToSrgb) + the four Ottosson matrices + their space
// conversions are spliced from src/composables/glass/procedural/color.glsl.ts.
// They live there
// ONCE so the OETF can never diverge from aurora's; the line-for-line TS port
// (__tests__/metaball-color.glsl-port.ts) mirrors that chunk. The gamut-clamp
// below stays blob-local (aurora has no in-shader OKLCh path).
${k}
${j}

`+ke+`

// De-synced breath. The body throb was a single sin(uPulsePhase), a
// mechanical pulse that re-syncs every cycle. Three DETUNED sines at IRRATIONAL
// frequency ratios (1, 0.13/0.09 ≈ 1.444, 0.31) never re-phase, so the membrane
// breathes like a living creature (an asymmetric slower-exhale calm band) rather
// than a metronome. Normalized so the composite stays in ~[-1, 1].
float breath(float phase) {
    return (sin(phase)
          + 0.5 * sin(phase * 1.4444 + 1.7)
          + 0.28 * sin(phase * 0.31 + 4.1)) / 1.78;
}

// The composite SDF field with its analytic gradient, returned as
// vec3(dist, ∂d/∂x, ∂d/∂y). The domain-warped body membrane smin-merged with the
// satellites + trail; the gradient propagates through sminG's mix(a.yz, b.yz, h)
// so the surface normal reads the field gradient DIRECTLY (the 4-tap finite
// difference is DELETED — its 4 full evals per lit pixel are gone).
//
// The ANISOTROPIC SQUASH (volume-preserving stretch) is a linear map
// bodyUv = D·R·uv (R rotates world→(motion-axis, perp); D = diag(1/sa, sa)). The
// body field's gradient is computed in bodyUv space, so it MUST be transformed back
// to uv space by M^T = R^T·D (the inverse-transpose handling the SOTA-deepening [2]
// warns the 4-tap did implicitly by sampling in screen space).
vec3 sceneDistG(vec2 uv) {
    // De-synced pulsing body radius.
    float bodyR = uBodyRadius + breath(uPulsePhase) * uPulseAmp;

    // Velocity-driven, volume-preserving squash-and-stretch with saturated amplitude.
    // sa is the stretch along motion, exactly 1/sa perpendicular (area-preserving).
    // The basis (ax, perp) is captured so the gradient can be transformed back below.
    //
    // The form sa = 1 + speed*uStretch rode an UNBOUNDED critically-damped spring
    // velocity (O(5-8)/s on a fast flick) -> sa ~ 1.78-2.25x elongation, a violent
    // taffy-pull. A tanh saturation sa = 1 + tanh(speed*k)*uStretch caps the elongation
    // at 1 + uStretch (~1.5x at the default stretch 0.5) no matter how fast the flick —
    // the fastest flick reads as a lively bounce, never a rubber-band snap (the standard
    // volume-preserving squash-and-stretch restraint). k = 1.6 keeps the tanh in its
    // near-linear regime for a slow drag (the gentle squash still reads) and saturates
    // only the fast flick.
    vec2 bodyUv = uv;
    vec2 ax = vec2(1.0, 0.0);
    vec2 perp = vec2(0.0, 1.0);
    float sa = 1.0;
    float speed = length(uVelocity);
    bool squashed = uStretch > 0.0 && speed > 1e-4;
    if (squashed) {
        ax = uVelocity / speed;
        perp = vec2(-ax.y, ax.x);
        sa = 1.0 + tanh(speed * 1.6) * uStretch;
        bodyUv = vec2(dot(uv, ax) / sa, dot(uv, perp) * sa);
    }

    // Domain-warped FBM displacement WITH its analytic gradient (the warp-Jacobian
    // approximation per [2]). disp = (noiseVal - 0.5) · uNoiseAmp; its gradient in
    // bodyUv space is uNoiseAmp · uNoiseFreq · fbmGrad (the uNoiseFreq chain factor
    // from the bodyUv·uNoiseFreq argument).
    vec3 fbmv = fbmWarpedG(bodyUv * uNoiseFreq + uTime * uNoiseSpeed, 3, uWarpAmp);
    float bodyDisplacement = (fbmv.x - 0.5) * uNoiseAmp;
    vec2 dispGradBody = uNoiseAmp * uNoiseFreq * fbmv.yz;

    // Body circle WITH gradient (in bodyUv space). The displaced radius subtracts
    // the displacement, so the body gradient is circleGrad - dispGrad (sign per
    // [2]: d = circleDist - displacement ⇒ grad = circleGrad - dispGrad).
    vec3 bodyG = sdgCircle(bodyUv, vec2(0.0), bodyR + bodyDisplacement);
    vec2 bodyGradBody = bodyG.yz - dispGradBody;

    // Transform the body gradient back to uv space: g_uv = R^T · D · g_body, i.e.
    // scale by D = diag(1/sa, sa) in the (ax, perp) frame then reconstruct in world.
    vec2 bodyGradUv;
    if (squashed) {
        vec2 scaled = vec2(bodyGradBody.x / sa, bodyGradBody.y * sa);
        bodyGradUv = scaled.x * ax + scaled.y * perp;
    } else {
        bodyGradUv = bodyGradBody;
    }
    vec3 d = vec3(bodyG.x, bodyGradUv);

    // Satellites — smin-merged into the body (uMerge selects quadratic/circular).
    for (int i = 0; i < MAX_SATS; i++) {
        if (i >= uSatCount) break;
        vec3 satG = sdgCircle(uv, uSatPos[i], uSatRadius[i]);
        satG.x += (1.0 - uSatOpacity[i]) * 0.3;
        d = sminG(d, satG, uSmoothK);
    }

    // Pointer trail — a decaying-radius pseudopod reaching toward the cursor,
    // smin-merged so it stretches an elastic limb and snaps back.
    for (int i = 0; i < TRAIL_N; i++) {
        if (i >= uTrailCount) break;
        vec3 trailG = sdgCircle(uv, uTrailPos[i], uTrailRadius[i]);
        d = sminG(d, trailG, uSmoothK);
    }
    return d;
}

// The analytic surface normal. The field gradient grad2d arrives
// DIRECTLY from sceneDistG (no 4-tap). The smin field is sub-unit (the CD family
// |grad| ≤ 1) so the gradient is NOT unit-length — normalize() before the dome
// lift (the unit contract is on the FINAL lifted normal N, not the raw field
// gradient). The Z dome: 'interior' is the normalized depth inward from the rim
// (-d/bodyR); z = sqrt(1 - (1 - interior)^2) is the unit half-sphere profile (flat
// centre, steep rim). N tilts outward along the field gradient near the rim and
// points at the viewer deep inside.
vec3 surfaceNormalFromGrad(vec2 grad2d, float d, float bodyR) {
    vec2 g = normalize(grad2d + vec2(1e-6));
    float interior = clamp(-d / max(bodyR, 1e-4), 0.0, 1.0);
    float z = sqrt(max(0.0, 1.0 - (1.0 - interior) * (1.0 - interior)));
    return normalize(vec3(g * (1.0 - z), z) + vec3(0.0, 0.0, 1e-6));
}

// The 2D SDF soft-shadow march (IQ rmshadows improved penumbra,
// research/viz/goo-blob.md §2.3, §5). The GLSL twin of the WGSL softShadow2D — a procedural
// soft contact shadow FOLLOWING the irregular metaball silhouette (NOT a hard disc/box
// shadow). Marches from ro along rd (the in-plane projection of uLightDir),
// accumulating the closest miss via the Aaltonen penumbra (y = h*h/(2*ph) + d =
// sqrt(h*h - y*y)) that kills the banding the naive res = min(res, h/(w*t)) shows. CHEAP:
// 24 steps, re-uses the SAME sceneDistG().x field (NO separate field re-eval, NO FBO/
// multi-pass — the procedural field needs none). w is the penumbra hardness (inverse
// light-source size -> uShadowSoftness). Derivative-FREE. Returns 1.0 (lit) -> 0.0 (occluded).
float softShadow2D(vec2 ro, vec2 rd, float mint, float maxt, float w) {
    float res = 1.0;
    float ph = 1e20;
    float t = mint;
    for (int i = 0; i < 24; i++) {
        if (t >= maxt) break;
        float h = sceneDistG(ro + rd * t).x;
        if (h < 0.001) return 0.0;
        float y = h * h / (2.0 * ph);
        float dd = sqrt(max(h * h - y * y, 0.0));
        res = min(res, dd / (w * max(0.001, t - y)));
        ph = h;
        t += h;
    }
    return clamp(res, 0.0, 1.0);
}

// Sample the multi-stop palette at t in [0,1], interpolating adjacent
// stops in OKLab with a MIDPOINT CHROMA-BUMP (a linear OKLab mix of a vivid pair
// dips chroma through grey; the bump lifts it back). Falls back to uBaseColor when
// uStopCount <= 1. Returns an OKLCh stop [L, C, h(rad)].
vec3 samplePaletteOklch(float t) {
    if (uStopCount <= 1) return oklabToOklch(srgbToOklab(uBaseColor));
    float n = float(uStopCount);
    float ft = clamp(t, 0.0, 1.0) * (n - 1.0);
    int i0 = int(floor(ft));
    int i1 = min(i0 + 1, uStopCount - 1);
    float f = ft - float(i0);
    // Fetch adjacent stops (uPalette is gamma sRGB) → OKLab.
    vec3 labA = srgbToOklab(uPalette[i0]);
    vec3 labB = srgbToOklab(uPalette[i1]);
    vec3 lab = mix(labA, labB, f);
    vec3 lch = oklabToOklch(lab);
    // Midpoint chroma-bump: a bell (peaks at f=0.5) lifts C off the grey midpoint.
    lch.y += 0.03 * sin(PI * f);
    return lch;
}

// The per-satellite explicit-shade blend widens the GL color contract for the hero blob.
// It is off by default: uSatColorActive == 0 returns oklch
// UNCHANGED (uniform control flow, zero cost). When ON, each
// satellite carrying a positive uSatColorAmt tints the fragments in its smin-field
// neighbourhood toward its explicit shade — mixed in OKLab (the samplePaletteOklch
// convention; no hue wrap). The proximity weight rides the SAME opacity-inflated distance
// the sceneDistG satellite term uses, so a fading satellite's tint fades with it. The
// body keeps the derived palette base (no uBodyColor fork — the ask is per-SATELLITE).
vec3 blendSatColor(vec3 oklch, vec2 uv) {
    if (uSatColorActive == 0) return oklch;
    vec3 lab = oklchToOklab(oklch);
    for (int i = 0; i < MAX_SATS; i++) {
        if (i >= uSatCount) break;
        float amt = clamp(uSatColorAmt[i], 0.0, 1.0);
        if (amt <= 0.0) continue;
        // Proximity: 1 well inside satellite i, fading to 0 across the smin band. The
        // opacity-inflated distance matches sceneDistG's satellite term.
        float di = sdCircle(uv, uSatPos[i], uSatRadius[i]) + (1.0 - uSatOpacity[i]) * 0.3;
        float w = (1.0 - smoothstep(-uSatRadius[i], uSmoothK, di)) * amt;
        lab = mix(lab, srgbToOklab(uSatColor[i]), clamp(w, 0.0, 1.0));
    }
    return oklabToOklch(lab);
}

void main() {
    vec2 uv = vUv - 0.5;

    // Pre-FBM bounding early-out. The oversized canvas (1.6x the
    // wrapper) runs the full fragment ALU — two 3-octave FBM evals + the OKLCh
    // round-trip + the lit/iridescence/SSS block — on a large transparent border
    // otherwise (~60% of the canvas is outside the droplet reach). Any fragment beyond
    // uMaxReach (the PADDED worst-case painted reach, uploaded so it never clips the
    // wet meniscus) writes transparent and returns BEFORE any of that work. This is a
    // transparent WRITE, NOT a GLSL discard: the pass is a pure premultiplied blend
    // with no depth, and discard disables the tiled-renderer fast path on mobile GPUs.
    // No fwidth is computed before the return, so there is no
    // derivative-in-non-uniform-control-flow hazard (the kept pixels compute their own
    // fwidth normally below). The pad covers the pointer-lean uv shift, so testing the
    // pre-deform uv is safe.
    if (dot(uv, uv) > uMaxReach * uMaxReach) {
        fragColor = vec4(0.0);
        return;
    }

    // Pointer deformation — honor the SIGN of uPointerAttraction: a positive
    // attraction leans the body IN toward the cursor, a negative shies it AWAY. The
    // signed influence flows straight into the UV shift (no hardcoded repulsion).
    //
    // The sign was inverted in the rendered result. The
    // sample-shift sign here was uv -= dir*influence; the live readback (an attraction
    // sweep over a HELD pointer) measured the body shifting MORE toward the cursor as
    // attraction went MORE NEGATIVE (a=-1 -> +0.081, a=0 -> +0.063, a=+1 -> +0.042) —
    // exactly inverted: a shy-away -1 LUNGED at the cursor, a lean-in +1 pulled back.
    // pointerDir = uPointer - uv is the toward-pointer direction in SAMPLE space; to
    // MOVE the rendered body TOWARD the pointer the sample must shift ALONG pointerDir
    // (sample the field from where the pointer is), so the sign is uv += dir*influence.
    // A positive attraction now shifts the body toward the cursor (leans in), a negative
    // shifts it away (shies) — the sign the comment + the demo slider always promised,
    // now true in the render.
    //
    // The falloff radius narrows from 0.65 to 0.5 for a calmer lean.
    // The REDRESS widened it to 0.65 to clear a synthetic floor; the live π-lane
    // read the result as a LUNGE. The drama lives in the STRENGTH (pointerStrength,
    // dropped to 0.18 in types.ts), NOT the falloff — the falloff's job is purely to keep
    // the lean COHERENT across the creature so the body, satellites and trail all tilt
    // toward the cursor as ONE. At 0.5 the body (sitting ≈0.2 uv from the cursor on a
    // hover-flick) is still well inside the cutoff, so the whole creature tilts as one —
    // a gentle, coherent "it notices you" lean rather than the body lunging a body-width.
    if (uPointerActive > 0.5) {
        vec2 pointerDir = uPointer - uv;
        float pointerDist = length(pointerDir);
        float influence = smoothstep(0.5, 0.0, pointerDist) * uPointerAttraction * uPointerStrength;
        uv += normalize(pointerDir + 1e-6) * influence;
    }

    // The de-synced pulsing body radius — also reused below for the inner-glow scale.
    float bodyR = uBodyRadius + breath(uPulsePhase) * uPulseAmp;

    // Composite domain-warped membrane field with its analytic gradient.
    vec3 scene = sceneDistG(uv);
    float d = scene.x;
    vec2 fieldGrad = scene.yz;

    // Edit #1 — fwidth-based anti-aliased edge: derive the smoothstep half-width
    // from the SDF screen-space gradient so the edge stays ~1px regardless of zoom.
    float aa = max(fwidth(d), 1e-6);
    float alpha = 1.0 - smoothstep(-aa, aa, d);

    if (alpha < 0.001) {
        fragColor = vec4(0.0);
        return;
    }

    // Edit #4 — perceptually-uniform OKLCh variation. Gamma base → linear → OKLab
    // → OKLCh; perturb L/C/h; OKLCh → OKLab → linear; hue-preserving gamut clamp.
    // The base is the multi-stop palette sample — distributed across the
    // body/satellites by the color noise field — or uBaseColor when single-stop.
    float colorNoise = fbm(uv * uColorNoiseFreq + uTime * uColorNoiseSpeed, 3);
    vec3 oklch = samplePaletteOklch(colorNoise);
    // per-satellite explicit shade (default no-op at uSatColorActive == 0).
    oklch = blendSatColor(oklch, uv);

    oklch.z += (colorNoise - 0.5) * uHueRange * (PI / 180.0);     // hue swing, radians
    oklch.y = max(oklch.y + (colorNoise - 0.5) * uSatShift, 0.0); // chroma swing
    oklch.x = clamp(oklch.x + uBrightnessShift, 0.0, 1.0);        // lightness bias

    // ── Blob-to-meatball shading morph (uMorphT) ────────────────────────────
    // The user #1 ask: the goo should MORPH BLOB and MEATBALL from one to another
    // with a continuous in-between, not a hard cut. The key fact: the body
    // GEOMETRY is IDENTICAL across blob/meatball (the smin SDF field, the satellites,
    // the fwidth-AA — all computed ABOVE, before this gate). ONLY the SURFACE shading
    // (flat fill vs lit/shadow/iridescence/SSS) differs. So the morph is a uMorphT
    // scalar LERPING the SHADING — NOT a geometry rebuild, NOT a path interpolation.
    //
    //   uMorphT = 0  -> the flat warm-cream blob (the STAGE-1 floor);
    //   uMorphT = 1  -> the lit meatball (the full STAGE-2 dressing);
    //   0 < uMorphT < 1 -> the CONTINUOUS in-between (the morph the user asked for).
    //
    // uMorphT is the single clamped config surface axis; a consumer ANIMATING
    // config.morphT 0..1 gets the live morph. The smin field is
    // byte-UNTOUCHED (the geometry is shared — that is the whole point).
    //
    // The flat color is computed ALWAYS (cheap); the EXPENSIVE dressing (the soft-shadow
    // secondary march) is gated uMorphT > 0.0 so a pure blob pays ZERO shadow-march
    // cost (the SLOW-fix discipline — a flat blob is as cheap as an early-return).
    float morphT = clamp(uMorphT, 0.0, 1.0);

    // STAGE-1 flat fill — the warm-cream blob color, off the PRE-dressing oklch (the
    // dressing mutates oklch below, so the flat read must snapshot it here).
    vec3 flatOkl = gamutClampOklch(oklch);
    vec3 flatLin = oklabToLinearSrgb(oklchToOklab(flatOkl));
    vec3 flatRgb = clamp(linearToSrgb(flatLin), 0.0, 1.0);

    // If we are fully flat (a pure blob, morphT == 0), emit the flat fill + dither and
    // return — the byte-identical STAGE-1 floor, zero dressing cost.
    if (morphT <= 0.0) {
        float ign1 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        flatRgb = clamp(flatRgb + (ign1 - 0.5) / 255.0, 0.0, 1.0);
        fragColor = vec4(flatRgb * alpha, alpha);
        return;
    }

    // Surface normal from the analytic field gradient; the 4-tap is
    // deleted. Computed once here and reused by the iridescence, the
    // fake-SSS, and the lit glass block.
    vec3 N = surfaceNormalFromGrad(fieldGrad, d, bodyR);
    vec3 V = vec3(0.0, 0.0, 1.0);
    float thickness = clamp(-d / max(bodyR, 1e-4), 0.0, 1.0); // 0 at rim, ~1 deep in
    float fres = pow(1.0 - max(dot(N, V), 0.0), 2.5);          // rim-weighted angle

    // ── iridescence — warm-biased IQ cosine palette driving OKLCh HUE ──
    //
    // A thin-film-like sheen on the RIM (fres-weighted), NOT the cold-blue default:
    // an IQ cosine palette (a + b*cos(2pi(c*t + d))) maps the Fresnel/edge angle +
    // the FBM color field + an animated thickness onto a HUE OFFSET biased to the
    // warm arc (uIridHue), with the chroma clamped to a warm-pearl band so the rim
    // reads cream/gold (congruent with the warm-cream-glass identity). Mixed into
    // OKLCh BEFORE the gamut clamp. Default LOW.
    if (uIridescence > 0.0) {
        float t = fres + 0.3 * colorNoise + uTime * uIridSpeed;
        // Cosine palette in HUE space, centred on the warm uIridHue (~0.18 turn of
        // warm sweep so the sheen shimmers gold→peach, never swinging to cold blue).
        float iridHue = uIridHue + 0.18 * PI * cos(2.0 * PI * t);
        float w = fres * uIridescence;          // rim-weighted blend
        oklch.z = mix(oklch.z, iridHue, w);
        // Warm-pearl chroma cap: lift chroma toward a pale-pearl band, clamped.
        oklch.y = min(oklch.y + 0.04 * w, oklch.y + 0.08);
        oklch.x = min(oklch.x + 0.05 * w, 1.0); // a touch brighter at the sheen
    }

    // ── fake subsurface translucency — thickness inner-glow + back-light ──
    //
    // A bright translucent CORE fading to a light-leaking EDGE (the -d ramp) plus
    // the fast-SSS back-light (light wrapping through the thin rim). Both lift OKLCh
    // L and warm the hue, consuming the normal. In OKLCh before the gamut clamp.
    if (uCoreGlow > 0.0 || uSssScale > 0.0) {
        // Beer-Lambert inner luminosity uses a saturating 1 - exp(-k·thickness)
        // curve — a flat thick core with a fast warm rim falloff — NOT the linear
        // coreGlow·thickness ramp (which over-brightens deep interiors). k ≈ 3 reads
        // as glass depth.
        oklch.x = min(oklch.x + uCoreGlow * (1.0 - exp(-3.0 * thickness)), 1.0);
        // Fast-SSS back-light: light wrapping through the thin (low-thickness) rim.
        vec3 L = normalize(uLightDir + vec3(1e-6));
        float back = pow(clamp(dot(V, -(L + N * thickness)), 0.0, 1.0), uSssPower);
        float sss = back * uSssScale * (1.0 - thickness);
        oklch.x = min(oklch.x + sss, 1.0);
        // Warm the THIN leaking rim only (scale by 1 - thickness): the SSS hue-warm
        // shift rides the rim, not the core; only the thin rim warms.
        oklch.z += sss * 0.1 * (1.0 - thickness);
    }

    // ── Soft contact shadow (the GLSL twin) ─────────────────────────────────
    //    A procedural
    //    soft shadow FOLLOWING the irregular silhouette: march from this fragment's uv
    //    toward the in-plane projection of uLightDir; where the metaball field occludes the
    //    light, DARKEN the OKLCh L — a soft grounded contact band under the dome
    //    (PROCEDURAL, silhouette-following, unlike the static CSS gel-dome drop-shadow).
    //    Rim-weighted (1 - thickness) so the lit interior stays bright. Gated uShadow > 0.5;
    //    morphT=0 ships shadowless via the uStage early-return above. ──
    if (uShadow > 0.5) {
        vec2 L2 = normalize(uLightDir.xy + vec2(1e-6));
        float sh = softShadow2D(uv, L2, max(aa, 0.004), bodyR * 1.5, max(uShadowSoftness, 4.0));
        // The contact band sits on the LOWER rim (the side AWAY from the light), gated by
        // the away-facing rim weight + a thin-rim Gaussian band (peak thickness ≈ 0.18) so
        // the deep-lit interior + the light-facing edge stay BRIGHT (the warm-cream body
        // mean and floor hold). The 0.20 cap is a soft grounding.
        float away = clamp(-dot(normalize(fieldGrad + vec2(1e-6)), L2), 0.0, 1.0);
        float band = exp(-pow((thickness - 0.18) / 0.16, 2.0));
        float shadowDarken = (1.0 - sh) * away * band * 0.20;
        oklch.x = max(oklch.x - shadowDarken, 0.0);
    }

    oklch = gamutClampOklch(oklch);

    vec3 lin = oklabToLinearSrgb(oklchToOklab(oklch));

    // ── lit glass surface — Blinn-Phong glint + Fresnel rim, in LINEAR ──
    //
    // The lit terms enter lin in LINEAR space BEFORE the OETF (linearToSrgb)
    // and BEFORE the * alpha premultiply — a post-OETF apply double-gammas the
    // highlight and fringes the premultiplied edge (the named A5/A2 trap). The
    // prior flat inner-glow lift is SUBSUMED by the Fresnel rim (the curvature
    // read now comes from the surface normal, not a flat smoothstep). Gated behind
    // uLit so the flat fill stays the default (zero regression).
    if (uLit > 0.5) {
        // N, V, thickness are already computed in main() (reused by iridescence/SSS).
        vec3 L = normalize(uLightDir + vec3(1e-6)); // light direction
        vec3 H = normalize(L + V);                  // Blinn-Phong half-vector

        // Warm-cream specular glint — a near-white OKLCh TINT (L~0.97, C~0.03,
        // hue~85°) routed through the SAME spliced OKLCh matrices, NOT hardcoded
        // sRGB white (pure white reads cheap-CG). Linearized for the linear add.
        vec3 warmCream = oklabToLinearSrgb(oklchToOklab(vec3(0.97, 0.03, radians(85.0))));

        // Energy-conserving Blinn-Phong: the (shininess+2)/8 factor
        // DECOUPLES shininess from strength (without it, raising shininess dims the
        // glint, so the two knobs fight). SPECULAR ANTIALIASING: the FBM membrane
        // makes the normal vary fast, so a tight glint (16-64) STROBES on small
        // dock-grid blobs. Widen the effective lobe where the normal varies
        // (Toksvig-style fwidth clamp) — drop shininess, NOT raise it. nVar reads
        // the screen-space normal derivative; a high-variance pixel softens the
        // exponent so the glint stays stable.
        float nVar = length(fwidth(N));
        float shininess = uSpecShininess / (1.0 + 24.0 * nVar);
        float energyNorm = (shininess + 2.0) / 8.0;
        float spec = pow(max(dot(N, H), 0.0), shininess) * uSpecStrength * energyNorm;

        // Fresnel/Schlick rim — fed uRimColor (the --foreground warm rim via the
        // /color leaf). Foreground-aware minimum-contrast guard:
        // a var(--primary) blob in dark mode resolves a rim near the BODY color, so
        // the rim washes out (no contrast). When the rim's luminance sits too close
        // to the body's, the guard CHROMA-REDUCES and L-LIFTS the rim stop (a
        // perceptual move, NOT a re-tint) so the curved rim always reads. Computed in
        // OKLCh so the lift is perceptual.
        vec3 rimOkl = oklabToOklch(srgbToOklab(uRimColor));
        float bodyL = oklch.x; // the post-perturb body lightness
        float dL = abs(rimOkl.x - bodyL);
        // If the rim is within 0.22 L of the body, push it AWAY (lift if the body is
        // dark, the dark-mode primary case; the chroma-reduce keeps it neutral-warm).
        float lack = clamp((0.22 - dL) / 0.22, 0.0, 1.0);
        rimOkl.x = clamp(mix(rimOkl.x, (bodyL < 0.5 ? 0.92 : 0.18), lack), 0.0, 1.0);
        rimOkl.y *= mix(1.0, 0.5, lack); // chroma-reduce toward a pale pearl
        vec3 rimLin = oklabToLinearSrgb(oklchToOklab(rimOkl));

        float rimFres = pow(1.0 - max(dot(N, V), 0.0), uRimPower);
        float rim = rimFres * uRimStrength * (1.0 - 0.6 * thickness);

        // Combine the two warm highlights and add in LINEAR. max(spec, rim*scale)
        // keeps the glint from stacking on the rim into a blown hotspot.
        //
        // Clamp the linear highlight below unity before the add (the
        // belt-and-braces guard the re-derived specStrength makes rarely-binding but
        // never lets a worst-case normal blow to a hard white spot). The energy-
        // conserving Blinn-Phong CAN still spike on a grazing normal where the Toksvig
        // widen has not kicked in; capping the highlight magnitude at 0.85 (a contained
        // warm gleam, sub-unity) means the OETF clamp below can never crush a
        // pure-white pixel over the dome. The cap is on the highlight ALONE (not the
        // composited lin), so the body color underneath is untouched — it caps only
        // the additive catch-light's energy.
        vec3 highlight = max(warmCream * spec, rimLin * rim);
        highlight = min(highlight, vec3(0.85));
        lin += highlight;
    }

    vec3 rgb = clamp(linearToSrgb(lin), 0.0, 1.0); // MANDATORY OETF — closes the seam

    // ── Compose the blob-to-meatball shading morph ─────────────────────────
    // rgb is the fully-dressed meatball surface; flatRgb (snapshotted before the
    // dressing) is the flat blob fill. The morph is a CONTINUOUS lerp between them on
    // morphT — at morphT==1 it is byte-identical to the dressed meatball, and the
    // morphT==0 case already returned the flat fill above. The geometry (alpha/silhouette)
    // is shared, so only the SURFACE shading interpolates (the morph from one to
    // another). The dither below applies to the composited result.
    rgb = mix(flatRgb, rgb, morphT);

    // IGN dither: the low-chroma warm-cream dome bands on 8-bit
    // panels (visible Mach steps in the smooth L roll). Interleaved-gradient noise at
    // 1/255, applied AFTER linearToSrgb and BEFORE the *alpha premultiply (aurora
    // ships the same splice). A triangular ±0.5 LSB dither decorrelates the steps.
    float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    rgb = clamp(rgb + (ign - 0.5) / 255.0, 0.0, 1.0);

    // Edit #8 — premultiply AFTER the OETF: straight-alpha gamma → premultiplied.
    fragColor = vec4(rgb * alpha, alpha);
}`,Ne=`[GooBlob]`;function Pe(e){let t=A(e,e.VERTEX_SHADER,Ce,Ne),n=A(e,e.FRAGMENT_SHADER,Me,Ne),r=M(e,t,n,Ne);e.useProgram(r);let i=e.createVertexArray();e.bindVertexArray(i);let a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);let o=e.getAttribLocation(r,`aPosition`);e.enableVertexAttribArray(o),e.vertexAttribPointer(o,2,e.FLOAT,!1,0,0);let s={};for(let t of de)s[t]=e.getUniformLocation(r,t);let c=[],l=[],u=[],d=[],f=[];for(let t=0;t<4;t++)c.push(e.getUniformLocation(r,`uSatPos[${t}]`)),l.push(e.getUniformLocation(r,`uSatRadius[${t}]`)),u.push(e.getUniformLocation(r,`uSatOpacity[${t}]`)),d.push(e.getUniformLocation(r,`uSatColor[${t}]`)),f.push(e.getUniformLocation(r,`uSatColorAmt[${t}]`));let p=[],m=[];for(let t=0;t<15;t++)p.push(e.getUniformLocation(r,`uTrailPos[${t}]`)),m.push(e.getUniformLocation(r,`uTrailRadius[${t}]`));let h=[];for(let t=0;t<4;t++)h.push(e.getUniformLocation(r,`uPalette[${t}]`));return e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),{prog:r,vs:t,fs:n,vao:i,buf:a,locs:{U:s,satPosLocs:c,satRadLocs:l,satOpLocs:u,satColorLocs:d,satColorAmtLocs:f,trailPosLocs:p,trailRadLocs:m,paletteLocs:h}}}function Fe(e){let t=Math.max(0,Math.min(1,e.morphT));return{morphT:t,dressed:t>0}}function Ie(e,t,n){let{geometry:r,membrane:i,interaction:a}=e,o=i.noiseAmp*t.noiseAmp/.025,s=Math.max(0,B-r.bodyRadius-o),c=i.pulseAmp*t.pulseAmp/.015+n*a.clickImpulse;return{pulseAmp:Math.max(-s,Math.min(s,c))*z,noiseAmp:o*z}}function Le(e,t,n,r,i,a,o,s,c){let{U:l,satPosLocs:u,satRadLocs:d,satOpLocs:f,satColorLocs:p,satColorAmtLocs:m,trailPosLocs:h,trailRadLocs:g,paletteLocs:_}=r,{params:v,rgb:y,simTimeMs:b,timeSec:x,rim:S,stops:C,satColors:w}=c,{geometry:T,membrane:E,color:D,surface:O,interaction:k}=a;e.useProgram(t),e.bindVertexArray(n),e.uniform2f(l.uResolution,i.width,i.height),e.uniform1f(l.uTime,b/1e3),e.uniform3f(l.uBaseColor,y[0],y[1],y[2]);let A=Math.min(C.length,4);e.uniform1i(l.uStopCount,A);for(let t=0;t<4;t++){let n=_[t]??null,r=C[t];r?e.uniform3f(n,r[0],r[1],r[2]):e.uniform3f(n,y[0],y[1],y[2])}let j=+!!w.some(e=>!!e);e.uniform1i(l.uSatColorActive,j);for(let t=0;t<4;t++){let n=p[t]??null,r=m[t]??null,i=w[t];i?(e.uniform3f(n,i[0],i[1],i[2]),e.uniform1f(r,1)):(e.uniform3f(n,y[0],y[1],y[2]),e.uniform1f(r,0))}let M=o.pointer.value,N=k.pointerAttraction+v.pointerAttraction;e.uniform2f(l.uPointer,M.x*.5*z,M.y*.5*z),e.uniform1f(l.uPointerActive,+!!o.active.value),e.uniform1f(l.uPointerAttraction,N),e.uniform1f(l.uPointerStrength,k.pointerStrength*z);let P=Math.max(0,Math.min(1,N)),F=o.velocity.value;e.uniform2f(l.uVelocity,F.x*.5*z,F.y*.5*z),e.uniform1f(l.uStretch,k.stretch);let I=o.trailSources(T.satelliteRadius*.7*P);e.uniform1i(l.uTrailCount,I.count);for(let t=0;t<15;t++){let n=h[t]??null,r=g[t]??null,i=I.sources[t];i?(e.uniform2f(n,i.x*.5*z,i.y*.5*z),e.uniform1f(r,i.radius*z)):(e.uniform2f(n,0,0),e.uniform1f(r,0))}e.uniform1f(l.uBodyRadius,T.bodyRadius*z),e.uniform1f(l.uPulsePhase,x*E.pulseFreq*v.pulseFreq*Math.PI*2);let L=Ie(a,v,o.pulse.value);e.uniform1f(l.uPulseAmp,L.pulseAmp),e.uniform1f(l.uNoiseAmp,L.noiseAmp),e.uniform1f(l.uNoiseFreq,E.noiseFreq),e.uniform1f(l.uNoiseSpeed,E.noiseSpeed),e.uniform1f(l.uWarpAmp,E.warpAmp);let R=T.orbitRadius*1.2*(1+T.eccentricity),B=E.smoothK*v.smoothK,V=Math.max(0,R-T.satelliteRadius-T.bodyRadius),H=B>0?Math.min(1.25,1+V/B):1;e.uniform1f(l.uSmoothK,B*H*z),e.uniform1f(l.uMerge,+(E.merge===`circular`));let{morphT:U,dressed:W}=Fe(a);e.uniform1f(l.uMorphT,U),e.uniform1f(l.uStage,+(U<=0));let G=(a.surface.fissionAmp??0)>0?ce*1.12:0,ee=Math.max(R,G)+T.satelliteRadius,te=(Math.max(T.bodyRadius,ee)+B*H+E.noiseAmp*v.noiseAmp/.025+Math.abs(o.pulse.value)*k.clickImpulse)*z+.1;e.uniform1f(l.uMaxReach,te),e.uniform1f(l.uHueRange,D.hueRange+v.hueRange),e.uniform1f(l.uSatShift,D.satShift+v.satShift),e.uniform1f(l.uBrightnessShift,D.brightnessShift+v.brightnessShift),e.uniform1f(l.uColorNoiseFreq,D.colorNoiseFreq),e.uniform1f(l.uColorNoiseSpeed,D.colorNoiseSpeed),e.uniform1f(l.uLit,W&&O.lit?1:0),e.uniform3f(l.uRimColor,S[0],S[1],S[2]),e.uniform3f(l.uLightDir,O.lightDir[0],O.lightDir[1],O.lightDir[2]),e.uniform1f(l.uSpecStrength,O.specStrength),e.uniform1f(l.uSpecShininess,O.specShininess),e.uniform1f(l.uRimPower,O.rimPower),e.uniform1f(l.uRimStrength,O.rimStrength),e.uniform1f(l.uShadow,W&&O.shadow?1:0),e.uniform1f(l.uShadowSoftness,O.shadowSoftness),e.uniform1f(l.uIridescence,O.iridescence*v.iridScale),e.uniform1f(l.uIridHue,O.iridHue*(Math.PI/180)),e.uniform1f(l.uIridSpeed,O.iridSpeed),e.uniform1f(l.uSssScale,O.sssScale*v.iridScale),e.uniform1f(l.uSssPower,O.sssPower),e.uniform1f(l.uCoreGlow,O.coreGlow);let K=s.sources;e.uniform1i(l.uSatCount,K.length);for(let t=0;t<4;t++){let n=u[t]??null,r=d[t]??null,i=f[t]??null,a=K[t];a?(e.uniform2f(n,a.x*z,a.y*z),e.uniform1f(r,a.radius*z),e.uniform1f(i,a.opacity)):(e.uniform2f(n,0,0),e.uniform1f(r,0),e.uniform1f(i,0))}e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLES,0,6),e.bindVertexArray(null)}var Re=`
const MAX_SATS: i32 = 4;
const TRAIL_N: i32 = 15;
const MAX_BLOB_STOPS: i32 = 4;
const PI: f32 = 3.141592653589793;

// ── Uniforms (the typed-struct source-of-truth — see uniformBridgeWGPU.ts) ──
// Scalars packed into vec4 lanes; per-satellite, per-trail, per-palette rows packed
// into a vec4 so the array stride is the natural 16 bytes (no std140 stride trap — the
// parity-blowout suspect).
struct Uniforms {
  // s0: (uTime, uBodyRadius, uPulsePhase, uPulseAmp)
  s0: vec4<f32>,
  // s1: (uNoiseAmp, uNoiseFreq, uNoiseSpeed, uWarpAmp)
  s1: vec4<f32>,
  // s2: (uSmoothK, uMerge, uMaxReach, uLit)
  s2: vec4<f32>,
  // s3: (uSpecStrength, uSpecShininess, uRimPower, uRimStrength)
  s3: vec4<f32>,
  // s4: (uIridescence, uIridHue, uIridSpeed, uSssScale)
  s4: vec4<f32>,
  // s5: (uSssPower, uCoreGlow, uHueRange, uSatShift)
  s5: vec4<f32>,
  // s6: (uBrightnessShift, uColorNoiseFreq, uColorNoiseSpeed, uStretch)
  s6: vec4<f32>,
  // s7: (uPointerActive, uPointerAttraction, uPointerStrength, uStage)
  // uStage gates the stripped floor: 1.0 = flat and shadowless; 0.0 = dressed. It
  // is derived from the single morph scalar and rides the spare s7.w lane.
  s7: vec4<f32>,
  // ptr: (uPointer.x, uPointer.y, uVelocity.x, uVelocity.y)
  ptr: vec4<f32>,
  // base: (uBaseColor.rgb, _pad)
  base: vec4<f32>,
  // rim: (uRimColor.rgb, _pad)
  rim: vec4<f32>,
  // light: (uLightDir.xyz, _pad)
  light: vec4<f32>,
  // res: (uResolution.x, uResolution.y, uShadow, uShadowSoftness)
  // the soft-shadow march rides the spare res.z/res.w lanes the
  // typed-struct SoT (uniformBridgeWGPU.ts) reserved (the EXTEND, never a re-fork): res.z
  // = uShadow (1.0 = the dressed shadow ON), res.w = uShadowSoftness (the
  // penumbra hardness, inverse light-source size → 4-48).
  res: vec4<f32>,
  // ints: (uStopCount, uSatCount, uTrailCount, _pad)
  ints: vec4<i32>,
  palette: array<vec4<f32>, 4>,
  satPos: array<vec4<f32>, 4>,   // (pos.x, pos.y, radius, opacity)
  trailPos: array<vec4<f32>, 15>, // (pos.x, pos.y, radius, _pad)
};

@group(0) @binding(0) var<uniform> u: Uniforms;

// Noise + FBM from metaball-noise.wgsl, spliced after the FBM_ROT_WGSL chunk
// below. NB: do NOT name the chunk with a template-interpolation form in a WGSL comment —
// it injects the whole multi-line chunk into this // comment line and breaks the parse
// at the first injected newline.
${I}

const FBM_LACUNARITY: f32 = 1.8;
const FBM_GAIN: f32 = 0.42;

// ── Noise (blob-LOCAL 3D-p3 hash + IQ analytic-derivative gradient noise) ──
fn hash21(p: vec2<f32>) -> f32 {
  var p3 = fract(vec3<f32>(p.x, p.y, p.x) * 0.1031);
  p3 = p3 + dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// IQ analytic-derivative gradient noise — value in .x, ANALYTIC gradient (d/dx, d/dy) in
// .yz, from one eval. The quintic fade has a continuous 2nd derivative.
fn noised(p: vec2<f32>) -> vec3<f32> {
  let i = floor(p);
  let f = fract(p);
  let uu = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let du = 30.0 * f * f * (f * (f - 2.0) + 1.0);

  let ga = -1.0 + 2.0 * vec2<f32>(hash21(i + vec2<f32>(0.0, 0.0)), hash21(i + vec2<f32>(7.3, 0.0)));
  let gb = -1.0 + 2.0 * vec2<f32>(hash21(i + vec2<f32>(1.0, 0.0)), hash21(i + vec2<f32>(8.3, 0.0)));
  let gc = -1.0 + 2.0 * vec2<f32>(hash21(i + vec2<f32>(0.0, 1.0)), hash21(i + vec2<f32>(7.3, 1.0)));
  let gd = -1.0 + 2.0 * vec2<f32>(hash21(i + vec2<f32>(1.0, 1.0)), hash21(i + vec2<f32>(8.3, 1.0)));

  let va = dot(ga, f - vec2<f32>(0.0, 0.0));
  let vb = dot(gb, f - vec2<f32>(1.0, 0.0));
  let vc = dot(gc, f - vec2<f32>(0.0, 1.0));
  let vd = dot(gd, f - vec2<f32>(1.0, 1.0));

  let n = va + uu.x * (vb - va) + uu.y * (vc - va) + uu.x * uu.y * (va - vb - vc + vd);
  let value = 0.5 + 0.5 * n;

  let grad =
    ga + uu.x * (gb - ga) + uu.y * (gc - ga) + uu.x * uu.y * (ga - gb - gc + gd) +
    du * (vec2<f32>(uu.y, uu.x) * (va - vb - vc + vd) + vec2<f32>(vb, vc) - va);
  return vec3<f32>(value, 0.5 * grad);
}

fn fbm(p0: vec2<f32>, octaves: i32) -> f32 {
  var value = 0.0;
  var amp = 0.5;
  var freq = 1.0;
  var p = p0;
  for (var i = 0; i < 4; i = i + 1) {
    if (i >= octaves) { break; }
    value = value + amp * noised(p * freq).x;
    p = FBM_ROT * p;
    freq = freq * FBM_LACUNARITY;
    amp = amp * FBM_GAIN;
  }
  return value;
}

// FBM with ANALYTIC GRADIENT — value in .x, ∂/∂x, ∂/∂y in .yz. The gradient accumulates
// noised()'s analytic gradient per octave, chain-ruled through the per-octave frequency
// scale AND the FBM_ROT rotation (the keystone feed for the analytic surface normal).
fn fbmG(p: vec2<f32>, octaves: i32) -> vec3<f32> {
  var value = 0.0;
  var grad = vec2<f32>(0.0, 0.0);
  var amp = 0.5;
  var freq = 1.0;
  var rotAccum = mat2x2<f32>(1.0, 0.0, 0.0, 1.0);
  var pp = p;
  for (var i = 0; i < 4; i = i + 1) {
    if (i >= octaves) { break; }
    let n = noised(pp * freq);
    value = value + amp * n.x;
    grad = grad + amp * freq * (transpose(rotAccum) * n.yz);
    pp = FBM_ROT * pp;
    freq = freq * FBM_LACUNARITY;
    amp = amp * FBM_GAIN;
    rotAccum = FBM_ROT * rotAccum;
  }
  return vec3<f32>(value, grad);
}

// One domain-warp pass with the ANALYTIC GRADIENT carried (warp-Jacobian approximation).
fn fbmWarpedG(p: vec2<f32>, octaves: i32, warpAmp: f32) -> vec3<f32> {
  if (warpAmp <= 0.0) { return fbmG(p, octaves); }
  let q = vec2<f32>(fbm(p + vec2<f32>(0.0, 0.0), octaves),
                    fbm(p + vec2<f32>(5.2, 1.3), octaves));
  return fbmG(p + warpAmp * (q - 0.5), octaves);
}


// ── SDF body (value+gradient circle + the IQ normalized smin, value+gradient form) ──
fn sdgCircle(p: vec2<f32>, center: vec2<f32>, radius: f32) -> vec3<f32> {
  let d = p - center;
  let len = length(d);
  var grad = vec2<f32>(0.0, 1.0);
  if (len > 1e-6) { grad = d / len; }
  return vec3<f32>(len - radius, grad);
}

fn sminQuadraticG(a: vec3<f32>, b: vec3<f32>, k0: f32) -> vec3<f32> {
  let k = k0 * 4.0;
  let h = max(k - abs(a.x - b.x), 0.0) / k;
  let m = h * h * k * 0.25;
  var w = 1.0 - 0.5 * h * h;
  if (a.x < b.x) { w = 0.5 * h * h; }
  let dist = min(a.x, b.x) - m;
  let grad = mix(a.yz, b.yz, w);
  return vec3<f32>(dist, grad);
}

fn sminCircularG(a: vec3<f32>, b: vec3<f32>, k0: f32) -> vec3<f32> {
  let k = k0 * (1.0 / (1.0 - sqrt(0.5)));
  let h = max(k - abs(a.x - b.x), 0.0) / k;
  let m = k * 0.5 * (1.0 + h - sqrt(1.0 - h * (h - 2.0)));
  var w = 1.0 - 0.5 * h;
  if (a.x < b.x) { w = 0.5 * h; }
  let dist = min(a.x, b.x) - m;
  let grad = mix(a.yz, b.yz, w);
  return vec3<f32>(dist, grad);
}

fn sminG(a: vec3<f32>, b: vec3<f32>, k: f32) -> vec3<f32> {
  if (u.s2.y > 0.5) { return sminCircularG(a, b, k); }
  return sminQuadraticG(a, b, k);
}

${P}
${F}

// OKLCh gamut clamp, palette sample, and breath from metaball-palette.wgsl,
// spliced AFTER the OKLCH_MATRICES_WGSL chunk above (its matrix source). NB: do NOT
// write the chunk's identifier with a template-interpolation form in a WGSL comment — it
// would inject the whole multi-line matrices chunk INTO this // comment line and break the
// parse at the first injected newline, the live WGSL syntax error
// that silently fell every metaball/goo-dot to the WebGL2 net, masking the WGSL primary).

// ── OKLCh gamut clamp (hue-preserving inward chroma clamp — blob-local) ──
fn inGamut(lin: vec3<f32>) -> bool {
  return all(lin >= vec3<f32>(0.0)) && all(lin <= vec3<f32>(1.0));
}
fn gamutClampOklch(lch: vec3<f32>) -> vec3<f32> {
  let lin = oklabToLinearSrgb(oklchToOklab(lch));
  if (inGamut(lin)) { return lch; }
  var lo = 0.0;
  var hi = lch.y;
  for (var i = 0; i < 16; i = i + 1) {
    let mid = 0.5 * (lo + hi);
    let test = vec3<f32>(lch.x, mid, lch.z);
    if (inGamut(oklabToLinearSrgb(oklchToOklab(test)))) { lo = mid; } else { hi = mid; }
  }
  return vec3<f32>(lch.x, lo, lch.z);
}

// Sample the multi-stop palette at t, OKLab mix + midpoint chroma-bump. Returns
// an OKLCh stop [L, C, h(rad)]. Falls back to uBaseColor when uStopCount <= 1.
fn samplePaletteOklch(t: f32) -> vec3<f32> {
  let uStopCount = u.ints.x;
  if (uStopCount <= 1) { return oklabToOklch(srgbToOklab(u.base.rgb)); }
  let n = f32(uStopCount);
  let ft = clamp(t, 0.0, 1.0) * (n - 1.0);
  let i0 = i32(floor(ft));
  let i1 = min(i0 + 1, uStopCount - 1);
  let f = ft - f32(i0);
  let labA = srgbToOklab(u.palette[i0].rgb);
  let labB = srgbToOklab(u.palette[i1].rgb);
  let lab = mix(labA, labB, f);
  var lch = oklabToOklch(lab);
  lch.y = lch.y + 0.03 * sin(PI * f);
  return lch;
}

// De-synced breath using three detuned sines at irrational ratios.
fn breath(phase: f32) -> f32 {
  return (sin(phase) + 0.5 * sin(phase * 1.4444 + 1.7) + 0.28 * sin(phase * 0.31 + 4.1)) / 1.78;
}


// The composite SDF field with its analytic gradient: vec3(dist, ∂/∂x, ∂/∂y).
fn sceneDistG(uv: vec2<f32>) -> vec3<f32> {
  let uBodyRadius = u.s0.y;
  let uPulsePhase = u.s0.z;
  let uPulseAmp = u.s0.w;
  let uNoiseAmp = u.s1.x;
  let uNoiseFreq = u.s1.y;
  let uNoiseSpeed = u.s1.z;
  let uWarpAmp = u.s1.w;
  let uSmoothK = u.s2.x;
  let uTime = u.s0.x;
  let uVelocity = u.ptr.zw;
  let uStretch = u.s6.w;
  let uSatCount = u.ints.y;
  let uTrailCount = u.ints.z;

  let bodyR = uBodyRadius + breath(uPulsePhase) * uPulseAmp;

  // Velocity-driven VOLUME-PRESERVING squash-and-stretch (tanh-saturated).
  var bodyUv = uv;
  var ax = vec2<f32>(1.0, 0.0);
  var perp = vec2<f32>(0.0, 1.0);
  var sa = 1.0;
  let speed = length(uVelocity);
  let squashed = uStretch > 0.0 && speed > 1e-4;
  if (squashed) {
    ax = uVelocity / speed;
    perp = vec2<f32>(-ax.y, ax.x);
    sa = 1.0 + tanh(speed * 1.6) * uStretch;
    bodyUv = vec2<f32>(dot(uv, ax) / sa, dot(uv, perp) * sa);
  }

  // Domain-warped FBM displacement WITH its analytic gradient.
  let fbmv = fbmWarpedG(bodyUv * uNoiseFreq + uTime * uNoiseSpeed, 3, uWarpAmp);
  let bodyDisplacement = (fbmv.x - 0.5) * uNoiseAmp;
  let dispGradBody = uNoiseAmp * uNoiseFreq * fbmv.yz;

  let bodyG = sdgCircle(bodyUv, vec2<f32>(0.0), bodyR + bodyDisplacement);
  let bodyGradBody = bodyG.yz - dispGradBody;

  var bodyGradUv: vec2<f32>;
  if (squashed) {
    let scaled = vec2<f32>(bodyGradBody.x / sa, bodyGradBody.y * sa);
    bodyGradUv = scaled.x * ax + scaled.y * perp;
  } else {
    bodyGradUv = bodyGradBody;
  }
  var d = vec3<f32>(bodyG.x, bodyGradUv);

  // Satellites — smin-merged into the body.
  for (var i = 0; i < MAX_SATS; i = i + 1) {
    if (i >= uSatCount) { break; }
    let s = u.satPos[i];
    var satG = sdgCircle(uv, s.xy, s.z);
    satG.x = satG.x + (1.0 - s.w) * 0.3;
    d = sminG(d, satG, uSmoothK);
  }

  // Pointer trail — a decaying-radius pseudopod.
  for (var i = 0; i < TRAIL_N; i = i + 1) {
    if (i >= uTrailCount) { break; }
    let tp = u.trailPos[i];
    let trailG = sdgCircle(uv, tp.xy, tp.z);
    d = sminG(d, trailG, uSmoothK);
  }
  return d;
}

// The analytic surface normal from the field gradient.
fn surfaceNormalFromGrad(grad2d: vec2<f32>, d: f32, bodyR: f32) -> vec3<f32> {
  let g = normalize(grad2d + vec2<f32>(1e-6));
  let interior = clamp(-d / max(bodyR, 1e-4), 0.0, 1.0);
  let z = sqrt(max(0.0, 1.0 - (1.0 - interior) * (1.0 - interior)));
  return normalize(vec3<f32>(g * (1.0 - z), z) + vec3<f32>(0.0, 0.0, 1e-6));
}

// ── 2D SDF soft-shadow march (IQ rmshadows improved penumbra) ───────────────
//    Based on research/viz/goo-blob.md §2.3. A procedural soft contact shadow that follows the
//    irregular metaball silhouette (NOT a hard disc, box shadow). Marches a ray from ro
//    along rd (the in-plane projection of uLightDir), accumulating the closest miss via
//    the Aaltonen penumbra (y = h*h/(2*ph) + d = sqrt(h*h - y*y)) that kills the
//    banding the naive res = min(res, h/(w*t)) shows. CHEAP: 24 steps, re-uses the SAME
//    sceneDistG().x field (NO separate field re-eval, NO FBO/multi-pass — the procedural
//    field needs none, §2.3). w is the penumbra hardness (inverse light-source size →
//    uShadowSoftness). It is derivative-FREE (no fwidth/dpdx/dpdy), so it is fragment-safe
//    here. Returns 1.0 (fully lit) → 0.0 (fully occluded). ──
fn softShadow2D(ro: vec2<f32>, rd: vec2<f32>, mint: f32, maxt: f32, w: f32) -> f32 {
  var res = 1.0;
  var ph = 1e20;
  var t = mint;
  for (var i = 0; i < 24; i = i + 1) {
    if (t >= maxt) { break; }
    let h = sceneDistG(ro + rd * t).x;
    if (h < 0.001) { return 0.0; }
    let y = h * h / (2.0 * ph);
    let dd = sqrt(max(h * h - y * y, 0.0));
    res = min(res, dd / (w * max(0.001, t - y)));
    ph = h;
    t = t + h;
  }
  return clamp(res, 0.0, 1.0);
}

// ── Full-screen triangle vertex stage (the pilot idiom — no vertex buffer) ──
struct VSOut {
  @builtin(position) pos: vec4<f32>,
  @location(0) uv: vec2<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) vi: u32) -> VSOut {
  var p = vec2<f32>(-1.0, -1.0);
  if (vi == 1u) { p = vec2<f32>(3.0, -1.0); }
  else if (vi == 2u) { p = vec2<f32>(-1.0, 3.0); }
  var out: VSOut;
  out.pos = vec4<f32>(p, 0.0, 1.0);
  // vUv = aPos * 0.5 + 0.5 (the metaball.vert convention).
  out.uv = p * 0.5 + 0.5;
  return out;
}

// ── Fragment stage (the main() transcription) ──
@fragment
fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
  let uTime = u.s0.x;
  let uBodyRadius = u.s0.y;
  let uPulsePhase = u.s0.z;
  let uPulseAmp = u.s0.w;
  let uMaxReach = u.s2.z;
  let uLit = u.s2.w;
  let uPointerActive = u.s7.x;
  let uPointerAttraction = u.s7.y;
  let uPointerStrength = u.s7.z;
  // The stage-1 gate (1.0 = the plain shadowless fill-only floor).
  let uStage = u.s7.w;
  // The blob-to-meatball shading-morph scalar (the base.w pad
  // lane; the typed-struct SoT writes it). 0 = flat blob, 1 = lit meatball, in-between
  // lerps the surface shading (the smin geometry is shared).
  let uMorphT = clamp(u.base.w, 0.0, 1.0);
  let uPointer = u.ptr.xy;
  let uHueRange = u.s5.z;
  let uSatShift = u.s5.w;
  let uBrightnessShift = u.s6.x;
  let uColorNoiseFreq = u.s6.y;
  let uColorNoiseSpeed = u.s6.z;
  let uIridescence = u.s4.x;
  let uIridHue = u.s4.y;
  let uIridSpeed = u.s4.z;
  let uSssScale = u.s4.w;
  let uSssPower = u.s5.x;
  let uCoreGlow = u.s5.y;
  let uSpecStrength = u.s3.x;
  let uSpecShininess = u.s3.y;
  let uRimPower = u.s3.z;
  let uRimStrength = u.s3.w;
  let uLightDir = u.light.xyz;
  let uRimColor = u.rim.rgb;
  // The soft-shadow gate + penumbra hardness (res.z/res.w lanes).
  let uShadow = u.res.z;
  let uShadowSoftness = u.res.w;

  var uv = in.uv - 0.5;

  // Pre-FBM bounding test, expressed for uniform derivative flow. The GLSL fallback
  // EARLY-RETURNS transparent here (a perf skip of the FBM border); WGSL CANNOT — an early
  // return predicated on the per-fragment uv makes the fwidth(d)/fwidth(Nh) calls below
  // reachable only through non-uniform control flow, which the WGSL uniformity analyzer
  // REJECTS (fwidth must only be called from uniform control flow) so the metaball WGSL
  // module never compiled and every GooBlob + goo-dot fell silently to the WebGL2 net (the
  // "broken TOTALLY" the user reports, the un-exercised Safari-primary surface). So the
  // bound is folded into the FINAL alpha (a flag, NOT a control-flow return): the derivative
  // builtins stay in UNIFORM control flow, and an outside fragment writes transparent at the
  // end — gestalt-identical to the GLSL early-out, just without the WGSL-illegal pre-
  // derivative return. sceneDistG is derivative-FREE so running it on the border costs only
  // ALU (no correctness hazard); the real GPU swallows it.
  let inBounds = dot(uv, uv) <= uMaxReach * uMaxReach;

  // Pointer deformation preserves the signed attraction direction.
  if (uPointerActive > 0.5) {
    let pointerDir = uPointer - uv;
    let pointerDist = length(pointerDir);
    let influence = smoothstep(0.5, 0.0, pointerDist) * uPointerAttraction * uPointerStrength;
    uv = uv + normalize(pointerDir + vec2<f32>(1e-6)) * influence;
  }

  let bodyR = uBodyRadius + breath(uPulsePhase) * uPulseAmp;

  // Composite domain-warped membrane field WITH its analytic gradient.
  let scene = sceneDistG(uv);
  let d = scene.x;
  let fieldGrad = scene.yz;

  // ── fwidth SITE #1 (metaball.frag.ts line 266) — AA-edge half-width from the SDF
  //    screen-space gradient. The WGSL fragment-stage fwidth() transcription. In UNIFORM
  //    control flow (no early return precedes it — the bounding test above is a flag). ──
  let aa = max(fwidth(d), 1e-6);
  // The bounding test (D3c) folds in here: an out-of-bounds fragment is forced transparent
  // (the GLSL early-out's transparent WRITE, expressed as an alpha gate, not a return).
  let alpha = (1.0 - smoothstep(-aa, aa, d)) * select(0.0, 1.0, inBounds);

  // ── WGSL uniformity structure ────────────────────────────────────────────
  //    The Toksvig screen-space derivative (fwidth SITE #2) is hoisted HERE, into the SAME
  //    uniform control flow fwidth(d) above already arms in (top-level fs_main, before the
  //    per-fragment alpha < 0.001 early-return and the uLit/uShadow non-uniform branches).
  //    WGSL uniformity analysis rejects a fwidth() reached only through a return predicated
  //    on a per-fragment value (the alpha < 0.001 early-out) nested under further branches
  //    exactly the residual that kept the normal derivative inside the lit branch from
  //    compiling, so the WGSL primary never armed and GooBlob fell to the WebGL2 net. Nh is
  //    the uniform-flow surface normal computed for this derivative ONLY (byte-identical to
  //    the lit block's own N = surfaceNormalFromGrad(...) below — the SAME inputs, so
  //    nVar = length(fwidth(Nh)) IS the Toksvig clamp the lit block reads); the named lit-
  //    block N stays AFTER the uStage early-return (the STAGE-1 floor reaches no lit work).
  //    nVar is a pure uniform-flow value the lit block READS — no derivative in non-uniform
  //    flow; the math is byte-identical to the GLSL fallback's Toksvig clamp, only its
  //    EVALUATION POINT moved. The shadow march (T2) reuses d (the same sceneDistG().x).
  let Nh = surfaceNormalFromGrad(fieldGrad, d, bodyR);
  // ── fwidth SITE #2 (metaball.frag.ts line 364) — Toksvig normal-variance specular
  //    clamp, the WGSL fragment-stage fwidth() of the surface normal. NOW in uniform
  //    control flow (the structural fix), so the WGSL primary ARMS + paints the full lit
  //    creature instead of falling to the stripped WebGL2 fallback. ──
  let nVar = length(fwidth(Nh));

  if (alpha < 0.001) {
    return vec4<f32>(0.0);
  }

  // Edit #4 — perceptually-uniform OKLCh variation.
  let colorNoise = fbm(uv * uColorNoiseFreq + uTime * uColorNoiseSpeed, 3);
  var oklch = samplePaletteOklch(colorNoise);

  oklch.z = oklch.z + (colorNoise - 0.5) * uHueRange * (PI / 180.0);
  oklch.y = max(oklch.y + (colorNoise - 0.5) * uSatShift, 0.0);
  oklch.x = clamp(oklch.x + uBrightnessShift, 0.0, 1.0);

  // ── The stripped flat floor (morphT=0). ──
  // The minimal verifiable floor: SDF + smin (the meatball field, already in d/
  // alpha above) + fwidth-AA (the crisp alpha above) + warm-cream fill. NO surface
  // normal, NO Fresnel, NO lit glint, NO iridescence, NO fake-SSS, NO shadow —
  // deliberately FLAT. It returns BEFORE any of the STAGE-2 dressing is reached. The
  // STAGE-1 path simply never READS the hoisted Nh/nVar or the lit/shadow blocks; the
  // normal derivative is now in uniform control flow above, so both the stage-1 floor
  // and the stage-2 lit path arm on Metal. The residual that kept stage 2 falling to
  // the WebGL2 path is closed. The
  // teaching contrast: this is the "it renders, it meatballs, it works on Safari"
  // floor STAGE 2 layers the lit/shadow onto via the SAME uniforms.
  // The flat blob fill is snapshotted from the pre-dressing
  // oklch (the dressing mutates oklch below). At morphT <= 0 (a pure blob) emit the
  // flat fill + dither and return — the byte-identical STAGE-1 floor, zero dressing cost.
  let flatOkl = gamutClampOklch(oklch);
  let flatLin = oklabToLinearSrgb(oklchToOklab(flatOkl));
  let flatRgbBase = clamp(linearToSrgb(flatLin), vec3<f32>(0.0), vec3<f32>(1.0));
  if (uMorphT <= 0.0) {
    let fc1 = in.pos.xy;
    let ign1 = fract(52.9829189 * fract(dot(fc1, vec2<f32>(0.06711056, 0.00583715))));
    let rgb1 = clamp(flatRgbBase + (ign1 - 0.5) / 255.0, vec3<f32>(0.0), vec3<f32>(1.0));
    return vec4<f32>(rgb1 * alpha, alpha);
  }

  // The named surface normal the lit/iridescence/SSS blocks read (byte-identical inputs to
  // the hoisted Nh above — the Toksvig nVar = length(fwidth(Nh)) IS this N's screen-space
  // variance). It sits AFTER the uStage early-return so the STAGE-1 floor reaches no lit work.
  let N = surfaceNormalFromGrad(fieldGrad, d, bodyR);
  let V = vec3<f32>(0.0, 0.0, 1.0);
  let thickness = clamp(-d / max(bodyR, 1e-4), 0.0, 1.0);
  let fres = pow(1.0 - max(dot(N, V), 0.0), 2.5);

  // ── iridescence — warm-biased IQ cosine palette driving OKLCh HUE ──
  if (uIridescence > 0.0) {
    let t = fres + 0.3 * colorNoise + uTime * uIridSpeed;
    let iridHue = uIridHue + 0.18 * PI * cos(2.0 * PI * t);
    let w = fres * uIridescence;
    oklch.z = mix(oklch.z, iridHue, w);
    oklch.y = min(oklch.y + 0.04 * w, oklch.y + 0.08);
    oklch.x = min(oklch.x + 0.05 * w, 1.0);
  }

  // ── fake subsurface translucency — thickness inner-glow + back-light ──
  if (uCoreGlow > 0.0 || uSssScale > 0.0) {
    oklch.x = min(oklch.x + uCoreGlow * (1.0 - exp(-3.0 * thickness)), 1.0);
    let L = normalize(uLightDir + vec3<f32>(1e-6));
    let back = pow(clamp(dot(V, -(L + N * thickness)), 0.0, 1.0), uSssPower);
    let sss = back * uSssScale * (1.0 - thickness);
    oklch.x = min(oklch.x + sss, 1.0);
    oklch.z = oklch.z + sss * 0.1 * (1.0 - thickness);
  }

  // ── Soft contact shadow ──────────────────────────────────────────────────
  //    A procedural soft shadow that
  //    FOLLOWS the irregular silhouette: march from this fragment's uv toward the in-plane
  //    projection of uLightDir; where the metaball field occludes the light (the body
  //    shadows itself opposite the light, a satellite shadows the body across the neck), the
  //    march returns < 1 and DARKENS the OKLCh L — a soft grounded contact band UNDER the
  //    dome, congruent with (but PROCEDURAL, silhouette-following, unlike) the CSS gel-dome
  //    drop-shadow. Concentrated on the AWAY-facing lower rim (an away-facing weight × a
  //    thin-rim Gaussian band) so the deep-lit interior + the light-facing edge stay bright
  //    and the grounded shadow reads at the lower silhouette edge — the warm-cream body mean
  //    holds. Gated uShadow > 0.5; morphT=0 ships shadowless. ──
  if (uShadow > 0.5) {
    let L2 = normalize(uLightDir.xy + vec2<f32>(1e-6));
    // w increases with the inverse light-source size → uShadowSoftness (a harder penumbra at a
    // higher value). Start the march just off the surface so a fragment never self-shadows
    // at t=0; cap the reach at the body span.
    let sh = softShadow2D(uv, L2, max(aa, 0.004), bodyR * 1.5, max(uShadowSoftness, 4.0));
    // The contact band sits on the LOWER rim (the side AWAY from the light) — gated by
    // dot(fieldGrad, L2) < 0 (the rim facing away from L2) AND the thin-rim weight
    // (a Gaussian band peaking at thickness ≈ 0.18 so the deep-lit interior + the
    // light-facing edge stay BRIGHT — the warm-cream body mean holds). The 0.20 cap keeps
    // it a soft grounding whisper, never a gouge (the warm-cream identity + the
    // floor hold).
    let away = clamp(-dot(normalize(fieldGrad + vec2<f32>(1e-6)), L2), 0.0, 1.0);
    let band = exp(-pow((thickness - 0.18) / 0.16, 2.0));
    let shadowDarken = (1.0 - sh) * away * band * 0.20;
    oklch.x = max(oklch.x - shadowDarken, 0.0);
  }

  oklch = gamutClampOklch(oklch);

  var lin = oklabToLinearSrgb(oklchToOklab(oklch));

  // ── lit glass surface — Blinn-Phong glint + Fresnel rim, in LINEAR ──
  if (uLit > 0.5) {
    let L = normalize(uLightDir + vec3<f32>(1e-6));
    let H = normalize(L + V);

    let warmCream = oklabToLinearSrgb(oklchToOklab(vec3<f32>(0.97, 0.03, radians(85.0))));

    // ── fwidth SITE #2 — Toksvig normal-variance specular clamp. nVar is the HOISTED
    //    length(fwidth(N)), computed once at the top of fs_main
    //    in uniform control flow so the WGSL primary arms on Metal. The math is
    //    byte-identical to the GLSL fallback (length(fwidth(N))); only its evaluation
    //    point moved out of this non-uniform if (uLit > 0.5) branch. ──
    let shininess = uSpecShininess / (1.0 + 24.0 * nVar);
    let energyNorm = (shininess + 2.0) / 8.0;
    let spec = pow(max(dot(N, H), 0.0), shininess) * uSpecStrength * energyNorm;

    var rimOkl = oklabToOklch(srgbToOklab(uRimColor));
    let bodyL = oklch.x;
    let dL = abs(rimOkl.x - bodyL);
    let lack = clamp((0.22 - dL) / 0.22, 0.0, 1.0);
    // target is a WGSL RESERVED word (W3C WGSL 16.2) so a "var target" declaration is an
    // invalid identifier: the shader module fails to compile and the WGSL primary never
    // arms, so it is named targetL, a valid identifier; the math + the value
    // are identical.
    var targetL = 0.18;
    if (bodyL < 0.5) { targetL = 0.92; }
    rimOkl.x = clamp(mix(rimOkl.x, targetL, lack), 0.0, 1.0);
    rimOkl.y = rimOkl.y * mix(1.0, 0.5, lack);
    let rimLin = oklabToLinearSrgb(oklchToOklab(rimOkl));

    let rimFres = pow(1.0 - max(dot(N, V), 0.0), uRimPower);
    let rim = rimFres * uRimStrength * (1.0 - 0.6 * thickness);

    var highlight = max(warmCream * spec, rimLin * rim);
    highlight = min(highlight, vec3<f32>(0.85));
    lin = lin + highlight;
  }

  var rgb = clamp(linearToSrgb(lin), vec3<f32>(0.0), vec3<f32>(1.0));

  // Compose the blob↔meatball shading morph: lerp the flat blob
  // fill -> the dressed meatball surface on uMorphT (the geometry/alpha is shared; only
  // the surface shading interpolates). morphT == 1 is byte-identical to the dressed
  // meatball; the morphT == 0 case already returned the flat fill above.
  rgb = mix(flatRgbBase, rgb, uMorphT);

  // IGN dither — 1-LSB triangular dither in DISPLAY space, AFTER linearToSrgb.
  let fragCoord = in.pos.xy;
  let ign = fract(52.9829189 * fract(dot(fragCoord, vec2<f32>(0.06711056, 0.00583715))));
  rgb = clamp(rgb + (ign - 0.5) / 255.0, vec3<f32>(0.0), vec3<f32>(1.0));

  // premultiply AFTER the OETF: straight-alpha gamma → premultiplied.
  return vec4<f32>(rgb * alpha, alpha);
}
`,ze=592,$={s0:0,s1:4,s2:8,s3:12,s4:16,s5:20,s6:24,s7:28,ptr:32,base:36,rim:40,light:44,res:48,ints:52,palette:56,satPos:72,trailPos:88};function Be(){let e=new ArrayBuffer(ze);return{buffer:e,f32:new Float32Array(e),i32:new Int32Array(e)}}function Ve(e,t,n,r,i,a){let{f32:o,i32:s}=e,{params:c,rgb:l,simTimeMs:u,timeSec:d,rim:f,stops:p}=a,{geometry:m,membrane:h,color:g,surface:_,interaction:v}=n,y=r.pointer.value,b=v.pointerAttraction+c.pointerAttraction,x=Math.max(0,Math.min(1,b)),S=r.velocity.value,{pulseAmp:C,noiseAmp:w}=Ie(n,c,r.pulse.value),T=d*h.pulseFreq*c.pulseFreq*Math.PI*2,E=m.orbitRadius*1.2*(1+m.eccentricity),D=h.smoothK*c.smoothK,O=Math.max(0,E-m.satelliteRadius-m.bodyRadius),k=D>0?Math.min(1.25,1+O/D):1,A=D*k*z,j=(n.surface.fissionAmp??0)>0?ce*1.12:0,M=Math.max(E,j)+m.satelliteRadius,N=(Math.max(m.bodyRadius,M)+D*k+h.noiseAmp*c.noiseAmp/.025+Math.abs(r.pulse.value)*v.clickImpulse)*z+.1;o[$.s0+0]=u/1e3,o[$.s0+1]=m.bodyRadius*z,o[$.s0+2]=T,o[$.s0+3]=C,o[$.s1+0]=w,o[$.s1+1]=h.noiseFreq,o[$.s1+2]=h.noiseSpeed,o[$.s1+3]=h.warpAmp;let{morphT:P,dressed:F}=Fe(n);o[$.s2+0]=A,o[$.s2+1]=+(h.merge===`circular`),o[$.s2+2]=N,o[$.s2+3]=F&&_.lit?1:0,o[$.s3+0]=_.specStrength,o[$.s3+1]=_.specShininess,o[$.s3+2]=_.rimPower,o[$.s3+3]=_.rimStrength,o[$.s4+0]=_.iridescence*c.iridScale,o[$.s4+1]=_.iridHue*(Math.PI/180),o[$.s4+2]=_.iridSpeed,o[$.s4+3]=_.sssScale*c.iridScale,o[$.s5+0]=_.sssPower,o[$.s5+1]=_.coreGlow,o[$.s5+2]=g.hueRange+c.hueRange,o[$.s5+3]=g.satShift+c.satShift,o[$.s6+0]=g.brightnessShift+c.brightnessShift,o[$.s6+1]=g.colorNoiseFreq,o[$.s6+2]=g.colorNoiseSpeed,o[$.s6+3]=v.stretch,o[$.s7+0]=+!!r.active.value,o[$.s7+1]=b,o[$.s7+2]=v.pointerStrength*z,o[$.s7+3]=+(P<=0),o[$.ptr+0]=y.x*.5*z,o[$.ptr+1]=y.y*.5*z,o[$.ptr+2]=S.x*.5*z,o[$.ptr+3]=S.y*.5*z,o[$.base+0]=l[0],o[$.base+1]=l[1],o[$.base+2]=l[2],o[$.base+3]=P,o[$.rim+0]=f[0],o[$.rim+1]=f[1],o[$.rim+2]=f[2],o[$.rim+3]=0,o[$.light+0]=_.lightDir[0],o[$.light+1]=_.lightDir[1],o[$.light+2]=_.lightDir[2],o[$.light+3]=0,o[$.res+0]=t.width,o[$.res+1]=t.height,o[$.res+2]=F&&_.shadow?1:0,o[$.res+3]=_.shadowSoftness;let I=Math.min(p.length,4);for(let e=0;e<4;e++){let t=$.palette+e*4,n=p[e];n?(o[t+0]=n[0],o[t+1]=n[1],o[t+2]=n[2]):(o[t+0]=l[0],o[t+1]=l[1],o[t+2]=l[2]),o[t+3]=0}let L=i.sources;for(let e=0;e<4;e++){let t=$.satPos+e*4,n=L[e];n?(o[t+0]=n.x*z,o[t+1]=n.y*z,o[t+2]=n.radius*z,o[t+3]=n.opacity):(o[t+0]=0,o[t+1]=0,o[t+2]=0,o[t+3]=0)}let R=r.trailSources(m.satelliteRadius*.7*x);for(let e=0;e<15;e++){let t=$.trailPos+e*4,n=R.sources[e];n?(o[t+0]=n.x*.5*z,o[t+1]=n.y*.5*z,o[t+2]=n.radius*z):(o[t+0]=0,o[t+1]=0,o[t+2]=0),o[t+3]=0}return s[$.ints+0]=I,s[$.ints+1]=L.length,s[$.ints+2]=R.count,s[$.ints+3]=0,e}var He=2;function Ue(e){let{canvas:t,config:n,pointer:r,satellites:i,resolveFrame:a,shouldContinue:o,settling:s,onResize:c,onDraw:l}=e;return function(e,u,d){let f=e.createShaderModule({label:`[GooBlob] metaball.wgsl`,code:Re}),p=e.createBuffer({label:`[GooBlob] uniforms`,size:ze,usage:72}),m=e.createBindGroupLayout({label:`[GooBlob] bind-group-0`,entries:[{binding:0,visibility:He,buffer:{type:`uniform`}}]}),h=e.createRenderPipeline({label:`[GooBlob] pipeline`,layout:e.createPipelineLayout({bindGroupLayouts:[m]}),vertex:{module:f,entryPoint:`vs_main`},fragment:{module:f,entryPoint:`fs_main`,targets:[{format:d,blend:{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}}}]},primitive:{topology:`triangle-list`}}),g=e.createBindGroup({label:`[GooBlob] bind-group`,layout:m,entries:[{binding:0,resource:{buffer:p}}]}),_=Be();function v(e){c(e)}function y(o){let s=a(o);Ve(_,t,n,r,i,s),e.queue.writeBuffer(p,0,_.buffer);let c=u.getCurrentTexture().createView(),d=e.createCommandEncoder({label:`[GooBlob] frame`}),f=d.beginRenderPass({colorAttachments:[{view:c,clearValue:{r:0,g:0,b:0,a:0},loadOp:`clear`,storeOp:`store`}]});f.setPipeline(h),f.setBindGroup(0,g),f.draw(3,1,0,0),f.end(),e.queue.submit([d.finish()]),l(s)}return{frame:y,shouldContinue:o,settling:s,resize:v,teardown:()=>{p.destroy()}}}}var We=.02,Ge=20,Ke=.002,qe=Math.PI/180,Je=e=>[e.C*Math.cos(e.h*qe),e.C*Math.sin(e.h*qe)],Ye=(e,t)=>(t-e+540)%360-180;function Xe(e,t){return e&&t?{timeSec:e.timeSec,simulationTimeMs:e.simTimeMs,buffer:{width:t.w,height:t.h,dpr:t.dpr},simulationOrigin:{x:.5,y:.5}}:null}function Ze(e){let t=b(),n=f(!1),r=p(null),a=new Map,o=0,s=0,c=0,l=!1,u=null,d=null,m=null,h=!1,g=!0;e.satellites.onPinch(t=>e.pointer.click(t));let _=e=>{let t=a.get(e);if(t)return t;let n=x(S(e));return a.size>256&&a.clear(),a.set(e,n),n},y=new Map,C=e=>{let t=y.get(e);if(t)return t;let n=S(e);return y.size>256&&y.clear(),y.set(e,n),n},w=e=>({css:e,lch:{...C(e)},settled:!0});function T(e,t){let n=C(t);return Math.min(e.lch.C,n.C)<We?null:Ye(e.lch.h,n.h)}function E(e,t,n,r=null){if(e.settled&&e.css===t)return;e.css=t;let i=C(t),a=e.lch;if(a.L+=(i.L-a.L)*n,Math.min(a.C,i.C)<We){let[e,t]=Je(a),[r,o]=Je(i),s=e+(r-e)*n,c=t+(o-t)*n;a.C=Math.hypot(s,c),a.C>1e-9&&(a.h=(Math.atan2(c,s)/qe+360)%360)}else{a.C+=(i.C-a.C)*n;let e=Ye(a.h,i.h);if(r!==null){let t=Ye(r,e);Math.abs(t)<Ge&&(e=r+t)}a.h=((a.h+e*n)%360+360)%360}let[o,s]=Je(a),[c,l]=Je(i);e.settled=Math.max(Math.abs(i.L-a.L),Math.abs(c-o),Math.abs(l-s))<Ke,e.settled&&(e.lch={...i})}let D=e=>e.settled?_(e.css):x(e.lch),O=null,k=null,A=[],j=[];function M(t,n){let r=n||!O?1:1-Math.exp(-t/160),i=O?T(O,e.color.value):null;O?E(O,e.color.value,r):O=w(e.color.value),k?E(k,e.rimColor.value,r):k=w(e.rimColor.value);let a=e.paletteStops.value;A.length=Math.min(A.length,a.length),a.forEach((e,t)=>{let n=A[t]??A[t-1]??O;A[t]||(A[t]={css:e,lch:{...n.lch},settled:!1}),E(A[t],e,r,i)});let o=e.satelliteColors?.value??[];j.length=Math.min(j.length,o.length),o.forEach((e,t)=>{e?j[t]?E(j[t],e,r):j[t]=w(e):j[t]=null})}let N=()=>!!O?.settled&&!!k?.settled&&A.every(e=>e.settled)&&j.every(e=>!e||e.settled),P=()=>N()&&g&&!e.satellites.fading(),F=()=>P()&&e.mood.isSettled()&&e.pointer.isAtRest()&&e.satellites.isQuiescent(),I=()=>{let e=F();return n.value=e,e&&(r.value=Xe(u,d)),e},L=()=>{m!==null&&(clearTimeout(m),m=null)},R=t=>{if(L(),typeof setTimeout>`u`)return;let n=Math.min(Math.max(t-c,16),3e4);m=setTimeout(()=>{m=null,e.wake()},n)};return{resolveFrame:n=>{let r=o?(n-o)*1e3:16,i=performance.now(),a=v(i,s);s=i,o=n;let u=Math.max(0,Math.min(r,50)),d=e.getReducedMotion();g=e.easeConfig?.(i,d?40:160)??!0;let f=d?0:e.config.tempo,p=f*u;if(c+=p,t.setActive(e.pointer.active.value),f>0&&e.pointer.active.value){let n=e.pointer.rawPointer();t.setPointer(n.x*.5+.5,n.y*.5+.5)}t.tick(f===0?0:u);let m=t.acceleration.value,_=t.velocity.value,y=-(m.x*_.x+m.y*_.y),b=y>0&&f>0;return b&&!h&&e.pointer.click(Math.min(.5,y*4+t.burst.value*.2)),h=b,d||e.mood.update({pointerActive:e.pointer.active.value,clicked:e.pointer.consumeClick(),idleMs:e.pointer.idleMs()}),e.mood.tick(p),d?e.pointer.rest():e.pointer.tick(p),e.satellites.tick(c,e.mood.params.value,f===0,a),M(a,d),l&&!P()&&R(c),{params:e.mood.params.value,rgb:D(O),simTimeMs:c,timeSec:n,rim:D(k),stops:A.map(D),satColors:j.map(e=>e?D(e):null)}},shouldContinue:()=>{let t=I();if(l)return!1;if(!t)return L(),!0;let n=e.satellites.nextEventMs(c),r=e.mood.nextAutoMoodMs(),i=Number.isFinite(r)?c+r:1/0;return R(Math.min(n,i)),!1},settling:()=>!g||e.satellites.fading(),recordBackingSize:e=>{d=e},recordDraw:e=>{u=e,I()},pause:()=>{l=!0,O&&!P()?R(c):L()},resume:()=>{l=!1},dispose:L,settled:i(n),settledFrame:i(r)}}function Qe(t){let{canvasRef:n,color:r,rimColor:a,paletteStops:o,satelliteColors:c,mood:l,pointer:u,satellites:d,config:f,easeConfig:m}=t,h=null,g=!1,_=p(y(`webgpu`)),v=Ze({color:r,rimColor:a,paletteStops:o,satelliteColors:c,mood:l,pointer:u,satellites:d,config:f,easeConfig:m,getReducedMotion:()=>h?.reducedMotion??!1,wake:()=>h?.wake()}),b=()=>O()*(f.quality===`half`?.5:1);function x(e){h=T(e,{dprPolicy:b,composeIntersectionPark:!0,intersectionRootMargin:`200px`,revealBloom:t.revealBloom??!0,contextAttrs:{alpha:!0,premultipliedAlpha:!0,antialias:!1,preserveDrawingBuffer:!1},setupWGPU:Ue({canvas:e,config:f,pointer:u,satellites:d,resolveFrame:v.resolveFrame,shouldContinue:v.shouldContinue,settling:v.settling,onResize:v.recordBackingSize,onDraw:v.recordDraw}),setupGL:t=>{let{prog:n,vs:r,fs:i,vao:a,buf:o,locs:s}=Pe(t);function c(e){v.recordBackingSize(e),t.viewport(0,0,e.w,e.h)}function l(r){let i=v.resolveFrame(r);Le(t,n,a,s,e,f,u,d,i),v.recordDraw(i)}return{frame:l,shouldContinue:v.shouldContinue,settling:v.settling,resize:c,teardown:()=>{t.deleteProgram(n),t.deleteShader(r),t.deleteShader(i),t.deleteBuffer(o),t.deleteVertexArray(a)}}},onStatus:e=>_.value=e}),g&&h.suspend(`manual`),h.armAsync().catch(()=>void 0)}return e(n,e=>{e&&!h&&x(e)},{immediate:!0}),e(r,()=>h?.wake()),e(a,()=>h?.wake()),e(o,()=>h?.wake(),{deep:!0}),c&&e(c,()=>h?.wake(),{deep:!0}),s(()=>{v.dispose(),h?.dispose(),h=null}),{pause:()=>{g=!0,v.pause(),h?.suspend(`manual`)},resume:()=>{g=!1,v.resume(),h?.resume(`manual`)},wake:()=>h?.wake(),settled:v.settled,settledFrame:v.settledFrame,rendererStatus:i(_)}}var $e=[`aria-label`,`disabled`],et=1.3,tt=C(l({__name:`Blob`,props:{color:{},config:{},seed:{default:``},paused:{type:Boolean,default:!1},pressLabel:{},disabled:{type:Boolean,default:!1}},emits:[`click`,`update:paused`,`rendererStatus`],setup(i,{expose:s,emit:l}){let p=l,_=t(R,null),v=i.config??_;if(!v)throw Error("[glass-ui] Blob: no blob config. Pass an explicit `config` prop (e.g. BLOB_CONFIG_DEFAULTS) or provide(BLOB_CONFIG_KEY, cfg) from an ancestor. There is no silent defaults synthesis.");let y=()=>i.config??_??v,b=w(new Set([`satelliteCount`,`canvasSize`])),x=b.snap(y()),S=new Proxy({},{get:(e,t)=>Reflect.get(x,t),has:(e,t)=>Reflect.has(x,t)});function C(e,t){return x=b.step(y(),e,t),b.settled}let T=n(`canvasRef`),E=n(`wrapperRef`),D=n(`hitLayerRef`),O=c(()=>!!i.pressLabel?.trim()),k=c(()=>O.value&&!i.disabled&&!i.paused),A=c(()=>k.value?D.value:null),j=c(()=>Math.min(1,Math.max(.25,y().geometry.bodyRadius/z*et))),M=c(()=>`${(j.value*50).toFixed(2)}%`),N=ve(),P=ye(A,{hitRadius:()=>j.value}),F=Se(S,i.color+i.seed),I=g(),L=f(i.color),B=f(v.surface.rimColor),V=f([...v.color.paletteStops]),H=f([...v.color.satelliteColors??[]]);function U(){let e=E.value,t=y();I.invalidate(),L.value=I.resolve(i.color,e),B.value=I.resolve(t.surface.rimColor,e),V.value=t.color.paletteStops.map(t=>I.resolve(t,e)),H.value=(t.color.satelliteColors??[]).map(t=>I.resolve(t,e))}let W=Qe({canvasRef:T,color:L,rimColor:B,paletteStops:V,satelliteColors:H,mood:N,pointer:P,satellites:F,config:S,easeConfig:C});W.rendererStatus&&e(W.rendererStatus,e=>p(`rendererStatus`,e),{immediate:!0,flush:`sync`}),e(E,U,{immediate:!0});let G=null;typeof document<`u`&&(G=new MutationObserver(U),G.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]})),e(c(()=>i.color),e=>{U(),F.reseed(e+i.seed)}),e(()=>{let e=y();return[e.color.paletteStops.join(`|`),(e.color.satelliteColors??[]).join(`|`),e.surface.rimColor]},()=>U(),{deep:!0}),e(y,()=>W.wake(),{deep:!0}),e(()=>P.active.value,e=>{e&&W.wake()}),e(()=>i.paused,e=>e?W.pause():W.resume(),{immediate:!0}),d(()=>{G?.disconnect(),G=null});function ee(){F.nudge()}function te(e){N.setMood(e,{source:`manual`})}function K(){P.click(y().interaction.clickImpulse)}function ne(){K(),p(`click`)}return s({nudge:ee,setMood:te,pulse:K,currentMood:N.currentMood,pause:W.pause,resume:W.resume,settled:W.settled,settledFrame:W.settledFrame,rendererStatus:W.rendererStatus}),h(),(e,t)=>(u(),a(`div`,{"data-engagement":`ambient`,ref_key:`wrapperRef`,ref:E,class:`goo-blob-wrapper`,style:o({"--blob-color":i.color})},[r(`canvas`,{ref_key:`canvasRef`,ref:T,class:`goo-blob-canvas`,"aria-hidden":`true`,"data-testid":`goo-blob-canvas`},null,512),O.value?(u(),a(`button`,{key:0,ref_key:`hitLayerRef`,ref:D,"data-engagement":`pressed`,type:`button`,class:`goo-blob-hit`,"aria-label":i.pressLabel,disabled:i.disabled||i.paused,style:o({"--blob-hit-radius":M.value}),"data-testid":`goo-blob-hit`,onClick:ne},null,12,$e)):m(``,!0)],4))}}),[[`__scopeId`,`data-v-95d5beb2`]]);export{L as n,tt as t};