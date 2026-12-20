import{C as d}from"./three.module-Clh9JgXs.js";const c="soma-bio-look",x=["neon","warm"],v={value:0};function s(){try{const o=localStorage.getItem(c);return x.includes(o)?o:"neon"}catch{return"neon"}}function L(o){if(x.includes(o)){try{localStorage.setItem(c,o)}catch{}v.value=o==="warm"?1:0,globalThis.dispatchEvent?.(new CustomEvent(c,{detail:o}))}}function W(o){const t=n=>o(n.detail),e=n=>{n.key===c&&(v.value=s()==="warm"?1:0,o(s()))};return addEventListener(c,t),addEventListener("storage",e),()=>{removeEventListener(c,t),removeEventListener("storage",e)}}v.value=s()==="warm"?1:0;const C=`
  uniform float uBioWarm;
  vec3 bioWarm(vec3 c) {
    float l = dot(c, vec3(0.299, 0.587, 0.114)), m = max(c.r, max(c.g, c.b)), k = mix(l, m, 0.55);
    vec3 g = mix(vec3(0.03, 0.012, 0.006), vec3(0.5, 0.07, 0.03), smoothstep(0.0, 0.25, k));
    g = mix(g, vec3(1.0, 0.42, 0.1), smoothstep(0.22, 0.6, k));
    g = mix(g, vec3(1.0, 0.86, 0.62), smoothstep(0.55, 1.2, k));
    g *= max(1.0, m);                                   // over-bright glows stay over-bright (the bloom of the additive)
    return mix(c, mix(g, c * vec3(1.0, 0.55, 0.35), 0.14), uBioWarm);
  }
`,k=new WeakSet;function E(o){o.traverse(t=>{for(const e of[].concat(t.material??[])){if(!e||k.has(e))continue;k.add(e);const n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),r.uniforms.uBioWarm=v,r.fragmentShader=C+r.fragmentShader.replace(/void\s+main\s*\(\s*\)/,"void bioMain()")+`
void main() { bioMain(); gl_FragColor.rgb = bioWarm(gl_FragColor.rgb); }
`};const g=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>`${g?g():""}|bio-look`,e.needsUpdate=!0}})}function p(o,t=s()){const e=new d(o);if(t!=="warm")return e;const n=.299*e.r+.587*e.g+.114*e.b,g=Math.max(e.r,e.g,e.b),r=n+(g-n)*.55,i=(l,b,h)=>{const a=Math.min(1,Math.max(0,(h-l)/(b-l)));return a*a*(3-2*a)},u=(l,b,h)=>l.map((a,B)=>a+(b[B]-a)*h);let m=u([.03,.012,.006],[.5,.07,.03],i(0,.25,r));m=u(m,[1,.42,.1],i(.22,.6,r)),m=u(m,[1,.86,.62],i(.55,1.2,r));const f=u(m,[e.r,e.g*.55,e.b*.35],.14);return new d(f[0],f[1],f[2])}function M(o,t=s()){return o.baseBackground??=o.background.clone(),o.baseFog??=o.fog.color.clone(),o.background.copy(p(o.baseBackground,t)),o.fog.color.copy(p(o.baseFog,t)),o}export{x as BIO_LOOKS,c as BIO_LOOK_KEY,v as WARM,s as bioLook,M as lookOf,W as onBioLook,L as setBioLook,E as toneWorld,p as warmColor};
