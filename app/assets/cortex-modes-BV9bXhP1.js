const ue=`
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

@compute @workgroup_size(256)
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
`,fe=`
struct Step { k: u32, stage: u32, sample: u32, pad: u32 };
@group(0) @binding(0) var<uniform> S: Step;
@group(0) @binding(1) var<storage, read> y: array<f32>;
@group(0) @binding(2) var<storage, read> elec: array<f32>;
@group(0) @binding(3) var<storage, read_write> partials: array<f32>;
var<workgroup> buf: array<f32, 256>;
@compute @workgroup_size(256)
fn reduce(@builtin(global_invocation_id) gid: vec3<u32>, @builtin(local_invocation_id) lid: vec3<u32>,
          @builtin(workgroup_id) wid: vec3<u32>, @builtin(num_workgroups) nwg: vec3<u32>) {
  let n = arrayLength(&elec);
  var v = 0.0;
  if (gid.x < n) { v = elec[gid.x] * y[gid.x]; }
  buf[lid.x] = v;
  workgroupBarrier();
  for (var s = 128u; s > 0u; s = s >> 1u) {
    if (lid.x < s) { buf[lid.x] = buf[lid.x] + buf[lid.x + s]; }
    workgroupBarrier();
  }
  if (lid.x == 0u) { partials[S.sample * nwg.x + wid.x] = buf[0]; }
}
`;async function de(E=""){const v=await(await fetch(`${E}anatomy/cortex.json`)).json(),f=await(await fetch(`${E}anatomy/cortex.bin`)).arrayBuffer(),u={};for(const[e,s]of Object.entries(v.layout))u[e]=s.type==="f32"?new Float32Array(f,s.offset,s.length):new Uint32Array(f,s.offset,s.length);return{meta:v,arr:u}}async function le(E,{seed:v=1}={}){const f=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!f)throw new Error("no WebGPU adapter");const{meta:u,arr:e}=E,s=u.vertices,l=u.delaySteps+2,k=l*s*4;if(k>f.limits.maxStorageBufferBindingSize)throw new Error(`the delay buffer (${k} bytes) exceeds the adapter's limit`);if(f.limits.maxStorageBuffersPerShaderStage<10)throw new Error("the adapter allows fewer than 10 storage buffers a stage");const i=await f.requestDevice({requiredLimits:{maxStorageBufferBindingSize:k,maxBufferSize:k,maxStorageBuffersPerShaderStage:10}});i.addEventListener("uncapturederror",t=>console.error(`WebGPU: ${t.error.message}`));const O=Math.round(1/(u.fs*u.dt)),G=GPUBufferUsage.STORAGE,B=GPUBufferUsage.COPY_DST,V=GPUBufferUsage.COPY_SRC,y=(t,c)=>i.createBuffer({size:Math.max(16,Math.ceil(t/4)*4),usage:c}),m=t=>{const c=y(t.byteLength,G|B);return i.queue.writeBuffer(c,0,t),c},q=[y(8*s*4,G|B),y(8*s*4,G|B)],F=[y(8*s*4,G),y(8*s*4,G)],z=y(8*s*4,G),j=y(k,G|B),L=y(k,G|B),ne=m(e.rowPtr),ie=m(e.colIdx),M=m(e.weights),W=m(e.diag),$=m(e.electrode),d=u.gains,H=u.alpha,w=u.beta,x=new ArrayBuffer(80);new Uint32Array(x,0,4).set([s,l,u.delaySteps,v]),new Float32Array(x,16,16).set([u.dt,H*w,H+w,u.gamma**2,u.gamma,u.re**2,d.ee,d.ei,d.es,d.se,d.sr,d.re,d.rs,d.sn,1/Math.sqrt(u.dt),0]);const N=y(80,GPUBufferUsage.UNIFORM|B);i.queue.writeBuffer(N,0,x);const A=O,K=y(256*(4*A+1),GPUBufferUsage.UNIFORM|B),U=Math.ceil(s/256),I=i.createShaderModule({code:ue}),J=i.createShaderModule({code:fe}),D=[await I.getCompilationInfo(),await J.getCompilationInfo()].flatMap(t=>t.messages).filter(t=>t.type==="error");if(D.length)throw new Error(D.map(t=>`${t.lineNum}: ${t.message}`).join(`
`));const X=i.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform",hasDynamicOffset:!0}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},...[4,5,6,7].map(t=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}))]}),Q=i.createBindGroupLayout({entries:[0,1,2,3].map(t=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}}))}),oe=i.createComputePipeline({layout:i.createPipelineLayout({bindGroupLayouts:[X,Q]}),compute:{module:I,entryPoint:"stage"}}),a=i.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform",hasDynamicOffset:!0}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),n=i.createComputePipeline({layout:i.createPipelineLayout({bindGroupLayouts:[a]}),compute:{module:J,entryPoint:"reduce"}}),g=i.createBindGroup({layout:Q,entries:[ne,ie,M,W].map((t,c)=>({binding:c,resource:{buffer:t}}))}),r={buffer:K,size:16},S=[0,1].map(t=>[[q[t],F[0]],[F[0],F[1]],[F[1],F[0]],[F[0],q[1-t]]].map(([c,h])=>i.createBindGroup({layout:X,entries:[{binding:0,resource:r},{binding:1,resource:{buffer:N}},{binding:2,resource:{buffer:q[t]}},{binding:3,resource:{buffer:c}},{binding:4,resource:{buffer:h}},{binding:5,resource:{buffer:z}},{binding:6,resource:{buffer:j}},{binding:7,resource:{buffer:L}}]})));let o=0,P=0,R=null,T=null,C=0;const Y=new Uint32Array(256/4*(4*A+1));function Z(t){o=0,P=0;for(const c of[...q,j,L])i.queue.writeBuffer(c,0,new Float32Array(c.size/4));t>C&&(R?.destroy(),C=t,R=y(t*U*4,G|V),T=[0,1].map(c=>i.createBindGroup({layout:a,entries:[{binding:0,resource:r},{binding:1,resource:{buffer:q[c]}},{binding:2,resource:{buffer:$}},{binding:3,resource:{buffer:R}}]})))}function ee(t){for(let b=0;b<A;b++)for(let p=0;p<4;p++)Y.set([o+b,p,0,0],256/4*(4*b+p));Y.set([0,0,t?P:0,0],256/4*4*A),i.queue.writeBuffer(K,0,Y);const c=i.createCommandEncoder(),h=c.beginComputePass();for(let b=0;b<A;b++){const p=(o+b)%2;h.setPipeline(oe),h.setBindGroup(1,g);for(let _=0;_<4;_++)h.setBindGroup(0,S[p][_],[256*(4*b+_)]),h.dispatchWorkgroups(U);b===0&&t&&(h.setPipeline(n),h.setBindGroup(0,T[1-p],[256*4*A]),h.dispatchWorkgroups(U))}h.end(),i.queue.submit([c.finish()]),o+=A,t&&P++}async function re(t,{record:c=!1}={}){const h=Math.round(t*u.fs),b=performance.now();for(let p=0;p<h;p++)ee(c),p%50===49&&await i.queue.onSubmittedWorkDone();return await i.queue.onSubmittedWorkDone(),performance.now()-b}async function te(){const t=i.createBuffer({size:P*U*4,usage:GPUBufferUsage.MAP_READ|B}),c=i.createCommandEncoder();c.copyBufferToBuffer(R,0,t,0,P*U*4),i.queue.submit([c.finish()]),await t.mapAsync(GPUMapMode.READ);const h=new Float32Array(t.getMappedRange()),b=new Float64Array(P);for(let p=0;p<P;p++){let _=0;for(let se=0;se<U;se++)_+=h[p*U+se];b[p]=_}return t.unmap(),t.destroy(),b}const ae=f.info??{};return{n:s,dt:u.dt,every:O,reset:Z,run:re,eeg:te,adapter:{vendor:ae.vendor,architecture:ae.architecture},device:i}}async function ge(E=""){const v=await(await fetch(`${E}anatomy/cortex-modes.json`)).json(),f=await(await fetch(`${E}anatomy/cortex-modes.bin`)).arrayBuffer(),u=s=>s.type==="f32"?new Float32Array(f,s.offset,s.length):new Int8Array(f,s.offset,s.length),e=Object.fromEntries(Object.entries(v.layout).map(([s,l])=>[s,u(l)]));return{meta:v,arr:e}}function ce(E){let v=E>>>0,f=null;const u=()=>{v=v+1831565813>>>0;let e=v;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return()=>{if(f!==null){const l=f;return f=null,l}const e=Math.sqrt(-2*Math.log(u()+1e-300)),s=2*Math.PI*u();return f=e*Math.sin(s),e*Math.cos(s)}}function pe(E,{seed:v=1}={}){const{meta:f,arr:u}=E,e=f.modes,s=f.vertices,l=f.dt,k=f.delaySteps,i=k+2,O=Math.round(1/(f.fs*l)),G=Float64Array.from(u.lambda),B=Float64Array.from(u.weights),V=u.scale,y=u.modes,m=f.gains,q=f.alpha,F=f.beta,z=q*F,j=q+F,L=f.gamma,ne=L*L,ie=f.re**2;let M,W,$,d,H;const w=[0,1,2,3].map(()=>new Float64Array(8*e)),x=new Float64Array(8*e),N=new Float64Array(e),A=new Float32Array(s),K=new Float32Array(e),U=new Float64Array(e);{let a=0;for(let n=0;n<e;n++){let g=0;for(let r=0;r<s;r++)g+=y[r*e+n];U[n]=g*V[n]/s,a+=U[n]**2}a=Math.sqrt(a)||1;for(let n=0;n<e;n++)U[n]/=a}let I=null;function J(){M=new Float64Array(8*e),W=new Float64Array(i*e),$=new Float64Array(i*e),d=0,H=ce(v)}J();function D(a,n,g,r,S){for(let o=0;o<e;o++){const P=a[o],R=a[e+o],T=a[2*e+o],C=a[3*e+o],Y=a[4*e+o],Z=a[5*e+o],ee=a[6*e+o],re=a[7*e+o],te=(1-S)*W[g+o]+S*W[r+o],ae=(1-S)*$[g+o]+S*$[r+o];n[o]=R,n[e+o]=ne*(T-P-ie*G[o]*P)-2*L*R,n[2*e+o]=C,n[3*e+o]=z*(m.ee*P+m.ei*T+m.es*ae-T)-j*C,n[4*e+o]=Z,n[5*e+o]=z*(m.se*te+m.sr*ee+m.sn*N[o]-Y)-j*Z,n[6*e+o]=re,n[7*e+o]=z*(m.re*te+m.rs*Y-ee)-j*re}}function X(){const a=((d-k)%i+i)%i*e,n=((d-k+1)%i+i)%i*e;for(let r=0;r<e;r++)N[r]=H()/Math.sqrt(l);if(I){const r=I(d*l);for(let S=0;S<e;S++)N[S]+=r*U[S]}D(M,w[0],a,n,0);for(let r=0;r<8*e;r++)x[r]=M[r]+l/2*w[0][r];D(x,w[1],a,n,.5);for(let r=0;r<8*e;r++)x[r]=M[r]+l/2*w[1][r];D(x,w[2],a,n,.5);for(let r=0;r<8*e;r++)x[r]=M[r]+l*w[2][r];D(x,w[3],a,n,1);for(let r=0;r<8*e;r++)M[r]+=l/6*(w[0][r]+2*w[1][r]+2*w[2][r]+w[3][r]);const g=(d+1)%i*e;for(let r=0;r<e;r++)W[g+r]=M[r],$[g+r]=M[4*e+r]}function Q(){for(let a=0;a<e;a++)K[a]=M[a]*V[a];for(let a=0,n=0;a<s;a++,n+=e){let g=0;for(let r=0;r<e;r++)g+=K[r]*y[n+r];A[a]=g}return A}function oe(a,{record:n=!1,frames:g=60}={}){const r=Math.round(a/l),S=Math.round(1/(g*l)),o=n?new Float64Array(Math.floor(r/O)):null,P=performance.now();for(let R=0;R<r;R++){if(X(),n&&d%O===0&&d/O<o.length){let T=0;for(let C=0;C<e;C++)T+=B[C]*M[C];o[d/O]=T}g&&d%S===0&&Q(),d++}return{wallMs:performance.now()-P,eeg:o}}return{n:s,K:e,dt:l,every:O,reset:J,run:oe,rebuild:Q,field:A,get t(){return d*l},setDrive(a){I=a??null},eeg(){let a=0;for(let n=0;n<e;n++)a+=B[n]*M[n];return a}}}export{pe as a,ge as b,le as c,de as l};
