import"./modulepreload-polyfill-B5Qt9EMX.js";import{W as Le,S as me,P as Oe,h as g,ao as $e,ap as re,aq as Re,ar as Ve,V as Ae,ak as Ee,M as he,n as De,c as pe,p as Te,B as ve,a as Be,e as _e,u as He,G as Ne,f as Ie,m as Ge,k as je}from"./three.module-BI8bdtBQ.js";import{OrbitControls as We}from"./OrbitControls-CaGI_yfJ.js";import{worlds as se}from"./app-data-QmBe4v0L.js";import"./pagenav-Csi3ZUTu.js";import"./pages-BaAd7u_z.js";import"./fx-overlay-1VSxOhuU.js";const h=e=>document.getElementById(e),A=new URLSearchParams(location.search),d=se.find(e=>e.id===(A.get("world")??"t1"))??se[0],i=d.surface,Ue=2.5,E=A.get("quality")==="low",Me=i.BumpHeight/d.radius_km*Ue;let P=Number(A.get("seed")??i.Randomize);const ye=e=>[e*.1371%1*97,e*.2713%1*97,e*.4199%1*97],te=`
uniform vec3 uSeedOff;
uniform float uMainFreq, uMareFreq, uMareDensity, uCraterFreq, uCraterMagn, uCraterDensity, uRayed, uHillsFreq, uHillsMagn;
float hash13(vec3 p3) { p3 = fract((p3 + uSeedOff) * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec3 hash33(vec3 p3) { p3 = fract((p3 + uSeedOff) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }
float vnoise(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p); vec3 u = f * f * (3.0 - 2.0 * f);
  float a = hash13(i), b = hash13(i + vec3(1, 0, 0)), c = hash13(i + vec3(0, 1, 0)), d = hash13(i + vec3(1, 1, 0));
  float e = hash13(i + vec3(0, 0, 1)), g = hash13(i + vec3(1, 0, 1)), k = hash13(i + vec3(0, 1, 1)), l = hash13(i + vec3(1, 1, 1));
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, g, u.x), mix(k, l, u.x), u.y), u.z);
}
float fbm(vec3 p, float oct) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 8; i++) { if (float(i) >= oct) break; s += a * vnoise(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; }
  return s;
}
vec2 craterOctave(vec3 p, float freq, float dens) {
  vec3 q = p * freq; vec3 c = floor(q); vec2 acc = vec2(0.0);
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 cell = c + vec3(float(x), float(y), float(z)); vec3 h = hash33(cell);
    if (h.x > dens) continue;
    vec3 fp = cell + 0.2 + 0.6 * hash33(cell + 17.31);
    float r = 0.16 + 0.30 * h.y;
    vec3 dv = q - fp; float d = length(dv) / r;
    bool young = h.z < uRayed;
    if (d > (young ? 4.0 : 2.2)) continue;
    float s = r / 0.46;
    float bowl = d < 1.0 ? (d * d - 1.0) : 0.0;
    float rim = 0.32 * exp(-pow((d - 1.0) * 3.2, 2.0));
    float ej = d > 1.0 ? 0.10 * exp(-(d - 1.0) * 2.6) : 0.0;
    acc.x += (bowl * 0.85 + rim + ej) * s;
    if (young) { float ray = pow(vnoise(normalize(dv) * 6.0 + cell), 3.0); acc.y += d < 1.0 ? 0.35 : exp(-(d - 1.0) * 0.7) * (0.15 + 0.85 * ray) * 0.6; }
  }
  return acc;
}
// x the height (about -1 .. 0.6), y how flooded (0..1), z the rays' brightness
vec3 surface(vec3 p, float oct) {
  float t = 0.38 + 0.2 * uMareDensity;
  float mare = 1.0 - smoothstep(t - 0.03, t + 0.03, fbm(p * uMareFreq + vec3(11.0, 3.0, 7.0), 4.0));
  float h = (fbm(p * uMainFreq, 5.0) - 0.5) * 0.7;
  h = mix(h, -0.38 + 0.04 * (fbm(p * 30.0, 3.0) - 0.5), mare);
  float rays = 0.0, f = uCraterFreq, a = uCraterMagn;
  for (int i = 0; i < 11; i++) {
    if (float(i) >= ceil(oct)) break;
    vec2 c = craterOctave(p, f, uCraterDensity * mix(1.0, i < 2 ? 0.12 : 0.4, mare));
    float fade = clamp(oct - float(i), 0.0, 1.0);   // the finest octave fades in: no step where the detail changes
    h += c.x * a * fade; rays += c.y * min(1.0, a * 1.5) * fade;
    f *= 2.1; a *= 0.5;
  }
  h += (fbm(p * uHillsFreq, 4.0) - 0.5) * uHillsMagn * (1.0 - 0.8 * mare);
  return vec3(h, mare, rays);
}`,w=e=>e-Math.floor(e);let z=ye(P);function Xe(e,a,o){let t=w((e+z[0])*.1031),n=w((a+z[1])*.1031),r=w((o+z[2])*.1031);const s=t*(r+31.32)+n*(n+31.32)+r*(t+31.32);return t+=s,n+=s,r+=s,w((t+n)*r)}function ie(e,a,o){let t=w((e+z[0])*.1031),n=w((a+z[1])*.103),r=w((o+z[2])*.0973);const s=t*(n+33.33)+n*(t+33.33)+r*(r+33.33);return t+=s,n+=s,r+=s,[w((t+n)*r),w((t+n)*n),w((n+t)*t)]}function Ye(e,a,o){const t=Math.floor(e),n=Math.floor(a),r=Math.floor(o),s=e-t,m=a-n,c=o-r,f=s*s*(3-2*s),y=m*m*(3-2*m),M=c*c*(3-2*c),p=(k,q,C)=>k+(q-k)*C,x=(k,q,C)=>Xe(t+k,n+q,r+C);return p(p(p(x(0,0,0),x(1,0,0),f),p(x(0,1,0),x(1,1,0),f),y),p(p(x(0,0,1),x(1,0,1),f),p(x(0,1,1),x(1,1,1),f),y),M)}function I(e,a,o,t){let n=0,r=.5;for(let s=0;s<t;s++)n+=r*Ye(e,a,o),e=e*2.03+1.7,a=a*2.03+9.2,o=o*2.03+3.1,r*=.5;return n}function Ze(e,a,o,t,n){const r=e*t,s=a*t,m=o*t,c=Math.floor(r),f=Math.floor(s),y=Math.floor(m);let M=0;for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++)for(let k=-1;k<=1;k++){const q=c+p,C=f+x,Z=y+k,oe=ie(q,C,Z);if(oe[0]>n)continue;const K=ie(q+17.31,C+17.31,Z+17.31),ne=.16+.3*oe[1],L=Math.hypot(r-(q+.2+.6*K[0]),s-(C+.2+.6*K[1]),m-(Z+.2+.6*K[2]))/ne;if(L>2.2)continue;const Pe=L<1?L*L-1:0,qe=.32*Math.exp(-(((L-1)*3.2)**2)),Ce=L>1?.1*Math.exp(-(L-1)*2.6):0;M+=(Pe*.85+qe+Ce)*(ne/.46)}return M}function xe(e,a,o,t=7){const n=.38+.2*i.mareDensity,r=I(e*i.mareFreq+11,a*i.mareFreq+3,o*i.mareFreq+7,4),s=Math.min(1,Math.max(0,(n+.03-r)/.06)),m=s*s*(3-2*s);let c=(I(e*i.mainFreq,a*i.mainFreq,o*i.mainFreq,5)-.5)*.7;c+=(-.38+.04*(I(e*30,a*30,o*30,3)-.5)-c)*m;let f=i.craterFreq,y=i.craterMagn;for(let M=0;M<t;M++)c+=Ze(e,a,o,f,i.craterDensity*(1+((M<2?.12:.4)-1)*m))*y,f*=2.1,y*=.5;return c+=(I(e*i.hillsFreq,a*i.hillsFreq,o*i.hillsFreq,4)-.5)*i.hillsMagn*(1-.8*m),c}const U=e=>1+xe(e.x,e.y,e.z)*Me,v=new Le({antialias:!0,preserveDrawingBuffer:!0});v.setPixelRatio(E?1:Math.min(2,devicePixelRatio));v.setSize(innerWidth,innerHeight);h("mn-view").appendChild(v.domElement);const Y=new me,l=new Oe(22,innerWidth/innerHeight,5e-4,3e3),V=new We(l,v.domElement);V.enabled=!1;V.minDistance=1.05;addEventListener("resize",()=>{l.aspect=innerWidth/innerHeight,l.updateProjectionMatrix(),v.setSize(innerWidth,innerHeight)});const H=(()=>{const e=d.sun.azimuth*Math.PI/180,a=d.sun.elevation*Math.PI/180;return new g(Math.cos(a)*Math.sin(e),Math.sin(a),Math.cos(a)*Math.cos(e)).normalize()})(),G=e=>new g(...e),F={uSeedOff:{value:G(z)},uSun:{value:H},uBump:{value:Me},uVertexOct:{value:E?2:Math.min(5,i.craterOctaves)},uMaxOct:{value:E?4:11},uMainFreq:{value:i.mainFreq},uMareFreq:{value:i.mareFreq},uMareDensity:{value:i.mareDensity},uCraterFreq:{value:i.craterFreq},uCraterMagn:{value:i.craterMagn},uCraterDensity:{value:i.craterDensity},uRayed:{value:i.craterRayedFactor},uHillsFreq:{value:i.hillsFreq},uHillsMagn:{value:i.hillsMagn},uLow:{value:G(i.colorLowland)},uUp:{value:G(i.colorUpland)},uMare:{value:G(i.colorMare)}},B=E?[192,96]:[640,320],Ke=v.capabilities.isWebGL2&&v.extensions.has("EXT_color_buffer_float"),ge=new $e(B[0]+1,B[1]+1,{type:Ve,format:Re,minFilter:re,magFilter:re,depthBuffer:!1,generateMipmaps:!1});F.uHeights={value:ge.texture};F.uSeg={value:new Ae(...B)};F.uBaked={value:0};const be=new me,Je=new Ee;{const e=new he(new De(2,2),new pe({uniforms:F,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float;
${te}
uniform float uVertexOct; uniform vec2 uSeg;
void main() {
  vec2 ij = floor(gl_FragCoord.xy);                  // the vertex (ix, iy) of SphereGeometry's grid
  float phi = ij.x / uSeg.x * 6.283185307179586, th = ij.y / uSeg.y * 3.141592653589793;
  vec3 pn = normalize(vec3(-cos(phi) * sin(th), cos(th), sin(phi) * sin(th)));
  gl_FragColor = vec4(surface(pn, uVertexOct).x, 0.0, 0.0, 1.0);
}`}));e.frustumCulled=!1,be.add(e)}function we(){Ke&&(v.setRenderTarget(ge),v.render(be,Je),v.setRenderTarget(null),F.uBaked.value=1)}const Qe=new pe({uniforms:F,vertexShader:`${te}
uniform float uBump, uVertexOct, uBaked;
uniform sampler2D uHeights; uniform vec2 uSeg;
varying vec3 vP;
void main() {
  vec3 pn = normalize(position);
  vP = pn;
  float h;
  if (uBaked > 0.5) {
    vec2 ij = floor(vec2(uv.x, 1.0 - uv.y) * uSeg + 0.5);
    h = texture2D(uHeights, (ij + 0.5) / (uSeg + 1.0)).r;
  } else h = surface(pn, uVertexOct).x;
  vec3 pos = pn * (1.0 + h * uBump);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}`,fragmentShader:`precision highp float;
${te}
uniform float uBump, uMaxOct;
uniform vec3 uSun, uLow, uUp, uMare;
varying vec3 vP;
void main() {
  vec3 pn = normalize(vP);
  // more crater octaves as a pixel covers less ground: detail at every zoom
  float w = max(length(fwidth(vP)), 1e-7);
  float oct = clamp(log(1.0 / (5.0 * w * uCraterFreq)) / log(2.1) + 1.0, 2.0, uMaxOct);
  vec3 s = surface(pn, oct);
  vec3 P = pn * (1.0 + s.x * uBump);
  vec3 N = normalize(cross(dFdx(P), dFdy(P)));
  if (dot(N, pn) < 0.0) N = -N;
  vec3 V = normalize(cameraPosition - P);
  float mu0 = max(dot(N, uSun), 0.0), mu = max(dot(N, V), 1e-3);
  float ls = mu0 / (mu0 + mu);                       // Lommel-Seeliger
  float lit = (1.15 * ls + 0.18 * mu0) * smoothstep(-0.04, 0.03, dot(pn, uSun));
  vec3 alb = mix(uLow, uUp, smoothstep(-0.45, 0.5, s.x));
  alb = mix(alb, uMare, s.y) + vec3(s.z * 0.35);
  alb *= 0.9 + 0.2 * vnoise(pn * 90.0);
  vec3 c = alb * lit + alb * 0.012;                  // a little earthshine on the night side
  gl_FragColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
}`});Y.add(new he(new Te(1,B[0],B[1]),Qe));we();{const a=new Float32Array(12e3);for(let t=0;t<4e3;t++){const n=new g().randomDirection().multiplyScalar(1500);a.set([n.x,n.y,n.z],t*3)}const o=new ve;o.setAttribute("position",new Be(a,3)),Y.add(new _e(o,new He({color:12571903,size:1.4,sizeAttenuation:!1})))}const T=new g(0,1,0),et=new g().crossVectors(H,T).normalize(),b=H.clone().multiplyScalar(Math.cos(1)).addScaledVector(et,Math.sin(1)).normalize(),ce=new g().crossVectors(b,T).normalize(),Se=new g().crossVectors(b,H).normalize(),le=new g().crossVectors(Se,b).normalize(),tt=6674e-14*d.mass_earth*5972e21,ze=d.radius_km*1e3,X=1+d.passes.flyby.altitude_km/d.radius_km,W=Math.sqrt(tt/(X*ze)),Fe=20,at=e=>[Math.asin(e.y/e.length())*180/Math.PI,Math.atan2(e.x,e.z)*180/Math.PI],ot=(e,a)=>{const o=e*Math.PI/180,t=a*Math.PI/180;return new g(Math.cos(o)*Math.sin(t),Math.sin(o),Math.cos(o)*Math.cos(t))},u={mode:null,t:0},$=new Ne;Y.add($);let O=null;function ke(){$.clear();const e=new g().copy(b).applyAxisAngle(Se,-.55).normalize(),a=ot(d.passes.descent.site.lat,d.passes.descent.site.lon).normalize(),o=e.angleTo(a),t=400,n=[],r=new g().crossVectors(e,a).normalize(),s=U(a);for(let c=0;c<=t;c++){const f=c/t,y=e.clone().applyAxisAngle(r,o*f),M=(X-1)*(1-f)**1.7+.0012*(1-f);n.push(y.multiplyScalar(Math.max(U(y)+4e-4,(1-f)*(1+M)+f*s+M*f)))}n[t]=a.clone().multiplyScalar(s+6e-5);const m=new ve().setFromPoints([[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([c,f])=>new g(c,f*.65,0)));for(let c=12;c<t;c+=12){const f=n[c],y=n[Math.min(t,c+2)],M=.0012+.008*(1-c/t),p=new Ge(m,new je({color:16732120}));p.position.copy(f),p.up.copy(f).normalize(),p.lookAt(y),p.scale.setScalar(M),p.userData.i=c,$.add(p)}O={pts:n,n:t}}const nt=e=>e*e*(3-2*e),_={...Object.fromEntries(Object.entries(d.passes).map(([e,a])=>[e,a.note])),free:"Look round: drag to turn the moon, scroll to come closer."};for(const e of["drift","zoom","flyby","descent","free"]){const a=h(`mn-${e}`);a&&_[e]&&(a.title=`${a.textContent.trim()}: ${_[e]}`)}function ae(e){u.mode=e,u.t=0,document.body.classList.toggle("eyepiece",e==="drift"||e==="zoom"),document.body.classList.toggle("hud",e==="flyby"||e==="descent"),V.enabled=e==="free",$.visible=e==="descent",e==="descent"&&ke(),e==="free"&&(l.fov=40,l.position.copy(b).multiplyScalar(3.2),V.target.set(0,0,0),l.updateProjectionMatrix(),V.update());for(const o of["drift","zoom","flyby","descent","free"])h(`mn-${o}`).classList.toggle("off",o!==e);h("mn-note").textContent=_[e]??"",h("mn-hud").textContent="";const a=new URL(location.href);a.searchParams.set("mode",e),history.replaceState(null,"",a)}const J=12;function rt(e){u.t+=e;const a=d.passes;if(u.mode==="drift"){const o=(u.t/a.drift.seconds+.35)%1,t=3.2-6.4*o;l.fov=22,l.up.copy(T),l.position.copy(b).multiplyScalar(J).addScaledVector(ce,t),l.lookAt(l.position.clone().sub(b)),h("mn-hud").textContent=`TELESCOPE FIXED
THE SKY TURNS 15°/h
×${Math.round(120/a.drift.seconds)} TIME`}else if(u.mode==="zoom"){const o=Math.min(1,u.t/a.zoom.seconds);l.up.copy(T),l.position.copy(b).multiplyScalar(J);const t=b.clone().addScaledVector(ce,.18).addScaledVector(T,.12).normalize();l.lookAt(t),l.fov=22*Math.pow(8e-4,o**1.4),h("mn-hud").textContent=`ZOOM ×${(22/l.fov).toFixed(0)}
FIELD ${(2*(J-1)*Math.tan(l.fov*Math.PI/360)*d.radius_km).toFixed(1)} km`,o>=1&&!u.hit&&(u.hit=!0,h("mn-flash").style.opacity=1,setTimeout(()=>{h("mn-flash").style.opacity=0},250),h("mn-note").textContent="IMPACT ✸: a zoom, not a fall: the telescope never moved. "+_.zoom),o<1&&(u.hit=!1),u.t>a.zoom.seconds+3&&(u.t=0)}else if(u.mode==="flyby"){const o=u.t*W/(X*ze)*Fe-.6,t=b.clone().multiplyScalar(Math.cos(o)).addScaledVector(le,Math.sin(o)).multiplyScalar(X),n=b.clone().multiplyScalar(-Math.sin(o)).addScaledVector(le,Math.cos(o)),r=t.clone().normalize();l.fov=62,l.position.copy(t),l.up.copy(r),l.lookAt(t.clone().add(n.multiplyScalar(Math.cos(.42))).addScaledVector(r,-Math.sin(.42))),ue(t,W)}else if(u.mode==="descent"&&O){const o=Math.min(1,nt(Math.min(1,u.t/40))),t=Math.min(O.n-3,Math.floor(o*O.n)),n=O.pts[t],r=O.pts[Math.min(O.n,t+3)],s=n.clone().normalize();l.fov=62,l.position.copy(n).addScaledVector(s,3e-4),l.up.copy(s),l.lookAt(r.clone().addScaledVector(r.clone().sub(n).normalize(),.01).addScaledVector(s,-.002));let m=0;$.children.forEach(c=>{c.visible=c.userData.i>t&&m<4,c.visible&&m++}),ue(n,W*(1-o)+2),o>=1&&!u.landed&&(u.landed=!0,h("mn-note").textContent=`TOUCHDOWN at ${d.passes.descent.site.lat}°, ${d.passes.descent.site.lon}°. ${_.descent}`),o<1&&(u.landed=!1)}l.updateProjectionMatrix()}function ue(e,a){const o=e.length(),t=e.clone().normalize(),n=U(t),[r,s]=at(e),m=Math.asin(t.dot(H))*180/Math.PI;h("mn-hud").textContent=`ALT ${((o-1)*d.radius_km).toFixed(1)} km
AGL ${((o-n)*d.radius_km).toFixed(2)} km
V ${(a/1e3).toFixed(2)} km/s
LAT ${r.toFixed(1)}°  LON ${s.toFixed(1)}°
SUN ${m.toFixed(1)}°${Math.abs(m)<3?"  TERMINATOR":m<0?"  NIGHT":""}
×${Fe} TIME`}for(const e of["drift","zoom","flyby","descent","free"])h(`mn-${e}`).onclick=()=>ae(e);h("mn-seed").onclick=()=>{P=Math.floor(Math.random()*1e5),z=ye(P),F.uSeedOff.value.set(...z),we(),u.mode==="descent"&&ke(),h("mn-name").textContent=`${d.name}, seed ${P}`;const e=new URL(location.href);e.searchParams.set("seed",P),history.replaceState(null,"",e)};h("mn-full").onclick=()=>(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});h("mn-name").textContent=`${d.name}${P!==i.Randomize?`, seed ${P}`:""}`;h("mn-sub").textContent=(A.get("from")==="glarus"?"From Glarus: the real ground stays behind; from here the worlds are made up. ":"")+`A ${d.class}-class ${d.kind.toLowerCase()} (SpaceEngine's words), ${d.radius_km} km, generated from its spec (TTLib.Machine.Worlds): no real body.`;ae(["drift","zoom","flyby","descent","free"].includes(A.get("mode"))?A.get("mode"):"drift");const N=E?1:Math.min(2,devicePixelRatio),de=Math.min(N,.35);let S=N,Q=N,j=0,D=0,ee=0,R=1;const fe=Math.min(N,.7);function st(e){Math.abs(e-S)>.02&&(S=e,v.setPixelRatio(S),v.setSize(innerWidth,innerHeight))}function it(e){if(E||(j+=e,D++,e>.025*R&&ee++,j<.5||D<6))return;const a=ee/D,o=j/D;j=0,D=0,ee=0;const t=.0167*R;let n=S;a>.15?(Q=Math.max(de,S*.95),n=Math.max(de,S*(o>2.4*t?Math.max(.6,Math.sqrt(1.5*t/o)):.85))):a===0&&o<t*1.1&&(n=Math.min(Q,S*1.1)),R===1&&n<fe&&(R=2,Q=N,n=Math.max(fe,S)),st(n)}const ct=new Ie;let lt=0;v.setAnimationLoop(()=>{if(R===2&&lt++&1)return;const e=ct.getDelta(),a=Math.min(.05,e);it(e),u.mode==="free"?V.update():rt(a),v.render(Y,l)});window.moon={world:d.id,get mode(){return u.mode},setMode:ae,jump:e=>{u.t=e},heightAt:xe,radiusAt:U,vOrbit:W,get seed(){return P},get boxes(){return $.children.length},get litBoxes(){return $.children.filter(e=>e.visible).length},get hud(){return h("mn-hud").textContent},camera:l,get pixelRatio(){return S},get pace(){return R},get baked(){return F.uBaked.value===1},uniforms:F};
