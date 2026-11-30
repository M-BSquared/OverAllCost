"use strict";var de=Object.create;var X=Object.defineProperty;var pe=Object.getOwnPropertyDescriptor;var ue=Object.getOwnPropertyNames;var me=Object.getPrototypeOf,ge=Object.prototype.hasOwnProperty;var he=(n,a,p,u)=>{if(a&&typeof a=="object"||typeof a=="function")for(let m of ue(a))!ge.call(n,m)&&m!==p&&X(n,m,{get:()=>a[m],enumerable:!(u=pe(a,m))||u.enumerable});return n};var z=(n,a,p)=>(p=n!=null?de(me(n)):{},he(a||!n||!n.__esModule?X(p,"default",{value:n,enumerable:!0}):p,n));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const t=require("solid-js/web"),ve=require("effect"),v=require("@opencode/plugin/gui"),c=require("solid-js"),fe=`<svg
  class="lucide lucide-coins"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" />
  <path d="M15 6h1v4" />
  <path d="m6.134 14.768.866-.5 2 3.464" />
  <circle cx="16" cy="8" r="6" />
</svg>
`,we=`<svg
  class="lucide lucide-calendar-days"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v3" />
  <path d="M16 2v3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18" />
  <path d="M8 13h.01" />
  <path d="M12 13h.01" />
  <path d="M16 13h.01" />
  <path d="M8 17h.01" />
  <path d="M12 17h.01" />
  <path d="M16 17h.01" />
</svg>
`,be=`<svg
  class="lucide lucide-message-square-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
  <path d="M7 11h10" />
  <path d="M7 15h6" />
  <path d="M7 7h8" />
</svg>
`,xe=`<svg
  class="lucide lucide-bot"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 8V4H8" />
  <rect width="16" height="12" x="4" y="8" rx="2" />
  <path d="M2 14h2" />
  <path d="M20 14h2" />
  <path d="M15 13v2" />
  <path d="M9 13v2" />
</svg>
`;var ye=t.template("<div class=overall-costs-models-tabs><button type=button></button><button type=button>"),$e=t.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),Ce=t.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),Se=t.template("<span class=overall-costs-model-sub>in <!> · out "),Me=t.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),_e=t.template("<div class=overall-costs-models>"),ke=t.template("<div><span>"),R=t.template("<div class=overall-costs-row><span class=overall-costs-lbl></span><span class=overall-costs-val>"),Ie=t.template('<div class="overall-costs-row overall-costs-row--hoverable"><span class=overall-costs-lbl></span><span class=overall-costs-val>'),Ee=t.template("<div>"),Te=t.template("<div class=overall-costs-models style=position:fixed;top:auto;right:auto>"),Pe=t.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),De=t.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const Le=new Set(["USD","EUR","GBP","JPY","CNY"]),ze=n=>n==="USD"?a=>"$"+new Intl.NumberFormat("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(a,0)):a=>new Intl.NumberFormat("de-DE",{style:"currency",currency:n}).format(Math.max(a,0)),Q=1e3,O=v.Ipc.define({id:"mb-squared.overall-cost.devlog",methods:{log:{input:ve.Schema.String}}});async function Z(n,a){const p=n,u=p.session?.stats??p.experimental?.session?.stats;if(typeof u!="function")throw new Error("session stats API not available");return u.call(p,a===void 0?void 0:{from:a})}const Re=`
.overall-costs-card {
  /* Im Layoutfluss unten im Fenster - reserviert Platz, überlappt nie den Chat. */
  margin-left: auto;
  width: max-content;
  max-width: 100%;
  position: relative;
  padding: 2px 14px 4px;
  border-radius: 12px;
  background: rgba(16, 16, 20, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: rgb(240, 240, 244);
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.01em;
  pointer-events: none;
}
/* Horizontale Variante: eine Leiste unter dem Chat */
.overall-costs-card--bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-start;
  text-align: left;
  gap: 16px;
  width: 100%;
  margin-left: 0;
  margin-right: auto;
  padding: 5px 14px;
  border-radius: 10px;
}
.overall-costs-card--bar.overall-costs-align-right {
  justify-content: flex-end;
  text-align: right;
  margin-left: auto;
  margin-right: 0;
}
.overall-costs-card--bar .overall-costs-row {
  display: flex;
  flex: 0 0 auto;
  margin: 0;
  border: none;
  padding: 0;
  gap: 6px;
}
.overall-costs-card--bar .overall-costs-val {
  margin-left: 0;
  text-align: left;
  min-width: 0;
}
.overall-costs-card--bar .overall-costs-row + .overall-costs-row {
  border-top: none;
  border-left: 1px solid rgba(255, 255, 255, 0.1);
  padding-left: 14px;
  /* Abstand durch den Systemabstand (Anordnung) */
  margin-top: 0;
}
.overall-costs-card--bar .overall-costs-head {
  border-bottom: none;
  border-right: 1px solid rgba(255, 255, 255, 0.12);
  padding: 0 12px 0 0;
}
.overall-costs-head {
  display: flex;
  align-items: center;
  gap: 8px;
  pointer-events: auto;
  padding: 4px 0;
  font-size: 10px;
  line-height: 14px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgb(240, 240, 244);
  color: rgba(240, 240, 244, 0.55);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
/* Mini-Panel: benutzte Modelle beim Hover über den "Costs"-Titel —
   gleiche Skalierung und Optik wie die aufgeklappte Pill-Card, Text LINKSBÜNDIG,
   an der CARD-Ebene ausgerichtet (keine baumartige Einrückung unter dem Titel). */
.overall-costs-models {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  width: max-content;
  min-width: 224px;
  max-width: min(420px, calc(100vw - 24px));
  max-height: 240px;
  overflow: auto;
  padding: 3px 12px 6px;
  border-radius: 12px;
  background: rgba(16, 16, 20, 0.97);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.45);
  color: rgb(240, 240, 244);
  font-size: 12px;
  line-height: 17px;
  letter-spacing: 0;
  text-transform: none;
  text-align: left;
  backdrop-filter: blur(10px);
  z-index: 65;
}
/* Models-Panel links neben der Pill-Card (Populär-Kontext): vertikal ausgerichtet */
.overall-costs-head--side .overall-costs-models,
.overall-costs-card--popup .overall-costs-models {
  top: -3px;
  left: auto;
  bottom: auto;
  right: calc(100% + 8px);
}
/* hlines zwischen den Modellen - wie in der Cost-Card */
.overall-costs-models .overall-costs-row + .overall-costs-row {
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
.overall-costs-models .overall-costs-row {
  padding: 6px 0;
  gap: 10px;
}
.overall-costs-models .overall-costs-lbl {
  flex: 1 1 auto;
  min-width: 0;
  text-align: left;
  opacity: 0.92;
}
.overall-costs-models .overall-costs-val {
  margin-left: auto;
  text-align: right;
  min-width: 74px;
  font-weight: 700;
}
.overall-costs-models .overall-costs-more {
  text-align: left;
}
/* Tab-Leiste im Modelle-Panel: Total | Today */
.overall-costs-models-tabs {
  display: flex;
  gap: 4px;
  padding: 2px 12px 8px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}
.overall-costs-models-tabs button {
  appearance: none;
  background: transparent;
  border: none;
  color: rgba(240, 240, 244, 0.6);
  font: inherit;
  font-size: 10px;
  line-height: 14px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 3px 10px;
  border-radius: 999px;
  cursor: pointer;
}
.overall-costs-models-tabs button:hover {
  color: rgba(240, 240, 244, 0.85);
}
.overall-costs-models-tabs button[data-active="true"] {
  background: rgba(255, 255, 255, 0.1);
  color: rgb(240, 240, 244);
}
.overall-costs-models-none {
  opacity: 0.6;
  font-size: 11px;
}
/* Heute-Reihe: hover-fähig, um das Modelle-Panel aufzumachen */
.overall-costs-row--hoverable {
  pointer-events: auto;
  cursor: default;
}
.overall-costs-models .overall-costs-row + .overall-costs-row {
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
.overall-costs-head--up .overall-costs-models {
  top: auto;
  bottom: calc(100% + 6px);
}
.overall-costs-model-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 280px;
}
.overall-costs-model-label {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}
.overall-costs-model-sub {
  font-size: 10px;
  line-height: 12px;
  opacity: 0.62;
  font-variant-numeric: tabular-nums;
}
.overall-costs-more {
  opacity: 0.6;
  font-size: 10px;
  line-height: 14px;
}
.overall-costs-head svg {
  flex: none;
  opacity: 0.9;
}
.overall-costs-card--popup {
  position: fixed;
  right: 10px;
  bottom: 154px;
  z-index: 60;
  width: max-content;
  min-width: 224px;
  max-width: calc(100vw - 24px);
  padding: 3px 12px 6px;
  font-size: 12px;
  line-height: 17px;
  background: rgba(14, 14, 18, 0.94);
  border-radius: 12px;
  margin-left: 0;
  margin-right: 10px;
  pointer-events: auto;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.45);
}
.overall-costs-card--popup .overall-costs-head {
  font-size: 10px;
  padding: 5px 0 4px;
}
.overall-costs-card--popup .overall-costs-row {
  padding: 6px 0;
  gap: 10px;
}
.overall-costs-card--popup .overall-costs-lbl {
  flex: 1 1 auto;
}
.overall-costs-card--popup .overall-costs-val {
  min-width: 74px;
  font-weight: 700;
}
.overall-costs-backdrop {
  position: fixed;
  inset: 0;
  z-index: 59;
  background: transparent;
}
.overall-costs-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
}
.overall-costs-row + .overall-costs-row {
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
.overall-costs-row svg {
  flex: none;
  opacity: 0.95;
}
.overall-costs-lbl {
  opacity: 0.88;
}
.overall-costs-val {
  margin-left: auto;
  text-align: right;
  min-width: 74px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
`,Oe=v.Plugin.define({icons:{coins:fe,calendar:we,session:be,bot:xe},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.session":"Session","costs.agents":"Agents","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.session":"Session","costs.agents":"Agenten","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.session":"Session","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.session":"Sesión","costs.agents":"Agentes","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…"}},setup(n){const a=e=>{try{n.main(O).log(`${new Date().toISOString()} ${e}`)}catch{try{setTimeout(()=>{try{n.main(O).log(`${new Date().toISOString()} RETRY ${e}`)}catch{}},5e3)}catch{}}},p=(n.options??{}).display==="card"?"card":(n.options??{}).display==="pill"?"pill":"auto",u=(n.options??{}).cardStyle==="table"?"table":"bar",m=(n.options??{}).align==="left"?"left":"right",k=n.options??{},I=typeof k.models=="number"&&k.models>=1?Math.floor(k.models):6,ee=(n.options??{}).tokens===!0,A=e=>e>=1e9?(e/1e9).toFixed(2).replace(".",",")+"Mrd.":e>=1e6?(e/1e6).toFixed(1).replace(".",",")+"M":e>=1e3?(e/1e3).toFixed(e<1e4?1:0).replace(".",",")+"k":String(Math.round(e)),N=`overall-costs-card${u==="bar"?` overall-costs-card--bar${m==="right"?" overall-costs-align-right":""}`:""}`,E=(n.options??{}).currency,F=typeof E=="string"&&Le.has(E.toUpperCase())?E.toUpperCase():"USD",f=ze(F);a(`setup startet (id=${n.id}, display=${p}, cardStyle=${u}, currency=${F})`);const[g,te]=c.createSignal({total:-1,today:-1,models:[],todayModels:[]});let j=!1;const[T,oe]=c.createSignal(window.innerWidth<Q),H=()=>{oe(window.innerWidth<Q),y(void 0)};window.addEventListener("resize",H);const se=()=>p==="card"||p==="auto"&&!T(),B=()=>p==="pill"||p==="auto"&&T(),K=()=>{const e=n.sessions.current?.();if(!e?.id)return;const l=e.server?.data?.session?.cost?.(e.id);return typeof l=="number"?l:void 0},U=()=>{const e=n.sessions.current?.();if(!e?.id)return;const s=e.server?.data;if(typeof s?.session?.list!="function")return;const l=s.session.list()??[];let o=0,r=0;const i=[];for(const d of l)!d||d.parentID!==e.id||e.projectID&&d.projectID&&d.projectID!==e.projectID||(o+=1,typeof d.cost=="number"&&(r+=d.cost),d.agent&&o<=3&&i.push(d.agent));return{count:o,cost:r,agents:i}},P=async()=>{try{const e=new Date;e.setHours(0,0,0,0);const[s,l]=await Promise.all([Z(n.client),Z(n.client,e.getTime())]);if(te({total:Number(s?.cost??0),today:Number(l?.cost??0),models:s?.models??[],todayModels:l?.models??[]}),!j){j=!0;const o=g(),r=K();a(`stats ok: gesamt=${o.total.toFixed(2)} heute=${o.today.toFixed(2)} session=${r?.toFixed(2)??"?"} modelle=${(o.models??[]).length}`)}return!0}catch(e){return a(`stats FEHLER: ${e instanceof Error?e.message:String(e)}`),!1}};(async()=>{for(let e=0;e<12;e+=1){if(await P())return;await new Promise(s=>setTimeout(s,5e3))}})();const ne=setInterval(()=>{P()},6e4);v.createKeyed(()=>n.servers.get("sidecar")?.data,e=>e?c.onCleanup(e.on("session.execution.succeeded",()=>{P()})):void 0),n.add(v.Style,Re);const[x,D]=c.createSignal(!1),[S,y]=c.createSignal(void 0),[h,L]=c.createSignal("total");let w;const M=(e,s,l)=>{if(window.clearTimeout(w),L(e),l){x()||a(`panel: öffnen (inline, tab=${e})`),y(void 0),D(!0);return}const o=(s??void 0)?.getBoundingClientRect();if(!o){a("panel: öffnen ohne Anker — verweigert");return}const r=Math.max(8,Math.min(o.left,window.innerWidth-8-340));y({left:r,bottom:Math.max(8,window.innerHeight-o.top+12)}),x()||a(`panel: öffnen (portal @r.top=${Math.round(o.top)}, tab=${e})`),D(!0)},re=()=>{window.clearTimeout(w),w=window.setTimeout(()=>{a("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),D(!1),y(void 0)},600)};c.onCleanup(()=>{window.clearTimeout(w),y(void 0)});const $=e=>{const s=e==="today"?g().todayModels:g().models,l=new Map;for(const o of s??[]){const r=String(o?.model?.id??"?"),i=l.get(r)??{id:r,cost:0,input:0,output:0};typeof o?.cost=="number"&&(i.cost+=o.cost);const d=o?.tokens;typeof d?.input=="number"&&(i.input+=d.input),typeof d?.output=="number"&&(i.output+=d.output),l.set(r,i)}return[...l.values()].sort((o,r)=>r.cost-o.cost)},le=()=>(()=>{var e=ye(),s=e.firstChild,l=s.nextSibling;return s.$$click=()=>L(o=>o==="total"?"today":"total"),t.insert(s,()=>n.t("costs.total")),l.$$click=()=>L(o=>o==="today"?"total":"today"),t.insert(l,()=>n.t("costs.today")),t.effect(o=>{var r=h()==="total",i=h()==="today";return r!==o.e&&t.setAttribute(s,"data-active",o.e=r),i!==o.t&&t.setAttribute(l,"data-active",o.t=i),o},{e:void 0,t:void 0}),e})(),ae=()=>t.createComponent(c.Show,{get when(){return $(h()).length>0},get fallback(){return(()=>{var e=Ce(),s=e.firstChild;return t.insert(s,()=>n.t("costs.models.none")),e})()},get children(){return[t.createComponent(c.For,{get each(){return $(h()).slice(0,I)},children:e=>(()=>{var s=Me(),l=s.firstChild,o=l.firstChild,r=l.nextSibling;return t.insert(o,()=>e.id),t.insert(l,t.createComponent(c.Show,{get when(){return ee&&e.input+e.output>0},get children(){var i=Se(),d=i.firstChild,C=d.nextSibling;return C.nextSibling,t.insert(i,()=>A(e.input),C),t.insert(i,()=>A(e.output),null),i}}),null),t.insert(r,()=>f(e.cost)),s})()}),t.createComponent(c.Show,{get when(){return $(h()).length>I},get children(){var e=$e(),s=e.firstChild,l=s.firstChild,o=l.nextSibling;return o.nextSibling,t.insert(s,()=>$(h()).length-I,o),t.insert(s,()=>n.t("costs.models.more"),null),e}})]}}),q=()=>[t.createComponent(le,{}),t.createComponent(ae,{})];let b=!1;const ie=(e,s)=>{const o=[];for(const r of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])o.push(r.getBoundingClientRect());return o.some(r=>e>=r.left-12&&e<=r.right+12&&s>=r.top-12&&s<=r.bottom+12)},W=e=>{if(!x()&&!S()){b&&(window.clearTimeout(w),b=!1);return}if(ie(e.clientX,e.clientY)){b&&(window.clearTimeout(w),b=!1);return}b||re()};document.addEventListener("mousemove",W),c.onCleanup(()=>{document.removeEventListener("mousemove",W),b=!1});const Y=e=>(()=>{var s=ke(),l=s.firstChild;return s.addEventListener("mouseenter",o=>{e.inline?M("total",void 0,!0):M("total",o.currentTarget)}),t.insert(s,t.createComponent(n.ui.Icon,{get name(){return n.icons.coins},size:"small"}),l),t.insert(l,()=>n.t("costs.title")),t.insert(s,t.createComponent(c.Show,{get when(){return t.memo(()=>!!(e.inline&&x()))()&&$(h()).length>=0},get children(){var o=_e();return o.addEventListener("mouseenter",()=>showModels()),t.insert(o,t.createComponent(q,{})),o}}),null),t.effect(()=>t.className(s,"overall-costs-head"+(e.up?" overall-costs-head--up":"")+(e.side?" overall-costs-head--side":""))),s})();function G(e={}){c.createEffect(()=>{const o=g(),r=U();a(`card-update[${p}]: gesamt=${o.total<0?"-1(lädt)":o.total.toFixed(2)} heute=${o.today<0?"?":o.today.toFixed(2)} agenten=${r!==void 0?`${r.count}($${r.cost.toFixed(2)})`:"-"}`)});const s=()=>K(),l=()=>U();return[(()=>{var o=R(),r=o.firstChild,i=r.nextSibling;return t.insert(o,t.createComponent(n.ui.Icon,{get name(){return n.icons.coins},size:"small"}),r),t.insert(r,()=>n.t("costs.total")),t.insert(i,()=>f(g().total)),o})(),(()=>{var o=Ie(),r=o.firstChild,i=r.nextSibling;return o.addEventListener("mouseenter",d=>{e.inline?M("today",void 0,!0):M("today",d.currentTarget)}),t.insert(o,t.createComponent(n.ui.Icon,{get name(){return n.icons.calendar},size:"small"}),r),t.insert(r,()=>n.t("costs.today")),t.insert(i,()=>f(g().today)),o})(),t.createComponent(c.Show,{get when(){return s()!==void 0},get children(){var o=R(),r=o.firstChild,i=r.nextSibling;return t.insert(o,t.createComponent(n.ui.Icon,{get name(){return n.icons.session},size:"small"}),r),t.insert(r,()=>n.t("costs.session")),t.insert(i,()=>f(s())),o}}),t.createComponent(c.Show,{get when(){return t.memo(()=>l()!==void 0)()&&l().count>0},get children(){var o=R(),r=o.firstChild,i=r.nextSibling;return t.insert(o,t.createComponent(n.ui.Icon,{get name(){return n.icons.bot},size:"small"}),r),t.insert(r,()=>n.t("costs.agents"),null),t.insert(r,(()=>{var d=t.memo(()=>l().count>1);return()=>d()?` (${l().count})`:""})(),null),t.insert(i,()=>f(l().cost)),o}})]}const[ce,_]=c.createSignal(!1),V=e=>{e.key==="Escape"&&_(!1)};document.addEventListener("keydown",V,!0),c.onCleanup(()=>{document.removeEventListener("keydown",V,!0),_(!1)}),n.add(v.Slot,()=>se()?{at:"window.bottom",order:20,render:()=>[t.createComponent(c.Show,{get when(){return g().total>=0},get fallback(){return(()=>{var e=Pe(),s=e.firstChild,l=s.firstChild;return t.className(e,N),t.insert(l,()=>n.t("costs.loading")),e})()},get children(){var e=Ee();return t.className(e,N),t.insert(e,t.createComponent(Y,{up:!0}),null),t.insert(e,t.createComponent(G,{}),null),e}}),t.createComponent(c.Show,{get when(){return S()},get children(){return t.createComponent(t.Portal,{get children(){var e=Te();return e.addEventListener("mouseenter",()=>{x()||a("panel: mouseenter NACH hide — Race erkannt"),showModels()}),t.insert(e,t.createComponent(q,{})),t.effect(s=>{var l=`${S().left}px`,o=`${S().bottom}px`;return l!==s.e&&t.setStyleProperty(e,"left",s.e=l),o!==s.t&&t.setStyleProperty(e,"bottom",s.t=o),s},{e:void 0,t:void 0}),e}})}})]}:void 0),n.add(v.ComposerPill,()=>{if(B())return{id:"overall",order:60,show:e=>{const s=g();if(!(s.total<0))return{icon:n.icons.coins,label:`${f(s.total)}`,title:n.t("costs.summary.title"),run:()=>_(l=>!l)}}}}),n.add(v.Slot,()=>B()?{at:"window.bottom",order:21,render:()=>t.createComponent(c.Show,{get when(){return ce()},get children(){return t.createComponent(t.Portal,{get children(){var e=De(),s=e.firstChild;return e.$$click=()=>_(!1),s.$$click=l=>l.stopPropagation(),t.insert(s,t.createComponent(Y,{side:!0,inline:!0}),null),t.insert(s,t.createComponent(G,{inline:!0}),null),e}})}})}:void 0),a("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const J=e=>{try{const s=[...document.querySelectorAll(".overall-costs-card")],l=s.map((o,r)=>{const i=o.getBoundingClientRect(),d=getComputedStyle(o),C=o.firstElementChild;return`#${r} ${Math.round(i.width)}x${Math.round(i.height)}@(${Math.round(i.x)},${Math.round(i.y)}) justify=${d.justifyContent} firstX=${C?Math.round(C.getBoundingClientRect().x):"?"} text="${(o.textContent??"").slice(0,50)}"`}).join(" ; ");a(`DOM[${e}]: ${s.length} Karte(n): ${l||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${T()} modus=${p}`)}catch(s){a(`DOM[${e}]: Messung fehlerhaft: ${s instanceof Error?s.message:String(s)}`)}};return window.setTimeout(()=>J("4s"),4e3),window.setTimeout(()=>J("12s"),12e3),c.onCleanup(()=>window.removeEventListener("resize",H)),()=>clearInterval(ne)},main(n){const a="/tmp/opencode/overall-costs-eval.log",p="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then(u=>{u.appendFileSync(a,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then(u=>{u.appendFileSync(p,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}n.provide(O,{log:u=>{try{import("node:fs").then(m=>{m.appendFileSync(p,`${u}
`)})}catch{}}})}});t.delegateEvents(["click"]);exports.default=Oe;
