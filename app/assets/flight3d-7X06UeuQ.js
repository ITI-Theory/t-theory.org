import{d as Se,u as qe}from"./stereo-depth-BV7LXz_s.js";import{W as Ne,S as se,P as He,y as Ue,V as Ce,B as te,h as K,G as q,m as Oe,k as Fe,F as ne,e as Ee,u as Ie,d as me,C as _,l as Te,c as pe,q as O,aj as J,M as Z,n as X,al as de,b as U,a as ue,Y as ve,D as Ze,a6 as Xe,ak as Ke,p as Ye,t as Ve,s as Qe,b4 as $e,L as Je,g as et}from"./three.module-UHUlt2Nc.js";import{a as ze}from"./look-qtjT-QXQ.js";import"./feature-switch-CbRvBMKX.js";const A=60,le=(e,a)=>(e%a+a)%a;function re(e){let a=e>>>0;return()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296}const N={cosmological:{fog:"#03040c",name:"THE COSMIC WEB",motes:"#9fd8ff"},"micro-physical":{fog:"#070414",name:"THE QUANTUM FOAM",motes:"#cfe8ff"},organismal:{fog:"#031a22",name:"THE INNER SEA",motes:"#bff6e8"},collective:{fog:"#141225",name:"THE MURMURATION",motes:"#e8e0ff"},geological:{fog:"#140c08",name:"THE FOLDED STRATA",motes:"#ffd9b0"},network:{fog:"#0a0a14",name:"THE NETWORK",motes:"#ffe6a0"},mind:{fog:"#05030c",name:"THE MANDELBULB · THE MIND",motes:"#ffb6e8"},cave:{fog:"#07020f",name:"THE NEON CAVE · INSIDE THE FRACTAL",motes:"#ff7ad9"},stargate:{fog:"#000000",name:"THE STARGATE · BEYOND THE INFINITE",motes:"#ffffff"},river:{fog:"#1b1f16",name:"THE RIVER · UPRIVER",motes:"#ffe9a8"}};N.systemic=N.network;N["named-solution"]=N.organismal;const yt=e=>(N[e]??N.organismal).name,tt={"cellular-synaptic":"organismal",molecular:"organismal","whole-brain-cemi":"mind","human-vertebrate":"organismal",dyad:"organismal","animal-swarm":"collective","human-group":"collective"},bt=(e,a)=>tt[e]??(N[a]?a:"organismal");function ee(e,a,m,o=.9){const v=new te;return v.setAttribute("position",new ne(e,3)),a&&v.setAttribute("color",new ne(a,3)),new Ee(v,new Ie({size:m,vertexColors:!!a,color:"#ffffff",transparent:!0,opacity:o,depthWrite:!1,blending:me,sizeAttenuation:!0}))}function we(e,a,m){const o=new te;return o.setAttribute("position",new ne(e,3)),new Je(o,new Fe({color:a,transparent:!0,opacity:m,depthWrite:!1,blending:me}))}function ot(e){const a=new q,m=Array.from({length:70},()=>[(e()-.5)*40,(e()-.5)*22,-e()*A]),o=[],v=[],t=new _;for(const[r,l]of m.entries()){const u=m.map((x,n)=>[n,Math.hypot(l[0]-x[0],l[1]-x[1],l[2]-x[2])]).filter(([x])=>x!==r).sort((x,n)=>x[1]-n[1]).slice(0,3);for(const[x,n]of u){if(x<r||n>16)continue;const w=m[x],p=Math.round(n*9);for(let d=0;d<p;d++){const g=d/p,f=.35*Math.sin(Math.PI*g);o.push(l[0]+(w[0]-l[0])*g+(e()-.5)*f,l[1]+(w[1]-l[1])*g+(e()-.5)*f,l[2]+(w[2]-l[2])*g+(e()-.5)*f),t.setHSL(.58+.08*e(),.8,.45+.3*e()),v.push(t.r,t.g,t.b)}}}a.add(ee(o,v,.16,.9));const c=[],s=[];for(const[r,l,u]of m)for(let x=0;x<40;x++){const n=.9*Math.pow(e(),2),w=e()*Math.PI*2;c.push(r+Math.cos(w)*n,l+(e()-.5)*n*.5,u+Math.sin(w)*n),t.setHSL(.08+.1*e(),.9,.7),s.push(t.r,t.g,t.b)}return a.add(ee(c,s,.22,1)),a}function at(e){const a=new q,m=new Ye(1,12,8),o=new U({color:"#8fb6ff",wireframe:!0,transparent:!0,opacity:.18,depthWrite:!1,blending:me}),v=260,t=new ve(m,o,v),c=new O,s=[];for(let l=0;l<v;l++){const u=[(e()-.5)*30,(e()-.5)*18,-e()*A];s.push({p:u,r:.2+1.4*e()**2,f:.5+2*e(),ph:e()*6.28}),c.makeTranslation(...u),t.setMatrixAt(l,c)}a.add(t);const r=[];for(let l=0;l>-A;l-=3){for(let u=-15;u<=15;u+=3)r.push(u,-9,l,u,9,l);for(let u=-9;u<=9;u+=3)r.push(-15,u,l,15,u,l)}return a.add(we(r,"#6a4cff",.07)),a.userData.animate=l=>{const u=new K,x=new Ve;for(const[n,w]of s.entries()){const p=w.r*(.4+.6*Math.abs(Math.sin(l*w.f+w.ph)));c.compose(new K(...w.p),x,u.set(p,p,p)),t.setMatrixAt(n,c)}t.instanceMatrix.needsUpdate=!0},a}function Re(e,a,m,o,v,t,c,s,r){const l=[o+c[0]*s,v+c[1]*s,t+c[2]*s];if(e.push(o,v,t,...l),r===0){a.push(l);return}const u=2+(m()<.4?1:0);for(let x=0;x<u;x++){const n=m()*Math.PI*2,w=.55,p=new K(c[0]+Math.cos(n)*w,c[1]+.25,c[2]+Math.sin(n)*w).normalize();Re(e,a,m,...l,[p.x,p.y,p.z],s*(.62+.15*m()),r-1)}}function fe(e){const a=new q,m=[],o=[];for(let r=0;r<46;r++){const l=e()<.75,u=(e()-.5)*34,x=-e()*A,n=l?-7:7,w=l?[0,1,0]:[0,-1,0],p=o.length;if(Re(m,o,e,u,n,x,w,1.4+e()*1.4,4),!l)for(let d=p;d<o.length;d++)o[d][1]=Math.min(o[d][1],7)}a.add(we(m,"#ff7aa8",.5));const v=[],t=[],c=new _;for(const[r,l,u]of o){const x=e();for(let n=0;n<7;n++){const w=n/7*Math.PI*2;for(let p=1;p<=3;p++)v.push(r+Math.cos(w)*.09*p,l+.04*p,u+Math.sin(w)*.09*p),c.setHSL(x,.85,.55+.1*p),t.push(c.r,c.g,c.b)}}a.add(ee(v,t,.14,1));const s=new Z(new X(40,A,40,60),new U({color:"#1c6f78",wireframe:!0,transparent:!0,opacity:.12}));return s.rotation.x=-Math.PI/2,s.position.set(0,-7.2,-A/2),a.add(s),a}function rt(e){const a=new q,m=new Z(new X(60,A,30,40),new U({color:"#5a4a9a",wireframe:!0,transparent:!0,opacity:.14}));m.rotation.x=-Math.PI/2,m.position.set(0,-8,-A/2),a.add(m);const o=2400,v=[];for(let n=0;n<o;n++){const w=Math.floor(e()*3);v.push({cx:(w-1)*9,cz:-10-w*18,u:e()*6.28,v:e()*6.28,r:2+3*e()})}const t=new te;t.setAttribute("position",new ue(new Float32Array([0,0,.13,-.3,.05,-.1,-.05,0,-.02,0,0,.13,.05,0,-.02,.3,.05,-.1]),3));const c=new ve(t,new U({color:"#ffffff",side:Ze}),o);c.instanceMatrix.setUsage(Xe),a.add(c);const s=(n,w,p)=>{const d=n.u+w*.3,g=n.v+w*.21,f=1+.35*Math.sin(w*.4+n.cx);return p.set(n.cx+Math.sin(d)*Math.cos(g)*n.r*2.2*f+3*Math.sin(w*.25+n.cz),2+Math.sin(g*2)*n.r*.5+1.5*Math.cos(w*.3+n.cx),n.cz+Math.cos(d)*n.r*1.3)},r=new Ke,l=new K,u=new _,x=new _("#e8e0ff");return a.userData.animate=n=>{for(const[w,p]of v.entries()){s(p,n,r.position),r.lookAt(s(p,n+.05,l));const d=Math.sin(r.position.x*.35-r.position.z*.2+n*1.3);r.rotateZ(.6*d),r.scale.setScalar(.38),r.updateMatrix(),c.setMatrixAt(w,r.matrix),c.setColorAt(w,u.copy(x).multiplyScalar(.3+.7*(.5+.5*Math.cos(1.6*d))))}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)},a.userData.animate(0),a}function nt(e){const a=new q,m=new _;for(let o=0;o<9;o++){const v=new X(50,A,50,60);v.rotateX(-Math.PI/2);const t=v.attributes.position,c=1.5+e()*2,s=e()*6;for(let l=0;l<t.count;l++){const u=t.getX(l),x=t.getZ(l);t.setY(l,-9+o*1.1+c*Math.sin(x*.12+s+.3*Math.sin(u*.1))*Math.exp(-((u/22)**2)))}m.setHSL(.05+.03*o,.6,.35+.03*o);const r=new Z(v,new U({color:m.clone(),wireframe:!0,transparent:!0,opacity:.22}));r.position.z=-A/2,a.add(r)}return a}function Pe(e){const a=new q,m=Array.from({length:90},()=>[(e()-.5)*30,(e()-.5)*18,-e()*A]),o=[];for(const[v,t]of m.entries())for(const[c,s]of m.entries()){if(c<=v)continue;Math.hypot(t[0]-s[0],t[1]-s[1],t[2]-s[2])<7.5&&o.push(...t,t[0],s[1],t[2],t[0],s[1],t[2],...s)}return a.add(we(o,"#ffd166",.35)),a.add(ee(m.flat(),null,.4,1)),a}let ae=null;function st(){if(ae)return ae;const e=document.createElement("canvas");e.width=e.height=64;const a=e.getContext("2d"),m=a.createRadialGradient(32,32,0,32,32,32);return m.addColorStop(0,"rgba(255,255,255,1)"),m.addColorStop(.4,"rgba(255,255,255,0.35)"),m.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=m,a.fillRect(0,0,64,64),ae=new et(e),ae}function it(e){const a=new q,m=70,o=new X(m,A,70,90);o.rotateX(-Math.PI/2);const v=o.attributes.position,t=new Float32Array(v.count*3);o.setAttribute("color",new ue(t,3));const c=new Z(o,new U({vertexColors:!0,color:"#ffffff"}));c.position.set(0,-2,-A/2),c.name="water",a.add(c);const s=new Qe(.9,4.5,6);s.translate(0,2.25,0);for(const x of[-1,1]){const n=new q;n.name=x<0?"bankL":"bankR";const w=new X(26,A,26,60);w.rotateX(-Math.PI/2);const p=w.attributes.position,d=new Float32Array(p.count*3),g=new _;for(let F=0;F<p.count;F++){const C=p.getX(F)*x+13,I=p.getZ(F),j=Math.min(6,C*.35)+1.2*Math.sin(I*.21+C*.3)+.6*Math.sin(I*.63);p.setY(F,-2.2+Math.max(0,j));const G=.006+.012*Math.min(1,C/10)+.004*Math.sin(I*.1);d.set([G*.8,G*1.4,G*.7],F*3)}w.setAttribute("color",new ue(d,3));const f=new Z(w,new U({vertexColors:!0}));f.position.set(x*13,0,-A/2),n.add(f);const h=320,y=new ve(s,new U({color:"#16261a"}),h),z=new O,b=new Ve,L=new K;for(let F=0;F<h;F++){const C=Math.pow(e(),1.6)*24+.4,I=-e()*A,j=Math.min(6,C*.35)+1.2*Math.sin(I*.21+C*.3)+.6*Math.sin(I*.63),G=.6+e()*1.4+(C<5?.6:0);L.set(G*(.7+e()*.6),G*(.8+e()*1.2),G*(.7+e()*.6)),z.compose(new K(x*C,-2.3+Math.max(0,j),I+A/2),b,L),y.setMatrixAt(F,z);const D=.45+e()*.55;g.setRGB(D*(.8+e()*.2),D,D*(.75+e()*.2),$e),y.setColorAt(F,g)}y.position.set(0,0,-A/2),n.add(y),a.add(n)}const r=[];for(let x=0;x<700;x++)r.push((e()-.5)*30,-1.95+e()*1,-e()*A);const l=new te;l.setAttribute("position",new ne(r,3));const u=new Ee(l,new Ie({size:1.6,map:st(),color:"#dfe6d0",transparent:!0,opacity:.05,depthWrite:!1,sizeAttenuation:!0}));return u.name="mist",a.add(u),a.userData.animate=x=>{const n=a.userData.tint??{r:.2,g:.25,b:.22};for(let w=0;w<v.count;w++){const p=v.getX(w),d=v.getZ(w),g=.09*Math.sin(p*.7+x*1.1+d*.35)+.06*Math.sin(d*1.3-x*1.7+p*.2);v.setY(w,g);const f=.7*Math.cos(p*.7+x*1.1+d*.35)+.5*Math.cos(d*1.3-x*1.7+p*.2),h=Math.max(0,f)**8*.25,y=.75+.25*f;t[w*3]=n.r*y+h,t[w*3+1]=n.g*y+h*.9,t[w*3+2]=n.b*y+h*.7}v.needsUpdate=!0,o.attributes.color.needsUpdate=!0},a}function ct(e=48,a=28,m=24,o=14){const v=e*a,t=m/e;let c=new Float32Array(v),s=new Float32Array(v);const r=new Float32Array(v),l=new Float32Array(v),u=new Float32Array(v),x=new Float32Array(v),n=(d,g)=>(g%a+a)%a*e+(d%e+e)%e,w=(d,g,f)=>{const h=Math.floor(g),y=Math.floor(f),z=g-h,b=f-y;return(1-z)*(1-b)*d[n(h,y)]+z*(1-b)*d[n(h+1,y)]+(1-z)*b*d[n(h,y+1)]+z*b*d[n(h+1,y+1)]};function p(d,g,f,h,y){for(let z=Math.floor(g-h);z<=g+h;z++)for(let b=Math.floor(d-h);b<=d+h;b++){const L=b-d,F=z-g,C=Math.hypot(L,F);if(C<.5||C>h)continue;const I=f*(1-C/h)*y,j=n(b,z);c[j]+=-F/C*I,s[j]+=L/C*I}}return{step(d,g){for(const f of g)p(f.x,f.y,f.strength,f.r,d);r.set(c),l.set(s);for(let f=0;f<a;f++)for(let h=0;h<e;h++){const y=f*e+h;c[y]=w(r,h-d*r[y],f-d*l[y]),s[y]=w(l,h-d*r[y],f-d*l[y])}for(let f=0;f<a;f++)for(let h=0;h<e;h++)x[f*e+h]=-.5*(c[n(h+1,f)]-c[n(h-1,f)]+s[n(h,f+1)]-s[n(h,f-1)]);u.fill(0);for(let f=0;f<20;f++)for(let h=0;h<a;h++)for(let y=0;y<e;y++)u[h*e+y]=(x[h*e+y]+u[n(y-1,h)]+u[n(y+1,h)]+u[n(y,h-1)]+u[n(y,h+1)])/4;for(let f=0;f<a;f++)for(let h=0;h<e;h++){const y=f*e+h;c[y]=.995*(c[y]-.5*(u[n(h+1,f)]-u[n(h-1,f)])),s[y]=.995*(s[y]-.5*(u[n(h,f+1)]-u[n(h,f-1)]))}},at(d,g){const f=(d+m/2)/t,h=(g+o/2)/t;return[w(c,f,h)*t,w(s,f,h)*t]},vortex(d,g,f){p((d+m/2)/t,(g+o/2)/t,f,7,1)},get size(){return[e,a]}}}const lt={river:it,cosmological:ot,"micro-physical":at,organismal:fe,collective:rt,geological:nt,network:Pe,systemic:Pe,"named-solution":fe},ut=`
precision highp float;
uniform vec2 uRes;
uniform vec4 uView;          // viewport x, y, w, h in pixels
uniform mat4 uCamWorld;
uniform mat4 uProjInv;
uniform float uPower;
uniform float uTime;
uniform float uPhi;
uniform float uSurge;
uniform float uScore;   // 1 when an emotional score drives the picture (The Tensor)
uniform float uIters;   // iterations (detail) during a dive
uniform float uMorph;   // the slow twist of the shape (fixed during a dive)
uniform float uFade;    // 0 clear, 1 the burst between dives
uniform float uTexture; // kappa_t: 0 smooth and tonal, 1 granular (grain and hard edges)
float grain() { return fract(sin(dot(gl_FragCoord.xy + floor(uTime * 24.0) * 7.31, vec2(12.9898, 78.233))) * 43758.5453) - 0.5; }
uniform float uS, uF, uA, uG, uPV;
float de(vec3 p, out float trap) {
  vec3 z = p; float dr = 1.0; float r = 0.0; trap = 1e9;
  float iters = uScore > 0.5 ? 3.0 + 6.0 * uPV : uIters;
  for (int i = 0; i < 18; i++) {
    if (float(i) >= iters) break;
    r = length(z);
    if (r > 2.0) break;
    float th = acos(clamp(z.z / r, -1.0, 1.0)) * uPower + uMorph;
    float ph = atan(z.y, z.x) * uPower;
    dr = pow(r, uPower - 1.0) * uPower * dr + 1.0;
    float zr = pow(r, uPower);
    z = zr * vec3(sin(th) * cos(ph), sin(th) * sin(ph), cos(th)) + p;
    trap = min(trap, length(z.xy));
  }
  return 0.5 * log(r) * r / dr;
}
void main() {
  vec2 ndc = ((gl_FragCoord.xy - uView.xy) / uView.zw) * 2.0 - 1.0;
  vec4 target = uProjInv * vec4(ndc, 1.0, 1.0);
  vec3 dir = normalize((uCamWorld * vec4(normalize(target.xyz / target.w), 0.0)).xyz);
  vec3 ro = (uCamWorld * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float t = 0.0; float trap = 0.0; float steps = 0.0; bool hit = false;
  for (int i = 0; i < 110; i++) {
    vec3 p = ro + dir * t;
    float d = de(p, trap);
    if (d < 0.0008 * t) { hit = true; break; }
    t += d * 0.9;
    steps += 1.0;
    if (t > 8.0) break;
  }
  vec3 bg = vec3(0.02, 0.012, 0.05) + 0.05 * vec3(0.6, 0.2, 0.9) * (1.0 - abs(dir.y));
  vec3 flash = vec3(1.0, 0.86, 0.96);
  if (!hit) { gl_FragColor = vec4(mix(bg + vec3(0.9, 0.3, 0.7) * 0.004 * steps * (0.6 + uSurge) + 0.12 * uTexture * grain(), flash, uFade), 1.0); return; }
  vec3 p = ro + dir * t;
  float tt;
  vec2 e = vec2(0.0006 * t, 0.0);
  vec3 n = normalize(vec3(de(p + e.xyy, tt) - de(p - e.xyy, tt), de(p + e.yxy, tt) - de(p - e.yxy, tt), de(p + e.yyx, tt) - de(p - e.yyx, tt)));
  vec3 cool = mix(vec3(0.25, 0.35, 1.0), vec3(1.0, 0.3, 0.75), clamp(trap, 0.0, 1.0));
  vec3 warm = mix(vec3(1.0, 0.55, 0.2), vec3(1.0, 0.2, 0.45), clamp(trap, 0.0, 1.0));
  vec3 base = mix(cool, warm, uPhi);
  float light = 1.0;
  float rim = 0.25;
  if (uScore > 0.5) {
    // The Tensor's visual map: safety warm and light, fear cold with hard edges,
    // grief desaturated, awe the power (set on the CPU)
    base = mix(cool, warm, uS);
    base = mix(base, vec3(0.35, 0.55, 1.0), 0.55 * uF);
    base = mix(base, vec3(dot(base, vec3(0.3, 0.59, 0.11))), 0.8 * uG);
    light = 0.45 + 0.75 * uS + 0.3 * uA;
    rim = 0.15 + 0.7 * uF;
  }
  rim *= 1.0 + 1.5 * uTexture;
  float diff = clamp(dot(n, normalize(vec3(0.6, 0.8, 0.4))), 0.0, 1.0);
  diff = mix(diff, step(0.5, diff) * 0.8 + 0.2 * diff, 0.6 * uTexture);
  float ao = 1.0 - steps / 110.0;
  vec3 col = light * base * (0.25 + 0.75 * diff) * ao + rim * pow(1.0 - abs(dot(n, -dir)), 3.0) * vec3(1.0, 0.8, 1.0);
  col = mix(col, bg, clamp(t / 8.0, 0.0, 1.0));
  col += 0.3 * uTexture * grain() * (0.4 + col);
  gl_FragColor = vec4(mix(col, flash, uFade), 1.0);
}`;function ft(){const e=new pe({vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:ut,uniforms:{uRes:{value:new Ce},uView:{value:new J},uCamWorld:{value:new O},uProjInv:{value:new O},uPower:{value:8},uTime:{value:0},uPhi:{value:0},uSurge:{value:0},uScore:{value:0},uS:{value:0},uF:{value:0},uA:{value:0},uG:{value:0},uPV:{value:0},uIters:{value:9},uMorph:{value:0},uFade:{value:0},uTexture:{value:0}},depthTest:!1,depthWrite:!1}),a=new Z(new X(2,2),e);a.frustumCulled=!1;const m=new se;m.add(a);const o=new de(-1,1,1,-1,0,1);return{render(v,t,c,s){const r=e.uniforms;r.uView.value.copy(c),t.updateMatrixWorld(),r.uCamWorld.value.copy(t.matrixWorld),r.uProjInv.value.copy(t.projectionMatrixInverse);const l=s.score;if(r.uScore.value=l?1:0,l)for(const u of["S","F","A","G","PV"])r[`u${u}`].value=l[u];r.uPower.value=l?2+6*l.A:s.power,r.uIters.value=s.iters??9,r.uMorph.value=s.morph??s.time*.05,r.uFade.value=s.fade??0,r.uTexture.value=s.texture??0,r.uTime.value=s.time,r.uPhi.value=s.phi,r.uSurge.value=s.surge,v.render(m,o)}}}const ke=40;function Ae(e){return[.32*Math.sin(e*.15708)+.12*Math.sin(e*.471239),.22*Math.sin(e*.314159+1)]}const ht=`
precision highp float;
uniform vec4 uView;
uniform mat4 uCamWorld;
uniform mat4 uProjInv;
uniform float uTime, uPhi, uSurge, uScore, uFade, uTexture, uBeat;
uniform float uS, uF, uA, uG, uPV;
vec2 path(float z) { return vec2(0.32 * sin(z * 0.15708) + 0.12 * sin(z * 0.471239), 0.22 * sin(z * 0.314159 + 1.0)); }
float grain() { return fract(sin(dot(gl_FragCoord.xy + floor(uTime * 24.0) * 7.31, vec2(12.9898, 78.233))) * 43758.5453) - 0.5; }
vec3 neon(float t) {
  t = fract(t) * 4.0;
  vec3 c0 = vec3(0.0, 0.95, 1.0), c1 = vec3(1.0, 0.1, 0.8), c2 = vec3(0.5, 0.15, 1.0), c3 = vec3(0.55, 1.0, 0.1);
  if (t < 1.0) return mix(c0, c1, smoothstep(0.0, 1.0, t));
  if (t < 2.0) return mix(c1, c2, smoothstep(1.0, 2.0, t));
  if (t < 3.0) return mix(c2, c3, smoothstep(2.0, 3.0, t));
  return mix(c3, c0, smoothstep(3.0, 4.0, t));
}
float caveScale() { return uScore > 0.5 ? 1.08 + 0.32 * uA : 1.15 + 0.12 * sin(uTime * 0.03); }
float tubeR() { return uScore > 0.5 ? 0.2 - 0.09 * uF : 0.2; }
float gCut; // 1 where the carved tunnel, not the fractal, is the nearest surface
float gFeat; // 1 where a crystal (the second fractal) is the nearest surface
// a Menger sponge of half-size s centred on the origin (three levels)
float menger(vec3 p, float s) {
  p /= s;
  vec3 q = abs(p);
  float d = max(q.x, max(q.y, q.z)) - 1.0, sc = 1.0;
  for (int m = 0; m < 3; m++) {
    vec3 a = mod(p * sc, 2.0) - 1.0;
    sc *= 3.0;
    vec3 r = abs(1.0 - 3.0 * abs(a));
    float c = (min(max(r.x, r.y), min(max(r.y, r.z), max(r.z, r.x))) - 1.0) / sc;
    d = max(d, c);
  }
  return d * s;
}
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float crystal(vec3 p) {
  float cell = floor(p.z / 1.3), zc = (cell + 0.5) * 1.3, a = cell * 2.39996;
  vec3 c = vec3(path(zc) + tubeR() * 0.74 * vec2(cos(a), sin(a)), zc);
  vec3 l = p - c;
  l.xy *= rot(uTime * 0.3 + cell);
  l.yz *= rot(uTime * 0.21 + cell * 0.7);
  return menger(l, 0.034 * (1.0 + 0.35 * uBeat));
}
float de(vec3 p, out vec4 orb) {
  vec3 q = p;
  float sc = 1.0; orb = vec4(1e3);
  float s = caveScale();
  float iters = uScore > 0.5 ? 6.0 + 3.0 * uPV : 8.0;
  for (int i = 0; i < 9; i++) {
    if (float(i) >= iters) break;
    q = -1.0 + 2.0 * fract(0.5 * q + 0.5);
    float r2 = dot(q, q);
    orb = min(orb, vec4(abs(q), r2));
    float k = s / r2;
    q *= k; sc *= k;
  }
  float d = 0.25 * abs(q.y) / sc;
  float cut = tubeR() - length(p.xy - path(p.z));
  gCut = step(d, cut);
  float cave = max(d, cut), f = crystal(p);
  gFeat = step(f, cave);
  return min(cave, f);
}
void main() {
  vec2 ndc = ((gl_FragCoord.xy - uView.xy) / uView.zw) * 2.0 - 1.0;
  vec4 target = uProjInv * vec4(ndc, 1.0, 1.0);
  vec3 dir = normalize((uCamWorld * vec4(normalize(target.xyz / target.w), 0.0)).xyz);
  vec3 ro = (uCamWorld * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float hue0 = uScore > 0.5 ? mix(0.55, 0.22, uS) + 0.25 * uF : 0.02 * uTime;
  float glowK = 0.6 + 1.4 * uPhi + 2.5 * uSurge + 1.5 * uBeat;
  vec3 glow = vec3(0.0);
  float t = 0.0, steps = 0.0; bool hit = false; vec4 orb;
  for (int i = 0; i < 100; i++) {
    vec3 p = ro + dir * t;
    float d = de(p, orb);
    // the glow gathers from the fractal only, not right beside the camera, and by the length
    // travelled (not per step), so rays grazing a wall do not pile it up
    glow += (1.0 - gCut) * (1.0 - gFeat) * smoothstep(0.03, 0.35, t) * neon(hue0 + orb.w * 0.6 + p.z * 0.02) * exp(-d * 90.0) * min(d * 0.85, 0.02) * 1.6;
    glow += gFeat * vec3(1.0, 0.8, 0.45) * exp(-d * 140.0) * min(d, 0.02) * (1.0 + 2.0 * uBeat);
    if (d < 0.00035 * (1.0 + t * 4.0)) { hit = true; break; }
    t += d * 0.85;
    steps += 1.0;
    if (t > 5.0) break;
  }
  vec3 fogC = vec3(0.03, 0.008, 0.07) + vec3(0.12, 0.02, 0.18) * uSurge;
  vec3 col = fogC;
  if (hit) {
    vec3 p = ro + dir * t;
    float cutHit = gCut, featHit = gFeat;
    vec4 o2;
    float e = 0.0004 * (1.0 + t * 4.0);
    vec3 n = normalize(vec3(
      de(p + vec3(e, 0, 0), o2) - de(p - vec3(e, 0, 0), o2),
      de(p + vec3(0, e, 0), o2) - de(p - vec3(0, e, 0), o2),
      de(p + vec3(0, 0, e), o2) - de(p - vec3(0, 0, e), o2)));
    float ao = clamp(1.0 - steps / 70.0, 0.0, 1.0);
    vec3 L = normalize(vec3(path(p.z + 0.3) - p.xy, -0.4));
    float diff = clamp(dot(n, L), 0.0, 1.0);
    vec3 hue = neon(hue0 + orb.w * 0.6 + p.z * 0.02);
    vec3 stone = vec3(0.025, 0.02, 0.05) + 0.08 * hue * (1.0 - 0.7 * cutHit);
    float hard = (30.0 + 120.0 * (uScore > 0.5 ? uF : 0.3) + 80.0 * uTexture) * (1.0 + 3.0 * cutHit);
    // on the tunnel's cut faces (dark glass) the fractal's cross-section shows as thin lines
    // (not orb.y: the packing's floors lie on y planes, where it would light the whole floor)
    float vein = exp(-min(orb.x, orb.z) * hard) * (1.0 - 0.4 * cutHit);
    float pulse = pow(0.5 + 0.5 * sin(p.z * 3.0 + uTime * (1.5 + 3.0 * uPhi)), 6.0);
    vec3 emit = hue * vein * (0.9 + 1.4 * uPhi + 2.0 * pulse + 2.0 * uSurge + 2.0 * uBeat);
    // the walls beside the camera stay dark silhouettes, framing the lit depth
    emit *= 0.2 + 0.8 * smoothstep(0.04, 0.35, t);
    float rim = pow(1.0 - abs(dot(n, -dir)), 3.0);
    col = stone * (0.2 + 0.8 * diff) * ao + emit * (0.4 + 0.6 * ao) + rim * 0.25 * (1.0 - 0.8 * cutHit) * hue;
    if (featHit > 0.5) {
      // a crystal: gold glass with the neon's hue in it, its faces lit by the tunnel's light, its rim bright
      vec3 cry = mix(vec3(1.0, 0.82, 0.45), neon(hue0 + 0.5 + p.z * 0.05), 0.35);
      col = cry * (0.25 + 0.75 * diff) * (0.6 + 0.4 * ao) + cry * rim * (1.2 + 1.5 * uBeat) + cry * (0.15 + 0.6 * uBeat);
    }
    col = mix(col, fogC, 1.0 - exp(-t * 0.55));
  }
  col += glow * glowK;
  if (uScore > 0.5) {
    float warm = uS * 0.35;
    col = mix(col, col * vec3(1.25, 0.85, 0.7), warm);
    col = mix(col, vec3(dot(col, vec3(0.3, 0.59, 0.11))), 0.85 * uG);
  }
  col += 0.25 * uTexture * grain() * (0.3 + col);
  col = col / (1.0 + col) * 1.35;
  col = pow(clamp(col, 0.0, 1.0), vec3(0.85));
  gl_FragColor = vec4(mix(col, vec3(1.0, 0.86, 0.96), uFade), 1.0);
}`,mt=`
precision highp float;
uniform vec4 uView;
uniform mat4 uCamWorld;
uniform mat4 uProjInv;
uniform float uTime, uPhi, uBeat, uSurge;
float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
vec3 lane(float h) {
  vec3 c0 = vec3(0.37, 0.91, 1.0), c1 = vec3(1.0, 0.24, 0.81), c2 = vec3(0.7, 0.42, 1.0), c3 = vec3(1.0, 0.82, 0.4), c4 = vec3(0.35, 1.0, 0.55);
  float k = floor(h * 5.0);
  return k < 1.0 ? c0 : k < 2.0 ? c1 : k < 3.0 ? c2 : k < 4.0 ? c3 : c4;
}
void main() {
  vec2 ndc = ((gl_FragCoord.xy - uView.xy) / uView.zw) * 2.0 - 1.0;
  vec4 target = uProjInv * vec4(ndc, 1.0, 1.0);
  vec3 dir = normalize((uCamWorld * vec4(normalize(target.xyz / target.w), 0.0)).xyz);
  vec3 ro = (uCamWorld * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 col = vec3(0.0);
  float side = sign(dir.y);
  if (abs(dir.y) > 1e-4) {
    float t = (side * 1.0 - ro.y) / dir.y;
    vec3 p = ro + dir * t;
    float lanes = p.x * 4.0;
    float id = floor(lanes) + (side > 0.0 ? 97.0 : 0.0), fx = fract(lanes), h = hash(id);
    float flow = p.z * (0.22 + 0.3 * h) + uTime * (1.5 + 5.0 * uPhi + 4.0 * uSurge) * (0.6 + 0.8 * h);
    float streak = pow(fract(flow), 4.0);   // a comet: a bright head, a fading tail
    float edge = smoothstep(0.0, 0.22, fx) * smoothstep(1.0, 0.78, fx);
    float pulse = 1.0 + 2.5 * uBeat * step(0.5, hash(id + floor(uTime * 2.0)));
    col = lane(fract(h + 0.07 * uTime)) * edge * (0.06 + 1.6 * streak) * pulse;
    col *= exp(-t * 0.018) * (0.4 + 0.6 * smoothstep(0.0, 0.35, abs(dir.y)) + 0.0);
    col *= smoothstep(0.0, 0.03, abs(dir.y));
  }
  // the vanishing point: a white glow ahead, brighter with awe
  float ahead = max(0.0, dot(dir, vec3(0.0, 0.0, -1.0)));
  col += vec3(1.0, 0.95, 0.9) * pow(ahead, 120.0) * (0.6 + 2.0 * uPhi);
  col = mix(col, vec3(dot(col, vec3(0.33)) * 1.6 + 0.1 * uPhi), pow(uPhi, 5.0) * 0.6);   // white only near awe's peak
  col = col / (1.0 + col) * 1.25;
  gl_FragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(0.9)), 1.0);
}`;function pt(){const e=new pe({vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:mt,uniforms:{uView:{value:new J},uCamWorld:{value:new O},uProjInv:{value:new O},uTime:{value:0},uPhi:{value:0},uBeat:{value:0},uSurge:{value:0}},depthTest:!1,depthWrite:!1}),a=new Z(new X(2,2),e);a.frustumCulled=!1;const m=new se;m.add(a);const o=new de(-1,1,1,-1,0,1);return{render(v,t,c,s){const r=e.uniforms;r.uView.value.copy(c),t.updateMatrixWorld(),r.uCamWorld.value.copy(t.matrixWorld),r.uProjInv.value.copy(t.projectionMatrixInverse),r.uTime.value=s.time,r.uPhi.value=s.phi,r.uBeat.value=s.beat??0,r.uSurge.value=s.surge??0,v.render(m,o)}}}function dt(){const e=new pe({vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:ht,uniforms:{uView:{value:new J},uCamWorld:{value:new O},uProjInv:{value:new O},uTime:{value:0},uPhi:{value:0},uSurge:{value:0},uScore:{value:0},uFade:{value:0},uTexture:{value:0},uBeat:{value:0},uS:{value:0},uF:{value:0},uA:{value:0},uG:{value:0},uPV:{value:0}},depthTest:!1,depthWrite:!1}),a=new Z(new X(2,2),e);a.frustumCulled=!1;const m=new se;m.add(a);const o=new de(-1,1,1,-1,0,1);return{render(v,t,c,s){const r=e.uniforms;r.uView.value.copy(c),t.updateMatrixWorld(),r.uCamWorld.value.copy(t.matrixWorld),r.uProjInv.value.copy(t.projectionMatrixInverse);const l=s.score;if(r.uScore.value=l?1:0,l)for(const u of["S","F","A","G","PV"])r[`u${u}`].value=l[u];r.uTime.value=s.time,r.uPhi.value=s.phi,r.uSurge.value=s.surge,r.uFade.value=s.fade??0,r.uTexture.value=s.texture??0,r.uBeat.value=s.beat??0,v.render(m,o)}}}function Be(e,a,m,o,v,t){let c=e,s=a,r=m,l=1,u=0;for(let x=0;x<t&&(u=Math.hypot(c,s,r),!(u>2));x++){const n=Math.acos(Math.max(-1,Math.min(1,r/u)))*o+v,w=Math.atan2(s,c)*o;l=u**(o-1)*o*l+1;const p=u**o;c=p*Math.sin(n)*Math.cos(w)+e,s=p*Math.sin(n)*Math.sin(w)+a,r=p*Math.cos(n)+m}return .5*Math.log(u)*u/l}const ge=1.2,De=3e-5,je=16;function he(e,a,m,o=8+2*a){const v=m*.05,t=je;for(let c=0;c<8;c++){const s=e()*2-1,r=e()*Math.PI*2,l=Math.sqrt(1-s*s),u=[-l*Math.cos(r),-s*.6,-l*Math.sin(r)],x=Math.hypot(...u);for(let z=0;z<3;z++)u[z]/=x;let n=0,w=!1,p=null;for(let z=0;z<400;z++){p=[-u[0]*2.6+u[0]*n,-u[1]*2.6+u[1]*n,-u[2]*2.6+u[2]*n];const b=Be(p[0],p[1],p[2],o,v,t);if(b<2e-6){w=!0;break}if(n+=b*.9,n>5)break}if(!w)continue;const d=u,g=Math.abs(d[1])<.9?[0,1,0]:[1,0,0],f=[d[1]*g[2]-d[2]*g[1],d[2]*g[0]-d[0]*g[2],d[0]*g[1]-d[1]*g[0]],h=Math.hypot(...f);for(let z=0;z<3;z++)f[z]/=h;const y=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]];return{p,v:d,t1:f,t2:y,power:o,morph:v,d:Math.min(ge,n*.95),s:0}}return null}const vt={bulbDE:Be,newDive:he,seeded:re,DIVE_START:ge,DIVE_END:De,iters:()=>je};function St(){let e;try{e=new Ne({antialias:!0,alpha:!1})}catch{return null}const a=e.domElement;a.className="explorer__gl";const m=new se,o=new He(60,1,.05,80);o.focus=6;const v=new Ue;v.eyeSep=.12;const t=new Ce;let c=[],s="",r=null,l=null,u=null,x=0,n=0,w=0,p=0,d=0,g=null,f=0,h=0;const y=re(23),z=1600,b=new Float32Array(z*3),L=re(5);for(let i=0;i<z;i++)b[i*3]=(L()-.5)*24,b[i*3+1]=(L()-.5)*14,b[i*3+2]=-L()*40;const F=ee(b,null,.05,.6);m.add(F);const C=ct(),I=12,j=6,G=new te().setFromPoints([[-.8,-.5],[.8,-.5],[.8,.5],[-.8,.5],[-.8,-.5]].map(([i,k])=>new K(i,k,0))),D=new q;for(let i=0;i<I;i++)D.add(new Oe(G,new Fe({color:16732120,transparent:!0,opacity:.8,fog:!1})));m.add(D);let Y=(()=>{try{return localStorage.getItem("soma-fly-pathway")!=="0"}catch{return!0}})(),ie=2;addEventListener("keydown",i=>{if((i.key==="b"||i.key==="B")&&!i.ctrlKey&&!i.metaKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName??"")){Y=!Y;try{localStorage.setItem("soma-fly-pathway",Y?"1":"0")}catch{}}});const Le=i=>[Math.sin(i*.11)*2.2,Math.sin(i*.07)*1.2];globalThis.flightPathway={get on(){return Y},get shown(){return D.visible},get lit(){return D.children.filter(i=>i.material.opacity>.9).length}};function Ge(i){s=i;for(const E of c)m.remove(E);const k=N[s]??N.organismal;if(s==="mind"||s==="cave"||s==="stargate"){c=[];return}const H=lt[s]??fe,$=re(s.length*97+11),Q=H($);c=[Q,Q.clone()],Q.userData.animate&&(c[1].userData.animate=null);for(const E of c)m.add(E);m.background=new _(k.fog),m.fog=new Te(k.fog,8,52),F.material.color.set(k.motes)}function ce(i){e.render(m,i)}return{canvas:a,resize(i,k,H){e.setPixelRatio(H),e.setSize(i,k,!1)},poke(i=1){p=Math.max(p,.6+.6*i),C.vortex((Math.random()-.5)*14,(Math.random()-.5)*8,(Math.random()<.5?-1:1)*(14+10*i))},render(i){i.sector!==s&&(Ge(i.sector),g=null,f=0,h=0,o.near=.05,o.up.set(0,1,0),v.eyeSep=.12);const k=Math.min(.05,d?i.time-d:.016);d=i.time,p=Math.max(0,p-k*.6);const H=1.2+3.5*i.phi+8*p;w+=H*k;const $=(S,M)=>{e.getSize(t);const T=e.getPixelRatio();if(i.stereo==="half"||i.stereo==="full"){o.aspect=i.stereo==="half"?t.x/t.y:t.x/2/t.y,o.updateProjectionMatrix(),o.updateMatrixWorld(),v.update(o),e.setScissorTest(!0);for(const[P,R]of[[0,v.cameraL],[t.x/2,v.cameraR]])e.setViewport(P,0,t.x/2,t.y),e.setScissor(P,0,t.x/2,t.y),S.render(e,R,new J(P*T,0,t.x/2*T,t.y*T),M);e.setScissorTest(!1),e.setViewport(0,0,t.x,t.y)}else o.aspect=t.x/t.y,o.updateProjectionMatrix(),S.render(e,o,new J(0,0,t.x*T,t.y*T),M)};if(D.visible=!1,i.sector==="stargate"){u??=pt(),o.position.set(0,0,0);const S=.12*Math.sin(i.time*.11);o.up.set(Math.sin(S),Math.cos(S),0),o.lookAt(0,0,-1),o.near=.05,this.depth=0,$(u,{phi:i.phi,time:i.time,surge:p,beat:i.beat??0});return}if(i.sector==="cave"){l??=dt();const S=i.score,M=.12*H*(S?.6+.8*S.C:1)*(S?1-.5*S.G:1);x=le(x-M*k,ke);const T=x-ke,[P,R]=Ae(T),[V,B]=Ae(T-.7);o.position.set(P,R,T);const W=.35*Math.sin(i.time*.07)+2.5*(V-P);o.up.set(Math.sin(W),Math.cos(W),0),o.lookAt(V,B,T-.7),o.near=.005,v.eyeSep=.015*Se(),this.depth=0,$(l,{phi:i.phi,time:i.time,surge:p,score:S??null,texture:i.texture??0,beat:i.beat??0,fade:0});return}if(i.sector==="mind"){r??=ft();const S=i.time,M=i.score;let T;if(M){const R=2.15-(.25+.6*M.C)*(.5+.5*Math.sin(S*.045))-.3*p;n+=.06*(1-.7*M.G)*k,o.up.set(0,1,0),o.position.set(Math.sin(n)*R,.35*Math.sin(S*.04),Math.cos(n)*R),o.lookAt(0,0,0),T={phi:i.phi,time:S,surge:p,score:M,power:8,iters:9,morph:S*.05,fade:0,texture:i.texture??0}}else{const P=i.model,R=P?Math.max(5,Math.min(11,8+2.5*P.H)):void 0;if(g??=he(y,i.phi,S,R),P?.crossed&&g&&!h&&(h=1,p=Math.max(p,.8)),g&&!h){const B=.12+.35*i.phi+1.4*p;g.d*=Math.exp(-B*k),g.s+=k,g.d<De&&(h=1,p=Math.max(p,.8))}if(h===1?(f=Math.min(1,f+k/1.2),f>=1&&(g=he(y,i.phi,S,R),h=-1)):h===-1&&(f=Math.max(0,f-k/1.5),f<=0&&(h=0)),g){const{p:B,v:W,t1:oe,t2:_e}=g;o.position.set(B[0]-W[0]*g.d,B[1]-W[1]*g.d,B[2]-W[2]*g.d),g.roll=(g.roll??0)+k*(.12+(P?.9*P.grad:0));const ye=g.roll;o.up.set(...[0,1,2].map(be=>Math.cos(ye)*_e[be]-Math.sin(ye)*oe[be])),o.lookAt(B[0],B[1],B[2])}const V=g?ge/g.d:1;this.depth=V,T={phi:P?Math.max(0,Math.min(1,P.heat)):i.phi,time:S,surge:p,score:null,power:g?.power??8,iters:vt.iters(V),morph:g?.morph??S*.05,fade:f}}v.eyeSep=(!M&&g?Math.min(.12,.04*g.d):.12)*Se(),o.near=Math.max(1e-6,Math.min(.05,(g?.d??1)*.1)),$(r,T);return}if(!c.length)return;const Q=le(w,A);c[0].position.z=Q,c[1].position.z=Q-A,c[0].userData.animate?.(i.time);const E=i.time,[xe,Me]=C.size,We=.6+2.6*i.phi;C.step(k,[0,1,2].map(S=>({x:xe/2+Math.cos(E*.05+S*2.1)*xe*.3,y:Me/2+Math.sin(E*.04+S*2.1)*Me*.3,strength:(S%2?-1:1)*We,r:9})));for(let S=0;S<z;S++){const M=S*3,[T,P]=C.at(b[M],b[M+1]);b[M]+=T*k,b[M+1]+=P*k,b[M]>12?b[M]-=24:b[M]<-12&&(b[M]+=24),b[M+1]>7?b[M+1]-=14:b[M+1]<-7&&(b[M+1]+=14),b[M+2]+=H*k,b[M+2]>2&&(b[M+2]-=42,b[M]=(Math.random()-.5)*24,b[M+1]=(Math.random()-.5)*14)}if(F.geometry.attributes.position.needsUpdate=!0,s==="river"){const S=M=>{const T=10-7*M.narrow;for(const B of c){const W=B.getObjectByName("bankL"),oe=B.getObjectByName("bankR");W&&(W.position.x=-(T-.4)),oe&&(oe.position.x=T-.4)}const P=new _("#e8a860"),V=new _("#2a3a48").clone().lerp(P,M.light*.8).multiplyScalar(.35+.45*M.light);m.background=V,m.fog=new Te(V,2+6*(1-M.mist),18+40*(1-M.mist)),c[0].userData.tint={r:.01+.35*V.r*(1-.7*M.fear),g:.012+.35*V.g*(1-.7*M.fear),b:.012+.32*V.b*(1-.4*M.fear)},c[0].userData.animate?.(i.time),o.position.set(Math.sin(E*.07)*.08*T,-1.15+.05*Math.sin(E*1.3),0),o.lookAt(Math.sin(E*.07+.5)*.08*T,-1.3,-12),o.rotateZ(Math.sin(E*.6)*.012),ze(o)};if(i.twin){e.getSize(t),o.aspect=t.x/2/t.y,o.updateProjectionMatrix(),e.setScissorTest(!0);for(const[M,T]of[[0,i.river],[t.x/2,i.twin]])S(T),e.setViewport(M,0,t.x/2,t.y),e.setScissor(M,0,t.x/2,t.y),ce(o);e.setScissorTest(!1),e.setViewport(0,0,t.x,t.y);return}S(i.river??{narrow:.3,light:.6,fear:.2,mist:.3})}else o.position.set(Math.sin(E*.11)*2.2,Math.sin(E*.07)*1.2,0),o.lookAt(Math.sin(E*.11+.6)*2.2,Math.sin(E*.07+.4)*1.2,-10),ie+=(H-ie)*Math.min(1,k*.5),D.visible=Y,Y&&D.children.map((M,T)=>{const P=le(T*j-w,I*j)+.6,[R,V]=Le(E+P/Math.max(.5,ie));return M.position.set(R,V,-P),M.lookAt(R,V,-P-1),{box:M,d:P}}).sort((M,T)=>M.d-T.d).forEach(({box:M,d:T},P)=>{M.material.opacity=(P<4?.95:.22)*Math.min(1,(I*j-T)/12)}),o.rotateZ(Math.sin(E*.09)*.06),ze(o);if(e.getSize(t),i.stereo==="half"||i.stereo==="full"){o.aspect=i.stereo==="half"?t.x/t.y:t.x/2/t.y,o.updateProjectionMatrix(),o.updateMatrixWorld(),qe(v,o,.12),e.setScissorTest(!0);for(const[S,M]of[[0,v.cameraL],[t.x/2,v.cameraR]])e.setViewport(S,0,t.x/2,t.y),e.setScissor(S,0,t.x/2,t.y),ce(M);e.setScissorTest(!1),e.setViewport(0,0,t.x,t.y);return}o.aspect=t.x/t.y,o.updateProjectionMatrix(),ce(o)}}}export{ke as CAVE_PERIOD,Ae as cavePath,St as createFlight3D,vt as diveMath,bt as worldFor,yt as worldName};
