import"./modulepreload-polyfill-B5Qt9EMX.js";import{W as E,S as j,P as A,G as $,V as r,B,a as _,e as U,q as V,c as g,l as G,d as Y,M as S,m as b,D as Z,aa as H,f as Q,n as X}from"./three.module-Clh9JgXs.js";import{OrbitControls as J}from"./OrbitControls-CXymG3gn.js";import{worlds as R}from"./app-data-QmBe4v0L.js";import"./pagenav-94bBlNG-.js";import"./pages-VD1Aa7V2.js";import"./fx-overlay-DWlKz-5c.js";const n=e=>document.getElementById(e),k=new URLSearchParams(location.search),o=R.find(e=>e.id===(k.get("world")??"t2"))??R.find(e=>e.class==="Terra"),a=o.surface,d=o.class!=="GasGiant",L=k.get("quality")==="low",z=(o.Obliquity??0)*Math.PI/180;let c=Number(k.get("seed")??a.Randomize);const I=e=>new r(e*.1371%1*97,e*.2713%1*97,e*.4199%1*97),i=e=>new r(...e??[1,1,1]),M=`
uniform vec3 uSeedOff;
float hash13(vec3 p3) { p3 = fract((p3 + uSeedOff) * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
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
vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }
`,T=`
varying vec3 vP; varying vec3 vWN; varying vec3 vWPos;
void main() {
  vP = position;
  vWN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0); vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,h=new E({antialias:!0,preserveDrawingBuffer:!0});h.setPixelRatio(L?1:Math.min(2,devicePixelRatio));h.setSize(innerWidth,innerHeight);n("pl-view").appendChild(h.domElement);const O=new j,v=new A(36,innerWidth/innerHeight,.01,4e3);v.position.set(0,.9,d?3.6:6.2);const F=new J(v,h.domElement);F.minDistance=1.25;F.enableDamping=!0;addEventListener("resize",()=>{v.aspect=innerWidth/innerHeight,v.updateProjectionMatrix(),h.setSize(innerWidth,innerHeight)});const x=new $;x.rotation.z=z;O.add(x);const m=new $;x.add(m);{const s=new Float32Array(9e3);for(let f=0;f<3e3;f++){const w=new r().randomDirection().multiplyScalar(1800);s.set([w.x,w.y,w.z],f*3)}const l=new B;l.setAttribute("position",new _(s,3)),O.add(new U(l,new V({color:12571903,size:1.3,sizeAttenuation:!1})))}const u={uSeedOff:{value:I(c)},uSunObj:{value:new r(1,0,0)},uCamObj:{value:new r},uTime:{value:0}},p=L?96:256;let y,C=null,q=null,P=null;if(d){y=new g({uniforms:{...u,uDelta:{value:0},uMainFreq:{value:a.mainFreq},uSea:{value:a.seaLevel},uMontesFreq:{value:a.montesFreq},uMontesMagn:{value:a.montesMagn},uTropic:{value:a.tropicLatitude},uIce:{value:a.icecapLatitude},uSnow:{value:a.snowLevel},cSea:{value:i(a.colorSea)},cShelf:{value:i(a.colorShelf)},cBeach:{value:i(a.colorBeach)},cDesert:{value:i(a.colorDesert)},cLow:{value:i(a.colorLowland)},cUp:{value:i(a.colorUpland)},cRock:{value:i(a.colorRock)},cSnow:{value:i(a.colorSnow)}},vertexShader:T,fragmentShader:`precision highp float;
