"use strict";var we=Object.create;var se=Object.defineProperty;var be=Object.getOwnPropertyDescriptor;var xe=Object.getOwnPropertyNames;var ye=Object.getPrototypeOf,$e=Object.prototype.hasOwnProperty;var Me=(n,i,u,m)=>{if(i&&typeof i=="object"||typeof i=="function")for(let v of xe(i))!$e.call(n,v)&&v!==u&&se(n,v,{get:()=>i[v],enumerable:!(m=be(i,v))||m.enumerable});return n};var H=(n,i,u)=>(u=n!=null?we(ye(n)):{},Me(i||!n||!n.__esModule?se(u,"default",{value:n,enumerable:!0}):u,n));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const t=require("solid-js/web"),Se=require("effect"),x=require("@opencode/plugin/gui"),d=require("solid-js"),Ce=`<svg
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
`,ke=`<svg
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
`,_e=`<svg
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
`,Te=`<svg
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
`;var Ee=t.template("<div class=overall-costs-models-tabs><button type=button></button><button type=button></button><button type=button></button><button type=button>"),De=t.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),Ie=t.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),Ae=t.template("<span class=overall-costs-model-sub>in <!> · out "),Pe=t.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),Oe=t.template("<div class=overall-costs-models>"),Re=t.template("<div><span>"),Le=t.template("<div><span class=overall-costs-lbl></span><span class=overall-costs-val>"),Fe=t.template("<div>"),ze=t.template("<div class=overall-costs-models style=position:fixed;top:auto;right:auto>"),Ne=t.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),Be=t.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const je=new Set(["USD","EUR","GBP","JPY","CNY"]),He=n=>n==="USD"?i=>"$"+new Intl.NumberFormat("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(i,0)):i=>new Intl.NumberFormat("de-DE",{style:"currency",currency:n}).format(Math.max(i,0)),ne=1e3,W=x.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:Se.Schema.String}}});async function P(n,i){const u=n,m=u.session?.stats??u.experimental?.session?.stats;if(typeof m!="function")throw new Error("session stats API not available");return m.call(u,i===void 0?void 0:{from:i})}const We=`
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
`,Ke=x.Plugin.define({icons:{coins:Ce,calendar:ke,session:_e,bot:Te},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…"}},setup(n){const i=e=>{try{n.main(W).log(`${new Date().toISOString()} ${e}`)}catch{try{setTimeout(()=>{try{n.main(W).log(`${new Date().toISOString()} RETRY ${e}`)}catch{}},5e3)}catch{}}},u=(n.options??{}).display==="card"?"card":(n.options??{}).display==="pill"?"pill":"auto",m=(n.options??{}).cardStyle==="table"?"table":"bar",v=(n.options??{}).align==="left"?"left":"right",O=n.options??{},R=typeof O.models=="number"&&O.models>=1?Math.floor(O.models):6,re=(n.options??{}).tokens===!0,K=e=>e>=1e9?(e/1e9).toFixed(2).replace(".",",")+"Mrd.":e>=1e6?(e/1e6).toFixed(1).replace(".",",")+"M":e>=1e3?(e/1e3).toFixed(e<1e4?1:0).replace(".",",")+"k":String(Math.round(e)),U=`overall-costs-card${m==="bar"?` overall-costs-card--bar${v==="right"?" overall-costs-align-right":""}`:""}`,L=(n.options??{}).currency,Y=typeof L=="string"&&je.has(L.toUpperCase())?L.toUpperCase():"USD",F=He(Y);i(`setup startet (id=${n.id}, display=${u}, cardStyle=${m}, currency=${Y})`);const ae=new Set(["total","today","week","month","session","agents"]),w=n.options??{},z=e=>{const s=[];for(const r of e){if(typeof r!="string")continue;const o=r.trim().toLowerCase();ae.has(o)&&!s.includes(o)&&s.push(o)}return s.length>0?s:["total","today","session","agents"]};let y;Array.isArray(w.barStats)?y=z(w.barStats):typeof w.barStats=="string"&&w.barStats.length>0?y=z(w.barStats.split(/[,\s]+/)):w.barStat==="weekly"?y=["week","today","session","agents"]:w.barStat==="monthly"?y=["month","today","session","agents"]:y=z(["total","today","session","agents"]);const[g,le]=d.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let q=!1;const[N,ie]=d.createSignal(window.innerWidth<ne),G=()=>{ie(window.innerWidth<ne),C(void 0)};window.addEventListener("resize",G);const ce=()=>u==="card"||u==="auto"&&!N(),V=()=>u==="pill"||u==="auto"&&N(),B=()=>{const e=n.sessions.current?.();if(!e?.id)return;const r=e.server?.data?.session?.cost?.(e.id);return typeof r=="number"?r:void 0},$=()=>{const e=n.sessions.current?.();if(!e?.id)return;const s=e.server?.data;if(typeof s?.session?.list!="function")return;const r=s.session.list()??[];let o=0,a=0;const l=[];for(const c of r)!c||c.parentID!==e.id||e.projectID&&c.projectID&&c.projectID!==e.projectID||(o+=1,typeof c.cost=="number"&&(a+=c.cost),c.agent&&o<=3&&l.push(c.agent));return{count:o,cost:a,agents:l}},j=async()=>{try{const e=new Date;e.setHours(0,0,0,0);const s=new Date(e);s.setDate(e.getDate()-(e.getDay()+6)%7);const r=new Date(e.getFullYear(),e.getMonth(),1),[o,a,l,c]=await Promise.all([P(n.client),P(n.client,e.getTime()),P(n.client,s.getTime()),P(n.client,r.getTime())]),p=h=>h?.models??[];if(le({total:Number(o?.cost??0),today:Number(a?.cost??0),week:Number(l?.cost??0),month:Number(c?.cost??0),models:p(o),todayModels:p(a),weekModels:p(l),monthModels:p(c)}),!q){q=!0;const h=g(),A=B();i(`stats ok: gesamt=${h.total.toFixed(2)} heute=${h.today.toFixed(2)} session=${A?.toFixed(2)??"?"} modelle=${(h.models??[]).length}`)}return!0}catch(e){return i(`stats FEHLER: ${e instanceof Error?e.message:String(e)}`),!1}};(async()=>{for(let e=0;e<12;e+=1){if(await j())return;await new Promise(s=>setTimeout(s,5e3))}})();const de=setInterval(()=>{j()},6e4);x.createKeyed(()=>n.servers.get("sidecar")?.data,e=>e?d.onCleanup(e.on("session.execution.succeeded",()=>{j()})):void 0),n.add(x.Style,We);const[S,T]=d.createSignal(!1),[E,C]=d.createSignal(void 0),[f,k]=d.createSignal("total");let b;const J=()=>{window.clearTimeout(b),T(!0)},D=(e,s,r)=>{if(window.clearTimeout(b),k(e),r){S()||i(`panel: öffnen (inline, tab=${e})`),C(void 0),T(!0);return}const o=(s??void 0)?.getBoundingClientRect();if(!o){i("panel: öffnen ohne Anker — verweigert");return}const a=Math.max(8,Math.min(o.left,window.innerWidth-8-340));C({left:a,bottom:Math.max(8,window.innerHeight-o.top+12)}),S()||i(`panel: öffnen (portal @r.top=${Math.round(o.top)}, tab=${e})`),T(!0)},ue=()=>{window.clearTimeout(b),b=window.setTimeout(()=>{i("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),T(!1),C(void 0)},600)};d.onCleanup(()=>{window.clearTimeout(b),C(void 0)});const _=e=>{const s=e==="today"?g().todayModels:e==="week"?g().weekModels:e==="month"?g().monthModels:g().models,r=new Map;for(const o of s??[]){const a=String(o?.model?.id??"?"),l=r.get(a)??{id:a,cost:0,input:0,output:0};typeof o?.cost=="number"&&(l.cost+=o.cost);const c=o?.tokens;typeof c?.input=="number"&&(l.input+=c.input),typeof c?.output=="number"&&(l.output+=c.output),r.set(a,l)}return[...r.values()].sort((o,a)=>a.cost-o.cost)},pe=()=>(()=>{var e=Ee(),s=e.firstChild,r=s.nextSibling,o=r.nextSibling,a=o.nextSibling;return s.$$click=()=>k("total"),t.insert(s,()=>n.t("costs.total")),r.$$click=()=>k("month"),t.insert(r,()=>n.t("costs.month")),o.$$click=()=>k("week"),t.insert(o,()=>n.t("costs.week")),a.$$click=()=>k("today"),t.insert(a,()=>n.t("costs.today")),t.effect(l=>{var c=f()==="total",p=f()==="month",h=f()==="week",A=f()==="today";return c!==l.e&&t.setAttribute(s,"data-active",l.e=c),p!==l.t&&t.setAttribute(r,"data-active",l.t=p),h!==l.a&&t.setAttribute(o,"data-active",l.a=h),A!==l.o&&t.setAttribute(a,"data-active",l.o=A),l},{e:void 0,t:void 0,a:void 0,o:void 0}),e})(),me=()=>t.createComponent(d.Show,{get when(){return _(f()).length>0},get fallback(){return(()=>{var e=Ie(),s=e.firstChild;return t.insert(s,()=>n.t("costs.models.none")),e})()},get children(){return[t.createComponent(d.For,{get each(){return _(f()).slice(0,R)},children:e=>(()=>{var s=Pe(),r=s.firstChild,o=r.firstChild,a=r.nextSibling;return t.insert(o,()=>e.id),t.insert(r,t.createComponent(d.Show,{get when(){return re&&e.input+e.output>0},get children(){var l=Ae(),c=l.firstChild,p=c.nextSibling;return p.nextSibling,t.insert(l,()=>K(e.input),p),t.insert(l,()=>K(e.output),null),l}}),null),t.insert(a,()=>F(e.cost)),s})()}),t.createComponent(d.Show,{get when(){return _(f()).length>R},get children(){var e=De(),s=e.firstChild,r=s.firstChild,o=r.nextSibling;return o.nextSibling,t.insert(s,()=>_(f()).length-R,o),t.insert(s,()=>n.t("costs.models.more"),null),e}})]}}),X=()=>[t.createComponent(pe,{}),t.createComponent(me,{})];let M=!1;const ge=(e,s)=>{const o=[];for(const a of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])o.push(a.getBoundingClientRect());return o.some(a=>e>=a.left-12&&e<=a.right+12&&s>=a.top-12&&s<=a.bottom+12)},Q=e=>{if(!S()&&!E()){M&&(window.clearTimeout(b),M=!1);return}if(ge(e.clientX,e.clientY)){M&&(window.clearTimeout(b),M=!1);return}M||ue()};document.addEventListener("mousemove",Q),d.onCleanup(()=>{document.removeEventListener("mousemove",Q),M=!1});const Z=e=>(()=>{var s=Re(),r=s.firstChild;return s.addEventListener("mouseenter",o=>{e.inline?D("total",void 0,!0):D("total",o.currentTarget)}),t.insert(s,t.createComponent(n.ui.Icon,{get name(){return n.icons.coins},size:"small"}),r),t.insert(r,()=>n.t("costs.title")),t.insert(s,t.createComponent(d.Show,{get when(){return t.memo(()=>!!(e.inline&&S()))()&&_(f()).length>=0},get children(){var o=Oe();return o.addEventListener("mouseenter",()=>J()),t.insert(o,t.createComponent(X,{})),o}}),null),t.effect(()=>t.className(s,"overall-costs-head"+(e.up?" overall-costs-head--up":"")+(e.side?" overall-costs-head--side":""))),s})(),he={total:n.icons.coins,today:n.icons.calendar,week:n.icons.calendar,month:n.icons.calendar,session:n.icons.session,agents:n.icons.bot},ve={total:n.t("costs.total"),today:n.t("costs.today"),week:n.t("costs.week"),month:n.t("costs.month"),session:n.t("costs.session"),agents:n.t("costs.agents")};function ee(e={}){d.createEffect(()=>{const o=g(),a=$();i(`card-update[${u}]: gesamt=${o.total<0?"-1(lädt)":o.total.toFixed(2)} heute=${o.today<0?"?":o.today.toFixed(2)} agenten=${a!==void 0?`${a.count}($${a.cost.toFixed(2)})`:"-"}`)});const s=()=>e.stats&&e.stats.length>0?e.stats:["total","today","week","month","session","agents"],r=o=>{if(o==="today")return Math.max(g().today,0);if(o==="week")return Math.max(g().week,0);if(o==="month")return Math.max(g().month,0);if(o==="session"){const a=B();return typeof a=="number"?a:0}if(o==="agents"){const a=$();return a&&a.cost>0?a.cost:0}return Math.max(g().total,0)};return t.createComponent(d.For,{get each(){return s()},children:o=>{if(o==="session"&&B()===void 0||o==="agents"&&($()===void 0||$().count<=0))return;const a=o==="today"?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:l=>{e.inline?D("today",void 0,!0):D("today",l.currentTarget)}}:{class:"overall-costs-row"};return(()=>{var l=Le(),c=l.firstChild,p=c.nextSibling;return t.spread(l,a,!1,!0),t.insert(l,t.createComponent(n.ui.Icon,{get name(){return he[o]},size:"small"}),c),t.insert(c,()=>ve[o],null),t.insert(c,(()=>{var h=t.memo(()=>o==="agents"&&$().count>1);return()=>h()?` (${$().count})`:""})(),null),t.insert(p,()=>F(r(o))),l})()}})}const[fe,I]=d.createSignal(!1),te=e=>{e.key==="Escape"&&I(!1)};document.addEventListener("keydown",te,!0),d.onCleanup(()=>{document.removeEventListener("keydown",te,!0),I(!1)}),n.add(x.Slot,()=>ce()?{at:"window.bottom",order:20,render:()=>[t.createComponent(d.Show,{get when(){return g().total>=0},get fallback(){return(()=>{var e=Ne(),s=e.firstChild,r=s.firstChild;return t.className(e,U),t.insert(r,()=>n.t("costs.loading")),e})()},get children(){var e=Fe();return t.className(e,U),t.insert(e,t.createComponent(Z,{up:!0}),null),t.insert(e,t.createComponent(ee,{stats:y}),null),e}}),t.createComponent(d.Show,{get when(){return E()},get children(){return t.createComponent(t.Portal,{get children(){var e=ze();return e.addEventListener("mouseenter",()=>{S()||i("panel: mouseenter NACH hide — Race erkannt"),J()}),t.insert(e,t.createComponent(X,{})),t.effect(s=>{var r=`${E().left}px`,o=`${E().bottom}px`;return r!==s.e&&t.setStyleProperty(e,"left",s.e=r),o!==s.t&&t.setStyleProperty(e,"bottom",s.t=o),s},{e:void 0,t:void 0}),e}})}})]}:void 0),n.add(x.ComposerPill,()=>{if(V())return{id:"overall",order:60,show:e=>{const s=g();if(!(s.total<0))return{icon:n.icons.coins,label:`${F(s.total)}`,title:n.t("costs.summary.title"),run:()=>I(r=>!r)}}}}),n.add(x.Slot,()=>V()?{at:"window.bottom",order:21,render:()=>t.createComponent(d.Show,{get when(){return fe()},get children(){return t.createComponent(t.Portal,{get children(){var e=Be(),s=e.firstChild;return e.$$click=()=>I(!1),s.$$click=r=>r.stopPropagation(),t.insert(s,t.createComponent(Z,{side:!0,inline:!0}),null),t.insert(s,t.createComponent(ee,{inline:!0}),null),e}})}})}:void 0),i("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const oe=e=>{try{const s=[...document.querySelectorAll(".overall-costs-card")],r=s.map((o,a)=>{const l=o.getBoundingClientRect(),c=getComputedStyle(o),p=o.firstElementChild;return`#${a} ${Math.round(l.width)}x${Math.round(l.height)}@(${Math.round(l.x)},${Math.round(l.y)}) justify=${c.justifyContent} firstX=${p?Math.round(p.getBoundingClientRect().x):"?"} text="${(o.textContent??"").slice(0,50)}"`}).join(" ; ");i(`DOM[${e}]: ${s.length} Karte(n): ${r||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${N()} modus=${u}`)}catch(s){i(`DOM[${e}]: Messung fehlerhaft: ${s instanceof Error?s.message:String(s)}`)}};return window.setTimeout(()=>oe("4s"),4e3),window.setTimeout(()=>oe("12s"),12e3),d.onCleanup(()=>window.removeEventListener("resize",G)),()=>clearInterval(de)},main(n){const i="/tmp/opencode/overall-costs-eval.log",u="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then(m=>{m.appendFileSync(i,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then(m=>{m.appendFileSync(u,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}n.provide(W,{log:m=>{try{import("node:fs").then(v=>{v.appendFileSync(u,`${m}
`)})}catch{}}})}});t.delegateEvents(["click"]);exports.default=Ke;
