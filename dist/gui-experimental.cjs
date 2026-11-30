"use strict";var he=Object.create;var oe=Object.defineProperty;var ve=Object.getOwnPropertyDescriptor;var fe=Object.getOwnPropertyNames;var we=Object.getPrototypeOf,be=Object.prototype.hasOwnProperty;var xe=(o,c,p,m)=>{if(c&&typeof c=="object"||typeof c=="function")for(let h of fe(c))!be.call(o,h)&&h!==p&&oe(o,h,{get:()=>c[h],enumerable:!(m=ve(c,h))||m.enumerable});return o};var N=(o,c,p)=>(p=o!=null?he(we(o)):{},xe(c||!o||!o.__esModule?oe(p,"default",{value:o,enumerable:!0}):p,o));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const t=require("solid-js/web"),ye=require("effect"),w=require("@opencode/plugin/gui"),d=require("solid-js"),$e=`<svg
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
`,Ce=`<svg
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
`,Se=`<svg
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
`,Me=`<svg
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
`;var ke=t.template("<div class=overall-costs-models-tabs><button type=button></button><button type=button></button><button type=button></button><button type=button>"),_e=t.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),Te=t.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),Ie=t.template("<span class=overall-costs-model-sub>in <!> · out "),De=t.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),Ee=t.template("<div class=overall-costs-models>"),Pe=t.template("<div><span>"),F=t.template("<div class=overall-costs-row><span class=overall-costs-lbl></span><span class=overall-costs-val>"),Ae=t.template('<div class="overall-costs-row overall-costs-row--hoverable"><span class=overall-costs-lbl></span><span class=overall-costs-val>'),Le=t.template("<div>"),Oe=t.template("<div class=overall-costs-models style=position:fixed;top:auto;right:auto>"),Re=t.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),ze=t.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const Ne=new Set(["USD","EUR","GBP","JPY","CNY"]),Fe=o=>o==="USD"?c=>"$"+new Intl.NumberFormat("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(c,0)):c=>new Intl.NumberFormat("de-DE",{style:"currency",currency:o}).format(Math.max(c,0)),se=1e3,j=w.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:ye.Schema.String}}});async function D(o,c){const p=o,m=p.session?.stats??p.experimental?.session?.stats;if(typeof m!="function")throw new Error("session stats API not available");return m.call(p,c===void 0?void 0:{from:c})}const je=`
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
`,Be=w.Plugin.define({icons:{coins:$e,calendar:Ce,session:Se,bot:Me},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…"}},setup(o){const c=e=>{try{o.main(j).log(`${new Date().toISOString()} ${e}`)}catch{try{setTimeout(()=>{try{o.main(j).log(`${new Date().toISOString()} RETRY ${e}`)}catch{}},5e3)}catch{}}},p=(o.options??{}).display==="card"?"card":(o.options??{}).display==="pill"?"pill":"auto",m=(o.options??{}).cardStyle==="table"?"table":"bar",h=(o.options??{}).align==="left"?"left":"right",E=o.options??{},P=typeof E.models=="number"&&E.models>=1?Math.floor(E.models):6,ne=(o.options??{}).tokens===!0,B=e=>e>=1e9?(e/1e9).toFixed(2).replace(".",",")+"Mrd.":e>=1e6?(e/1e6).toFixed(1).replace(".",",")+"M":e>=1e3?(e/1e3).toFixed(e<1e4?1:0).replace(".",",")+"k":String(Math.round(e)),H=`overall-costs-card${m==="bar"?` overall-costs-card--bar${h==="right"?" overall-costs-align-right":""}`:""}`,A=(o.options??{}).currency,W=typeof A=="string"&&Ne.has(A.toUpperCase())?A.toUpperCase():"USD",b=Fe(W);c(`setup startet (id=${o.id}, display=${p}, cardStyle=${m}, currency=${W})`);const re=new Set(["overall","weekly","monthly"]),L=(o.options??{}).barStat,K=typeof L=="string"&&re.has(L.toLowerCase())?L.toLowerCase():"overall",[g,le]=d.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let U=!1;const[O,ae]=d.createSignal(window.innerWidth<se),Y=()=>{ae(window.innerWidth<se),C(void 0)};window.addEventListener("resize",Y);const ie=()=>p==="card"||p==="auto"&&!O(),q=()=>p==="pill"||p==="auto"&&O(),G=()=>{const e=o.sessions.current?.();if(!e?.id)return;const a=e.server?.data?.session?.cost?.(e.id);return typeof a=="number"?a:void 0},V=()=>{const e=o.sessions.current?.();if(!e?.id)return;const s=e.server?.data;if(typeof s?.session?.list!="function")return;const a=s.session.list()??[];let l=0,r=0;const n=[];for(const i of a)!i||i.parentID!==e.id||e.projectID&&i.projectID&&i.projectID!==e.projectID||(l+=1,typeof i.cost=="number"&&(r+=i.cost),i.agent&&l<=3&&n.push(i.agent));return{count:l,cost:r,agents:n}},R=async()=>{try{const e=new Date;e.setHours(0,0,0,0);const s=new Date(e);s.setDate(e.getDate()-(e.getDay()+6)%7);const a=new Date(e.getFullYear(),e.getMonth(),1),[l,r,n,i]=await Promise.all([D(o.client),D(o.client,e.getTime()),D(o.client,s.getTime()),D(o.client,a.getTime())]),u=f=>f?.models??[];if(le({total:Number(l?.cost??0),today:Number(r?.cost??0),week:Number(n?.cost??0),month:Number(i?.cost??0),models:u(l),todayModels:u(r),weekModels:u(n),monthModels:u(i)}),!U){U=!0;const f=g(),I=G();c(`stats ok: gesamt=${f.total.toFixed(2)} heute=${f.today.toFixed(2)} session=${I?.toFixed(2)??"?"} modelle=${(f.models??[]).length}`)}return!0}catch(e){return c(`stats FEHLER: ${e instanceof Error?e.message:String(e)}`),!1}};(async()=>{for(let e=0;e<12;e+=1){if(await R())return;await new Promise(s=>setTimeout(s,5e3))}})();const ce=setInterval(()=>{R()},6e4);w.createKeyed(()=>o.servers.get("sidecar")?.data,e=>e?d.onCleanup(e.on("session.execution.succeeded",()=>{R()})):void 0),o.add(w.Style,je);const[$,z]=d.createSignal(!1),[k,C]=d.createSignal(void 0),[v,S]=d.createSignal("total");let x;const _=(e,s,a)=>{if(window.clearTimeout(x),S(e),a){$()||c(`panel: öffnen (inline, tab=${e})`),C(void 0),z(!0);return}const l=(s??void 0)?.getBoundingClientRect();if(!l){c("panel: öffnen ohne Anker — verweigert");return}const r=Math.max(8,Math.min(l.left,window.innerWidth-8-340));C({left:r,bottom:Math.max(8,window.innerHeight-l.top+12)}),$()||c(`panel: öffnen (portal @r.top=${Math.round(l.top)}, tab=${e})`),z(!0)},de=()=>{window.clearTimeout(x),x=window.setTimeout(()=>{c("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),z(!1),C(void 0)},600)};d.onCleanup(()=>{window.clearTimeout(x),C(void 0)});const M=e=>{const s=e==="today"?g().todayModels:e==="week"?g().weekModels:e==="month"?g().monthModels:g().models,a=new Map;for(const l of s??[]){const r=String(l?.model?.id??"?"),n=a.get(r)??{id:r,cost:0,input:0,output:0};typeof l?.cost=="number"&&(n.cost+=l.cost);const i=l?.tokens;typeof i?.input=="number"&&(n.input+=i.input),typeof i?.output=="number"&&(n.output+=i.output),a.set(r,n)}return[...a.values()].sort((l,r)=>r.cost-l.cost)},pe=()=>(()=>{var e=ke(),s=e.firstChild,a=s.nextSibling,l=a.nextSibling,r=l.nextSibling;return s.$$click=()=>S("total"),t.insert(s,()=>o.t("costs.total")),a.$$click=()=>S("today"),t.insert(a,()=>o.t("costs.today")),l.$$click=()=>S("week"),t.insert(l,()=>o.t("costs.week")),r.$$click=()=>S("month"),t.insert(r,()=>o.t("costs.month")),t.effect(n=>{var i=v()==="total",u=v()==="today",f=v()==="week",I=v()==="month";return i!==n.e&&t.setAttribute(s,"data-active",n.e=i),u!==n.t&&t.setAttribute(a,"data-active",n.t=u),f!==n.a&&t.setAttribute(l,"data-active",n.a=f),I!==n.o&&t.setAttribute(r,"data-active",n.o=I),n},{e:void 0,t:void 0,a:void 0,o:void 0}),e})(),ue=()=>t.createComponent(d.Show,{get when(){return M(v()).length>0},get fallback(){return(()=>{var e=Te(),s=e.firstChild;return t.insert(s,()=>o.t("costs.models.none")),e})()},get children(){return[t.createComponent(d.For,{get each(){return M(v()).slice(0,P)},children:e=>(()=>{var s=De(),a=s.firstChild,l=a.firstChild,r=a.nextSibling;return t.insert(l,()=>e.id),t.insert(a,t.createComponent(d.Show,{get when(){return ne&&e.input+e.output>0},get children(){var n=Ie(),i=n.firstChild,u=i.nextSibling;return u.nextSibling,t.insert(n,()=>B(e.input),u),t.insert(n,()=>B(e.output),null),n}}),null),t.insert(r,()=>b(e.cost)),s})()}),t.createComponent(d.Show,{get when(){return M(v()).length>P},get children(){var e=_e(),s=e.firstChild,a=s.firstChild,l=a.nextSibling;return l.nextSibling,t.insert(s,()=>M(v()).length-P,l),t.insert(s,()=>o.t("costs.models.more"),null),e}})]}}),J=()=>[t.createComponent(pe,{}),t.createComponent(ue,{})];let y=!1;const me=(e,s)=>{const l=[];for(const r of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])l.push(r.getBoundingClientRect());return l.some(r=>e>=r.left-12&&e<=r.right+12&&s>=r.top-12&&s<=r.bottom+12)},X=e=>{if(!$()&&!k()){y&&(window.clearTimeout(x),y=!1);return}if(me(e.clientX,e.clientY)){y&&(window.clearTimeout(x),y=!1);return}y||de()};document.addEventListener("mousemove",X),d.onCleanup(()=>{document.removeEventListener("mousemove",X),y=!1});const Q=e=>(()=>{var s=Pe(),a=s.firstChild;return s.addEventListener("mouseenter",l=>{e.inline?_("total",void 0,!0):_("total",l.currentTarget)}),t.insert(s,t.createComponent(o.ui.Icon,{get name(){return o.icons.coins},size:"small"}),a),t.insert(a,()=>o.t("costs.title")),t.insert(s,t.createComponent(d.Show,{get when(){return t.memo(()=>!!(e.inline&&$()))()&&M(v()).length>=0},get children(){var l=Ee();return l.addEventListener("mouseenter",()=>showModels()),t.insert(l,t.createComponent(J,{})),l}}),null),t.effect(()=>t.className(s,"overall-costs-head"+(e.up?" overall-costs-head--up":"")+(e.side?" overall-costs-head--side":""))),s})();function Z(e={}){d.createEffect(()=>{const r=g(),n=V();c(`card-update[${p}]: gesamt=${r.total<0?"-1(lädt)":r.total.toFixed(2)} heute=${r.today<0?"?":r.today.toFixed(2)} agenten=${n!==void 0?`${n.count}($${n.cost.toFixed(2)})`:"-"}`)});const s=()=>G(),a=()=>V(),l=()=>e.firstStat==="weekly"?{label:o.t("costs.week"),amount:g().week,icon:o.icons.calendar}:e.firstStat==="monthly"?{label:o.t("costs.month"),amount:g().month,icon:o.icons.calendar}:{label:o.t("costs.total"),amount:g().total,icon:o.icons.coins};return[(()=>{var r=F(),n=r.firstChild,i=n.nextSibling;return t.insert(r,t.createComponent(o.ui.Icon,{get name(){return l().icon},size:"small"}),n),t.insert(n,()=>l().label),t.insert(i,()=>b(l().amount)),r})(),(()=>{var r=Ae(),n=r.firstChild,i=n.nextSibling;return r.addEventListener("mouseenter",u=>{e.inline?_("today",void 0,!0):_("today",u.currentTarget)}),t.insert(r,t.createComponent(o.ui.Icon,{get name(){return o.icons.calendar},size:"small"}),n),t.insert(n,()=>o.t("costs.today")),t.insert(i,()=>b(g().today)),r})(),t.createComponent(d.Show,{get when(){return s()!==void 0},get children(){var r=F(),n=r.firstChild,i=n.nextSibling;return t.insert(r,t.createComponent(o.ui.Icon,{get name(){return o.icons.session},size:"small"}),n),t.insert(n,()=>o.t("costs.session")),t.insert(i,()=>b(s())),r}}),t.createComponent(d.Show,{get when(){return t.memo(()=>a()!==void 0)()&&a().count>0},get children(){var r=F(),n=r.firstChild,i=n.nextSibling;return t.insert(r,t.createComponent(o.ui.Icon,{get name(){return o.icons.bot},size:"small"}),n),t.insert(n,()=>o.t("costs.agents"),null),t.insert(n,(()=>{var u=t.memo(()=>a().count>1);return()=>u()?` (${a().count})`:""})(),null),t.insert(i,()=>b(a().cost)),r}})]}const[ge,T]=d.createSignal(!1),ee=e=>{e.key==="Escape"&&T(!1)};document.addEventListener("keydown",ee,!0),d.onCleanup(()=>{document.removeEventListener("keydown",ee,!0),T(!1)}),o.add(w.Slot,()=>ie()?{at:"window.bottom",order:20,render:()=>[t.createComponent(d.Show,{get when(){return g().total>=0},get fallback(){return(()=>{var e=Re(),s=e.firstChild,a=s.firstChild;return t.className(e,H),t.insert(a,()=>o.t("costs.loading")),e})()},get children(){var e=Le();return t.className(e,H),t.insert(e,t.createComponent(Q,{up:!0}),null),t.insert(e,t.createComponent(Z,{firstStat:m==="bar"?K==="weekly"?"weekly":K==="monthly"?"monthly":void 0:void 0}),null),e}}),t.createComponent(d.Show,{get when(){return k()},get children(){return t.createComponent(t.Portal,{get children(){var e=Oe();return e.addEventListener("mouseenter",()=>{$()||c("panel: mouseenter NACH hide — Race erkannt"),showModels()}),t.insert(e,t.createComponent(J,{})),t.effect(s=>{var a=`${k().left}px`,l=`${k().bottom}px`;return a!==s.e&&t.setStyleProperty(e,"left",s.e=a),l!==s.t&&t.setStyleProperty(e,"bottom",s.t=l),s},{e:void 0,t:void 0}),e}})}})]}:void 0),o.add(w.ComposerPill,()=>{if(q())return{id:"overall",order:60,show:e=>{const s=g();if(!(s.total<0))return{icon:o.icons.coins,label:`${b(s.total)}`,title:o.t("costs.summary.title"),run:()=>T(a=>!a)}}}}),o.add(w.Slot,()=>q()?{at:"window.bottom",order:21,render:()=>t.createComponent(d.Show,{get when(){return ge()},get children(){return t.createComponent(t.Portal,{get children(){var e=ze(),s=e.firstChild;return e.$$click=()=>T(!1),s.$$click=a=>a.stopPropagation(),t.insert(s,t.createComponent(Q,{side:!0,inline:!0}),null),t.insert(s,t.createComponent(Z,{inline:!0}),null),e}})}})}:void 0),c("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const te=e=>{try{const s=[...document.querySelectorAll(".overall-costs-card")],a=s.map((l,r)=>{const n=l.getBoundingClientRect(),i=getComputedStyle(l),u=l.firstElementChild;return`#${r} ${Math.round(n.width)}x${Math.round(n.height)}@(${Math.round(n.x)},${Math.round(n.y)}) justify=${i.justifyContent} firstX=${u?Math.round(u.getBoundingClientRect().x):"?"} text="${(l.textContent??"").slice(0,50)}"`}).join(" ; ");c(`DOM[${e}]: ${s.length} Karte(n): ${a||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${O()} modus=${p}`)}catch(s){c(`DOM[${e}]: Messung fehlerhaft: ${s instanceof Error?s.message:String(s)}`)}};return window.setTimeout(()=>te("4s"),4e3),window.setTimeout(()=>te("12s"),12e3),d.onCleanup(()=>window.removeEventListener("resize",Y)),()=>clearInterval(ce)},main(o){const c="/tmp/opencode/overall-costs-eval.log",p="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then(m=>{m.appendFileSync(c,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then(m=>{m.appendFileSync(p,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}o.provide(j,{log:m=>{try{import("node:fs").then(h=>{h.appendFileSync(p,`${m}
`)})}catch{}}})}});t.delegateEvents(["click"]);exports.default=Be;
