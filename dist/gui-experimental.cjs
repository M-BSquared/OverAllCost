"use strict";var Le=Object.create;var ie=Object.defineProperty;var Pe=Object.getOwnPropertyDescriptor;var Re=Object.getOwnPropertyNames;var Ne=Object.getPrototypeOf,ze=Object.prototype.hasOwnProperty;var Be=(r,a,u,p)=>{if(a&&typeof a=="object"||typeof a=="function")for(let g of Re(a))!ze.call(r,g)&&g!==u&&ie(r,g,{get:()=>a[g],enumerable:!(p=Pe(a,g))||p.enumerable});return r};var R=(r,a,u)=>(u=r!=null?Le(Ne(r)):{},Be(a||!r||!r.__esModule?ie(u,"default",{value:r,enumerable:!0}):u,r));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const o=require("solid-js/web"),me=require("effect"),y=require("@opencode/plugin/gui"),d=require("solid-js"),Fe=`<svg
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
`,Ue=`<svg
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
`,je=`<svg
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
`,He=`<svg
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
`;var qe=o.template("<div class=overall-costs-models-tabs><button type=button></button><button type=button></button><button type=button></button><button type=button>"),We=o.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),Ke=o.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),Ge=o.template("<span class=overall-costs-model-sub>in <!> · out "),Ve=o.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),Ye=o.template("<div class=overall-costs-models>"),Je=o.template("<div><span>"),Xe=o.template('<div class="overall-costs-row overall-costs-row--up"title="New release available on GitHub — click to open the releases page"><span class="overall-costs-lbl overall-costs-up-lbl">⬆ Update</span><span class=overall-costs-val>'),Ze=o.template("<div><span class=overall-costs-lbl></span><span class=overall-costs-val>"),Qe=o.template("<div>"),et=o.template("<div class=overall-costs-models style=position:fixed;top:auto;right:auto>"),tt=o.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),ot=o.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const st=new Set(["USD","EUR","GBP","JPY","CNY"]),nt=(r,a)=>r==="USD"?u=>"$"+new Intl.NumberFormat(a??"de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(u,0)):u=>new Intl.NumberFormat(a??"de-DE",{style:"currency",currency:r}).format(Math.max(u,0)),ce="1.5.0",rt="https://github.com/M-BSquared/OverAllCost/releases/latest",at="https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest",de="M-BSquared.overall-cost.update-check",ue=y.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:me.Schema.String}}}),pe=y.Ipc.define({id:"M-BSquared.overall-cost.open-external",methods:{open:{input:me.Schema.String}}});async function N(r,a){const u=r,p=u.session?.stats??u.experimental?.session?.stats;if(typeof p!="function")throw new Error("session stats API not available");return p.call(u,a===void 0?void 0:{from:a})}const lt=`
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
/* Update-Reihe: dezentes Bernstein, klickbar */
.overall-costs-row--up {
  pointer-events: auto;
  cursor: pointer;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
.overall-costs-row--up .overall-costs-lbl {
  color: rgb(255, 203, 107);
}
.overall-costs-row--up .overall-costs-val {
  color: rgb(255, 203, 107);
  min-width: 40px;
}
.overall-costs-card--popup .overall-costs-row--up {
  order: 2;
}
`,it=y.Plugin.define({icons:{coins:Fe,calendar:Ue,session:je,bot:He},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.agents":"Agents","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…"}},setup(r){const a=r.options??{},u=a.debug===!0,p=a.debugShot==="total"||a.debugShot==="today"||a.debugShot==="week"||a.debugShot==="month"?a.debugShot:void 0,g=a.hideZero!==!1,m=e=>{if(u)try{const t=r.main(ue).log(`${new Date().toISOString()} ${e}`);t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}},w=a.display==="card"?"card":a.display==="pill"?"pill":"auto",W=a.cardStyle==="table"?"table":"bar",he=a.align==="left"?"left":"right",z=typeof a.models=="number"&&a.models>=1?Math.floor(a.models):6,ge=a.tokens!==!1,K=typeof a.narrowWidth=="number"&&a.narrowWidth>=320?Math.floor(a.narrowWidth):1e3,G=e=>e>=1e9?(e/1e9).toFixed(2).replace(".",",")+"Mrd.":e>=1e6?(e/1e6).toFixed(1).replace(".",",")+"M":e>=1e3?(e/1e3).toFixed(e<1e4?1:0).replace(".",",")+"k":String(Math.round(e)),V=`overall-costs-card${W==="bar"?` overall-costs-card--bar${he==="right"?" overall-costs-align-right":""}`:""}`,Y=typeof a.currency=="string"&&st.has(a.currency.toUpperCase())?a.currency.toUpperCase():"USD",ve=typeof a.numberLocale=="string"&&a.numberLocale.trim()?a.numberLocale.trim():void 0,B=nt(Y,ve),J=e=>{const t=/^v?(\d+)\.(\d+)\.(\d+)/.exec(String(e??"").trim());return t?[Number(t[1]),Number(t[2]),Number(t[3])]:void 0},fe=(e,t)=>{const n=J(e),s=J(t);return!n||!s?!1:n[0]!==s[0]?n[0]>s[0]:n[1]!==s[1]?n[1]>s[1]:n[2]>s[2]},[T,we]=d.createSignal(void 0);a.updateCheck!==!1&&(async()=>{try{let e,t=0;try{const n=JSON.parse(window.localStorage.getItem(de)??"null");typeof n?.ts=="number"&&typeof n.tag=="string"&&Date.now()-n.ts<6*36e5&&(t=n.ts,e=n.tag)}catch{}if(!e||!t){const n=await fetch(at,{headers:{Accept:"application/vnd.github+json"}});if(!n.ok)return;const s=await n.json();e=typeof s?.tag_name=="string"?s.tag_name:void 0,t=Date.now();try{window.localStorage.setItem(de,JSON.stringify({ts:t,tag:e??""}))}catch{}}e&&fe(e,ce)&&we(e),m(`update-check: lokal=${ce} remote=${e??"?"} → ${T()??"aktuell"}`)}catch{}})();const be=()=>{try{r.main(pe).open(rt)}catch{}};m(`setup startet (id=${r.id}, display=${w}, cardStyle=${W}, currency=${Y})`);const xe=new Set(["total","today","week","month","session","agents"]),A=["total","week","today","session","agents"],X=e=>{const t=[];for(const n of e){if(typeof n!="string")continue;const s=n.trim().toLowerCase();xe.has(s)&&!t.includes(s)&&t.push(s)}return t.length>0?t:A};let b;Array.isArray(a.barStats)?b=X(a.barStats):typeof a.barStats=="string"&&a.barStats.length>0?b=X(a.barStats.split(/[,\s]+/)):a.barStat==="weekly"?b=["week",...A.slice(2)]:a.barStat==="monthly"?b=["month",...A.slice(2)]:b=A;const[v,ye]=d.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let Z=!1;const[F,Se]=d.createSignal(window.innerWidth<K),Q=()=>{Se(window.innerWidth<K),M(void 0)};window.addEventListener("resize",Q);const $e=()=>w==="card"||w==="auto"&&!F(),ee=()=>w==="pill"||w==="auto"&&F(),E=()=>{const e=r.sessions.current?.();if(!e?.id)return;const n=e.server?.data?.session?.cost?.(e.id);return typeof n=="number"?n:void 0},U=()=>{const e=r.sessions.current?.();if(!e?.id)return;const t=e.server?.data;if(typeof t?.session?.list!="function")return;const n=t.session.list()??[];let s=0,i=0;const l=[];for(const c of n)!c||c.parentID!==e.id||e.projectID&&c.projectID&&c.projectID!==e.projectID||(s+=1,typeof c.cost=="number"&&(i+=c.cost),c.agent&&s<=3&&l.push(c.agent));return{count:s,cost:i,agents:l}},j=async()=>{try{const e=new Date;e.setHours(0,0,0,0);const t=new Date(e);t.setDate(e.getDate()-(e.getDay()+6)%7);const n=new Date(e.getFullYear(),e.getMonth(),1),[s,i,l,c]=await Promise.all([N(r.client),N(r.client,e.getTime()),N(r.client,t.getTime()),N(r.client,n.getTime())]),h=f=>f?.models??[];if(ye({total:Number(s?.cost??0),today:Number(i?.cost??0),week:Number(l?.cost??0),month:Number(c?.cost??0),models:h(s),todayModels:h(i),weekModels:h(l),monthModels:h(c)}),!Z){Z=!0;const f=v(),P=E();m(`stats ok: gesamt=${f.total.toFixed(2)} heute=${f.today.toFixed(2)} session=${P?.toFixed(2)??"?"} modelle=${(f.models??[]).length}`)}return!0}catch(e){return m(`stats FEHLER: ${e instanceof Error?e.message:String(e)}`),!1}};(async()=>{for(let e=0;e<12;e+=1){if(await j())return;await new Promise(t=>setTimeout(t,5e3))}})();const ke=setInterval(()=>{j()},6e4);y.createKeyed(()=>r.servers.get("sidecar")?.data,e=>e?d.onCleanup(e.on("session.execution.succeeded",()=>{j()})):void 0),r.add(y.Style,lt);const[k,D]=d.createSignal(!1),[I,M]=d.createSignal(void 0),[x,C]=d.createSignal("total");let S;const te=()=>{window.clearTimeout(S),D(!0)},_=(e,t,n)=>{if(window.clearTimeout(S),C(e),n){k()||m(`panel: öffnen (inline, tab=${e})`),M(void 0),D(!0);return}const s=(t??void 0)?.getBoundingClientRect();if(!s){m("panel: öffnen ohne Anker — verweigert");return}const i=Math.max(8,Math.min(s.left,window.innerWidth-8-420));M({left:i,bottom:Math.max(8,window.innerHeight-s.top+12)}),k()||m(`panel: öffnen (portal @r.top=${Math.round(s.top)}, left=${Math.round(s.left)}, tab=${e})`),window.setTimeout(()=>q("open"),250),D(!0)},Me=()=>{p||(window.clearTimeout(S),S=window.setTimeout(()=>{m("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),D(!1),M(void 0)},600))};d.onCleanup(()=>{window.clearTimeout(S),M(void 0)});const O=e=>{const t=e==="today"?v().todayModels:e==="week"?v().weekModels:e==="month"?v().monthModels:v().models,n=new Map;for(const s of t??[]){const i=String(s?.model?.id??"?"),l=n.get(i)??{id:i,cost:0,input:0,output:0};typeof s?.cost=="number"&&(l.cost+=s.cost);const c=s?.tokens;typeof c?.input=="number"&&(l.input+=c.input),typeof c?.output=="number"&&(l.output+=c.output),n.set(i,l)}return[...n.values()].sort((s,i)=>i.cost-s.cost)},Ce=()=>(()=>{var e=qe(),t=e.firstChild,n=t.nextSibling,s=n.nextSibling,i=s.nextSibling;return t.$$click=()=>C("total"),o.insert(t,()=>r.t("costs.total")),n.$$click=()=>C("month"),o.insert(n,()=>r.t("costs.month")),s.$$click=()=>C("week"),o.insert(s,()=>r.t("costs.week")),i.$$click=()=>C("today"),o.insert(i,()=>r.t("costs.today")),o.effect(l=>{var c=x()==="total",h=x()==="month",f=x()==="week",P=x()==="today";return c!==l.e&&o.setAttribute(t,"data-active",l.e=c),h!==l.t&&o.setAttribute(n,"data-active",l.t=h),f!==l.a&&o.setAttribute(s,"data-active",l.a=f),P!==l.o&&o.setAttribute(i,"data-active",l.o=P),l},{e:void 0,t:void 0,a:void 0,o:void 0}),e})(),_e=()=>o.createComponent(d.Show,{get when(){return O(x()).length>0},get fallback(){return(()=>{var e=Ke(),t=e.firstChild;return o.insert(t,()=>r.t("costs.models.none")),e})()},get children(){return[o.createComponent(d.For,{get each(){return O(x()).slice(0,z)},children:e=>(()=>{var t=Ve(),n=t.firstChild,s=n.firstChild,i=n.nextSibling;return o.insert(s,()=>e.id),o.insert(n,o.createComponent(d.Show,{get when(){return ge&&e.input+e.output>0},get children(){var l=Ge(),c=l.firstChild,h=c.nextSibling;return h.nextSibling,o.insert(l,()=>G(e.input),h),o.insert(l,()=>G(e.output),null),l}}),null),o.insert(i,()=>B(e.cost)),t})()}),o.createComponent(d.Show,{get when(){return O(x()).length>z},get children(){var e=We(),t=e.firstChild,n=t.firstChild,s=n.nextSibling;return s.nextSibling,o.insert(t,()=>O(x()).length-z,s),o.insert(t,()=>r.t("costs.models.more"),null),e}})]}}),oe=()=>[o.createComponent(Ce,{}),o.createComponent(_e,{})];let $=!1;const Te=(e,t)=>{const s=[];for(const i of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])s.push(i.getBoundingClientRect());return s.some(i=>e>=i.left-12&&e<=i.right+12&&t>=i.top-12&&t<=i.bottom+12)},se=e=>{if(!p){if(!k()&&!I()){$&&(window.clearTimeout(S),$=!1);return}if(Te(e.clientX,e.clientY)){$&&(window.clearTimeout(S),$=!1);return}$||Me()}};document.addEventListener("mousemove",se),d.onCleanup(()=>{document.removeEventListener("mousemove",se),$=!1});const ne=e=>(()=>{var t=Je(),n=t.firstChild;return t.addEventListener("mouseenter",s=>{e.inline?_("total",void 0,!0):_("total",s.currentTarget)}),o.insert(t,o.createComponent(r.ui.Icon,{get name(){return r.icons.coins},size:"small"}),n),o.insert(n,()=>r.t("costs.title")),o.insert(t,o.createComponent(d.Show,{get when(){return o.memo(()=>!!e.inline)()&&k()},get children(){var s=Ye();return s.addEventListener("mouseenter",()=>te()),o.insert(s,o.createComponent(oe,{})),s}}),null),o.effect(()=>o.className(t,"overall-costs-head"+(e.up?" overall-costs-head--up":"")+(e.side?" overall-costs-head--side":""))),t})(),Ae={total:r.icons.coins,today:r.icons.calendar,week:r.icons.calendar,month:r.icons.calendar,session:r.icons.session,agents:r.icons.bot},Ee={total:r.t("costs.total"),today:r.t("costs.today"),week:r.t("costs.week"),month:r.t("costs.month"),session:r.t("costs.session"),agents:r.t("costs.agents")},H=e=>{if(e==="total")return Math.max(v().total,0);if(e==="today")return Math.max(v().today,0);if(e==="week")return Math.max(v().week,0);if(e==="month")return Math.max(v().month,0);if(e==="session"){const n=E();return typeof n=="number"?n:0}const t=U();return t&&t.cost>0?t.cost:0},De=e=>{if(!g)return!0;if(e==="agents"){const t=U();return t!==void 0&&t.count>0&&t.cost>0}return e==="session"?E()!==void 0:H(e)>0},Ie=()=>b.filter(De),re=()=>Ie().length>0||T()!==void 0;function ae(e={}){const t=()=>U(),n=()=>{if(!g)return b;const s=t();return b.filter(i=>i==="agents"?s!==void 0&&s.count>0&&s.cost>0:i==="session"?E()!==void 0:H(i)>0)};return[o.createComponent(d.For,{get each(){return n()},children:s=>{const i=s==="total"||s==="today"||s==="week"||s==="month"?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:l=>{e.inline?_(s,void 0,!0):_(s,l.currentTarget)}}:{class:"overall-costs-row"};return(()=>{var l=Ze(),c=l.firstChild,h=c.nextSibling;return o.spread(l,i,!1,!0),o.insert(l,o.createComponent(r.ui.Icon,{get name(){return Ae[s]},size:"small"}),c),o.insert(c,()=>Ee[s],null),o.insert(c,(()=>{var f=o.memo(()=>s==="agents"&&(t()?.count??0)>1);return()=>f()?` (${t()?.count})`:""})(),null),o.insert(h,()=>B(H(s))),l})()}}),o.createComponent(d.Show,{get when(){return o.memo(()=>!!e.showUpdate)()&&T()},get children(){var s=Xe(),i=s.firstChild,l=i.nextSibling;return s.$$click=be,o.insert(l,T),s}})]}const[Oe,L]=d.createSignal(!1),le=e=>{e.key==="Escape"&&L(!1)};document.addEventListener("keydown",le,!0),d.onCleanup(()=>{document.removeEventListener("keydown",le,!0),L(!1)}),r.add(y.Slot,()=>$e()?{at:"window.bottom",order:20,render:()=>[o.createComponent(d.Show,{get when(){return v().total>=0},get fallback(){return(()=>{var e=tt(),t=e.firstChild,n=t.firstChild;return o.className(e,V),o.insert(n,()=>r.t("costs.loading")),e})()},get children(){return o.createComponent(d.Show,{get when(){return re()},get children(){var e=Qe();return o.className(e,V),o.insert(e,o.createComponent(ne,{up:!0}),null),o.insert(e,o.createComponent(ae,{showUpdate:!0}),null),e}})}}),o.createComponent(d.Show,{get when(){return I()},get children(){return o.createComponent(o.Portal,{get children(){var e=et();return e.addEventListener("mouseenter",()=>{k()||m("panel: mouseenter NACH hide — Race erkannt"),te()}),o.insert(e,o.createComponent(oe,{})),o.effect(t=>{var n=`${I().left}px`,s=`${I().bottom}px`;return n!==t.e&&o.setStyleProperty(e,"left",t.e=n),s!==t.t&&o.setStyleProperty(e,"bottom",t.t=s),t},{e:void 0,t:void 0}),e}})}})]}:void 0),r.add(y.ComposerPill,()=>{if(ee())return{id:"overall",order:60,show:e=>{const t=v();if(!(t.total<0)&&re())return{icon:r.icons.coins,label:`${B(t.total)}`,title:r.t("costs.summary.title"),run:()=>L(n=>!n)}}}}),r.add(y.Slot,()=>ee()?{at:"window.bottom",order:21,render:()=>o.createComponent(d.Show,{get when(){return Oe()},get children(){return o.createComponent(o.Portal,{get children(){var e=ot(),t=e.firstChild;return e.$$click=()=>L(!1),t.$$click=n=>n.stopPropagation(),o.insert(t,o.createComponent(ne,{side:!0,inline:!0}),null),o.insert(t,o.createComponent(ae,{inline:!0,showUpdate:!0}),null),e}})}})}:void 0),m("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const q=e=>{try{const t=[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")],n=t.map((s,i)=>{const l=s.getBoundingClientRect(),c=getComputedStyle(s),h=s.firstElementChild;return`#${i} ${Math.round(l.width)}x${Math.round(l.height)}@(${Math.round(l.x)},${Math.round(l.y)}) justify=${c.justifyContent} firstX=${h?Math.round(h.getBoundingClientRect().x):"?"} text="${(s.textContent??"").slice(0,50)}"`}).join(" ; ");m(`DOM[${e}]: ${t.length} Karte(n): ${n||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${F()} modus=${w}`)}catch(t){m(`DOM[${e}]: Messung fehlerhaft: ${t instanceof Error?t.message:String(t)}`)}};return u&&(window.setTimeout(()=>q("4s"),4e3),window.setTimeout(()=>q("12s"),12e3),p&&window.setTimeout(()=>{const e=document.querySelector(".overall-costs-head");e?_(p,e):m("shot: kein Kopf-Element gefunden")},4e3)),d.onCleanup(()=>window.removeEventListener("resize",Q)),()=>clearInterval(ke)},main(r){if(r.provide(pe,{open:p=>{try{const g=String(p??"");if(!/^https:\/\/github\.com\/M-BSquared\/OverAllCost/.test(g))return;import("node:child_process").then(m=>{const w=process.platform==="darwin"?"open":"xdg-open";m.spawn(w,[g],{detached:!0,stdio:"ignore"}).unref()})}catch{}}}),(r.options??{}).debug!==!0)return;const a="/tmp/opencode/overall-costs-eval.log",u="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then(p=>{p.appendFileSync(a,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then(p=>{p.appendFileSync(u,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}r.provide(ue,{log:p=>{try{import("node:fs").then(g=>{g.appendFileSync(u,`${p}
`)})}catch{}}})}});o.delegateEvents(["click"]);exports.default=it;
