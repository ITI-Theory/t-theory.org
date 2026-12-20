import"./modulepreload-polyfill-B5Qt9EMX.js";import{W as N,r as B,V as F,M as G,n as E,c as O,S as C,aj as H,h as y}from"./three.module-BI8bdtBQ.js";import{b as V}from"./home-C-uVIWhE.js";import"./pagenav-Csi3ZUTu.js";import"./pages-BaAd7u_z.js";import"./fx-overlay-1VSxOhuU.js";const n=1,W=`
precision highp float;
uniform vec2 uRes;
uniform float uL;      // the camera's proper distance l (signed: the side)
uniform mat3 uLook;    // camera orientation: columns right, up, forward (world)
uniform float uGrid;
const float B0 = ${n.toFixed(1)};
const int N = 56;
float rOf(float l) { return sqrt(B0 * B0 + l * l); }
float f(float l, float b) { float r = rOf(l); return b / (r * sqrt(max(1e-9, r * r - b * b))); }
// integral of f from a to infinity, where a may be the turning point (l = a + q^2, q = tan psi)
float toInf(float a, float b) {
  float s = 0.0; float h = 1.5707963 / float(N);
  for (int i = 0; i < N; i++) {
    float psi = (float(i) + 0.5) * h;
    float q = tan(psi); float sec2 = 1.0 + q * q;
    s += f(a + q * q, b) * 2.0 * q * sec2 * h;
  }
  return s;
}
// integral of f from a to c (a the turning point or 0), l = a + q^2
float between(float a, float c, float b) {
  float Q = sqrt(max(0.0, c - a)); float s = 0.0; float h = Q / float(N);
  for (int i = 0; i < N; i++) { float q = (float(i) + 0.5) * h; s += f(a + q * q, b) * 2.0 * q * h; }
  return s;
}
float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
vec3 sky(vec3 d, float side) {
  d = normalize(d);
  vec3 col = side > 0.0 ? vec3(0.01, 0.015, 0.05) : vec3(0.05, 0.025, 0.005);
  // a galaxy band, and a nebula on the far side
  float band = exp(-pow(d.y * 4.0, 2.0));
  col += (side > 0.0 ? vec3(0.12, 0.16, 0.4) : vec3(0.45, 0.25, 0.06)) * band * 0.6;
  if (side < 0.0) col += vec3(0.9, 0.45, 0.15) * pow(max(0.0, dot(d, normalize(vec3(0.4, 0.3, 1.0)))), 18.0);
  else col += vec3(0.4, 0.5, 1.0) * pow(max(0.0, dot(d, normalize(vec3(-0.5, 0.2, -1.0)))), 24.0) * 0.6;
  for (int k = 0; k < 2; k++) {
    float sc = k == 0 ? 90.0 : 220.0;
    vec3 c = floor(d * sc);
    float h = hash(c + float(k) * 17.0);
    if (h > 0.985) {
      vec3 sp = (c + 0.5 + 0.3 * vec3(hash(c + 1.0) - 0.5, hash(c + 2.0) - 0.5, hash(c + 3.0) - 0.5)) / sc;
      float dd = length(d * sc - sp * sc);
      col += (side > 0.0 ? vec3(0.75, 0.85, 1.0) : vec3(1.0, 0.85, 0.6)) * smoothstep(0.6, 0.0, dd) * (h - 0.985) * 60.0;
    }
  }
  if (uGrid > 0.5) {
    float th = acos(clamp(d.y, -1.0, 1.0)), ph = atan(d.z, d.x);
    float g = max(smoothstep(0.985, 1.0, abs(cos(th * 9.0))), smoothstep(0.985, 1.0, abs(cos(ph * 9.0))));
    col += (side > 0.0 ? vec3(0.2, 0.35, 0.8) : vec3(0.8, 0.5, 0.15)) * g * 0.35;
  }
  return col;
}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec3 d = normalize(uLook * vec3(uv.x, uv.y, 1.2));
  float near = uL >= 0.0 ? 1.0 : -1.0;     // the camera's side
  float lc = abs(uL);
  vec3 er = vec3(0.0, 0.0, 1.0);           // outward, away from the throat, on either side
  float rc = rOf(lc);
  float cosT = dot(d, -er);                 // the angle from the inward direction
  float sinT = sqrt(max(0.0, 1.0 - cosT * cosT));
  float b = rc * sinT;
  vec3 et = sinT > 1e-5 ? normalize(d - dot(d, er) * er) : vec3(1.0, 0.0, 0.0);
  float phi; float side = near;
  if (cosT <= 0.0) {
    phi = toInf(lc, b);                                   // outward: straight to our sky
  } else if (b > B0) {
    float lt = sqrt(b * b - B0 * B0);
    phi = between(lt, lc, b) + toInf(lt, b);              // in, turn, out again
  } else {
    phi = between(0.0, lc, b) + toInf(0.0, b);            // in, through the throat
    side = -near;
  }
  vec3 dir = cos(phi) * er + sin(phi) * et;
  gl_FragColor = vec4(pow(sky(dir, side), vec3(0.8)), 1.0);
}`,s=document.querySelector("#wh-view"),M=new N({canvas:s,antialias:!1});M.setPixelRatio(Math.min(1.5,devicePixelRatio||1));const v={uRes:{value:new F},uL:{value:5},uLook:{value:new B},uGrid:{value:1}},$=new G(new E(2,2),new O({vertexShader:"void main(){gl_Position=vec4(position.xy,0.0,1.0);}",fragmentShader:W,uniforms:v})),z=new C;z.add($);const A=new H(-1,1,1,-1,0,1),g=document.querySelector("#wh-l"),U=document.querySelector("#wh-l-out"),X=document.querySelector("#wh-grid"),k=document.querySelector("#wh-embed");let d=0,m=0,b=null;function _(){const t=Number(g.value)>=0?-1:1,e=new y(Math.sin(d)*Math.cos(m),Math.sin(m),t*Math.cos(d)*Math.cos(m)).normalize(),o=new y().crossVectors(e,new y(0,1,0)).normalize(),r=new y().crossVectors(o,e);v.uLook.value.set(o.x,r.x,e.x,o.y,r.y,e.y,o.z,r.z,e.z)}function Q(t){const e=k.getContext("2d"),o=k.width,r=k.height;e.clearRect(0,0,o,r);const a=l=>n*Math.acosh(Math.max(1,l/n)),i=4,f=o/(2*i+1),u=r/(2*a(i)+.6),q=o/2,w=r/2;e.lineWidth=1;for(let l=-12;l<=12;l++){const c=l/12*a(i),p=n*Math.cosh(c/n);e.strokeStyle=c>=0?"rgba(94,231,255,.45)":"rgba(255,190,90,.45)",e.beginPath(),e.ellipse(q,w-c*u,p*f,p*f*.18,0,0,Math.PI*2),e.stroke()}for(const l of[-1,1]){e.strokeStyle="rgba(232,238,252,.6)",e.beginPath();for(let c=-40;c<=40;c++){const p=c/40*a(i),I=n*Math.cosh(p/n),S=q+l*I*f,L=w-p*u;c===-40?e.moveTo(S,L):e.lineTo(S,L)}e.stroke()}const P=n*Math.asinh(t/n),R=Math.hypot(n,t);e.fillStyle="#ff7ad9",e.beginPath(),e.arc(q+R*f*.7,w-Math.max(-a(i),Math.min(a(i),P))*u,6,0,Math.PI*2),e.fill(),e.fillStyle="rgba(232,238,252,.8)",e.font="18px Space Mono, monospace",e.fillText("our side",8,22),e.fillText("the other side",8,r-10),e.fillText(`the throat: r = b0 (${n})`,o-260,w-6)}function T(t){if(requestAnimationFrame(T),b){const a=(t-b)/1e3,i=Math.min(1,a/9),f=i*i*(3-2*i);g.value=String(6-12*f),a>9&&(d=Math.PI*(.5-.5*Math.cos(Math.PI*Math.min(1,(a-9)/3.5))));const u=document.querySelector("#wh-arrived");u&&(u.hidden=a<9),a>=12.5&&(b=null)}const e=Number(g.value);v.uL.value=e,v.uGrid.value=X.checked?1:0,U.textContent=`l = ${e.toFixed(2)} b0 (${e>=0?"our side":"the other side"})`,_();const o=s.clientWidth,r=s.clientHeight;s.width!==Math.round(o*M.getPixelRatio())&&M.setSize(o,r,!1),v.uRes.value.set(s.width,s.height),M.render(z,A),Q(e)}requestAnimationFrame(T);let h=null;s.addEventListener("pointerdown",t=>{h={x:t.clientX,y:t.clientY,yaw:d,pitch:m},s.setPointerCapture(t.pointerId)});s.addEventListener("pointermove",t=>{h&&(d=h.yaw+(t.clientX-h.x)*.005,m=Math.max(-1.4,Math.min(1.4,h.pitch-(t.clientY-h.y)*.005)))});s.addEventListener("pointerup",()=>{h=null});document.querySelector("#wh-fly").addEventListener("click",()=>{d=0,m=0,b=performance.now();const t=document.querySelector("#wh-arrived");t&&(t.hidden=!0)});{const t=document.createElement("p");t.id="wh-arrived",t.hidden=!0,t.style.cssText='position:fixed;left:50%;top:14%;transform:translateX(-50%);margin:0;padding:8px 14px;color:#ffd9a8;background:rgba(10,6,2,.72);border:1px solid rgba(255,190,90,.6);font:700 13px/1.4 "Space Mono",monospace;letter-spacing:.06em;text-align:center;pointer-events:none',t.innerHTML='THROUGH · the other side<br><small style="font-weight:400;letter-spacing:0">behind you, the mouth you came through: our sky inside it, bent round the throat</small>',document.body.append(t)}window.wormhole={get l(){return Number(g.value)},get yaw(){return d},get flying(){return!!b}};document.querySelector("#wh-back").addEventListener("click",V);const x=Number(new URLSearchParams(location.search).get("l"));Number.isFinite(x)&&x>=-10&&x<=10&&new URLSearchParams(location.search).has("l")&&(g.value=String(x));