${M}
uniform vec3 uSunObj, uCamObj; uniform float uDelta, uMainFreq, uSea, uMontesFreq, uMontesMagn, uTropic, uIce, uSnow;
uniform vec3 cSea, cShelf, cBeach, cDesert, cLow, cUp, cRock, cSnow;
varying vec3 vP;
float height(vec3 p) {
  float h = fbm(p * uMainFreq, ${L?"5.0":"8.0"});
  float ridge = pow(1.0 - abs(2.0 * vnoise(p * uMontesFreq) - 1.0), 3.0) * uMontesMagn;
  return h + ridge * smoothstep(uSea, uSea + 0.08, h) * 0.5;
}
void main() {
  vec3 p = normalize(vP);
  float h = height(p);
  float lat = asin(clamp(p.y, -1.0, 1.0));
  // the climate: insolation by latitude from the season's sun, colder with height
  float land = smoothstep(uSea - 0.002, uSea + 0.002, h);
  // the ice edge moves a fraction of the tilt over the year (the sea's and the land's heat lag); the land's colour follows
  // the whole season
  float temp = cos(lat - 0.35 * uDelta) - 0.9 * max(0.0, h - uSea);
  float iceT = cos(asin(uIce));                                // the ice caps' edge at the equinox
  float ice = 1.0 - smoothstep(iceT - 0.03, iceT + 0.03, temp);
  float winter = 1.0 - smoothstep(0.55, 0.85, cos(lat - uDelta));
  // the colours: the sea by depth, the land by height, the dry belts outside the tropics
  vec3 sea = mix(cShelf, cSea, smoothstep(0.0, 0.1, uSea - h));
  float alt = (h - uSea) / max(0.001, 1.0 - uSea);
  vec3 col = mix(cLow, cUp, smoothstep(0.08, 0.32, alt));
  float dry = exp(-pow((abs(lat) - asin(uTropic) - 0.12) / 0.16, 2.0)) * smoothstep(0.35, 0.65, vnoise(p * 3.0 + 7.0));
  col = mix(col, cDesert, dry * (1.0 - smoothstep(0.3, 0.5, alt)));
  col = mix(col, cDesert * 0.85, winter * 0.45 * (1.0 - dry));     // the land browns in winter
  col = mix(col, cRock, smoothstep(0.42, 0.6, alt));
  col = mix(col, cBeach, 1.0 - smoothstep(0.0, 0.015, alt));
  float snow = max(ice, smoothstep(uSnow - 0.05, uSnow + 0.05, alt + (0.9 - temp) * 0.5));
  col = mix(col, cSnow, snow);
  vec3 base = mix(sea, col, land);
  base = mix(base, cSnow * 0.92, ice * (1.0 - land));                // sea ice
  // the light: relief from the height's derivatives, the sun, the sea's glint
  vec3 P = p * (1.0 + 0.012 * max(0.0, h - uSea));
  vec3 N = normalize(cross(dFdx(P), dFdy(P))); if (dot(N, p) < 0.0) N = -N;
  N = normalize(mix(p, N, land));
  float diff = max(dot(N, uSunObj), 0.0);
  vec3 V = normalize(uCamObj - p);
  float spec = pow(max(dot(p, normalize(uSunObj + V)), 0.0), 80.0) * 0.7 * (1.0 - land) * (1.0 - ice);
  vec3 c = base * (diff * 1.05 + 0.025) + vec3(1.0, 0.95, 0.85) * spec;
  gl_FragColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
}`});const e=o.clouds??{};C=new g({uniforms:{...u,uCov:{value:e.Coverage??.4},uFreq:{value:e.mainFreq??2},uSpeed:{value:(e.Velocity??.03)*4}},vertexShader:T,transparent:!0,depthWrite:!1,fragmentShader:`precision highp float;
${M}
uniform vec3 uSunObj; uniform float uTime, uCov, uFreq, uSpeed;
varying vec3 vP;
void main() {
  vec3 p = normalize(vP);
  float lat = asin(clamp(p.y, -1.0, 1.0));
  float zonal = -cos(3.0 * lat);   // easterlies at the equator, westerlies at 60°, smoothly between (no seam)
  // the weather renews: two fields at staggered phases of a 12 s cycle, cross-faded, so the bands' shear never piles up
  float cyc = uTime / 12.0, pa = fract(cyc), pb = fract(cyc + 0.5);
  float wa = 1.0 - abs(2.0 * pa - 1.0);
  vec3 qa = rotY(p, pa * 12.0 * uSpeed * zonal) + vec3(floor(cyc) * 3.1, 0.0, 0.0);
  vec3 qb = rotY(p, pb * 12.0 * uSpeed * zonal) + vec3(floor(cyc + 0.5) * 3.1 + 1.7, 0.0, 0.0);
  vec3 q = p;
  // three storms: a swirl of the noise round each centre, turning with the hemisphere's sense
  for (int k = 0; k < 3; k++) {
    vec3 c = normalize(vec3(cos(float(k) * 2.1 + 0.4), (float(k) - 1.0) * 0.55 + 0.1, sin(float(k) * 2.1 + 0.4)));
    c = rotY(c, uTime * uSpeed * 0.6);
    float d = distance(p, c);
    float w = exp(-d * d / 0.03) * 4.0 * sign(c.y + 0.0001);
    q = rotY(q, 0.0) + cross(c, q) * w * 0.25;
  }
  vec3 sw = q - p;   // the storms' swirl
  float n = mix(fbm((qb + sw) * uFreq, 6.0), fbm((qa + sw) * uFreq, 6.0), wa);
  float a = smoothstep(1.0 - uCov - 0.12, 1.0 - uCov + 0.18, n);
  float diff = smoothstep(-0.12, 0.35, dot(p, uSunObj));
  gl_FragColor = vec4(vec3(0.97) * (0.08 + 0.92 * diff), a * 0.92);
}`});const s=new g({uniforms:{uSunT:{value:new r(1,0,0)},uColor:{value:i(o.atmosphere?.color??[.35,.55,1])}},vertexShader:T,transparent:!0,depthWrite:!1,blending:Y,side:G,fragmentShader:`precision highp float;
uniform vec3 uSunT, uColor;
varying vec3 vP; varying vec3 vWN; varying vec3 vWPos;
void main() {
  vec3 V = normalize(cameraPosition - vWPos);
  float rim = pow(1.0 - abs(dot(normalize(vWN), V)), 2.2);
  float s = dot(normalize(vP), uSunT);
  vec3 col = mix(vec3(1.0, 0.45, 0.2), uColor, smoothstep(-0.05, 0.35, s));
  gl_FragColor = vec4(col * rim * smoothstep(-0.35, 0.15, s) * 1.4, 1.0);
}`});m.add(new S(new b(1,p,p/2),y)),m.add(new S(new b(1+(e.Height??8)/o.radius_km*30,p,p/2),C)),q=new S(new b(1.045,96,48),s),x.add(q)}else{y=new g({uniforms:{...u,uZones:{value:a.stripeZones},uFluct:{value:a.stripeFluct},uTwist:{value:a.stripeTwist},uStorm:{value:a.cycloneMagn},uStorms:{value:Math.round(2+6*(a.cycloneDensity??.5))},uLayers:{value:[0,1,2,3,4,5,6,7].map(l=>i(a[`colorLayer${l}`]))}},vertexShader:T,fragmentShader:`precision highp float;
${M}
uniform vec3 uSunObj; uniform float uTime, uZones, uFluct, uTwist, uStorm, uStorms; uniform vec3 uLayers[8];
varying vec3 vP;
void main() {
  vec3 p = normalize(vP);
  float lat = asin(clamp(p.y, -1.0, 1.0));
  // each band turns at its own speed, east and west by turns
  vec3 q = rotY(p, uTime * 0.04 * sin(lat * uZones));
  float warp = fbm(q * 4.0 + vec3(0.0, 0.0, uTime * 0.005), 6.0);
  float v = lat / 3.14159 * uZones + uFluct * (warp - 0.5) * 1.6 + uTwist * 0.25 * sin(atan(q.z, q.x) * 2.0 + lat * 3.0);
  // the storms: ovals turning in their bands
  float bright = 0.0;
  for (int k = 0; k < 8; k++) {
    if (float(k) >= uStorms) break;
    float sl = (hash13(vec3(float(k), 3.0, 7.0)) - 0.5) * 1.8;
    float sp = hash13(vec3(float(k), 5.0, 1.0)) * 6.283 + uTime * 0.04 * sin(sl * uZones);
    vec3 c = vec3(cos(sl) * cos(sp), sin(sl), cos(sl) * sin(sp));
    float r = 0.05 + 0.12 * hash13(vec3(float(k), 9.0, 2.0)) * uStorm;
    float d = distance(p, c) / r;
    float in_ = exp(-d * d);
    v += in_ * 0.35 * sin(atan(p.y - c.y, dot(p - c, normalize(vec3(-c.z, 0.0, c.x)))) * 2.0 + d * 6.0);
    bright += in_ * (k == 0 ? 0.0 : 0.25);
  }
  float f = fract(v * 0.5) * 8.0;
  int i0 = int(floor(f)) & 7; int i1 = (i0 + 1) & 7;
  vec3 col = mix(uLayers[i0], uLayers[i1], smoothstep(0.2, 0.8, fract(f)));
  col = mix(col, vec3(0.95, 0.9, 0.85), bright);
  float diff = max(dot(p, uSunObj), 0.0);
  vec3 c = col * (pow(diff, 0.85) * 1.05 + 0.02);
  gl_FragColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
}`}),m.add(new S(new b(1,p,p/2),y));const e=o.rings??{InnerRadius:1.4,OuterRadius:2.2,color:[.8,.75,.65]},s=new g({uniforms:{...u,uSunT:{value:new r(1,0,0)},uIn:{value:e.InnerRadius},uOut:{value:e.OuterRadius},uColor:{value:i(e.color)}},vertexShader:"varying vec3 vT; void main() { vT = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",transparent:!0,depthWrite:!1,side:Z,fragmentShader:`precision highp float;
${M}
uniform vec3 uSunT, uColor; uniform float uIn, uOut;
varying vec3 vT;
void main() {
  // the ring plane is the planet's equator: (x, z) in the tilted frame
  vec3 P = vec3(vT.x, 0.0, -vT.y);
  float r = length(P.xz);
  float t = (r - uIn) / (uOut - uIn);
  float bands = 0.45 + 0.55 * vnoise(vec3(r * 38.0, 0.0, 0.0)) * vnoise(vec3(r * 9.0, 1.0, 0.0));
  float gap = smoothstep(0.0, 0.02, abs(t - 0.62) - 0.025);           // a gap, as rings have
  float alpha = bands * gap * smoothstep(0.0, 0.03, t) * smoothstep(1.0, 0.97, t) * 0.85;
  // the planet's shadow: the planet between this point and the sun
  float along = dot(P, uSunT);
  float shadow = (along < 0.0 && length(P - along * uSunT) < 1.0) ? 0.12 : 1.0;
  gl_FragColor = vec4(uColor * bands * shadow, alpha);
}`});P=new S(new H(e.InnerRadius,e.OuterRadius,256,1),s),P.rotation.x=-Math.PI/2,x.add(P)}const t={season:Number(k.get("season")??.25),year:!1,spin:!0,clouds:!0,rot:0,time:0},D=()=>{const e=z*Math.sin(2*Math.PI*t.season),s=(o.sun?.azimuth??210)*Math.PI/180;return{delta:e,L:new r(Math.cos(e)*Math.sin(s),Math.sin(e),Math.cos(e)*Math.cos(s)).normalize()}};function K(e){const s=e/Math.max(1e-6,z);return z<.01?"no seasons (no tilt)":s>.7?"northern summer, southern winter":s<-.7?"northern winter, southern summer":Math.cos(2*Math.PI*t.season)>0?"northern autumn, southern spring":"northern spring, southern autumn"}function ee(e){t.time+=e,t.spin&&(t.rot+=e*(2*Math.PI/40)),t.year&&(t.season=(t.season+e/30)%1,n("pl-season").value=t.season),m.rotation.y=t.rot;const{delta:s,L:l}=D();u.uSunObj.value.copy(l).applyAxisAngle(new r(0,1,0),-t.rot),O.updateMatrixWorld();const f=new X().copy(m.matrixWorld).invert();u.uCamObj.value.copy(v.position).applyMatrix4(f),u.uTime.value=t.time,d?(y.uniforms.uDelta.value=s,q.material.uniforms.uSunT.value.copy(l)):P.material.uniforms.uSunT.value.copy(l),C&&(C.visible=t.clouds);const w=W=>(W*180/Math.PI).toFixed(1),N=d?Math.acos(Math.max(-1,Math.min(1,Math.cos(Math.asin(a.icecapLatitude)))))*180/Math.PI:0;n("pl-hud").textContent=`${o.class.toUpperCase()} · ${o.radius_km.toLocaleString()} km
TILT ${o.Obliquity}° · DAY ${o.RotationPeriod} h · YEAR ${o.Period} y
SEASON ${(t.season*100).toFixed(0)}% of the year
THE SUN OVER ${w(s)}°
${K(s).toUpperCase()}`+(d?`
ICE CAPS FROM ~${N.toFixed(0)}° (EQUINOX)`:`
${a.stripeZones} BANDS · ${Math.round(2+6*(a.cycloneDensity??.5))} STORMS`)}n("pl-name").textContent=`${o.name}${c!==a.Randomize?`, seed ${c}`:""}`;n("pl-sub").textContent=`A ${o.class}-class ${o.kind.toLowerCase()} (SpaceEngine's words), generated from its spec (TTLib.Machine.Worlds): no real body. ${o.note}`;n(`pl-w-${o.id}`)?.classList.add("on");n("pl-note").textContent=d?"SEASON moves the sun north and south by the tilt: the ice caps, the snow line and the land's colours follow, the winter hemisphere browns. The clouds drift in bands (the trade winds, the westerlies) and turn in storms: the weather. Drag to look round.":"Each band turns at its own speed, east and west by turns; the storms are ovals carried in their bands. The rings lie in the equator, the planet's shadow across them. Drag to look round.";d||(n("pl-clouds").hidden=!0);n("pl-season").value=t.season;n("pl-season").oninput=e=>{t.season=Number(e.target.value),t.year=!1,n("pl-year").classList.add("off")};n("pl-year").onclick=()=>{t.year=!t.year,n("pl-year").classList.toggle("off",!t.year)};n("pl-clouds").onclick=()=>{t.clouds=!t.clouds,n("pl-clouds").classList.toggle("off",!t.clouds)};n("pl-spin").onclick=()=>{t.spin=!t.spin,n("pl-spin").classList.toggle("off",!t.spin)};n("pl-seed").onclick=()=>{c=Math.floor(Math.random()*1e5),u.uSeedOff.value.copy(I(c)),n("pl-name").textContent=`${o.name}, seed ${c}`;const e=new URL(location.href);e.searchParams.set("seed",c),history.replaceState(null,"",e)};const te=new Q;h.setAnimationLoop(()=>{const e=Math.min(.05,te.getDelta());ee(e),F.update(),h.render(O,v)});window.planet={world:o.id,cls:o.class,get season(){return t.season},set season(e){t.season=e},get delta(){return D().delta},get hud(){return n("pl-hud").textContent},get seed(){return c},set spin(e){t.spin=e}};
