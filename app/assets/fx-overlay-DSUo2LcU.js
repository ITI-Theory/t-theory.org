import{d as xt,G as Tt,e as te}from"./pages-S5NpwzXJ.js";import{M as yt,al as Et,B as _t,F as Le,c as ae,aF as oe,V as ie,ar as be,I as xe,aL as Ye,aM as wt,C as Rt,as as Ne,aN as St,aO as kt,aP as Mt,aQ as At,aR as Ct,aS as Ft,x as Dt,aT as Pt,aU as Lt,aV as Nt}from"./three.module-UHUlt2Nc.js";const ke="soma-look",Ie=["native","cyan","violet","neon"],It={"THE BODY":"body","THE WORLDS":"worlds","THE MIND":"mind","THE MACHINE":"machine","THE TOOLS":"tools"};function Me(){let t={};try{t=JSON.parse(localStorage.getItem(ke)||"{}")}catch{}const e=new URLSearchParams(location.search),a=Ie.includes(e.get("look"))?e.get("look"):Ie.includes(t.look)?t.look:"violet",i=e.has("sections")?e.get("sections")!=="0":t.v===2&&t.sections===!0;return{look:a,sections:i}}function Oe(t){const e={...Me(),...t,v:2};try{localStorage.setItem(ke,JSON.stringify(e))}catch{}return G(),dispatchEvent(new CustomEvent("soma-look",{detail:e})),e}function Ot(){const t=location.pathname.split("/").pop()||"index.html";if(t==="index.html"||t===""){const a=new URLSearchParams(location.hash.slice(1)).get("voyage");return xt[a]??"none"}const e=Tt.find(([,a])=>a.some(([i])=>i.split("?")[0]===t));return It[e?.[0]]??"machine"}const Ut=`
html[data-look="cyan"] { --ui-bg: #05070e; --ui-surface: rgba(7,10,22,.9); --ui-text: #e8eefc; --ui-dim: rgba(232,238,252,.6);
  --ui-btn: rgba(10,14,28,.85); --ui-btn-text: #e8eefc; --ui-line: rgba(94,231,255,.5); --ui-radius: 0px; --ui-base-accent: #5ee7ff; }
html[data-look="violet"] { --ui-bg: #0a0512; --ui-surface: linear-gradient(160deg, rgba(40,12,72,.92), rgba(14,5,28,.92)); --ui-text: #ece6f7; --ui-dim: rgba(236,230,247,.62);
  --ui-btn: linear-gradient(180deg, #f6f7fa 0%, #d3d7de 42%, #a3aab5 52%, #e2e5ea 100%); --ui-btn-text: #1b1026;
  --ui-line: rgba(196,202,212,.7); --ui-radius: 2px; --ui-base-accent: #e2c27e; --ui-frame: #b46bff; }
/* NEON, the cyberpunk terminal (the author, 2 Dec 04:5x: "there we go", easy-peasy.ai's "cyberpunk-themed command line
   interface"): phosphor cyan-green text on deep navy glass, purple neon edges with a thin cyan line inside, faint CRT
   scanlines, keys that light up; HUD corner brackets; MACHINE purple, never gold. By the address only (?look=neon) */
html[data-look="neon"] { --ui-bg: #060414; --ui-text: #a8f5e6; --ui-dim: rgba(168,245,230,.6); --ui-silver: #cfd4de;
  --ui-btn: linear-gradient(180deg, rgba(20,18,52,.85), rgba(8,6,24,.9)); --ui-btn-text: #7ff3ff; --ui-line: rgba(94,231,255,.55);
  --ui-radius: 2px; --ui-base-accent: #b54dff;
  --ui-brackets: linear-gradient(var(--ui-accent), var(--ui-accent)) top left / 14px 2px no-repeat,
    linear-gradient(var(--ui-accent), var(--ui-accent)) top left / 2px 14px no-repeat,
    linear-gradient(var(--ui-accent), var(--ui-accent)) top right / 14px 2px no-repeat,
    linear-gradient(var(--ui-accent), var(--ui-accent)) top right / 2px 14px no-repeat,
    linear-gradient(var(--ui-accent), var(--ui-accent)) bottom left / 14px 2px no-repeat,
    linear-gradient(var(--ui-accent), var(--ui-accent)) bottom left / 2px 14px no-repeat,
    linear-gradient(var(--ui-accent), var(--ui-accent)) bottom right / 14px 2px no-repeat,
    linear-gradient(var(--ui-accent), var(--ui-accent)) bottom right / 2px 14px no-repeat;
  --ui-scan: repeating-linear-gradient(0deg, rgba(127,243,255,.035) 0 1px, transparent 1px 3px);
  --ui-surface: var(--ui-brackets), var(--ui-scan), linear-gradient(170deg, rgba(16,12,48,.86), rgba(6,4,20,.9)); }
html[data-look]:not([data-look="native"]) { --ui-accent: var(--ui-base-accent); }
html[data-look]:not([data-look="native"])[data-sections="1"][data-section="body"] { --ui-accent: #5ee7ff; }
html[data-look]:not([data-look="native"])[data-sections="1"][data-section="mind"] { --ui-accent: #b46bff; }
html[data-look]:not([data-look="native"])[data-sections="1"][data-section="worlds"] { --ui-accent: #39ff9e; }
html[data-look]:not([data-look="native"])[data-sections="1"][data-section="machine"] { --ui-accent: #ffd166; }
/* NEON's machine is its purple, never gold (the author, 2 Dec: "the yellow, nooo") */
html[data-look="neon"]:not([data-look="native"])[data-sections="1"][data-section="machine"] { --ui-accent: var(--ui-base-accent); }
html[data-look]:not([data-look="native"])[data-sections="1"][data-section="tools"] { --ui-accent: #c9d4f2; }

/* the instrument's button: one shape, one size, everywhere (a layer over the pages' own; hence !important) */
html[data-look]:not([data-look="native"]) body button:not(.ui-own) {
  font: 700 11px/1.2 'Space Mono', Consolas, monospace !important; letter-spacing: .05em !important; text-transform: none !important;
  color: var(--ui-btn-text) !important; background: var(--ui-btn) !important; border: 1px solid var(--ui-line) !important;
  border-radius: var(--ui-radius) !important; box-shadow: none !important; }
html[data-look]:not([data-look="native"]) body button.off:not(.ui-own) { opacity: .55; filter: saturate(.4); }
html[data-look]:not([data-look="native"]) body button:is(.active, .is-on, [aria-pressed="true"]):not(.ui-own),
/* a group that marks its off buttons .off: the others in it are on (only that group, not the page: the author, 2 Dec, "my
   pref is the silver we had earlier") */
html[data-look]:not([data-look="native"]):not([data-look="neon"]) body :is(button.off ~ button, button:has(~ button.off)):not(.off):not(.ui-own) {
  color: #0a0512 !important; background: var(--ui-accent) !important; border-color: var(--ui-accent) !important;
  box-shadow: 0 0 10px color-mix(in srgb, var(--ui-accent) 55%, transparent) !important; opacity: 1; filter: none; }
html[data-look]:not([data-look="native"]) body button:disabled { opacity: .35; }
html[data-look]:not([data-look="native"]) body input[type="range"] { accent-color: var(--ui-accent); }

/* the instrument's surfaces: the panels, the bars, the menus */
html[data-look]:not([data-look="native"]) body :is(.wm-panel, .pagenav, .pagenav__menu, .explorer__places, .levels-bar, .sh-panel,
  .sh-instrument, #tr-relief, .televator, .tour-card, .question-card, .explorer__info, .board__card, .card) {
  background: var(--ui-surface) !important; border-color: color-mix(in srgb, var(--ui-accent) 45%, transparent) !important;
  color: var(--ui-text); }
html[data-look="violet"] body :is(.wm-panel, .pagenav, .pagenav__menu, .explorer__places, .levels-bar, .sh-panel, .sh-instrument, #tr-relief,
  .televator, .tour-card, .question-card, .explorer__info, .board__card, .card) {
  border-color: color-mix(in srgb, var(--ui-frame) 50%, transparent) !important; }
html[data-look="violet"] body :is(.wm-panel, .pagenav, .levels-bar, .sh-panel, .televator, .explorer__info, #tr-relief) {
  box-shadow: 0 0 18px color-mix(in srgb, var(--ui-frame) 25%, transparent), inset 0 1px 0 rgba(255,255,255,.12) !important; }
html[data-look="violet"] body button:is(.active, .is-on, [aria-pressed="true"]):not(.ui-own),
html[data-look="violet"] body :is(button.off ~ button, button:has(~ button.off)):not(.off):not(.ui-own) {
  box-shadow: 0 0 6px color-mix(in srgb, var(--ui-accent) 40%, transparent) !important; }
html[data-look]:not([data-look="native"]) body :is(.pagenav a, .pagenav button, .explorer__page-row a) { color: var(--ui-accent) !important; }
html[data-look]:not([data-look="native"]) body .pagenav button { background: none !important; border: 0 !important; box-shadow: none !important; }
html[data-look]:not([data-look="native"]) body :is(h1, h2, h3, .levels-bar__title, #tr-title, .pagenav b) { color: var(--ui-accent) !important; }
html[data-look="neon"] body button:not(.ui-own) { text-shadow: 0 0 5px rgba(127,243,255,.6);
  box-shadow: inset 0 0 6px rgba(94,231,255,.12) !important; }
html[data-look="neon"] body :is(button.off ~ button, button:has(~ button.off)):not(.off):not(.ui-own) { color: var(--ui-accent) !important;
  border-color: var(--ui-accent) !important; text-shadow: 0 0 6px var(--ui-accent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--ui-accent) 55%, transparent), inset 0 0 8px color-mix(in srgb, var(--ui-accent) 25%, transparent) !important; }
html[data-look="neon"]:is([data-offstyle="0"], [data-offstyle="1"]) body button:is(.active, .is-on, [aria-pressed="true"]):not(.off):not(.ui-own) {
  color: #04121a !important; text-shadow: none; background: linear-gradient(180deg, #b8fbff, #5ee7ff 55%, #39d6c8) !important;
  border-color: #dffcff !important; box-shadow: 0 0 12px rgba(94,231,255,.85), 0 0 2px #fff inset !important; }
html[data-look="neon"] body button.off:not(.ui-own) { opacity: .5; filter: none; box-shadow: none !important; text-shadow: none; }
html[data-look="neon"] body :is(.wm-panel, .pagenav, .levels-bar, .sh-panel, .televator, .explorer__info, #tr-relief, .explorer__places,
  .tour-card, .question-card, .board__card, .card) {
  backdrop-filter: blur(5px) saturate(1.2); border-color: #b54dff !important; color: var(--ui-text) !important;
  text-shadow: 0 0 4px rgba(127,243,255,.25);
  box-shadow: inset 0 0 0 1px rgba(94,231,255,.32), 0 0 14px rgba(181,77,255,.6), 0 0 34px rgba(181,77,255,.22),
    inset 0 0 26px rgba(181,77,255,.12) !important; }
html[data-look="neon"] body :is(h1, h2, h3, .levels-bar__title, #tr-title, .pagenav b) { color: #f2e6ff !important;
  text-shadow: 0 0 6px var(--ui-accent), 0 0 18px color-mix(in srgb, var(--ui-accent) 70%, transparent); }
`;function G(){const{look:t,sections:e}=Me(),a=document.documentElement;a.dataset.look=t,a.dataset.sections=e?"1":"0",a.dataset.section=Ot(),a.dataset.offstyle=document.querySelector("button.off")?"1":"0"}if(!document.getElementById("soma-look-css")){const t=document.createElement("style");t.id="soma-look-css",t.textContent=Ut,document.head.append(t)}G();function Bt(t=document){const e=t.querySelector('[data-look-switch="native"]'),a=t.querySelector('[data-look-switch="sections"]');if(e?.dataset.bound||a?.dataset.bound)return;e&&(e.dataset.bound="1"),a&&(a.dataset.bound="1");const i=()=>{const n=Me();e&&(e.checked=n.look==="native"),a&&(a.checked=n.sections,a.disabled=n.look==="native")};e?.addEventListener("change",()=>Oe({look:e.checked?"native":"violet"})),a?.addEventListener("change",()=>Oe({sections:a.checked})),addEventListener("soma-look",i),addEventListener("storage",i),i()}addEventListener("DOMContentLoaded",()=>Bt());addEventListener("hashchange",G);addEventListener("DOMContentLoaded",G);addEventListener("load",G);addEventListener("storage",t=>{t.key===ke&&G()});const Z={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class q{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const zt=new Et(-1,1,1,-1,0,1);class Gt extends _t{constructor(){super(),this.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Le([0,2,0,0,2,0],2))}}const qt=new Gt;class ne{constructor(e){this._mesh=new yt(qt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Je extends q{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof ae?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=oe.clone(e.uniforms),this.material=new ae({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ne(this.material)}render(e,a,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ue extends q{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,i){const n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let l,s;this.inverse?(l=0,s=1):(l=1,s=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,l,4294967295),r.buffers.stencil.setClear(s),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class Ht extends q{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Xt{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const i=e.getSize(new ie);this._width=i.width,this._height=i.height,a=new be(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xe}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Je(Z),this.copyPass.material.blending=Ye,this.timer=new wt}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const a=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const l=this.passes[n];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),l.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),l.needsSwap){if(i){const s=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}Ue!==void 0&&(l instanceof Ue?i=!0:l instanceof Ht&&(i=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Wt extends q{constructor(e,a,i=null,n=null,r=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Rt}render(e,a,i){const n=e.autoClear;e.autoClear=!1;let r,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),e.autoClear=n}}const ue={uniforms:{damp:{value:.96},tOld:{value:null},tNew:{value:null}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float damp;

		uniform sampler2D tOld;
		uniform sampler2D tNew;

		varying vec2 vUv;

		vec4 when_gt( vec4 x, float y ) {

			return max( sign( x - y ), 0.0 );

		}

		void main() {

			vec4 texelOld = texture2D( tOld, vUv );
			vec4 texelNew = texture2D( tNew, vUv );

			texelOld *= damp * when_gt( texelOld, 0.1 );

			gl_FragColor = max(texelNew, texelOld);

		}`};class Vt extends q{constructor(e=.96){super(),this.uniforms=oe.clone(ue.uniforms),this.damp=e,this.compFsMaterial=new ae({uniforms:this.uniforms,vertexShader:ue.vertexShader,fragmentShader:ue.fragmentShader}),this.copyFsMaterial=new ae({uniforms:oe.clone(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,blending:Ye,depthTest:!1,depthWrite:!1}),this._textureComp=new be(window.innerWidth,window.innerHeight,{magFilter:Ne,type:xe}),this._textureOld=new be(window.innerWidth,window.innerHeight,{magFilter:Ne,type:xe}),this._compFsQuad=new ne(this.compFsMaterial),this._copyFsQuad=new ne(this.copyFsMaterial)}get damp(){return this.uniforms.damp.value}set damp(e){this.uniforms.damp.value=e}render(e,a,i){this.uniforms.tOld.value=this._textureOld.texture,this.uniforms.tNew.value=i.texture,e.setRenderTarget(this._textureComp),this._compFsQuad.render(e),this._copyFsQuad.material.uniforms.tDiffuse.value=this._textureComp.texture,this.renderToScreen?(e.setRenderTarget(null),this._copyFsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(),this._copyFsQuad.render(e));const n=this._textureOld;this._textureOld=this._textureComp,this._textureComp=n}setSize(e,a){this._textureComp.setSize(e,a),this._textureOld.setSize(e,a)}dispose(){this._textureComp.dispose(),this._textureOld.dispose(),this.compFsMaterial.dispose(),this.copyFsMaterial.dispose(),this._compFsQuad.dispose(),this._copyFsQuad.dispose()}}const J={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class jt extends q{constructor(){super(),this.isOutputPass=!0,this.uniforms=oe.clone(J.uniforms),this.material=new St({name:J.name,uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader}),this._fsQuad=new ne(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},kt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===At?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ct?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ft?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Pt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lt?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ae="soma-beat",Ce=[["off","BEAT: OFF"],["clock","BEAT: CLOCK"],["mic","BEAT: MICROPHONE"],["midi","BEAT: MIDI"]],Fe=typeof window<"u",fe=Fe?Number(new URLSearchParams(location.search).get("tempo")):0;let d="off",V=fe>=40&&fe<=220?fe:140,v="off",O=null,_=null,Te=null,de=0,D=0,he=0,Be=0,me=-1e9;const C=[];function Ze(){if(!Fe)return"off";const t=new URLSearchParams(location.search).get("beat");if(Ce.some(e=>e[0]===t))return t;try{return localStorage.getItem(Ae)||"off"}catch{return"off"}}async function et(){if(!(_||v==="asking")){v="asking";try{const t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});O??=new AudioContext,O.state==="suspended"&&addEventListener("pointerdown",()=>O.resume(),{once:!0}),_=O.createAnalyser(),_.fftSize=1024,_.smoothingTimeConstant=.2,O.createMediaStreamSource(t).connect(_),Te=new Uint8Array(_.frequencyBinCount),v="listening"}catch(t){v=`no microphone (${t.name})`}}}function Qt(t,e,a){const[i,n,r]=t??[];if(i===250)return a.ticks=0,a.lastTick=0,null;if(i===248){if(a.lastTick&&e>a.lastTick){const s=6e4/(24*(e-a.lastTick));s>=40&&s<=240&&(a.bpm=a.bpm?a.bpm+(s-a.bpm)*.1:s)}a.lastTick=e;const l=(a.ticks??0)%24===0;return a.ticks=(a.ticks??0)+1,{kick:l,bpm:a.bpm}}return(i&240)===144&&(i&15)===9&&r>0&&(n===35||n===36)?{kick:!0,bpm:a.bpm}:null}const $t={ticks:0,lastTick:0,bpm:0};let H=null;async function tt(){if(!(H||v==="asking")){v="asking";try{if(H=await navigator.requestMIDIAccess?.(),!H){v="no Web MIDI (Chrome, Edge)";return}const t=()=>{let e=0;for(const a of H.inputs.values())e++,a.addEventListener("midimessage",i=>{if(d!=="midi")return;const n=Qt(i.data,i.timeStamp||performance.now(),$t);n?.bpm&&(V=n.bpm),n?.kick&&(D=1)});v=e?`listening to ${e} MIDI input${e===1?"":"s"}`:"no MIDI input"};t(),H.onstatechange=()=>{d==="midi"&&t()}}catch(t){v=`no MIDI (${t.name})`}}}function at(t){d=Ce.some(e=>e[0]===t)?t:"off";try{localStorage.setItem(Ae,d)}catch{}d==="mic"&&et(),d==="midi"&&tt(),v=d==="off"?"off":d==="clock"?"steady":d==="mic"&&_?"listening":v,dispatchEvent(new CustomEvent("soma-beat",{detail:d}))}function Ca(){return{mode:d,bpm:Math.round(V),status:v}}function De(t=performance.now()){const e=he?Math.min(.1,Math.max(0,(t-he)/1e3)):0;if(he=t,d==="clock")Be+=e*V/60,D=Math.exp(-(Be%1*7));else if(d==="mic"&&_){_.getByteFrequencyData(Te);const a=Math.max(2,Math.round(150/(O.sampleRate/_.fftSize)));let i=0;for(let r=1;r<=a;r++)i+=Te[r];const n=i/a/255;if(de+=(n-de)*Math.min(1,e*2),D*=Math.exp(-e*8),n>de*1.3+.04&&n>.2&&t-(C.at(-1)??-1e9)>250&&(D=1,C.push(t),C.length>17&&C.shift(),C.length>4)){const r=C.slice(1).map((s,u)=>s-C[u]).sort((s,u)=>s-u),l=6e4/r[r.length>>1];l>=60&&l<=200&&(V=l)}}else d==="midi"?D*=Math.exp(-e*8):D=0;return D}function ot(t=performance.now()){const e=De(t);return(d==="off"?t/500%1<.1:e>.95)&&t-me>=334&&(me=t),.7*Math.exp(-(t-me)/60)}function Fa(t=""){const e=document.createElement("select");return e.className=t,e.title="THE BEAT: what the views that move to music follow: a steady clock, the room's sound through the microphone (read here, sent nowhere), or MIDI (a clock from DJ software or Live, or a kick drum's note)",e.innerHTML=Ce.map(([a,i])=>`<option value="${a}">${i}${a==="clock"?` ${V}`:""}</option>`).join(""),e.value=d,e.addEventListener("change",()=>at(e.value)),addEventListener("soma-beat",a=>{e.value=a.detail}),e}d=Ze();d==="mic"?et():d==="midi"?tt():v=d==="clock"?"steady":"off";Fe&&addEventListener("storage",t=>{t.key===Ae&&at(Ze())});const j=[["none","NONE","the scene as it is"],["neon","NEON","the edges lit in neon on black, the rest dimmed: the cave walls as laser lines"],["kandinsky","KANDINSKY","flat fields of a few strong colours, black outlines (Point and Line to Plane)"],["kaleido","KALEIDOSCOPE","the view folded into six mirrored wedges, turning"],["crt","CRT","a phosphor screen: scanlines, the glass curved, the colours split at the edge (MOTHER's terminal)"],["vhs","VHS","a worn tape: tracking lines, colour bleeding sideways, noise"],["thermal","THERMAL","brightness as heat, black through violet and orange to white"],["trails","TRAILS","video feedback: every frame leaves its ghost (Sigue Sigue Sputnik)"],["bloom","BLOOM","the bright parts glow and spill over, wider on the beat"],["chroma","COLOUR SPLIT","red and blue pulled apart towards the edges, as a cheap lens does; further on the beat"],["strobe","STROBE","a white flash on the beat: at most three a second, never full white; not for anyone sensitive to flashing light"],["film","FILM","a print through a projector: heavy grain, a deep vignette, the frame weaving in the gate, the lamp flickering, a scratch now and then"],["lasers","LASERS","the room dark, beams fanning up from the floor through the haze, sweeping; brighter on the beat"],["subtle","SUBTLE","a little feedback and colour: the last frame breathes into the next; the default"],["psytrance","PSYTRANCE","MilkDrop's feedback in full: the picture zooms, turns and warps into itself, its colours cycling"],["milkdrop","MILKDROP","the FX renderer: the eight-mechanism field drives the feedback, the kaleidoscope and the fractal warp; CALM DOWN on the FX deck; the default"]],ye=["subtle","psytrance","milkdrop"],ze="milkdrop",it=["strobe"],nt={uniforms:{tDiffuse:{value:null},uMode:{value:0},uTime:{value:0},uRes:{value:new ie(1,1)},uAmount:{value:1},uBeat:{value:0},uFlash:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform int uMode; uniform float uTime, uAmount, uBeat, uFlash; uniform vec2 uRes; varying vec2 vUv;
    float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float edge(vec2 uv) {
      vec2 px = 1.0 / uRes; float s = 0.0;
      float tl = luma(texture2D(tDiffuse, uv + px * vec2(-1, 1)).rgb), t = luma(texture2D(tDiffuse, uv + px * vec2(0, 1)).rgb),
            tr = luma(texture2D(tDiffuse, uv + px * vec2(1, 1)).rgb), l = luma(texture2D(tDiffuse, uv + px * vec2(-1, 0)).rgb),
            r = luma(texture2D(tDiffuse, uv + px * vec2(1, 0)).rgb), bl = luma(texture2D(tDiffuse, uv + px * vec2(-1, -1)).rgb),
            b = luma(texture2D(tDiffuse, uv + px * vec2(0, -1)).rgb), br = luma(texture2D(tDiffuse, uv + px * vec2(1, -1)).rgb);
      float gx = -tl - 2.0 * l - bl + tr + 2.0 * r + br, gy = -tl - 2.0 * t - tr + bl + 2.0 * b + br;
      return sqrt(gx * gx + gy * gy);
    }
    vec3 neonPal(float h) { return 0.5 + 0.5 * cos(6.2832 * (h + vec3(0.0, 0.33, 0.67))); }
    void main() {
      vec2 uv = vUv; vec3 c = texture2D(tDiffuse, uv).rgb; vec3 o = c;
      if (uMode == 1) {            // neon
        float e = smoothstep(0.08, 0.45, edge(uv));
        vec3 hue = neonPal(uv.x * 0.6 + uv.y * 0.3 + uTime * 0.05 + luma(c) * 0.4);
        o = c * 0.12 + hue * e * (1.6 + 1.4 * uBeat);
      } else if (uMode == 2) {     // kandinsky: the hue posterised to six strong colours, the brightness to three steps
        vec3 hc = c / max(max(c.r, c.g), max(c.b, 0.001));
        float mx = max(hc.r, max(hc.g, hc.b)), mn = min(hc.r, min(hc.g, hc.b)), d = mx - mn + 1e-4, h;
        if (mx == hc.r) h = mod((hc.g - hc.b) / d, 6.0); else if (mx == hc.g) h = (hc.b - hc.r) / d + 2.0; else h = (hc.r - hc.g) / d + 4.0;
        int k = int(mod(floor(h + 0.5 + uv.x * 0.0), 6.0));
        vec3 f = vec3(0.85, 0.12, 0.12);
        if (k == 1) f = vec3(0.98, 0.78, 0.08); if (k == 2) f = vec3(0.1, 0.55, 0.25); if (k == 3) f = vec3(0.1, 0.65, 0.75);
        if (k == 4) f = vec3(0.12, 0.2, 0.7); if (k == 5) f = vec3(0.6, 0.15, 0.6);
        float l = pow(clamp(luma(c) * 2.2, 0.0, 1.0), 0.6), v = floor(l * 3.0) / 2.0;
        f = d < 0.08 ? vec3(0.94, 0.91, 0.82) * (0.3 + 0.7 * v) : f * (0.35 + 0.75 * v);
        o = mix(f, vec3(0.02), smoothstep(0.1, 0.28, edge(uv)));      } else if (uMode == 3) {     // kaleidoscope
        vec2 p = uv - 0.5; p.x *= uRes.x / uRes.y; float a = atan(p.y, p.x) + uTime * 0.08, r = length(p), seg = 6.2832 / 6.0;
        a = mod(a, seg); a = abs(a - seg * 0.5); p = vec2(cos(a), sin(a)) * r; p.x /= uRes.x / uRes.y;
        o = texture2D(tDiffuse, p + 0.5).rgb;
      } else if (uMode == 4) {     // crt
        vec2 q = uv * 2.0 - 1.0; q *= 1.0 + 0.08 * dot(q.yx, q.yx); vec2 cu = q * 0.5 + 0.5;
        if (cu.x < 0.0 || cu.x > 1.0 || cu.y < 0.0 || cu.y > 1.0) { gl_FragColor = vec4(0, 0, 0, 1); return; }
        float sp = 0.002 * length(q);
        o = vec3(texture2D(tDiffuse, cu + vec2(sp, 0)).r, texture2D(tDiffuse, cu).g, texture2D(tDiffuse, cu - vec2(sp, 0)).b);
        o *= 0.75 + 0.25 * sin(cu.y * uRes.y * 3.1416);
        o *= 0.9 + 0.1 * sin(cu.x * uRes.x * 2.0944 + vec3(0, 2.09, 4.19));
        o *= 1.0 - 0.35 * dot(q, q) * 0.5; o *= 1.25;
      } else if (uMode == 5) {     // vhs
        float line = floor(uv.y * 240.0), jit = (hash(vec2(line, floor(uTime * 12.0))) - 0.5) * 0.004;
        float band = smoothstep(0.0, 0.02, abs(fract(uv.y - uTime * 0.07) - 0.5) - 0.47);
        vec2 u2 = uv + vec2(jit + (1.0 - band) * 0.02, 0);
        o = vec3(texture2D(tDiffuse, u2 + vec2(0.004, 0)).r, texture2D(tDiffuse, u2).g, texture2D(tDiffuse, u2 - vec2(0.004, 0)).b);
        o = mix(o, vec3(luma(o)), 0.25) + (hash(uv * uRes + uTime) - 0.5) * 0.12 + (1.0 - band) * 0.15;
      } else if (uMode == 6) {     // thermal
        float l = pow(luma(c), 0.8);
        o = mix(mix(vec3(0.0, 0.0, 0.05), vec3(0.45, 0.05, 0.6), smoothstep(0.0, 0.35, l)), mix(vec3(1.0, 0.45, 0.0), vec3(1.0, 1.0, 0.85), smoothstep(0.7, 1.0, l)), smoothstep(0.3, 0.75, l));
      } else if (uMode == 8) {     // bloom: the bright parts, gathered from two rings around the point
        vec3 g = vec3(0.0);
        for (int i = 0; i < 12; i++) {
          float a = float(i) * 0.5236;
          for (int k = 1; k <= 2; k++) g += max(texture2D(tDiffuse, uv + vec2(cos(a), sin(a)) * float(k) * (5.0 + 6.0 * uBeat) / uRes).rgb - 0.45, 0.0);
        }
        o = c + g / 24.0 * (2.2 + 2.0 * uBeat);
      } else if (uMode == 9) {     // colour split
        vec2 d = (uv - 0.5) * (0.012 + 0.025 * uBeat);
        o = vec3(texture2D(tDiffuse, uv + d).r, c.g, texture2D(tDiffuse, uv - d).b);
      } else if (uMode == 10) {    // strobe: the flash is capped in beat.js
        o = mix(c * 0.85, vec3(1.0), uFlash);
      } else if (uMode == 11) {    // film: 24 frames a second of weave, flicker and grain; a scratch on one frame in eight
        float fr = floor(uTime * 24.0);
        vec2 u2 = uv + vec2(hash(vec2(fr, 1.0)) - 0.5, hash(vec2(fr, 2.0)) - 0.5) * vec2(0.0016, 0.0024);
        o = texture2D(tDiffuse, u2).rgb;
        o = mix(o, luma(o) * vec3(1.06, 1.0, 0.86), 0.3) * (0.93 + 0.07 * hash(vec2(fr, 3.0)));
        o += (hash(uv * uRes + fract(fr * 0.618034) * 91.0) - 0.5) * (0.03 + 0.2 * luma(o));   // grain shows in the mid-tones
        float sx = hash(vec2(fr, 4.0));
        if (hash(vec2(fr, 5.0)) > 0.875) o = mix(o, vec3(0.85), (1.0 - smoothstep(0.0, 1.2 / uRes.x, abs(uv.x - sx))) * 0.6);
        vec2 v = uv - 0.5; o *= smoothstep(0.82, 0.28, length(v * vec2(uRes.x / uRes.y, 1.0)) * 0.8);
      } else if (uMode == 12) {    // lasers: nine beams from the floor's middle, fanning and sweeping, through haze
        vec2 p = (uv - vec2(0.5, -0.04)) * vec2(uRes.x / uRes.y, 1.0);
        vec3 beams = vec3(0.0);
        for (int i = 0; i < 9; i++) {
          float fi = float(i), a = 1.5708 + (fi / 8.0 - 0.5) * 1.9 + 0.35 * sin(uTime * 0.6 + fi * 0.9);
          vec2 d = vec2(cos(a), sin(a));
          float along = dot(p, d), off = abs(p.x * d.y - p.y * d.x);
          float w = 0.0025 + along * 0.004;
          float b = along > 0.0 ? exp(-off * off / (w * w)) * (1.0 - smoothstep(0.4, 1.3, along)) : 0.0;
          beams += neonPal(fi * 0.11 + uTime * 0.04) * b;
        }
        float haze = 0.75 + 0.25 * hash(floor(uv * uRes / 6.0) + floor(uTime * 8.0));
        o = c * 0.5 + beams * haze * (0.7 + 1.3 * uBeat);
      }
      if (uMode != 0) {            // the grain and the vignette, light, on every filter
        o += (hash(uv * uRes + fract(uTime)) - 0.5) * 0.04;
        vec2 v = uv - 0.5; o *= 1.0 - dot(v, v) * 0.6;
      }
      gl_FragColor = vec4(mix(c, o, uAmount), 1.0);
    }`};function Da(t,e,a){const i=new Xt(t),n=new Wt(e(),a()),r=new Vt(.9),l=new Je(nt);i.addPass(n),i.addPass(r),i.addPass(l),i.addPass(new jt);let s="none";const u=new ie,x={get mode(){return s},set(g){return s=j.some(y=>y[0]===g)?g:"none",l.uniforms.uMode.value=Math.max(0,j.findIndex(y=>y[0]===s)),r.enabled=s==="trails"||ye.includes(s),r.uniforms.damp.value=s==="subtle"?.6:s==="psytrance"?.92:.9,l.enabled=s!=="none"&&s!=="trails"&&!ye.includes(s),s},setAmount(g){l.uniforms.uAmount.value=g},render(g){if(s==="none"){t.render(e(),a());return}n.scene=e(),n.camera=a(),t.getDrawingBufferSize(u),i.setSize(u.x/t.getPixelRatio(),u.y/t.getPixelRatio()),l.uniforms.uRes.value.copy(u),l.uniforms.uTime.value=g,l.uniforms.uBeat.value=De(),l.uniforms.uFlash.value=s==="strobe"?ot():0,i.render()}};return x.set("none"),x}const b={w8:[[[6,5],[0,1],[3,10],[2,5],[0,1],[0,1],[0,1],[-2,5]],[[0,1],[6,5],[0,1],[1,2],[0,1],[0,1],[0,1],[0,1]],[[3,10],[0,1],[6,5],[2,5],[-3,10],[0,1],[0,1],[0,1]],[[2,5],[1,2],[2,5],[6,5],[0,1],[0,1],[0,1],[0,1]],[[0,1],[0,1],[-3,10],[0,1],[6,5],[3,5],[0,1],[0,1]],[[0,1],[0,1],[0,1],[0,1],[3,5],[6,5],[0,1],[0,1]],[[0,1],[0,1],[0,1],[0,1],[0,1],[0,1],[6,5],[7,10]],[[-2,5],[0,1],[0,1],[0,1],[0,1],[0,1],[7,10],[6,5]]],valleys:[{name:"fear",centre:[[9,4],[8,5],[107,50],[121,50],[-201,100],[-17,10],[-91,50],[-223,100]]},{name:"nostalgia",centre:[[223,100],[8,5],[38,25],[239,100],[133,100],[163,100],[-91,50],[-223,100]]},{name:"safety",centre:[[-9,4],[-8,5],[-107,50],[-121,50],[201,100],[17,10],[91,50],[223,100]]},{name:"entrainment",centre:[[7,5],[8,5],[211,100],[119,50],[-201,100],[-17,10],[87,50],[27,20]]}],threshold:[2,5],personal:{VI:{symmetry:1.2,rippleAmp:.003,fractal:.15},RE:{zoom:.003,symmetry:.6,rippleFreq:2.5,hueSpeed:.02,drift:.004},ME:{twist:.03,edge:.12,chromatic:.003},EM:{warmth:.2,vignette:.1,feedback:.08,decay:.03},EC:{warmth:-.15,feedback:.04,edge:.1},CO:{hueSpeed:.03,feedback:.12,decay:.02},BS:{zoom:.006,warmth:-.25,vignette:.12,twist:.02,rippleAmp:.006,edge:.1,chromatic:.006},AJ:{warmth:.15,symmetry:1.5,hueSpeed:.02,fractal:.12}},patterns:[{pattern:[[1,1],[0,1],[2,5],[3,10],[0,1],[0,1],[0,1],[-3,5]],name:"fear"},{pattern:[[0,1],[0,1],[0,1],[0,1],[3,5],[1,1],[-2,5],[-2,5]],name:"nostalgia"},{pattern:[[-1,2],[0,1],[0,1],[2,5],[0,1],[0,1],[1,1],[4,5]],name:"awe"},{pattern:[[-3,10],[1,1],[0,1],[1,2],[0,1],[0,1],[0,1],[0,1]],name:"entrainment"}],modes:{S:{warmth:.6,vignette:-.1},PV:{fractal:.3,feedback:.3,decay:.08},L:{fractal:-.3,edge:.2},G:{twist:-.002,saturation:-.7,decay:.05},F:{warmth:-.7,twist:.05,edge:.3,chromatic:.015},C:{zoom:.02},A:{symmetry:4,fractal:.5}},mechanisms:["BS","RE","EC","CO","VI","EM","ME","AJ"],mechanismNames:["brainstem","rhythmic entrainment","evaluative conditioning","contagion","visual imagery","episodic memory","musical expectancy","aesthetic judgement"],fullGain:[1,1],dt:[1,20],cue:[[-1,4],[0,1],[0,1],[1,5],[0,1],[0,1],[1,2],[2,5]],calmGain:[3,10],axes:[{zero:1.005,say:"the tunnel's speed: below 1 it pulls back, above it rushes in",lo:.96,id:"zoom",hi:1.04,family:"motion"},{zero:.002,say:"the vortex: a turn of the feedback each frame",lo:-.15,id:"twist",hi:.15,family:"motion"},{zero:0,say:"the horizon's sway, sideways",lo:-.02,id:"drift",hi:.02,family:"motion"},{zero:1,say:"the kaleidoscope's folds; 1 is the view as it is",lo:1,id:"symmetry",hi:12,family:"geometry"},{zero:.05,say:"the Julia warp: the edges fractured into filigree",lo:0,id:"fractal",hi:1,family:"geometry"},{zero:.2,say:"the edges drawn sharp, against an organic melt",lo:0,id:"edge",hi:1,family:"geometry"},{zero:.86,say:"how long a trail lasts",lo:.7,id:"decay",hi:.96,family:"memory"},{zero:.35,say:"how much of the last frame is kept: 0 the scene alone",lo:0,id:"feedback",hi:.9,family:"memory"},{zero:4,say:"the liquid ripple's frequency",lo:1,id:"rippleFreq",hi:20,family:"optics"},{zero:.003,say:"the ripple's size",lo:0,id:"rippleAmp",hi:.05,family:"optics"},{zero:.001,say:"the colours split: optical tension",lo:0,id:"chromatic",hi:.03,family:"optics"},{zero:.01,say:"the colours cycling",lo:-.2,id:"hueSpeed",hi:.2,family:"colour"},{zero:.25,say:"cold ultraviolet and cyan (-1) to molten gold (+1)",lo:-1,id:"warmth",hi:1,family:"colour"},{zero:.25,say:"the tunnel's focus: the edges darkened",lo:0,id:"vignette",hi:1,family:"colour"},{zero:1.06,say:"the colour's strength; grief takes it out",lo:0,id:"saturation",hi:2,family:"colour"}]},Pe="soma-fx-sound";let m=null,p=null,w=!1;try{w=localStorage.getItem(Pe)==="on"}catch{}const Pa=()=>w;function Kt(t){w=!!t;try{localStorage.setItem(Pe,w?"on":"off")}catch{}w?le():rt()}function le(){if(p){m.resume?.();return}try{m??=new AudioContext}catch{return}const t=m.createGain();t.gain.value=0;const e=m.createBiquadFilter();e.type="lowpass",e.Q.value=3;const a=m.createGain();a.gain.value=1;const i=m.createOscillator();i.frequency.value=2;const n=m.createGain();n.gain.value=.15,i.connect(n).connect(a.gain);const r=m.createDelay(2);r.delayTime.value=.42;const l=m.createGain();l.gain.value=.3,e.connect(a).connect(t),a.connect(r),r.connect(l).connect(r),l.connect(t),t.connect(m.destination);const s=(x,g,y)=>{const R=m.createOscillator();R.type=x;const ce=m.createGain();return ce.gain.value=y,R.connect(ce).connect(e),R.start(),{o:R,g:ce,ratio:g}},u=[s("sawtooth",1,.5),s("sawtooth",1,.5),s("sine",.5,.7),s("triangle",1.5,0),s("triangle",2,0)];i.start(),p={master:t,filter:e,lfo:i,lfoDepth:n,echo:l,voices:u},m.resume?.()}function rt(){if(!p)return;p.master.gain.setTargetAtTime(0,m.currentTime,.3);const t=p;p=null,setTimeout(()=>{for(const e of t.voices)e.o.stop();t.lfo.stop()},1500)}addEventListener("pointerdown",()=>{w&&le()},{capture:!0});addEventListener("storage",t=>{t.key===Pe&&(w=t.newValue==="on",w?le():rt())});const Yt=110;function Jt(t,e){if(!w||(p||le(),!p||m.state!=="running"))return;const a=m.currentTime,i=.25,n=t.chromatic/.03*45;p.voices.forEach((l,s)=>{l.o.frequency.setTargetAtTime(Yt*l.ratio,a,i),l.o.detune.setTargetAtTime(s===0?-n:s===1?n:0,a,i)});const r=Math.min(1,(t.symmetry-1)/6);p.voices[3].g.gain.setTargetAtTime(.25*r,a,i),p.voices[4].g.gain.setTargetAtTime(.18*r,a,i),p.filter.frequency.setTargetAtTime(350+1800*(1-t.warmth)/2+1200*t.edge,a,i),p.lfo.frequency.setTargetAtTime(.3+t.rippleFreq*.35,a,i),p.lfoDepth.gain.setTargetAtTime(Math.min(.45,t.rippleAmp*12),a,i),p.echo.gain.setTargetAtTime(Math.min(.6,t.feedback*.6),a,i),p.master.gain.setTargetAtTime(.035+.045*Math.min(1,e),a,.4)}const T=t=>Array.isArray(t)?t[0]/t[1]:Number(t),st=b.w8.map(t=>t.map(T)),A=st.length,Zt=T(b.dt),ee=T(b.calmGain),ea=T(b.threshold),Q=T(b.fullGain),ta=b.mechanisms.map((t,e)=>({id:t,name:b.mechanismNames[e]})),lt=b.valleys.map(t=>({name:t.name,centre:t.centre.map(T)})),Ge=b.patterns.map(t=>({name:t.name,pattern:t.pattern.map(T)})),aa=b.cue.map(T),Ee=b.axes.map(t=>({...t,lo:T(t.lo),zero:T(t.zero),hi:T(t.hi)})),oa=60,ct="soma-fx-field",ia="soma-fx-personal",ut="soma-fx-knobs",ft="BroadcastChannel"in globalThis?new BroadcastChannel("soma-fx-field"):null,Y={get(t,e){try{return JSON.parse(localStorage.getItem(t)??"null")??e}catch{return e}},set(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}},S=Y.get(ct,null),c={e:Array.isArray(S?.e)&&S.e.length===A?S.e.map(Number):new Array(A).fill(0),g:Number.isFinite(S?.g)?S.g:Q,gTarget:Number.isFinite(S?.gTarget)?S.gTarget:Q,pull:null,hinge:null,phase:S?.phase??"rest"};let qe=0;const na=.6;function ra(t){const e=new Array(A);for(let i=0;i<A;i++)e[i]=Math.tanh(t*c.e[i]);const a=new Array(A);for(let i=0;i<A;i++){let n=0;for(let r=0;r<A;r++)n+=st[i][r]*e[r];a[i]=c.e[i]+Zt*(-c.e[i]+n)}c.e=a}const re=t=>Math.sqrt(t.reduce((e,a)=>e+a*a,0));function sa(t){const e=Math.min(.25,Math.max(0,t));if(c.g!==c.gTarget){const n=c.gTarget-c.g,r=na*e;c.g=Math.abs(n)<=r?c.gTarget:c.g+Math.sign(n)*r}if(c.pull){const n=Math.min(1,e/Math.max(c.pull.left,.001));c.e=c.e.map((r,l)=>r+(c.pull.to[l]-r)*n),c.pull.left-=e,c.pull.left<=0&&(c.pull=null)}const a=Math.round(oa*e);for(let n=0;n<a;n++)ra(c.g);c.hinge==="down"&&c.g<=ee+1e-9&&re(c.e)<.001?(c.e=c.e.map((n,r)=>n+aa[r]),c.hinge="up",c.g=c.gTarget=Q):c.hinge==="up"&&_e().d<.5&&(c.hinge=null),c.phase=c.hinge?`hinge: ${c.hinge}`:c.g<ea?re(c.e)<.05?"calm":"calming":_e().name;const i=performance.now();i-qe>1e3&&(qe=i,Y.set(ct,{e:c.e,g:c.g,gTarget:c.gTarget,phase:c.phase}))}function _e(){let t={name:"rest",d:re(c.e)};for(const e of lt){const a=re(c.e.map((i,n)=>i-e.centre[n]));a<t.d&&(t={name:e.name,d:a})}return t}function dt(t){if(t?.act)if(t.act==="valley"){const e=Ge.find(a=>a.name===t.name)?.pattern??lt.find(a=>a.name===t.name)?.centre??Ge[0].pattern;c.hinge=null,c.gTarget=Q,c.pull={to:e.slice(),left:1}}else if(t.act==="calm")c.hinge=null,c.gTarget=ee;else if(t.act==="wake")c.hinge=null,c.gTarget=Q;else if(t.act==="hinge")c.hinge="down",c.gTarget=ee;else if(t.act==="gain")c.hinge=null,c.gTarget=Math.max(0,Math.min(2,Number(t.g)||0));else if(t.act==="rest")c.hinge=null,c.gTarget=ee,c.pull={to:new Array(A).fill(0),left:1};else if(t.act==="poke"){const e=(t.v??[]).map(Number);c.pull={to:c.e.map((a,i)=>a+(e[i]||0)),left:.5}}else t.act==="sound"?Kt(t.on):t.act==="knobs"||t.act}ft?.addEventListener("message",t=>dt(t.data));function la(t){dt(t),ft?.postMessage(t)}const ca=b.personal;function ua(){return Y.get(ia,null)??ca}function ht(){return Y.get(ut,{})??{}}function La(t,e){const a=ht();e===null?delete a[t]:a[t]=e,Y.set(ut,a),la({act:"knobs"})}function mt(){const t=ht(),e=ua(),a=b.modes,i=te(),n={};for(const r of Ee)n[r.id]=Number.isFinite(t[r.id])?t[r.id]:r.zero;if(ta.forEach((r,l)=>{for(const[s,u]of Object.entries(e[r.id]??{}))s in n&&(n[s]+=c.e[l]*Number(u))}),i)for(const[r,l]of Object.entries(a))for(const[s,u]of Object.entries(l))s in n&&(n[s]+=(i[r]??0)*Number(u));for(const r of Ee)n[r.id]=Math.max(r.lo,Math.min(r.hi,n[r.id]));return n}function fa(t=mt()){const e={};for(const a of Ee)e[a.id]=(t[a.id]-a.lo)/(a.hi-a.lo);return e}function He(){return{e:c.e.slice(),g:c.g,gTarget:c.gTarget,phase:c.phase,nearest:_e().name,hinge:c.hinge}}const W="soma-fx",pt="soma-fx-flash-ok",gt=()=>{try{return localStorage.getItem(pt)==="1"}catch{return!1}},Xe=t=>j.some(e=>e[0]===t);function we(){const t=new URLSearchParams(location.search).get("fx");let e=t&&Xe(t)?t:null;try{const a=localStorage.getItem(W);e??=a!==null&&Xe(a)?a:ze}catch{e??=ze}return it.includes(e)&&!gt()?"none":e}function da(t){if(!it.includes(t)||gt())return!0;const e=confirm("STROBE flashes white on the beat, at most three times a second. It is not for anyone with photosensitive epilepsy or who is sensitive to flashing light. Turn it on?");if(e)try{localStorage.setItem(pt,"1")}catch{}return e}function ha(t){try{localStorage.setItem(W,t)}catch{}dispatchEvent(new CustomEvent("soma-fx",{detail:t}))}const vt="attribute vec2 p; varying vec2 vUv; void main() { vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }";let f=null,o=null,k=null,$=null,Re=null,M={},h="none",We=null;const ma=`precision highp float;
  uniform sampler2D tCur, tPrev; uniform vec2 uRes; uniform float uTime, uFeed, uZoom, uRot, uWarp, uHue; varying vec2 vUv;
  vec3 hueRot(vec3 c, float a) { const vec3 k = vec3(0.57735); float ca = cos(a); return c * ca + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - ca); }
  void main() {
    vec2 asp = vec2(uRes.x / uRes.y, 1.0), p = (vUv - 0.5) * asp;
    float ca = cos(uRot), sa = sin(uRot);
    p = mat2(ca, -sa, sa, ca) * p / uZoom;
    p += uWarp * vec2(sin(p.y * 7.0 + uTime * 0.7), cos(p.x * 6.0 - uTime * 0.5));
    vec3 prev = hueRot(texture2D(tPrev, p / asp + 0.5).rgb, uHue);
    gl_FragColor = vec4(max(texture2D(tCur, vUv).rgb, prev * uFeed), 1.0);
  }`,pa=`precision highp float;
  uniform sampler2D tFb; uniform float uSat, uWarm, uContrast; varying vec2 vUv;
  void main() {
    vec3 o = texture2D(tFb, vUv).rgb; float l = dot(o, vec3(0.299, 0.587, 0.114));
    o = mix(vec3(l), o, uSat) * vec3(1.0 + 0.12 * uWarm, 1.0 + 0.02 * uWarm, 1.0 - 0.14 * uWarm);
    gl_FragColor = vec4(clamp((o - 0.5) * uContrast + 0.5, 0.0, 1.0), 1.0);
  }`;let pe=null,Ve=null,E={},X={},P=[],U=[],je=0,Qe=0,B=0,z=0;const ga=`precision highp float;
  uniform sampler2D tCur, tPrev; uniform vec2 uRes; uniform float uTime, uZoom, uTwist, uDrift, uSym, uFractal, uEdge,
    uDecay, uFeedback, uRipF, uRipA, uChroma, uHue, uClear, uBreath; varying vec2 vUv;
  vec3 hueRot(vec3 c, float a) { const vec3 k = vec3(0.57735); float ca = cos(a); return c * ca + cross(k, c) * sin(a) + k * dot(k, c) * (1.0 - ca); }
  vec2 fold(vec2 p, float n) {
    if (n < 1.02) return p;
    float r = length(p), a = atan(p.y, p.x), seg = 6.2831853 / floor(n + 0.5);
    float fa = abs(mod(a + uTime * 0.05, seg) - seg * 0.5);
    return mix(p, r * vec2(cos(fa), sin(fa)), clamp(n - 1.0, 0.0, 1.0));
  }
  vec2 julia(vec2 p, float amt) {
    if (amt < 0.002) return p;
    vec2 z = p * 1.6, c = vec2(-0.76 + 0.08 * sin(uTime * 0.13), 0.12 + 0.08 * cos(uTime * 0.17));
    float trap = 1e3;
    for (int i = 0; i < 5; i++) { z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c; trap = min(trap, abs(length(z) - 0.6)); }
    return p + amt * 0.12 * normalize(z + 1e-4) / (1.0 + 6.0 * trap);
  }
  vec2 mirror(vec2 uv) { return 1.0 - abs(1.0 - mod(uv, 2.0)); }
  float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
  void main() {
    vec2 asp = vec2(uRes.x / uRes.y, 1.0), p = (vUv - 0.5) * asp;
    float r = length(p), edge = smoothstep(0.12 * uClear, 0.12 * uClear + 0.45, r);
    vec2 q = julia(fold(p / uBreath, uSym), uFractal * (0.35 + 0.65 * edge));
    q += uRipA * (0.4 + 0.6 * edge) * vec2(sin(q.y * uRipF * 6.2831853 + uTime * 1.3), cos(q.x * uRipF * 6.2831853 - uTime * 1.1));
    vec2 uv = mirror(q / asp + 0.5), d = (uv - 0.5) * uChroma * 12.0 * edge;
    vec3 cur = vec3(texture2D(tCur, mirror(uv + d)).r, texture2D(tCur, uv).g, texture2D(tCur, mirror(uv - d)).b);
    vec2 px = 1.0 / uRes;
    float gx = luma(texture2D(tCur, uv + vec2(px.x, 0.0)).rgb) - luma(texture2D(tCur, uv - vec2(px.x, 0.0)).rgb);
    float gy = luma(texture2D(tCur, uv + vec2(0.0, px.y)).rgb) - luma(texture2D(tCur, uv - vec2(0.0, px.y)).rgb);
    cur += uEdge * 1.6 * sqrt(gx * gx + gy * gy) * vec3(0.6, 0.9, 1.0);
    float ca = cos(uTwist), sa = sin(uTwist);
    vec2 pp = mat2(ca, -sa, sa, ca) * p / uZoom - vec2(uDrift, 0.0);
    pp += uRipA * 0.5 * vec2(sin(pp.y * uRipF * 6.2831853 + uTime), cos(pp.x * uRipF * 6.2831853 - uTime));
    vec3 prev = hueRot(texture2D(tPrev, mirror(pp / asp + 0.5)).rgb, uHue) * uDecay;
    float fb = clamp(uFeedback * (0.3 + 0.7 * edge) / 0.9, 0.0, 1.0);
    gl_FragColor = vec4(mix(cur, max(cur, prev), fb), 1.0);
  }`,va=`precision highp float;
  uniform sampler2D tFb; uniform vec2 uRes; uniform float uSat, uWarm, uVig; varying vec2 vUv;
  void main() {
    vec3 o = texture2D(tFb, vUv).rgb; float l = dot(o, vec3(0.299, 0.587, 0.114));
    o = mix(vec3(l), o, uSat);
    o *= uWarm >= 0.0 ? mix(vec3(1.0), vec3(1.22, 1.02, 0.72), uWarm) : mix(vec3(1.0), vec3(0.72, 0.95, 1.3), -uWarm);
    vec2 p = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
    o *= 1.0 - uVig * smoothstep(0.25, 0.95, length(p));
    gl_FragColor = vec4(clamp(o, 0.0, 1.0), 1.0);
  }`,ba=["tCur","tPrev","uRes","uTime","uZoom","uTwist","uDrift","uSym","uFractal","uEdge","uDecay","uFeedback","uRipF","uRipA","uChroma","uHue","uClear","uBreath"];let ge=null,$e=null,L={},N={},ve=0;function xa(t){const e=Math.max(0,Math.min(1,(t.chromatic-.001)/.029+Math.max(0,-t.warmth)*.5));return{rate:.2+.8*e,depth:.012*(1-.6*e)}}function Ta(t,e){const a=Math.min(4,e*60);return{zoom:Math.pow(t.zoom,a),twist:t.twist*a,drift:t.drift*a,sym:t.symmetry,fractal:t.fractal,edge:t.edge,decay:Math.pow(t.decay,a),feedback:t.feedback,ripF:t.rippleFreq,ripA:t.rippleAmp,chroma:t.chromatic,hue:t.hueSpeed*a,warm:t.warmth,vig:t.vignette,sat:t.saturation}}function ya(t,e,a){ge||([ge,L]=se(ga,ba),[$e,N]=se(va,["tFb","uRes","uSat","uWarm","uVig"]));const i=t*e>1920*1080,n=i?Math.round(t/2):t,r=i?Math.round(e/2):e;bt(n,r);const l=z?Math.min(.25,(a-z)/1e3):1/60;z=a,sa(l);const s=mt(),u=Ta(s,l),x=xa(s);ve=(ve+2*Math.PI*x.rate*l)%(2*Math.PI),Jt(s,He().g);const g=1-B;K(ge),o.bindFramebuffer(o.FRAMEBUFFER,U[g]),o.viewport(0,0,n,r),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,$),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,P[B]),o.uniform1i(L.tCur,0),o.uniform1i(L.tPrev,1),o.uniform2f(L.uRes,n,r),o.uniform1f(L.uTime,a/1e3);for(const[y,R]of[["uZoom",u.zoom],["uTwist",u.twist],["uDrift",u.drift],["uSym",u.sym],["uFractal",u.fractal],["uEdge",u.edge],["uDecay",u.decay],["uFeedback",u.feedback],["uRipF",u.ripF],["uRipA",u.ripA],["uChroma",u.chroma],["uHue",u.hue],["uClear",1],["uBreath",1+x.depth*Math.sin(ve)]])o.uniform1f(L[y],R);o.drawArrays(o.TRIANGLE_STRIP,0,4),K($e),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t,e),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,P[g]),o.uniform1i(N.tFb,0),o.uniform2f(N.uRes,t,e),o.uniform1f(N.uSat,u.sat),o.uniform1f(N.uWarm,u.warm),o.uniform1f(N.uVig,u.vig),o.drawArrays(o.TRIANGLE_STRIP,0,4),B=g,window.somaFx={mode:h,manifold:s,manifold01:fa(s),field:He(),breath:x,modes:te(),size:[n,r]}}function Ea(t,e,a){const i=t==="psytrance";let n=i?.9:.55,r=i?.9:.15,l=i?.35:.04,s=i?.012:.002,u=i?.6:0,x=i?1.3:1.06,g=0,y=1;e&&(g+=.6*e.S-.7*e.F,y*=1+.35*e.F,l*=1+1.5*e.F,r*=1+2*e.C,s*=1+3*e.A,x*=1-.7*e.G,l*=1-.6*e.G,r*=1-.5*e.G,s*=1-.5*e.L,n+=(.97-n)*.6*e.PV,s*=1+2*e.PV);const R=Math.min(4,a*60);return{feed:Math.pow(n,R),zoom:1+r*a,rot:l*a,warp:s,hue:u*a,sat:x,warm:g,contrast:y}}function se(t,e){const a=(r,l)=>{const s=o.createShader(r);return o.shaderSource(s,l),o.compileShader(s),o.getShaderParameter(s,o.COMPILE_STATUS)||console.warn(o.getShaderInfoLog(s)),s},i=o.createProgram();o.attachShader(i,a(o.VERTEX_SHADER,vt)),o.attachShader(i,a(o.FRAGMENT_SHADER,t)),o.linkProgram(i);const n={};for(const r of e)n[r]=o.getUniformLocation(i,r);return[i,n]}function K(t){o.useProgram(t),o.bindBuffer(o.ARRAY_BUFFER,Re);const e=o.getAttribLocation(t,"p");o.enableVertexAttribArray(e),o.vertexAttribPointer(e,2,o.FLOAT,!1,0,0)}function bt(t,e){if(!(je===t&&Qe===e&&U.length)){for(const a of P)o.deleteTexture(a);for(const a of U)o.deleteFramebuffer(a);P=[],U=[];for(let a=0;a<2;a++){const i=o.createTexture();o.bindTexture(o.TEXTURE_2D,i),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,e,0,o.RGBA,o.UNSIGNED_BYTE,null);for(const[r,l]of[[o.TEXTURE_MIN_FILTER,o.LINEAR],[o.TEXTURE_MAG_FILTER,o.LINEAR],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]])o.texParameteri(o.TEXTURE_2D,r,l);const n=o.createFramebuffer();o.bindFramebuffer(o.FRAMEBUFFER,n),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,i,0),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),P.push(i),U.push(n)}o.bindFramebuffer(o.FRAMEBUFFER,null),je=t,Qe=e}}function _a(t,e,a){pe||([pe,E]=se(ma,["tCur","tPrev","uRes","uTime","uFeed","uZoom","uRot","uWarp","uHue"]),[Ve,X]=se(pa,["tFb","uSat","uWarm","uContrast"]));const i=t*e>1920*1080,n=i?Math.round(t/2):t,r=i?Math.round(e/2):e;bt(n,r);const l=z?Math.min(.25,(a-z)/1e3):1/60;z=a;const s=Ea(h,te(),l),u=1-B;K(pe),o.bindFramebuffer(o.FRAMEBUFFER,U[u]),o.viewport(0,0,n,r),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,$),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,P[B]),o.uniform1i(E.tCur,0),o.uniform1i(E.tPrev,1),o.uniform2f(E.uRes,n,r),o.uniform1f(E.uTime,a/1e3),o.uniform1f(E.uFeed,s.feed),o.uniform1f(E.uZoom,s.zoom),o.uniform1f(E.uRot,s.rot),o.uniform1f(E.uWarp,s.warp),o.uniform1f(E.uHue,s.hue),o.drawArrays(o.TRIANGLE_STRIP,0,4),K(Ve),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,t,e),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,P[u]),o.uniform1i(X.tFb,0),o.uniform1f(X.uSat,s.sat),o.uniform1f(X.uWarm,s.warm),o.uniform1f(X.uContrast,s.contrast),o.drawArrays(o.TRIANGLE_STRIP,0,4),B=u,window.somaFx={mode:h,feedback:s,modes:te(),size:[n,r]}}function wa(){if(f=document.createElement("canvas"),f.className="soma-fx-overlay",f.style.cssText="position:absolute;pointer-events:none;z-index:auto;",o=f.getContext("webgl",{premultipliedAlpha:!1,alpha:!1}),!o)return!1;const t=(a,i)=>{const n=o.createShader(a);return o.shaderSource(n,i),o.compileShader(n),o.getShaderParameter(n,o.COMPILE_STATUS)||console.warn(o.getShaderInfoLog(n)),n};k=o.createProgram(),o.attachShader(k,t(o.VERTEX_SHADER,vt)),o.attachShader(k,t(o.FRAGMENT_SHADER,`precision highp float;
${nt.fragmentShader}`)),o.linkProgram(k),o.useProgram(k),Re=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,Re),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW);const e=o.getAttribLocation(k,"p");o.enableVertexAttribArray(e),o.vertexAttribPointer(e,2,o.FLOAT,!1,0,0),$=o.createTexture(),o.bindTexture(o.TEXTURE_2D,$);for(const[a,i]of[[o.TEXTURE_MIN_FILTER,o.LINEAR],[o.TEXTURE_MAG_FILTER,o.LINEAR],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]])o.texParameteri(o.TEXTURE_2D,a,i);o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!0);for(const a of["tDiffuse","uMode","uTime","uRes","uAmount","uBeat","uFlash"])M[a]=o.getUniformLocation(k,a);return!0}let I=null,Ke=-1e9;function Ra(t){if(t-Ke<500&&I?.isConnected)return I;Ke=t;const e=l=>l?.tagName==="CANVAS"&&!l.classList.contains("soma-fx-overlay")&&l.width>64,a=document.elementsFromPoint(innerWidth/2,innerHeight/2).find(l=>l.tagName==="CANVAS"||l.matches?.(".wm-panel, .explorer__card, .explorer__deck"));if(e(a))return I=a,I;const i=new Map;for(let l=1;l<10;l++)for(let s=1;s<7;s++){const u=document.elementFromPoint(innerWidth*l/10,innerHeight*s/7);e(u)&&i.set(u,(i.get(u)??0)+1)}let n=null,r=0;for(const[l,s]of i)s>r&&(n=l,r=s);return I=r>=6?n:null,I}function Sa(t){const e=t.getBoundingClientRect();return[...document.querySelectorAll("canvas:not(.soma-fx-overlay)")].filter(a=>{if(a.width<64||getComputedStyle(a).display==="none"||getComputedStyle(a).visibility==="hidden")return!1;const i=a.getBoundingClientRect();return Math.abs(i.left-e.left)<3&&Math.abs(i.top-e.top)<3&&Math.abs(i.width-e.width)<3&&Math.abs(i.height-e.height)<3})}let F=null;const ka=t=>{if(t._fxReadable!==void 0)return t._fxReadable;let e=null;try{e=t.getContext("webgl2")??t.getContext("webgl")}catch{}return t._fxReadable=!e||e.getContextAttributes?.()?.preserveDrawingBuffer!==!1,t._fxReadable};function Se(t){if(requestAnimationFrame(Se),h==="none"){f?.isConnected&&f.remove();return}const e=Ra(t);if(!e){f?.isConnected&&f.remove();return}if(!ka(e)){f?.isConnected&&f.remove(),window.somaFx={mode:h,standing:"aside: the view cannot be read"};return}if(!f&&!wa())return;const a=Sa(e),i=a[a.length-1]??e;f.previousSibling!==i&&i.after(f);const n=i.width,r=i.height;(f.width!==n||f.height!==r)&&(f.width=n,f.height=r),Object.assign(f.style,{left:`${i.offsetLeft}px`,top:`${i.offsetTop}px`,width:`${i.offsetWidth}px`,height:`${i.offsetHeight}px`});let l=e;if(a.length>1){F??=document.createElement("canvas"),(F.width!==n||F.height!==r)&&(F.width=n,F.height=r);const s=F.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,n,r);for(const u of a)s.drawImage(u,0,0,n,r);l=F}try{o.bindTexture(o.TEXTURE_2D,$),o.texImage2D(o.TEXTURE_2D,0,o.RGB,o.RGB,o.UNSIGNED_BYTE,l)}catch{return}if(h==="milkdrop"){ya(n,r,t),f.style.opacity="1";return}if(ye.includes(h)){_a(n,r,t),f.style.opacity="1";return}K(k),o.viewport(0,0,n,r),o.uniform1i(M.tDiffuse,0),o.uniform1i(M.uMode,Math.max(0,j.findIndex(s=>s[0]===(h==="trails"?"none":h)))),o.uniform1f(M.uTime,t/1e3),o.uniform2f(M.uRes,n,r),o.uniform1f(M.uAmount,1),o.uniform1f(M.uBeat,De(t)),o.uniform1f(M.uFlash,h==="strobe"?ot(t):0),o.drawArrays(o.TRIANGLE_STRIP,0,4),f.style.opacity=h==="trails"?"0.6":"1",h==="trails"&&We!==e&&(We=e,f.style.transition="opacity .3s")}function Na(){if(!(window.top!==window||document.body.dataset.fxOwn)){try{localStorage.getItem("soma-fx-v2")||(localStorage.getItem(W)==="subtle"&&localStorage.setItem(W,"milkdrop"),localStorage.setItem("soma-fx-v2","1"))}catch{}h=we(),document.documentElement.dataset.fx=h,addEventListener("soma-fx",t=>{h=t.detail,document.documentElement.dataset.fx=h}),addEventListener("storage",t=>{t.key===W&&(h=we(),document.documentElement.dataset.fx=h)}),addEventListener("load",()=>requestAnimationFrame(Se)),document.readyState==="complete"&&requestAnimationFrame(Se)}}function Ia(t=""){const e=document.createElement("select");e.className=t,e.title="THE FILTERS: a look over the view, never a different thing (fx.js)",e.innerHTML=j.map(([i,n,r])=>`<option value="${i}" title="${r}">FILTER: ${n}</option>`).join(""),e.value=we();let a=e.value;return e.addEventListener("change",()=>{da(e.value)?(a=e.value,ha(e.value)):e.value=a}),addEventListener("soma-fx",i=>{e.value=i.detail,a=i.detail}),e}export{Ee as A,ee as C,Xt as E,Q as F,ta as M,jt as O,q as P,Wt as R,sa as a,De as b,Ca as c,Ia as d,Fa as e,He as f,La as g,la as h,Pa as i,Da as j,ht as k,it as l,mt as m,j as n,da as o,Bt as p,Z as q,ne as r,Na as s};
