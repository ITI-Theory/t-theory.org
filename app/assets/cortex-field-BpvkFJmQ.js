import"./modulepreload-polyfill-B5Qt9EMX.js";import"./pagenav-DIiJ6gx0.js";import"./pages-S5NpwzXJ.js";import"./fx-overlay-DSUo2LcU.js";import"./three.module-UHUlt2Nc.js";const V=256,W=256,ce=`
struct Step { k: u32, stage: u32, sample: u32, pad: u32 };
struct Model { n: u32, R: u32, D: u32, seed: u32, dt: f32, ab: f32, apb: f32, g2: f32,
  g: f32, re2: f32, gee: f32, gei: f32, ges: f32, gse: f32, gsr: f32, gre: f32, grs: f32, gsn: f32, invsqdt: f32, pad: f32 };
@group(0) @binding(0) var<uniform> S: Step;
@group(0) @binding(1) var<uniform> M: Model;
@group(0) @binding(2) var<storage, read> base: array<f32>;
@group(0) @binding(3) var<storage, read> src: array<f32>;
@group(0) @binding(4) var<storage, read_write> dst: array<f32>;
@group(0) @binding(5) var<storage, read_write> acc: array<f32>;
@group(0) @binding(6) var<storage, read_write> histE: array<f32>;
@group(0) @binding(7) var<storage, read_write> histS: array<f32>;
@group(1) @binding(0) var<storage, read> rowPtr: array<u32>;
@group(1) @binding(1) var<storage, read> colIdx: array<u32>;
@group(1) @binding(2) var<storage, read> wts: array<f32>;
@group(1) @binding(3) var<storage, read> diag: array<f32>;

fn pcg(v: u32) -> u32 {
  let s = v * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
fn gauss(i: u32, k: u32) -> f32 {
  let h1 = pcg(i ^ pcg(k ^ pcg(M.seed)));
  let h2 = pcg(h1 ^ 0x9e3779b9u);
  let u1 = (f32(h1 >> 8u) + 1.0) / 16777217.0;
  let u2 = f32(h2 >> 8u) / 16777216.0;
  return sqrt(-2.0 * log(u1)) * cos(6.283185307 * u2);
}

@compute @workgroup_size(${V})
fn stage(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  let n = M.n;
  if (i >= n) { return; }
  let pe = src[i]; let pe1 = src[n + i]; let u = src[2u * n + i]; let u1 = src[3u * n + i];
  let s = src[4u * n + i]; let s1 = src[5u * n + i]; let r = src[6u * n + i]; let r1 = src[7u * n + i];
  var lap = diag[i] * pe;
  for (var j = rowPtr[i]; j < rowPtr[i + 1u]; j = j + 1u) { lap = lap + wts[j] * src[colIdx[j]]; }
  let kr = S.k % M.R;
  let i0 = ((kr + M.R - M.D) % M.R) * n + i;
  let i1 = ((kr + M.R - M.D + 1u) % M.R) * n + i;
  var de = histE[i0]; var ds = histS[i0];
  if (S.stage == 3u) { de = histE[i1]; ds = histS[i1]; }
  else if (S.stage != 0u) { de = 0.5 * (histE[i0] + histE[i1]); ds = 0.5 * (histS[i0] + histS[i1]); }
  let noise = gauss(i, S.k) * M.invsqdt;
  var f: array<f32, 8>;
  f[0] = pe1;
  f[1] = M.g2 * (u - pe + M.re2 * lap) - 2.0 * M.g * pe1;
  f[2] = u1;
  f[3] = M.ab * (M.gee * pe + M.gei * u + M.ges * ds - u) - M.apb * u1;
  f[4] = s1;
  f[5] = M.ab * (M.gse * de + M.gsr * r + M.gsn * noise - s) - M.apb * s1;
  f[6] = r1;
  f[7] = M.ab * (M.gre * de + M.grs * s - r) - M.apb * r1;
  for (var v = 0u; v < 8u; v = v + 1u) {
    let at = v * n + i;
    if (S.stage == 0u) { acc[at] = f[v]; dst[at] = base[at] + 0.5 * M.dt * f[v]; }
    else if (S.stage == 1u) { acc[at] = acc[at] + 2.0 * f[v]; dst[at] = base[at] + 0.5 * M.dt * f[v]; }
    else if (S.stage == 2u) { acc[at] = acc[at] + 2.0 * f[v]; dst[at] = base[at] + M.dt * f[v]; }
    else { dst[at] = base[at] + M.dt / 6.0 * (acc[at] + f[v]); }
  }
  if (S.stage == 3u) {
    let w = ((kr + 1u) % M.R) * n + i;
    histE[w] = dst[i];
    histS[w] = dst[4u * n + i];
  }
}
`,de=`
struct Step { k: u32, stage: u32, sample: u32, pad: u32 };
@group(0) @binding(0) var<uniform> S: Step;
@group(0) @binding(1) var<storage, read> y: array<f32>;
@group(0) @binding(2) var<storage, read> elec: array<f32>;
@group(0) @binding(3) var<storage, read_write> partials: array<f32>;
var<workgroup> buf: array<f32, ${V}>;
@compute @workgroup_size(${V})
fn reduce(@builtin(global_invocation_id) gid: vec3<u32>, @builtin(local_invocation_id) lid: vec3<u32>,
          @builtin(workgroup_id) wid: vec3<u32>, @builtin(num_workgroups) nwg: vec3<u32>) {
  let n = arrayLength(&elec);
  var v = 0.0;
  if (gid.x < n) { v = elec[gid.x] * y[gid.x]; }
  buf[lid.x] = v;
  workgroupBarrier();
  for (var s = ${V/2}u; s > 0u; s = s >> 1u) {
    if (lid.x < s) { buf[lid.x] = buf[lid.x] + buf[lid.x + s]; }
    workgroupBarrier();
  }
  if (lid.x == 0u) { partials[S.sample * nwg.x + wid.x] = buf[0]; }
}
`;async function ge(U=""){const v=await(await fetch(`${U}anatomy/cortex.json`)).json(),u=await(await fetch(`${U}anatomy/cortex.bin`)).arrayBuffer(),o={};for(const[e,i]of Object.entries(v.layout))o[e]=i.type==="f32"?new Float32Array(u,i.offset,i.length):new Uint32Array(u,i.offset,i.length);return{meta:v,arr:o}}async function le(U,{seed:v=1}={}){const u=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!u)throw new Error("no WebGPU adapter");const{meta:o,arr:e}=U,i=o.vertices,g=o.delaySteps+2,E=g*i*4;if(E>u.limits.maxStorageBufferBindingSize)throw new Error(`the delay buffer (${E} bytes) exceeds the adapter's limit`);if(u.limits.maxStorageBuffersPerShaderStage<10)throw new Error("the adapter allows fewer than 10 storage buffers a stage");const a=await u.requestDevice({requiredLimits:{maxStorageBufferBindingSize:E,maxBufferSize:E,maxStorageBuffersPerShaderStage:10}});a.addEventListener("uncapturederror",t=>console.error(`WebGPU: ${t.error.message}`));const R=Math.round(1/(o.fs*o.dt)),B=GPUBufferUsage.STORAGE,k=GPUBufferUsage.COPY_DST,ae=GPUBufferUsage.COPY_SRC,M=(t,c)=>a.createBuffer({size:Math.max(16,Math.ceil(t/4)*4),usage:c}),b=t=>{const c=M(t.byteLength,B|k);return a.queue.writeBuffer(c,0,t),c},O=[M(8*i*4,B|k),M(8*i*4,B|k)],F=[M(8*i*4,B),M(8*i*4,B)],N=M(8*i*4,B),j=M(E,B|k),L=M(E,B|k),ne=b(e.rowPtr),ie=b(e.colIdx),S=b(e.weights),$=b(e.diag),I=b(e.electrode),d=o.gains,Y=o.alpha,y=o.beta,x=new ArrayBuffer(80);new Uint32Array(x,0,4).set([i,g,o.delaySteps,v]),new Float32Array(x,16,16).set([o.dt,Y*y,Y+y,o.gamma**2,o.gamma,o.re**2,d.ee,d.ei,d.es,d.se,d.sr,d.re,d.rs,d.sn,1/Math.sqrt(o.dt),0]);const H=M(80,GPUBufferUsage.UNIFORM|k);a.queue.writeBuffer(H,0,x);const G=R,K=M(W*(4*G+1),GPUBufferUsage.UNIFORM|k),A=Math.ceil(i/V),_=a.createShaderModule({code:ce}),X=a.createShaderModule({code:de}),Z=[await _.getCompilationInfo(),await X.getCompilationInfo()].flatMap(t=>t.messages).filter(t=>t.type==="error");if(Z.length)throw new Error(Z.map(t=>`${t.lineNum}: ${t.message}`).join(`
`));const ee=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform",hasDynamicOffset:!0}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},...[4,5,6,7].map(t=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}))]}),s=a.createBindGroupLayout({entries:[0,1,2,3].map(t=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}}))}),f=a.createComputePipeline({layout:a.createPipelineLayout({bindGroupLayouts:[ee,s]}),compute:{module:_,entryPoint:"stage"}}),m=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform",hasDynamicOffset:!0}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),r=a.createComputePipeline({layout:a.createPipelineLayout({bindGroupLayouts:[m]}),compute:{module:X,entryPoint:"reduce"}}),q=a.createBindGroup({layout:s,entries:[ne,ie,S,$].map((t,c)=>({binding:c,resource:{buffer:t}}))}),n={buffer:K,size:16},D=[0,1].map(t=>[[O[t],F[0]],[F[0],F[1]],[F[1],F[0]],[F[0],O[1-t]]].map(([c,h])=>a.createBindGroup({layout:ee,entries:[{binding:0,resource:n},{binding:1,resource:{buffer:H}},{binding:2,resource:{buffer:O[t]}},{binding:3,resource:{buffer:c}},{binding:4,resource:{buffer:h}},{binding:5,resource:{buffer:N}},{binding:6,resource:{buffer:j}},{binding:7,resource:{buffer:L}}]})));let C=0,w=0,P=null,J=null,Q=0;const z=new Uint32Array(W/4*(4*G+1));function re(t){C=0,w=0;for(const c of[...O,j,L])a.queue.writeBuffer(c,0,new Float32Array(c.size/4));t>Q&&(P?.destroy(),Q=t,P=M(t*A*4,B|ae),J=[0,1].map(c=>a.createBindGroup({layout:m,entries:[{binding:0,resource:n},{binding:1,resource:{buffer:O[c]}},{binding:2,resource:{buffer:I}},{binding:3,resource:{buffer:P}}]})))}function te(t){for(let p=0;p<G;p++)for(let l=0;l<4;l++)z.set([C+p,l,0,0],W/4*(4*p+l));z.set([0,0,t?w:0,0],W/4*4*G),a.queue.writeBuffer(K,0,z);const c=a.createCommandEncoder(),h=c.beginComputePass();for(let p=0;p<G;p++){const l=(C+p)%2;h.setPipeline(f),h.setBindGroup(1,q);for(let T=0;T<4;T++)h.setBindGroup(0,D[l][T],[W*(4*p+T)]),h.dispatchWorkgroups(A);p===0&&t&&(h.setPipeline(r),h.setBindGroup(0,J[1-l],[W*4*G]),h.dispatchWorkgroups(A))}h.end(),a.queue.submit([c.finish()]),C+=G,t&&w++}async function oe(t,{record:c=!1}={}){const h=Math.round(t*o.fs),p=performance.now();for(let l=0;l<h;l++)te(c),l%50===49&&await a.queue.onSubmittedWorkDone();return await a.queue.onSubmittedWorkDone(),performance.now()-p}async function fe(){const t=a.createBuffer({size:w*A*4,usage:GPUBufferUsage.MAP_READ|k}),c=a.createCommandEncoder();c.copyBufferToBuffer(P,0,t,0,w*A*4),a.queue.submit([c.finish()]),await t.mapAsync(GPUMapMode.READ);const h=new Float32Array(t.getMappedRange()),p=new Float64Array(w);for(let l=0;l<w;l++){let T=0;for(let se=0;se<A;se++)T+=h[l*A+se];p[l]=T}return t.unmap(),t.destroy(),p}const ue=u.info??{};return{n:i,dt:o.dt,every:R,reset:re,run:oe,eeg:fe,adapter:{vendor:ue.vendor,architecture:ue.architecture},device:a}}async function pe(U=""){const v=await(await fetch(`${U}anatomy/cortex-modes.json`)).json(),u=await(await fetch(`${U}anatomy/cortex-modes.bin`)).arrayBuffer(),o=i=>i.type==="f32"?new Float32Array(u,i.offset,i.length):new Int8Array(u,i.offset,i.length),e=Object.fromEntries(Object.entries(v.layout).map(([i,g])=>[i,o(g)]));return{meta:v,arr:e}}function be(U){let v=U>>>0,u=null;const o=()=>{v=v+1831565813>>>0;let e=v;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return()=>{if(u!==null){const g=u;return u=null,g}const e=Math.sqrt(-2*Math.log(o()+1e-300)),i=2*Math.PI*o();return u=e*Math.sin(i),e*Math.cos(i)}}function ye(U,{seed:v=1}={}){const{meta:u,arr:o}=U,e=u.modes,i=u.vertices,g=u.dt,E=u.delaySteps,a=E+2,R=Math.round(1/(u.fs*g)),B=Float64Array.from(o.lambda),k=Float64Array.from(o.weights),ae=o.scale,M=o.modes,b=u.gains,O=u.alpha,F=u.beta,N=O*F,j=O+F,L=u.gamma,ne=L*L,ie=u.re**2;let S,$,I,d,Y;const y=[0,1,2,3].map(()=>new Float64Array(8*e)),x=new Float64Array(8*e),H=new Float64Array(e),G=new Float32Array(i),K=new Float32Array(e);function A(){S=new Float64Array(8*e),$=new Float64Array(a*e),I=new Float64Array(a*e),d=0,Y=be(v)}A();function _(s,f,m,r,q){for(let n=0;n<e;n++){const D=s[n],C=s[e+n],w=s[2*e+n],P=s[3*e+n],J=s[4*e+n],Q=s[5*e+n],z=s[6*e+n],re=s[7*e+n],te=(1-q)*$[m+n]+q*$[r+n],oe=(1-q)*I[m+n]+q*I[r+n];f[n]=C,f[e+n]=ne*(w-D-ie*B[n]*D)-2*L*C,f[2*e+n]=P,f[3*e+n]=N*(b.ee*D+b.ei*w+b.es*oe-w)-j*P,f[4*e+n]=Q,f[5*e+n]=N*(b.se*te+b.sr*z+b.sn*H[n]-J)-j*Q,f[6*e+n]=re,f[7*e+n]=N*(b.re*te+b.rs*J-z)-j*re}}function X(){const s=((d-E)%a+a)%a*e,f=((d-E+1)%a+a)%a*e;for(let r=0;r<e;r++)H[r]=Y()/Math.sqrt(g);_(S,y[0],s,f,0);for(let r=0;r<8*e;r++)x[r]=S[r]+g/2*y[0][r];_(x,y[1],s,f,.5);for(let r=0;r<8*e;r++)x[r]=S[r]+g/2*y[1][r];_(x,y[2],s,f,.5);for(let r=0;r<8*e;r++)x[r]=S[r]+g*y[2][r];_(x,y[3],s,f,1);for(let r=0;r<8*e;r++)S[r]+=g/6*(y[0][r]+2*y[1][r]+2*y[2][r]+y[3][r]);const m=(d+1)%a*e;for(let r=0;r<e;r++)$[m+r]=S[r],I[m+r]=S[4*e+r]}function Z(){for(let s=0;s<e;s++)K[s]=S[s]*ae[s];for(let s=0,f=0;s<i;s++,f+=e){let m=0;for(let r=0;r<e;r++)m+=K[r]*M[f+r];G[s]=m}return G}function ee(s,{record:f=!1,frames:m=60}={}){const r=Math.round(s/g),q=Math.round(1/(m*g)),n=f?new Float64Array(Math.floor(r/R)):null,D=performance.now();for(let C=0;C<r;C++){if(X(),f&&d%R===0&&d/R<n.length){let w=0;for(let P=0;P<e;P++)w+=k[P]*S[P];n[d/R]=w}m&&d%q===0&&Z(),d++}return{wallMs:performance.now()-D,eeg:n}}return{n:i,K:e,dt:g,every:R,reset:A,run:ee,field:G}}window.cortexField={loadCortex:ge,createField:le};window.cortexModes={loadModes:pe,createModes:ye};
