const r=t=>String(t??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);let p=null;const l=()=>p??=fetch(new URL("./model/first-steps.json",document.baseURI)).then(t=>t.ok?t.json():null).catch(()=>null),d=`
.first-aid { display: inline-flex; align-items: center; gap: 10px; margin: 0; padding: 0; border: 0; background: none; color: #f3ead0;
  font: 700 11px/1.2 'Space Mono', monospace; letter-spacing: .08em; cursor: pointer; text-align: left; width: auto; }
.first-aid__cross { position: relative; flex: 0 0 auto; width: 44px; height: 44px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #ff6b8a, #d81b4a 70%);
  box-shadow: 0 0 0 3px rgba(255,255,255,.85), 0 0 22px rgba(255,59,120,.55); animation: first-aid-pulse 2.4s ease-in-out infinite; }
.first-aid__cross::before, .first-aid__cross::after { content: ''; position: absolute; left: 50%; top: 50%; background: #fff; border-radius: 2px; transform: translate(-50%, -50%); }
.first-aid__cross::before { width: 22px; height: 7px; }
.first-aid__cross::after { width: 7px; height: 22px; }
.first-aid:hover .first-aid__cross, .first-aid:focus-visible .first-aid__cross { animation: none; transform: scale(1.08); box-shadow: 0 0 0 3px #fff, 0 0 30px rgba(255,59,120,.85); }
.first-aid__words small { display: block; font-weight: 400; letter-spacing: .02em; opacity: .7; }
.first-aid--small .first-aid__cross { width: 30px; height: 30px; }
.first-aid--small .first-aid__cross::before { width: 15px; height: 5px; }
.first-aid--small .first-aid__cross::after { width: 5px; height: 15px; }
@keyframes first-aid-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.07); } }
@media (prefers-reduced-motion: reduce) { .first-aid__cross { animation: none; } }
.first-steps { position: fixed; inset: 0; z-index: 100001; display: grid; place-items: center; padding: 20px; background: rgba(2,4,10,.72); backdrop-filter: blur(6px); }
.first-steps__card { position: relative; width: min(760px, 100%); max-height: calc(100vh - 40px); overflow-y: auto; padding: 26px 28px 20px; border: 1px solid #ff6b8a;
  border-radius: 14px; background: #0b0f1d; color: #e8eefc; font: 12px/1.5 'Space Mono', monospace; box-shadow: 0 0 60px rgba(255,59,120,.22); }
.first-steps__card h2 { display: flex; align-items: center; gap: 12px; margin: 0 0 6px; font-size: 18px; letter-spacing: .08em; color: #fff; }
.first-steps__say { margin: 0 0 16px; color: rgba(232,238,252,.75); }
.first-steps__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; counter-reset: step; }
.first-steps__list li { display: grid; grid-template-columns: 34px 1fr auto; gap: 4px 12px; align-items: center; padding: 10px 12px; border-radius: 10px;
  background: rgba(255,255,255,.035); border: 1px solid rgba(255,255,255,.07); counter-increment: step; }
.first-steps__list li::before { content: counter(step); grid-row: span 2; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%;
  background: #ff6b8a; color: #0b0f1d; font-weight: 700; }
.first-steps__list b { color: #fff; letter-spacing: .06em; }
.first-steps__list small { grid-column: 2; color: rgba(232,238,252,.55); }
.first-steps__list p { grid-column: 2; margin: 0; color: rgba(232,238,252,.85); }
.first-steps__list a { grid-row: 1 / span 3; grid-column: 3; padding: 7px 12px; border-radius: 18px; border: 1px solid #14e5ff; color: #14e5ff; text-decoration: none;
  font-weight: 700; white-space: nowrap; }
.first-steps__list a:hover, .first-steps__list a:focus-visible { background: #14e5ff; color: #0b0f1d; }
.first-steps__ask { margin: 16px 0 0; color: rgba(232,238,252,.75); }
.first-steps__close { position: absolute; top: 12px; right: 14px; width: auto; padding: 6px 10px; border: 1px solid rgba(255,255,255,.3); border-radius: 16px;
  background: none; color: #e8eefc; font: 700 11px 'Space Mono', monospace; cursor: pointer; }
`;function o(){if(document.getElementById("first-steps-css"))return;const t=document.createElement("style");t.id="first-steps-css",t.textContent=d,document.head.append(t)}function c(t){try{sessionStorage.setItem("zusf-abstract-acknowledged","true")}catch{}const e=new URL(t,location.href);e.pathname===location.pathname&&e.search===location.search?(location.hash=e.hash,location.reload()):location.assign(e.href)}let s=null;async function f(){o();const t=await l();!t||s||(s=document.createElement("div"),s.className="first-steps",s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.setAttribute("aria-label",t.title),s.innerHTML=`<section class="first-steps__card">
    <button type="button" class="first-steps__close ui-own" data-close title="Close (Esc)">CLOSE ✕</button>
    <h2><span class="first-aid__cross" aria-hidden="true" style="width:30px;height:30px;animation:none"></span>${r(t.title)}</h2>
    <p class="first-steps__say">${r(t.say)}</p>
    <ol class="first-steps__list">${t.steps.map(e=>`<li><b>${r(e.title)}</b><p>${r(e.what)}</p><small>${r(e.where)}</small>${e.href?`<a href="${r(e.href)}" data-step title="${r(e.title)}: ${r(e.where)}">GO ▸</a>`:""}</li>`).join("")}</ol>
    ${t.ask?`<p class="first-steps__ask">${r(t.ask)}</p>`:""}</section>`,document.body.append(s),s.querySelector("[data-close]").focus(),s.addEventListener("click",e=>{const i=e.target.closest("[data-step]");if(i){e.preventDefault(),e.stopPropagation(),c(i.getAttribute("href"));return}(e.target.closest("[data-close]")||e.target===s)&&n()}))}function n(){s?.remove(),s=null}addEventListener("keydown",t=>{t.key==="Escape"&&s&&(t.preventDefault(),t.stopPropagation(),n())},!0);function u({small:t=!1,label:e=!0}={}){o();const i=document.createElement("button");return i.type="button",i.className=`first-aid ui-own${t?" first-aid--small":""}`,i.title="FIRST AID: where to start, the first steps, each one click",i.setAttribute("aria-label","First aid: where to start"),i.innerHTML=`<span class="first-aid__cross" aria-hidden="true"></span>${e?'<span class="first-aid__words">FIRST AID<small>new here? where to start</small></span>':""}`,i.addEventListener("click",a=>{a.preventDefault(),a.stopPropagation(),f()}),i}export{u as f};
