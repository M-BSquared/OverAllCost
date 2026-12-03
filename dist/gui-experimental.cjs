"use strict";var Xo=Object.create;var Je=Object.defineProperty;var Qo=Object.getOwnPropertyDescriptor;var tn=Object.getOwnPropertyNames;var en=Object.getPrototypeOf,on=Object.prototype.hasOwnProperty;var nn=(a,h,D,$)=>{if(h&&typeof h=="object"||typeof h=="function")for(let T of tn(h))!on.call(a,T)&&T!==D&&Je(a,T,{get:()=>h[T],enumerable:!($=Qo(h,T))||$.enumerable});return a};var K=(a,h,D)=>(D=a!=null?Xo(en(a)):{},nn(h||!a||!a.__esModule?Je(D,"default",{value:a,enumerable:!0}):D,a));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),Y=require("effect"),q=require("@opencode/plugin/gui"),m=require("solid-js"),se="1.6.6",sn=`<svg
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
`,rn=`<svg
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
`,an=`<svg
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
`,ln=`<svg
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
`,cn=`<svg
  class="lucide lucide-chart-column"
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
  <path d="M3 3v16a2 2 0 0 0 2 2h16" />
  <path d="M18 17V9" />
  <path d="M13 17V5" />
  <path d="M8 17v-3" />
</svg>
`;var Xe=e.template("<div>"),dn=e.template("<div class=overall-costs-models-tabs>"),un=e.template("<button type=button>"),re=e.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),yt=e.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),Qe=e.template("<span class=overall-costs-model-sub>in <!> · out "),ae=e.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),mn=e.template('<div class="overall-costs-row overall-costs-agents-head"><span class=overall-costs-lbl></span><span class=overall-costs-val>'),hn=e.template("<span class=overall-costs-model-sub>"),pn=e.template('<button type=button class="overall-costs-row overall-costs-stats"><span class=overall-costs-lbl>'),gn=e.template('<svg><polyline fill=none stroke=rgba(240,240,244,0.5) stroke-width=1.5 stroke-dasharray="3 3"></svg>',!1,!0,!1),fn=e.template("<svg><line x1=0 stroke=rgba(255,255,255,0.14)>"),vn=e.template("<svg><text text-anchor=middle></svg>",!1,!0,!1),bn=e.template("<svg><rect></svg>",!1,!0,!1),wn=e.template("<svg><circle r=1.7 fill=rgba(240,240,244,0.6)></svg>",!1,!0,!1),Sn=e.template("<svg><text></svg>",!1,!0,!1),yn=e.template("<svg><rect y=0 fill=transparent></svg>",!1,!0,!1),Cn=e.template("<span class=overall-costs-chart-more>+"),xn=e.template("<div class=overall-costs-chart-models>"),kn=e.template("<span class=overall-costs-chart-model><span class=overall-costs-chart-dot></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>"),$n=e.template('<span class=overall-costs-chart-model><span class=overall-costs-chart-dot style="background:rgba(240, 240, 244, 0.28)"></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>'),Mn=e.template("<div class=overall-costs-chart-info>"),_n=e.template("<div class=overall-costs-chart-plot>"),to=e.template("<button type=button class=overall-costs-chartbtn>"),An=e.template("<div><span>"),Tn=e.template('<div class="overall-costs-row overall-costs-row--up"><span class="overall-costs-lbl overall-costs-up-lbl"></span><span class=overall-costs-val>'),En=e.template("<div><span class=overall-costs-lbl></span><span class=overall-costs-val>"),Dn=e.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),In=e.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const Pn=new Set(["USD","EUR","GBP","JPY","CNY"]),Ln=(a,h)=>a==="USD"?D=>"$"+new Intl.NumberFormat(h??"de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(D,0)):D=>new Intl.NumberFormat(h??"de-DE",{style:"currency",currency:a}).format(Math.max(D,0)),Rn="https://github.com/M-BSquared/OverAllCost/releases/latest",On="https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest",eo="M-BSquared.overall-cost.update-check",oo=q.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:Y.Schema.String}}}),no=q.Ipc.define({id:"M-BSquared.overall-cost.open-external",methods:{open:{input:Y.Schema.String}}}),so=q.Ipc.define({id:"M-BSquared.overall-cost.update-self",methods:{update:{input:Y.Schema.Struct({current:Y.Schema.String}),output:Y.Schema.Struct({ok:Y.Schema.Boolean,version:Y.Schema.String,message:Y.Schema.String})}}});async function at(a,h,D,$){const T=a,g=T.session?.stats??T.experimental?.session?.stats;if(typeof g!="function")throw new Error("session stats API not available");const E={};return h!==void 0&&(E.from=h),D!==void 0&&(E.to=D),$!==void 0&&(E.tools=$),g.call(T,Object.keys(E).length>0?E:void 0)}const Fn=`

/* ── Design-Tokens (Centrale Anpassbarkeit) ──────────────────────────────

   Alle Panels (dunkle Float-Cards) greifen über die --oc-* Variablen auf

   dieselbe Optik zu: chrome/Farbe/Trennlinien/Akzent. Eine Änderung hier

   färbt ALLE Panels um — zukünftige Karten nutzen die Variablen direkt. */

.overall-costs-card, .overall-costs-models {

  --oc-bg: rgba(16, 16, 20, 0.97);          /* Panel-Untergrund */

  --oc-border: rgba(255, 255, 255, 0.08);   /* Kantenlinie */

  --oc-radius: 12px;                        /* Ecken */

  --oc-text: rgb(240, 240, 244);            /* Primärtext */

  --oc-muted: rgba(240, 240, 244, 0.6);     /* Sekundärtext */

  --oc-faint: rgba(240, 240, 244, 0.45);    /* Dritttext (Labels) */

  --oc-separator: rgba(255, 255, 255, 0.07);

  --oc-accent: rgb(255, 203, 107);          /* Bernstein-Akzent */

  --oc-bar: rgba(240, 240, 244, 0.72);      /* Balken-/Zahlen-Farbe */

}

.overall-costs-card {

  /* Im Layoutfluss unten im Fenster - reserviert Platz, überlappt nie den Chat. */

  margin-left: auto;

  width: max-content;

  max-width: 100%;

  position: relative;

  padding: 2px 14px 4px;

  border-radius: var(--oc-radius);

  background: rgba(16, 16, 20, 0.88);

  border: 1px solid var(--oc-border);

  color: var(--oc-text);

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

  color: var(--oc-text);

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

  border-radius: var(--oc-radius);

  background: var(--oc-bg);

  border: 1px solid var(--oc-border);

  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.45);

  color: var(--oc-text);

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

  border-top: 1px solid var(--oc-separator);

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

  border-bottom: 1px solid var(--oc-separator);

}

.overall-costs-models-tabs button {

  appearance: none;

  background: transparent;

  border: none;

  color: var(--oc-muted);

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

  color: var(--oc-text);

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

  border-top: 1px solid var(--oc-separator);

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

  border-radius: var(--oc-radius);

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

  border-top: 1px solid var(--oc-separator);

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

  border-top: 1px solid var(--oc-separator);

}

.overall-costs-row--up .overall-costs-lbl {

  color: var(--oc-accent);

}

.overall-costs-row--up .overall-costs-val {

  color: var(--oc-accent);

  min-width: 40px;

}

.overall-costs-card--popup .overall-costs-row--up {

  order: 2;

}

/* ── Verlaufs-Graph: Chart-Button in der Zeile + Chart-Panel ──

    Das Panel nutzt die Modelle-Panel-Klassen mit (.overall-costs-models)

    und ergänzt hier nur die Graph-spezifischen Teile — gleiche Optik. */

.overall-costs-chartbtn {

  appearance: none;

  background: transparent;

  border: none;

  margin: 0;

  padding: 2px 3px;

  display: inline-flex;

  align-items: center;

  color: rgba(240, 240, 244, 0.4);

  border-radius: 4px;

  cursor: pointer;

  pointer-events: auto;

}

.overall-costs-chartbtn:hover {

  color: rgba(240, 240, 244, 0.9);

}

.overall-costs-chartbtn[data-active="true"] {

  color: rgba(240, 240, 244, 0.95);

  background: rgba(255, 255, 255, 0.12);

}

.overall-costs-chartbtn svg {

  display: block;

}

/* Statistik-Zeile UNTER der Modell-Liste (nicht in den Tabs): übernimmt die

   Panel-Zeilen-Optik samt Trennlinie, klickbar über die volle Breite.

   Hover zeigt die Graph-Card als Peek, Klick pinnt sie (data-active). */

.overall-costs-models .overall-costs-stats {

  appearance: none;

  background: transparent;

  border: none;

  width: 100%;

  margin: 0;

  padding: 7px 0 5px;

  text-align: left;

  font: inherit;

  font-size: 11px;

  color: rgba(240, 240, 244, 0.72);

  cursor: pointer;

}

.overall-costs-models .overall-costs-stats:hover,

.overall-costs-models .overall-costs-stats[data-active="true"] {

  color: rgba(240, 240, 244, 0.95);

}

.overall-costs-models .overall-costs-stats[data-active="true"] {

  background: rgba(255, 255, 255, 0.05);

}

/* Agents-Card: schmale Ausprägung des Floating-Panels — die feste Breite

   (240 px) kommt inline wie beim Graph (border-box); die Kopfzeile trägt

   eine Trennkante wie die Tab-Zeile des Modell-Panels. */

.overall-costs-agents {

  box-sizing: border-box;

}

.overall-costs-agents-head {

  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

}

.overall-costs-chart {

  min-width: 260px;

  /* Feste Breite pro Periode (inline gesetzt) — border-box macht die

     Breitangabe unabhängig vom box-sizing der App exakt: SVG + Padding

     + Rahmen. Die Card verformt sich durch Textinhalte nie mehr. */

  box-sizing: border-box;

}

/* Ensemble-Verhalten: während der Gnadenfrist (Maus außerhalb der Cards)

   blenden die Cards weich aus; die Rückkehr holt sie weich zurück. */

.overall-costs-models {

  transition: opacity 180ms ease;

}

.overall-costs-models[data-fading="true"] {

  opacity: 0;

}

.overall-costs-chart-plot {

  padding: 8px 0 0;

}

.overall-costs-chart svg {

  display: block;

}

.overall-costs-chart text {

  font-variant-numeric: tabular-nums;

}

/* Info-Zeile unter der Legende: EINE ruhige Zeile — „Summe … · n Schritte"

   bzw. beim Hover Zeitraum · Betrag · Schritte · Top-Modell (Anteil). Die

   Card hat eine feste Breite, langer Text läuft in Ellipsis, die Card

   verformt sich nie. */

.overall-costs-chart-info {

  padding: 6px 0 4px;

  border-top: 1px solid var(--oc-separator);

  font-size: 10px;

  line-height: 14px;

  color: var(--oc-muted);

  white-space: nowrap;

  overflow: hidden;

  text-overflow: ellipsis;

  font-variant-numeric: tabular-nums;

}

/* Modell-Legende unter dem Graphen: IMMER genau eine Zeile (nowrap, Entries

   schrumpfen gleichmäßig mit Ellipsis) — lange Modellnamen können die

   Card-Höhe/das Layout nie mehr verschieben. Vollname + Anteil im Tooltip;

   mehr als 3 benannte Einträge → «+n»-Chip mit Sammel-Tooltip. */

.overall-costs-chart-models {

  display: flex;

  flex-wrap: nowrap;

  overflow: hidden;

  gap: 3px 10px;

  height: 19px;

  padding: 6px 0 0;

  font-size: 10px;

  line-height: 13px;

  color: rgba(240, 240, 244, 0.72);

  min-width: 0;

}

.overall-costs-chart-model {

  display: inline-flex;

  align-items: center;

  gap: 4px;

  min-width: 0;

  flex: 0 1 auto;

  overflow: hidden;

}

.overall-costs-chart-dot {

  display: inline-block;

  width: 8px;

  height: 8px;

  border-radius: 2px;

  flex: none;

}

.overall-costs-chart-name {

  overflow: hidden;

  text-overflow: ellipsis;

  white-space: nowrap;

}

.overall-costs-chart-share {

  color: rgba(240, 240, 244, 0.5);

  font-variant-numeric: tabular-nums;

  flex: none;

}

.overall-costs-chart-more {

  flex: none;

  color: rgba(240, 240, 244, 0.45);

  line-height: 13px;

}

`,Nn=q.Plugin.define({icons:{coins:sn,calendar:rn,session:an,bot:ln,chart:cn},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.agents.more":"more agents","costs.sessions.more":"more sessions","costs.sessions.unnamed":"(untitled)","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…","costs.chart.open":"Show history","costs.chart.toggle":"Stats","costs.chart.sum":"Sum","costs.chart.steps":"Steps","costs.chart.unavailable":"History not available"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.agents.more":"weitere Agenten","costs.sessions.more":"weitere Sessions","costs.sessions.unnamed":"(unbenannt)","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…","costs.chart.open":"Verlauf anzeigen","costs.chart.toggle":"Statistik","costs.chart.sum":"Summe","costs.chart.steps":"Schritte","costs.chart.unavailable":"Verlauf nicht verfügbar"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.agents":"Agents","costs.agents.more":"plus d'agents","costs.sessions.more":"plus de sessions","costs.sessions.unnamed":"(sans titre)","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…","costs.chart.open":"Voir l'historique","costs.chart.toggle":"Stats","costs.chart.sum":"Somme","costs.chart.steps":"Étapes","costs.chart.unavailable":"Historique indisponible"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.agents.more":"más agentes","costs.sessions.more":"más sesiones","costs.sessions.unnamed":"(sin título)","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…","costs.chart.open":"Ver historial","costs.chart.toggle":"Estadísticas","costs.chart.sum":"Suma","costs.chart.steps":"Pasos","costs.chart.unavailable":"Historial no disponible"}},setup(a){const h=a.options??{},D=h.debug===!0,$=h.debugShot==="total"||h.debugShot==="today"||h.debugShot==="week"||h.debugShot==="month"?h.debugShot:void 0,T=h.hideZero!==!1,g=t=>{if(D)try{const o=a.main(oo).log(`${new Date().toISOString()} ${t}`);o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}},E=h.display==="card"?"card":h.display==="pill"?"pill":"auto",ct=h.cardStyle==="table"?"table":"bar",Ut=h.align==="left"?"left":"right",F=typeof h.models=="number"&&h.models>=1?Math.floor(h.models):6,B=h.tokens!==!1,Z=typeof h.narrowWidth=="number"&&h.narrowWidth>=320?Math.floor(h.narrowWidth):1e3,dt=h.chart===!1?"off":h.chart==="buttons"?"buttons":h.chart==="header"?"header":"panel",J=dt==="buttons",jt=h.sessionPanel===!0,Ct=h.agentsPanel!==!1,M=t=>t>=1e9?(t/1e9).toFixed(2).replace(".",",")+"Mrd.":t>=1e6?(t/1e6).toFixed(1).replace(".",",")+"M":t>=1e3?(t/1e3).toFixed(t<1e4?1:0).replace(".",",")+"k":String(Math.round(t)),xt=`overall-costs-card${ct==="bar"?` overall-costs-card--bar${Ut==="right"?" overall-costs-align-right":""}`:""}`,lt=typeof h.currency=="string"&&Pn.has(h.currency.toUpperCase())?h.currency.toUpperCase():"USD",it=typeof h.numberLocale=="string"&&h.numberLocale.trim()?h.numberLocale.trim():void 0,O=Ln(lt,it),kt=t=>{const o=/^v?(\d+)\.(\d+)\.(\d+)/.exec(String(t??"").trim());return o?[Number(o[1]),Number(o[2]),Number(o[3])]:void 0},ro=(t,o)=>{const n=kt(t),s=kt(o);return!n||!s?!1:n[0]!==s[0]?n[0]>s[0]:n[1]!==s[1]?n[1]>s[1]:n[2]>s[2]},[ut,ao]=m.createSignal(void 0);h.updateCheck!==!1&&(async()=>{try{let t,o=0;try{const n=JSON.parse(window.localStorage.getItem(eo)??"null");typeof n?.ts=="number"&&typeof n.tag=="string"&&Date.now()-n.ts<6*36e5&&(o=n.ts,t=n.tag)}catch{}if(!t||!o){const n=await fetch(On,{headers:{Accept:"application/vnd.github+json"}});if(!n.ok)return;const s=await n.json();t=typeof s?.tag_name=="string"?s.tag_name:void 0,o=Date.now();try{window.localStorage.setItem(eo,JSON.stringify({ts:o,tag:t??""}))}catch{}}t&&ro(t,se)&&ao(t),g(`update-check: lokal=${se} remote=${t??"?"} → ${ut()??"aktuell"}`)}catch{}})();const[mt,qt]=m.createSignal("idle"),lo=()=>{qt(o=>o==="running"?o:"running");const t=o=>qt(o);try{Promise.resolve(a.main(so).update({current:se})).then(o=>{o?.ok===!0?(t("done"),g(`self-update: ok ${o.version} ${o.message}`)):(t("idle"),g(`self-update: fehl — ${o?.message??"kein Ergebnis"}`),$t())}).catch(o=>{t("idle"),g(`self-update: abgebrochen — ${o instanceof Error?o.message:String(o)}`),$t()})}catch{t("idle"),$t()}window.setTimeout(()=>{mt()==="running"&&(qt("idle"),$t())},45e3)},$t=()=>{try{a.main(no).open(Rn)}catch{}};g(`setup startet (id=${a.id}, display=${E}, cardStyle=${ct}, currency=${lt})`);const io=new Set(["total","today","week","month","session","agents"]),Mt=["total","week","today","session","agents"],le=t=>{const o=[];for(const n of t){if(typeof n!="string")continue;const s=n.trim().toLowerCase();io.has(s)&&!o.includes(s)&&o.push(s)}return o.length>0?o:Mt};let V;Array.isArray(h.barStats)?V=le(h.barStats):typeof h.barStats=="string"&&h.barStats.length>0?V=le(h.barStats.split(/[,\s]+/)):h.barStat==="weekly"?V=["week",...Mt.slice(2)]:h.barStat==="monthly"?V=["month",...Mt.slice(2)]:V=Mt;const[z,co]=m.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let ie=!1;const[Vt,uo]=m.createSignal(window.innerWidth<Z),ce=()=>{uo(window.innerWidth<Z),pt(void 0),j(),rt()};window.addEventListener("resize",ce);const mo=()=>E==="card"||E==="auto"&&!Vt(),de=()=>E==="pill"||E==="auto"&&Vt(),_t=()=>{const t=a.sessions.current?.();if(!t?.id)return;const n=t.server?.data?.session?.cost?.(t.id);return typeof n=="number"?n:void 0},ue=()=>{const t=a.sessions.current?.();if(!t?.id)return;const o=t.server?.data;if(typeof o?.session?.list!="function")return;let n;try{n=o.session.list({limit:me,order:"desc"})}catch{n=void 0}n==null&&(n=o.session.list());const s=n??[],r=new Map;let l=0,i=0;for(const c of s){if(!c||c.parentID!==t.id||t.projectID&&c.projectID&&c.projectID!==t.projectID)continue;l+=1;const d=typeof c.cost=="number"?c.cost:0;i+=d;const p=typeof c.agent=="string"&&c.agent?c.agent:"?",y=r.get(p)??{id:p,cost:0,input:0,output:0,count:0};y.count+=1,y.cost+=d,y.input+=typeof c.tokens?.input=="number"?c.tokens.input:0,y.output+=typeof c.tokens?.output=="number"?c.tokens.output:0,r.set(p,y)}return{rows:[...r.values()].sort((c,d)=>d.cost-c.cost),count:l,cost:i}},Gt=()=>{const t=ue();return t?{count:t.count,cost:t.cost,agents:t.rows.slice(0,3).map(o=>o.id)}:void 0},me=500,At=()=>{const t=a.sessions.current?.();if(!t?.id)return[];const o=t.server?.data;if(typeof o?.session?.list!="function")return[];let n;try{n=o.session.list({limit:me,order:"desc"})}catch{n=void 0}n==null&&(n=o.session.list());const s=[];for(const r of n??[]){if(!r||r.parentID!==null)continue;const l=typeof r.cost=="number"?r.cost:0;if(l<=0)continue;const i=typeof r.title=="string"&&r.title.trim()?r.title:a.t("costs.sessions.unnamed"),c=typeof r.tokens?.input=="number"?r.tokens.input:0,d=typeof r.tokens?.output=="number"?r.tokens.output:0;s.push({id:r.id,title:i,cost:l,tokens:c+d>0?{input:c,output:d}:void 0})}return s.sort((r,l)=>l.cost-r.cost)},Wt=async()=>{try{const t=new Date;t.setHours(0,0,0,0);const o=new Date(t);o.setDate(t.getDate()-(t.getDay()+6)%7);const n=new Date(t.getFullYear(),t.getMonth(),1),[s,r,l,i]=await Promise.all([at(a.client),at(a.client,t.getTime()),at(a.client,o.getTime()),at(a.client,n.getTime())]),c=d=>d?.models??[];if(co({total:Number(s?.cost??0),today:Number(r?.cost??0),week:Number(l?.cost??0),month:Number(i?.cost??0),models:c(s),todayModels:c(r),weekModels:c(l),monthModels:c(i)}),!ie){ie=!0;const d=z(),p=_t();g(`stats ok: gesamt=${d.total.toFixed(2)} heute=${d.today.toFixed(2)} session=${p?.toFixed(2)??"?"} modelle=${(d.models??[]).length}`)}return!0}catch(t){return g(`stats FEHLER: ${t instanceof Error?t.message:String(t)}`),!1}};(async()=>{for(let t=0;t<12;t+=1){if(await Wt())return;await new Promise(o=>setTimeout(o,5e3))}})();const ho=setInterval(()=>{Wt(),ee()},6e4);setInterval(()=>{ee()},15e3),q.createKeyed(()=>a.servers.get("sidecar")?.data,t=>t?m.onCleanup(t.on("session.execution.succeeded",()=>{Wt(),ee()})):void 0),a.add(q.Style,Fn);const po=450,[ht,Tt]=m.createSignal(!1),[Et,pt]=m.createSignal(void 0),[X,he]=m.createSignal("total");let Kt;const[Yt,pe]=m.createSignal(!1),N=()=>{window.clearTimeout(Kt),Yt()&&pe(!1)},ge=()=>{N(),Tt(!0)},gt=(t,o,n)=>{if(N(),Le(t),n){ht()||g(`panel: öffnen (inline, tab=${t})`),pt(void 0),Tt(!0);return}const s=(o??void 0)?.getBoundingClientRect();if(!s){g("panel: öffnen ohne Anker — verweigert");return}const r=Math.max(8,Math.min(s.left,window.innerWidth-8-420));pt({left:r,bottom:Math.max(8,window.innerHeight-s.top+12)}),ht()||g(`panel: öffnen (portal @r.top=${Math.round(s.top)}, left=${Math.round(s.left)}, tab=${t})`),window.setTimeout(()=>ne("open"),250),Bt("panel"),Tt(!0)},go=()=>{$||(N(),pe(!0),Kt=window.setTimeout(()=>{g("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),N(),Tt(!1),pt(void 0),I()&&j(),H()&&rt()},po))};m.onCleanup(()=>{N(),window.clearTimeout(Kt),pt(void 0)});const[I,fe]=m.createSignal(!1),[U,ve]=m.createSignal("today"),[Q,tt]=m.createSignal(void 0),[fo,be]=m.createSignal(!1),[vo,Zt]=m.createSignal(!1),[et,we]=m.createSignal([]),[Dt,It]=m.createSignal(-1),Jt=["var(--oc-accent)","rgb(130, 170, 255)","rgb(183, 148, 244)","rgb(110, 197, 141)","rgb(240, 133, 120)","rgb(96, 200, 220)"],Se="rgba(240, 240, 244, 0.28)",Pt="__other__",[Lt,Rt]=m.createSignal({items:[]}),ye=()=>et().reduce((t,o)=>t+o.cost,0),Xt=()=>et().reduce((t,o)=>t+o.steps,0),bo=new Intl.NumberFormat(it??"de-DE",{maximumFractionDigits:0}),wo=t=>lt==="USD"?"$"+bo.format(Math.max(Math.round(t),0)):new Intl.NumberFormat(it??"de-DE",{style:"currency",currency:lt,maximumFractionDigits:0}).format(Math.max(Math.round(t),0)),So=new Intl.NumberFormat(it??"de-DE",{maximumFractionDigits:1}),Qt=(t,o)=>o<=0?"0 %":`${So.format(t/o*100)} %`,yo=(t,o)=>t.length>o?`${t.slice(0,o-1)}…`:t,Co=t=>t===Pt?Se:Lt().items.find(n=>n.name===t)?.color??Se,xo=t=>{const o=Date.now(),n=new Date;n.setHours(0,0,0,0);const s=n.getFullYear(),r=n.getMonth(),l=n.getDate();if(t==="today"){const d=new Date,p=new Intl.DateTimeFormat(void 0,{hour:"2-digit",minute:"2-digit"}),y=new Intl.DateTimeFormat(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});return Array.from({length:12},(_,k)=>{const v=new Date(d.getFullYear(),d.getMonth(),d.getDate(),d.getHours()-11+k),A=v.getTime(),b=new Date(d.getFullYear(),d.getMonth(),d.getDate(),d.getHours()-11+k+1).getTime(),S=v.toDateString()===d.toDateString()?`${p.format(A)}–${p.format(b)}`:`${y.format(A)}–${p.format(b)}`;return{from:A,to:b,label:String(v.getHours()),info:S,future:A>=o}})}if(t==="week"){const d=new Date(s,r,l-(n.getDay()+6)%7),p=d.getFullYear(),y=d.getMonth(),_=d.getDate(),k=new Intl.DateTimeFormat(void 0,{weekday:"short"}),v=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:7},(A,b)=>{const S=new Date(p,y,_+b).getTime(),u=new Date(p,y,_+b+1).getTime();return{from:S,to:u,label:k.format(S),info:v.format(S),future:S>=o}})}const i=new Date(s,r+1,0).getDate(),c=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:i},(d,p)=>{const y=new Date(s,r,1+p).getTime(),_=new Date(s,r,2+p).getTime();return{from:y,to:_,label:String(1+p),info:c.format(y),future:y>=o}})},Ce=t=>{const o=new Map;for(const n of Array.isArray(t)?t:[]){const s=n?.model?.id;!s||typeof n?.cost!="number"||o.set(s,(o.get(s)??0)+Math.max(n.cost,0))}return[...o].map(([n,s])=>({name:n,cost:s})).sort((n,s)=>s.cost-n.cost)},xe=new Map,ko=async(t,o,n,s=!1)=>{const r=xe.get(t);if(r&&r.expires>Date.now()&&!(s&&r.expires!==Number.POSITIVE_INFINITY))return r;try{const l=await at(a.client,t,o,n?"none":void 0),i={cost:Number(l?.cost??0),steps:Number(l?.steps??0),models:Ce(l?.models),expires:o<=Date.now()?Number.POSITIVE_INFINITY:Date.now()+6e4};return xe.set(t,i),i}catch{return}},ke=new Map,$o=async(t,o=!1)=>{const n=ke.get(t);if(n&&n.expires>Date.now()&&!o)return n;try{const s=await at(a.client,t),r={cost:Number(s?.cost??0),steps:Number(s?.steps??0),models:Ce(s?.models),expires:Date.now()+6e4};return ke.set(t,r),r}catch{return}};let ot;const Mo=async()=>{if(ot)return ot;const t=Date.now()-1,o=t-1;for(const n of[!0,!1])try{const s=await at(a.client,o,t,n?"none":void 0);if(Number(s?.range?.from)===o&&Number(s?.range?.to)===t)return ot=n?"window":"window-notools",g(`chart: Fenster-Modus aktiv (${ot})`),ot}catch{}return ot="cum",g("chart: to-Fenster nicht unterstützt — kumulativer Fallback"),ot},_o=async(t,o,n)=>{const s=new Array(t.length);let r=0;const l=async()=>{for(;;){const i=r;if(i>=t.length)return;r+=1,s[i]=await n(t[i])}};return await Promise.all(Array.from({length:Math.min(Math.max(o,1),t.length)},l)),s};let nt=0,$e=0;const te=async(t,o=!1)=>{const n=++nt;$e=Date.now(),be(!0),Zt(!1);try{const s=xo(t),r=s.filter(u=>!u.future);if(r.length===0){n===nt&&(we(s.map(u=>({label:u.label,info:u.info,cost:0,steps:0,parts:[]}))),Rt({items:[]}));return}const l=await Mo(),i=await _o(r,6,u=>l==="cum"?$o(u.from,o):ko(u.from,u.to,l==="window",o));if(n!==nt)return;if(i.every(u=>u===void 0)){Zt(!0),Rt({items:[]}),g(`chart(${t}): stats nicht abrufbar`);return}const c=(u,f)=>{const x=new Map;for(const C of u??[])x.set(C.name,C.cost);for(const C of f??[])x.set(C.name,(x.get(C.name)??0)-C.cost);return[...x].map(([C,w])=>({name:C,cost:Math.max(w,0)})).sort((C,w)=>w.cost-C.cost)},d=s.map((u,f)=>{if(f>=r.length)return{label:u.label,info:u.info,cost:0,steps:0,models:[]};const x=i[f];if(l==="cum"){const C=f+1<r.length?i[f+1]:void 0;return{label:u.label,info:u.info,cost:Math.max((x?.cost??0)-(C?.cost??0),0),steps:Math.max((x?.steps??0)-(C?.steps??0),0),models:c(x?.models,C?.models)}}return{label:u.label,info:u.info,cost:x?.cost??0,steps:x?.steps??0,models:x?.models??[]}});if(n!==nt)return;const p=new Map;let y=0;for(const u of d){for(const f of u.models)p.set(f.name,(p.get(f.name)??0)+f.cost);y+=u.cost}const _=[...p].filter(([,u])=>u>0).sort((u,f)=>f[1]-u[1]),k=_.slice(0,Jt.length).map(([u,f],x)=>({name:u,color:Jt[x],cost:f,share:Qt(f,y)})),v=_.slice(Jt.length).reduce((u,[,f])=>u+f,0),A={items:k,other:v>0?{cost:v,share:Qt(v,y)}:void 0},b=new Set(k.map(u=>u.name)),S=d.map(u=>{const f=new Map(u.models.map(w=>[w.name,w.cost])),x=k.map(w=>({name:w.name,cost:Math.max(f.get(w.name)??0,0)})).filter(w=>w.cost>1e-9),C=u.models.reduce((w,P)=>w+(b.has(P.name)?0:P.cost),0);return C>1e-9&&x.push({name:Pt,cost:C}),{label:u.label,info:u.info,cost:u.cost,steps:u.steps,parts:x}});if(n!==nt)return;Rt(A),we(S),g(`chart(${t}): ${r.length}/${s.length} Buckets (${l}), Summe=${S.reduce((u,f)=>u+f.cost,0).toFixed(2)}, Modelle=${k.length}${A.other?"+weitere":""}`)}catch(s){n===nt&&(Zt(!0),Rt({items:[]})),g(`chart(${t}) FEHLER: ${s instanceof Error?s.message:String(s)}`)}finally{n===nt&&be(!1)}},ee=()=>{I()&&(Date.now()-$e<3e3||te(U(),!0))},ft=t=>{if(t==="week")return 7;if(t==="today")return 12;const o=new Date;return o.setHours(0,0,0,0),new Date(o.getFullYear(),o.getMonth()+1,0).getDate()},Me=t=>t<=7?44:t<=12?28:12,vt=t=>Me(t)*t+26,G=4,_e=214,Ae=()=>document.querySelector(".overall-costs-models:not(.overall-costs-chart):not(.overall-costs-agents)"),Ot=t=>{let o=t-To();return o<8&&H()&&(g("chart: kein Platz links neben der Agents-Card — sie schließt"),rt(),o=t),Math.max(8,o)},Ao=(t,o)=>{const n=Ae()?.getBoundingClientRect();if(n){const l=Ot(n.left-vt(ft(t))-G);return n.bottom-n.top>=_e?tt({left:l,top:n.top,bottom:null,flushBottom:n.bottom,anchorLeft:n.left}):tt({left:l,top:null,bottom:window.innerHeight-n.bottom,flushBottom:n.bottom,anchorLeft:n.left}),!0}const s=o?.closest?.(".overall-costs-card"),r=(s??o)?.getBoundingClientRect();return r?(s?.classList.contains("overall-costs-card--bar")?tt({left:10,top:null,bottom:Math.max(8,window.innerHeight-r.top+8)}):r.bottom-r.top>=_e?tt({left:Ot(r.left-vt(ft(t))-G),top:r.top,bottom:null,flushBottom:r.bottom,anchorLeft:r.left}):tt({left:Ot(r.left-vt(ft(t))-G),top:null,bottom:window.innerHeight-r.bottom,flushBottom:r.bottom,anchorLeft:r.left}),!0):!1};let bt;const Ft=()=>{const t=Q();if(!t)return;let{left:o,top:n,bottom:s}=t;if(t.anchorLeft!==void 0&&(o=Ot(t.anchorLeft-vt(ft(U()))-G)),n!==null&&t.flushBottom!==void 0){const r=document.querySelector(".overall-costs-chart");if(r){const l=r.getBoundingClientRect().height;n+l>t.flushBottom+1&&(n=null,s=window.innerHeight-t.flushBottom)}}(o!==t.left||n!==t.top||s!==t.bottom)&&(tt({...t,left:o,top:n,bottom:s}),Bt("graph-fix"))},Nt=(t,o)=>{if(ve(t),!Ao(t,o)){g("chart: öffnen ohne Anker — verweigert");return}N(),It(-1),fe(!0),g(`chart: öffnen (${t})`),te(t,!0),queueMicrotask(Ft),Bt("graph")},j=()=>{fe(!1),tt(void 0),It(-1),bt?.disconnect(),H()&&Ee()},st=240,[H,Te]=m.createSignal(!1),[W,wt]=m.createSignal(void 0),To=()=>H()?st+G:0,Ee=t=>{if(t?.closest?.(".overall-costs-card")?.classList.contains("overall-costs-card--bar")&&t){const c=t.getBoundingClientRect(),d=Math.max(8,Math.min(c.left,window.innerWidth-8-st));return wt({left:d,top:null,bottom:Math.max(8,window.innerHeight-c.top+12)}),!0}if(I()&&Q()){const c=Q(),d=c.left-st-G;return d<8?(g("agents: kein Platz links neben dem Graph — verweigert"),!1):(wt(c.top!==null?{left:d,top:c.top,bottom:null}:{left:d,top:null,bottom:c.bottom}),!0)}const n=Ae()?.getBoundingClientRect();if(n){const c=n.left-st-G;return c<8?(g("agents: kein Platz links neben dem Panel — verweigert"),!1):(wt({left:c,top:null,bottom:Math.max(8,window.innerHeight-n.bottom)}),!0)}const l=(t?.closest?.(".overall-costs-card")??t??document.querySelector(".overall-costs-card"))?.getBoundingClientRect();if(!l)return!1;const i=l.left-st-G;return i<8?(g("agents: kein Platz links neben der Karte — verweigert"),!1):(wt({left:i,top:null,bottom:Math.max(8,window.innerHeight-l.bottom)}),!0)},Eo=t=>{if(N(),!Ee(t)){g("agents: öffnen ohne Anker — verweigert");return}Te(!0),g("agents: öffnen"),Bt("agents")},rt=()=>{Te(!1),wt(void 0),I()&&queueMicrotask(Ft)},De=t=>{H()||Eo(t)},Do=t=>{const o=[],n=(s,r)=>{const l=document.querySelector(s);if(!l)return;const i=l.getBoundingClientRect();i.width>0&&i.height>0&&o.push({name:r,r:i})};n(".overall-costs-card","Karte"),n(".overall-costs-models:not(.overall-costs-chart):not(.overall-costs-agents)","Panel"),n(".overall-costs-chart","Graph"),n(".overall-costs-agents","Agents");for(let s=0;s<o.length;s++)for(let r=s+1;r<o.length;r++){const l=o[s].r,i=o[r].r,c=Math.min(l.right,i.right)-Math.max(l.left,i.left),d=Math.min(l.bottom,i.bottom)-Math.max(l.top,i.top);c>1&&d>1&&g(`Überdeckung[${t}]: ${o[s].name} ↔ ${o[r].name} (${Math.round(c)}×${Math.round(d)} px) | Karten: `+o.map(p=>`${p.name}@${Math.round(p.r.left)},${Math.round(p.r.top)}`).join(" "))}},Bt=t=>{window.setTimeout(()=>Do(t),90)},Ie=()=>{const t=X();return t==="week"||t==="month"||t==="today"?t:U()},Io=()=>{I()||Nt(Ie())},Po=()=>{I()?j():Nt(Ie())},Lo=(t,o)=>{I()&&U()===t?j():Nt(t,o)},Ro=t=>{I()?j():Nt(U(),t)},Pe=t=>{t!==U()&&(ve(t),te(t,!0),he(t))},Oo=t=>{I()&&(t!=="today"&&t!=="week"&&t!=="month"||U()!==t&&Pe(t))},Le=t=>{he(t),Oo(t)},zt=t=>{const o=t==="today"?z().todayModels:t==="week"?z().weekModels:t==="month"?z().monthModels:z().models,n=new Map;for(const s of o??[]){const r=String(s?.model?.id??"?"),l=n.get(r)??{id:r,cost:0,input:0,output:0};typeof s?.cost=="number"&&(l.cost+=s.cost);const i=s?.tokens;typeof i?.input=="number"&&(l.input+=i.input),typeof i?.output=="number"&&(l.output+=i.output),n.set(r,l)}return[...n.values()].sort((s,r)=>r.cost-s.cost)},St=t=>{const o=()=>t.pos?.()??{},n=()=>t.width?t.width():void 0,s=o().left!==void 0||o().right!==void 0||o().top!==void 0||o().bottom!==void 0,r=l=>l==null?"auto":`${l}px`;return(()=>{var l=Xe();return e.use(i=>t.onElement?.(i),l),l.addEventListener("mouseenter",i=>t.onMouseEnter?.(i)),e.insert(l,()=>t.children),e.effect(i=>{var c=t.extra?`overall-costs-models ${t.extra}`:"overall-costs-models",d=Yt()?"true":void 0,p=s?{position:"fixed",left:r(o().left),right:r(o().right),top:r(o().top),bottom:r(o().bottom),width:n()===void 0?void 0:`${n()}px`}:{};return c!==i.e&&e.className(l,i.e=c),d!==i.t&&e.setAttribute(l,"data-fading",i.t=d),i.a=e.style(l,p,i.a),i},{e:void 0,t:void 0,a:void 0}),l})()},Re=t=>(()=>{var o=dn();return e.insert(o,e.createComponent(m.For,{get each(){return t.tabs},children:n=>(()=>{var s=un();return s.$$click=()=>t.onSelect?.(n.id),e.insert(s,()=>n.label),e.effect(()=>e.setAttribute(s,"data-active",t.active()===n.id)),s})()})),o})(),Fo=()=>e.createComponent(Re,{get tabs(){return[{id:"total",label:a.t("costs.total")},{id:"month",label:a.t("costs.month")},{id:"week",label:a.t("costs.week")},{id:"today",label:a.t("costs.today")}]},active:()=>X(),onSelect:t=>Le(t)}),No=()=>e.createComponent(m.Show,{get when(){return zt(X()).length>0},get fallback(){return(()=>{var t=yt(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(m.For,{get each(){return zt(X()).slice(0,F)},children:t=>(()=>{var o=ae(),n=o.firstChild,s=n.firstChild,r=n.nextSibling;return e.insert(s,()=>t.id),e.insert(n,e.createComponent(m.Show,{get when(){return B&&t.input+t.output>0},get children(){var l=Qe(),i=l.firstChild,c=i.nextSibling;return c.nextSibling,e.insert(l,()=>M(t.input),c),e.insert(l,()=>M(t.output),null),l}}),null),e.insert(r,()=>O(t.cost)),o})()}),e.createComponent(m.Show,{get when(){return zt(X()).length>F},get children(){var t=re(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>zt(X()).length-F,s),e.insert(o,()=>a.t("costs.models.more"),null),t}})]}}),Bo=()=>e.createComponent(m.Show,{get when(){return At().length>0},get fallback(){return(()=>{var t=yt(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(m.For,{get each(){return At().slice(0,F)},children:t=>{const o=t.tokens?.input??0,n=t.tokens?.output??0;return(()=>{var s=ae(),r=s.firstChild,l=r.firstChild,i=r.nextSibling;return e.insert(l,()=>t.title),e.insert(r,e.createComponent(m.Show,{when:B&&o+n>0,get children(){var c=Qe(),d=c.firstChild,p=d.nextSibling;return p.nextSibling,e.insert(c,()=>M(o),p),e.insert(c,()=>M(n),null),c}}),null),e.insert(i,()=>O(t.cost)),s})()}}),e.createComponent(m.Show,{get when(){return At().length>F},get children(){var t=re(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>At().length-F,s),e.insert(o,()=>a.t("costs.sessions.more"),null),t}})]}}),Oe=()=>{const t=()=>ue(),o=()=>(t()?.rows??[]).filter(n=>n.cost>0||n.input+n.output>0);return e.createComponent(m.Show,{get when(){return o().length>0},get fallback(){return(()=>{var n=yt(),s=n.firstChild;return e.insert(s,()=>a.t("costs.models.none")),n})()},get children(){return[(()=>{var n=mn(),s=n.firstChild,r=s.nextSibling;return e.insert(n,e.createComponent(a.ui.Icon,{get name(){return a.icons.bot},size:"small"}),s),e.insert(s,()=>a.t("costs.agents"),null),e.insert(s,(()=>{var l=e.memo(()=>(t()?.count??0)>1);return()=>l()?` (${t()?.count})`:""})(),null),e.insert(r,()=>O(t()?.cost??0)),n})(),e.createComponent(m.For,{get each(){return o().slice(0,F)},children:n=>(()=>{var s=ae(),r=s.firstChild,l=r.firstChild,i=r.nextSibling;return e.insert(l,()=>n.id),e.insert(r,e.createComponent(m.Show,{get when(){return B&&n.input+n.output>0||n.count>1},get children(){var c=hn();return e.insert(c,()=>[B&&n.input+n.output>0?`in ${M(n.input)} · out ${M(n.output)}`:"",n.count>1?`${n.count}×`:""].filter(Boolean).join(" · ")),c}}),null),e.insert(i,()=>O(n.cost)),s})()}),e.createComponent(m.Show,{get when(){return o().length>F},get children(){var n=re(),s=n.firstChild,r=s.firstChild,l=r.nextSibling;return l.nextSibling,e.insert(s,()=>o().length-F,l),e.insert(s,()=>a.t("costs.agents.more"),null),n}})]}})},Fe=()=>[e.createComponent(Fo,{}),e.createComponent(m.Show,{get when(){return X()!=="sessions"},get fallback(){return e.createComponent(Bo,{})},get children(){return e.createComponent(No,{})}}),e.createComponent(m.Show,{when:dt==="panel",get children(){var t=pn(),o=t.firstChild;return t.$$click=()=>Po(),t.addEventListener("mouseenter",()=>Io()),e.insert(t,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"}),o),e.insert(o,()=>a.t("costs.chart.toggle")),e.effect(n=>{var s=a.t("costs.chart.open"),r=I();return s!==n.e&&e.setAttribute(t,"aria-label",n.e=s),r!==n.t&&e.setAttribute(t,"data-active",n.t=r),n},{e:void 0,t:void 0}),t}})],zo=()=>e.createComponent(Re,{get tabs(){return[{id:"today",label:a.t("costs.today")},{id:"week",label:a.t("costs.week")},{id:"month",label:a.t("costs.month")}]},active:()=>U(),onSelect:t=>Pe(t)}),Ho=t=>{const o=t.rows,n=o.length;if(n===0)return[];const s=Me(n),r=Math.max(4,s-(n<=7?10:n<=12?6:5)),l=n>12?26:12,i=82,c=l+i,d=s*n,p=c+16,y=Math.max(...o.map(v=>v.cost),0),_=Math.max(...o.map(v=>v.steps),0),k=[];for(let v=0;v<o.length;v++){const A=o[v];if(Math.round(A.cost)<=0)continue;const b=y>0&&A.cost>0?Math.max(A.cost/y*i,2):0;k.push({i:v,x:v*s+s/2,y:c-b-(n>12?2:3),text:wo(A.cost)})}return(()=>{var v=fn(),A=v.firstChild;return e.setAttribute(v,"width",d),e.setAttribute(v,"height",p),e.setAttribute(v,"viewBox",`0 0 ${d} ${p}`),e.setAttribute(A,"x2",d),e.setAttribute(A,"y1",c+.5),e.setAttribute(A,"y2",c+.5),e.insert(v,e.createComponent(m.For,{each:o,children:(b,S)=>{const u=y>0&&b.cost>0?Math.max(b.cost/y*i,2):0,f=b.parts.length>0?b.parts:[{name:Pt,cost:b.cost}],x=b.cost>0?b.cost:1,C=[];{let w=0;for(let P=0;P<f.length;P++){const R=P===f.length-1?Math.max(u-w,0):f[P].cost/x*u;C.push({name:f[P].name,y:c-w-R,h:R}),w+=R}}return[e.createComponent(m.For,{each:C,children:(w,P)=>(()=>{var R=bn();return e.setAttribute(R,"width",r),e.effect(L=>{var Ve=S()*s+(s-r)/2,Ge=w.y,We=Math.max(w.h,1),Ke=P()===C.length-1?n<=12?2.5:1:0,Ye=Co(w.name),Ze=Dt()===S()?1:.85;return Ve!==L.e&&e.setAttribute(R,"x",L.e=Ve),Ge!==L.t&&e.setAttribute(R,"y",L.t=Ge),We!==L.a&&e.setAttribute(R,"height",L.a=We),Ke!==L.o&&e.setAttribute(R,"rx",L.o=Ke),Ye!==L.i&&e.setAttribute(R,"fill",L.i=Ye),Ze!==L.n&&e.setAttribute(R,"opacity",L.n=Ze),L},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),R})()}),(()=>{var w=vn();return e.setAttribute(w,"y",c+12),e.setAttribute(w,"font-size",n<=12?"9.5":"8.5"),e.insert(w,()=>b.label),e.effect(P=>{var R=S()*s+s/2,L=Dt()===S()?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.5)";return R!==P.e&&e.setAttribute(w,"x",P.e=R),L!==P.t&&e.setAttribute(w,"fill",P.t=L),P},{e:void 0,t:void 0}),w})()]}}),null),e.insert(v,e.createComponent(m.Show,{when:_>0,get children(){return[(()=>{var b=gn();return e.effect(()=>e.setAttribute(b,"points",o.map((S,u)=>`${u*s+s/2},${c-3-S.steps/_*(i-8)}`).join(" "))),b})(),e.createComponent(m.For,{each:o,children:(b,S)=>(()=>{var u=wn();return e.effect(f=>{var x=S()*s+s/2,C=c-3-b.steps/_*(i-8);return x!==f.e&&e.setAttribute(u,"cx",f.e=x),C!==f.t&&e.setAttribute(u,"cy",f.t=C),f},{e:void 0,t:void 0}),u})()})]}}),null),e.insert(v,e.createComponent(m.For,{each:k,children:b=>(()=>{var S=Sn();return e.setAttribute(S,"text-anchor",n>12?"start":"middle"),e.setAttribute(S,"font-size",n<=7?"9.5":n<=12?"9":"8.5"),e.insert(S,()=>b.text),e.effect(u=>{var f=b.x,x=b.y,C=Dt()===b.i?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.6)",w=n>12?`rotate(-90 ${b.x} ${b.y})`:void 0;return f!==u.e&&e.setAttribute(S,"x",u.e=f),x!==u.t&&e.setAttribute(S,"y",u.t=x),C!==u.a&&e.setAttribute(S,"fill",u.a=C),w!==u.o&&e.setAttribute(S,"transform",u.o=w),u},{e:void 0,t:void 0,a:void 0,o:void 0}),S})()}),null),e.insert(v,e.createComponent(m.For,{each:o,children:(b,S)=>(()=>{var u=yn();return u.addEventListener("mouseleave",()=>It(-1)),u.addEventListener("mouseenter",()=>It(S())),e.setAttribute(u,"width",s),e.setAttribute(u,"height",p),e.effect(()=>e.setAttribute(u,"x",S()*s)),u})()}),null),v})()},Ne=3,Uo=()=>{const t=()=>Lt().items.slice(Ne),o=()=>t().map(n=>`${n.name} · ${O(n.cost)} · ${n.share}`).join(`
`);return(()=>{var n=xn();return e.insert(n,e.createComponent(m.For,{get each(){return Lt().items.slice(0,Ne)},children:s=>(()=>{var r=kn(),l=r.firstChild,i=l.nextSibling,c=i.nextSibling;return e.insert(i,()=>s.name),e.insert(c,()=>s.share),e.effect(d=>{var p=`${s.name} · ${O(s.cost)} · ${s.share}`,y=s.color;return p!==d.e&&e.setAttribute(r,"title",d.e=p),y!==d.t&&e.setStyleProperty(l,"background",d.t=y),d},{e:void 0,t:void 0}),r})()}),null),e.insert(n,e.createComponent(m.Show,{get when(){return Lt().other},keyed:!0,children:s=>(()=>{var r=$n(),l=r.firstChild,i=l.nextSibling,c=i.nextSibling;return e.insert(i,()=>a.t("costs.models.more")),e.insert(c,()=>s.share),e.effect(()=>e.setAttribute(r,"title",`${a.t("costs.models.more")} · ${O(s.cost)} · ${s.share}`)),r})()}),null),e.insert(n,e.createComponent(m.Show,{get when(){return t().length>0},get children(){var s=Cn();return s.firstChild,e.insert(s,()=>t().length,null),e.effect(()=>e.setAttribute(s,"title",o())),s}}),null),n})()},jo=()=>{const t=()=>{if(fo()&&et().length===0)return a.t("costs.loading");const o=Dt(),n=o>=0?et()[o]:void 0;if(n){const r=[...n.parts].sort((c,d)=>d.cost-c.cost)[0],l=r&&r.name!==Pt?`${yo(r.name,22)} ${Qt(r.cost,n.cost)}`:"",i=l?` · ${l}`:"";return`${n.info} · ${O(n.cost)} · ${n.steps} ${a.t("costs.chart.steps")}${i}`}const s=Xt()>0?` · ${Xt()} ${a.t("costs.chart.steps")}`:"";return`${a.t("costs.chart.sum")} ${O(ye())}${s}`};return(()=>{var o=Mn();return e.insert(o,t),o})()},qo=()=>[e.createComponent(zo,{}),e.createComponent(m.Show,{get when(){return!vo()},get fallback(){return(()=>{var t=yt(),o=t.firstChild;return e.insert(o,()=>a.t("costs.chart.unavailable")),t})()},get children(){return[(()=>{var t=_n();return e.insert(t,e.createComponent(m.Show,{get when(){return et().length===0||ye()===0&&Xt()===0},get fallback(){return e.createComponent(m.Show,{get when(){return et()},keyed:!0,children:o=>e.createComponent(Ho,{rows:o})})},get children(){var o=yt(),n=o.firstChild;return e.insert(n,(()=>{var s=e.memo(()=>et().length===0);return()=>s()?a.t("costs.loading"):a.t("costs.models.none")})()),o}})),t})(),e.createComponent(Uo,{}),e.createComponent(jo,{})]}})],Vo=(t,o)=>{const s=[];for(const r of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])s.push(r.getBoundingClientRect());return s.some(r=>t>=r.left-12&&t<=r.right+12&&o>=r.top-12&&o<=r.bottom+12)},Be=t=>{if(!$){if(!ht()&&!Et()&&!I()&&!H()){N();return}if(Vo(t.clientX,t.clientY)){N();return}Yt()||go()}};document.addEventListener("mousemove",Be),m.onCleanup(()=>{document.removeEventListener("mousemove",Be),N()});const ze=t=>(()=>{var o=An(),n=o.firstChild;return o.addEventListener("mouseenter",s=>{t.inline?gt("total",void 0,!0):gt("total",s.currentTarget)}),e.insert(o,e.createComponent(a.ui.Icon,{get name(){return a.icons.coins},size:"small"}),n),e.insert(n,()=>a.t("costs.title")),e.insert(o,e.createComponent(m.Show,{when:dt==="header",get children(){var s=to();return s.$$click=r=>{r.stopPropagation(),Ro(r.currentTarget)},e.insert(s,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(r=>{var l=a.t("costs.chart.open"),i=I();return l!==r.e&&e.setAttribute(s,"aria-label",r.e=l),i!==r.t&&e.setAttribute(s,"data-active",r.t=i),r},{e:void 0,t:void 0}),s}}),null),e.insert(o,e.createComponent(m.Show,{get when(){return e.memo(()=>!!t.inline)()&&ht()},get children(){return e.createComponent(St,{onMouseEnter:()=>ge(),get children(){return e.createComponent(Fe,{})}})}}),null),e.effect(()=>e.className(o,"overall-costs-head"+(t.up?" overall-costs-head--up":"")+(t.side?" overall-costs-head--side":""))),o})(),Go={total:a.icons.coins,today:a.icons.calendar,week:a.icons.calendar,month:a.icons.calendar,session:a.icons.session,agents:a.icons.bot},Wo={total:a.t("costs.total"),today:a.t("costs.today"),week:a.t("costs.week"),month:a.t("costs.month"),session:a.t("costs.session"),agents:a.t("costs.agents")},oe=t=>{if(t==="total")return Math.max(z().total,0);if(t==="today")return Math.max(z().today,0);if(t==="week")return Math.max(z().week,0);if(t==="month")return Math.max(z().month,0);if(t==="session"){const n=_t();return typeof n=="number"?n:0}const o=Gt();return o&&o.cost>0?o.cost:0},Ko=t=>{if(!T)return!0;if(t==="agents"){const o=Gt();return o!==void 0&&o.count>0&&o.cost>0}return t==="session"?_t()!==void 0:oe(t)>0},Yo=()=>V.filter(Ko),He=()=>Yo().length>0||ut()!==void 0,Zo={total:"total",today:"today",week:"week",month:"month",...jt?{session:"sessions"}:{}};function Ue(t={}){const o=()=>Gt(),n=()=>{if(!T)return V;const s=o();return V.filter(r=>r==="agents"?s!==void 0&&s.count>0&&s.cost>0:r==="session"?_t()!==void 0:oe(r)>0)};return[e.createComponent(m.For,{get each(){return n()},children:s=>{const r=Zo[s],i=r!==void 0?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:d=>{t.inline?gt(r,void 0,!0):gt(r,d.currentTarget)}}:s==="agents"&&Ct?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:d=>De(d.currentTarget),onClick:d=>De(d.currentTarget)}:{class:"overall-costs-row"},c=s==="today"||s==="week"||s==="month";return(()=>{var d=En(),p=d.firstChild,y=p.nextSibling;return e.spread(d,i,!1,!0),e.insert(d,e.createComponent(a.ui.Icon,{get name(){return Go[s]},size:"small"}),p),e.insert(p,()=>Wo[s],null),e.insert(p,(()=>{var _=e.memo(()=>s==="agents"&&(o()?.count??0)>1);return()=>_()?` (${o()?.count})`:""})(),null),e.insert(y,()=>O(oe(s))),e.insert(d,e.createComponent(m.Show,{when:J&&c,get children(){var _=to();return _.$$click=k=>{k.stopPropagation(),Lo(s,k.currentTarget)},e.insert(_,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(k=>{var v=a.t("costs.chart.open"),A=I()&&U()===s;return v!==k.e&&e.setAttribute(_,"aria-label",k.e=v),A!==k.t&&e.setAttribute(_,"data-active",k.t=A),k},{e:void 0,t:void 0}),_}}),null),d})()}}),e.createComponent(m.Show,{get when(){return e.memo(()=>!!t.showUpdate)()&&ut()},get children(){var s=Tn(),r=s.firstChild,l=r.nextSibling;return e.addEventListener(s,"click",mt()==="running"?void 0:lo,!0),e.insert(r,(()=>{var i=e.memo(()=>mt()==="running");return()=>i()?"⏳ Update…":mt()==="done"?"✓ Update":"⬆ Update"})()),e.insert(l,ut),e.effect(()=>e.setAttribute(s,"title",mt()==="done"?"Update installiert - Plugin wird neu geladen":"Klicken installiert "+(ut()??"")+" (git pull)")),s}})]}const[Jo,Ht]=m.createSignal(!1),je=t=>{if(t.key==="Escape"){if(I()){j();return}if(H()){rt();return}Ht(!1)}};document.addEventListener("keydown",je,!0);const qe=t=>{if(!I()&&!H())return;const o=t.target;o&&typeof o.closest=="function"&&o.closest(".overall-costs-card, .overall-costs-models")||(I()&&j(),H()&&rt())};document.addEventListener("mousedown",qe),m.onCleanup(()=>{document.removeEventListener("keydown",je,!0),document.removeEventListener("mousedown",qe),j(),rt(),Ht(!1)}),a.add(q.Slot,()=>mo()?{at:"window.bottom",order:20,render:()=>[e.createComponent(m.Show,{get when(){return z().total>=0},get fallback(){return(()=>{var t=Dn(),o=t.firstChild,n=o.firstChild;return e.className(t,xt),e.insert(n,()=>a.t("costs.loading")),t})()},get children(){return e.createComponent(m.Show,{get when(){return He()},get children(){var t=Xe();return e.className(t,xt),e.insert(t,e.createComponent(ze,{up:!0}),null),e.insert(t,e.createComponent(Ue,{showUpdate:!0}),null),t}})}}),e.createComponent(m.Show,{get when(){return Et()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(St,{pos:()=>({left:Et().left,bottom:Et().bottom}),onMouseEnter:()=>{ht()||g("panel: mouseenter NACH hide — Race erkannt"),ge()},get children(){return e.createComponent(Fe,{})}})}})}}),e.createComponent(m.Show,{get when(){return e.memo(()=>!!I())()&&Q()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(St,{extra:"overall-costs-chart",width:()=>vt(ft(U())),pos:()=>({left:Q().left,top:Q().top,bottom:Q().bottom}),onElement:t=>{bt?.disconnect(),!bt&&typeof ResizeObserver<"u"&&(bt=new ResizeObserver(()=>Ft())),bt?.observe(t),queueMicrotask(Ft)},get children(){return e.createComponent(qo,{})}})}})}}),e.createComponent(m.Show,{get when(){return e.memo(()=>!!H())()&&W()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(St,{extra:"overall-costs-agents",width:()=>st,pos:()=>({left:W().left,top:W().top,bottom:W().bottom}),onMouseEnter:()=>N(),get children(){return e.createComponent(Oe,{})}})}})}})]}:void 0),a.add(q.ComposerPill,()=>{if(de())return{id:"overall",order:60,show:t=>{const o=z();if(!(o.total<0)&&He())return{icon:a.icons.coins,label:`${O(o.total)}`,title:a.t("costs.summary.title"),run:()=>Ht(n=>!n)}}}}),a.add(q.Slot,()=>de()?{at:"window.bottom",order:21,render:()=>e.createComponent(m.Show,{get when(){return Jo()},get children(){return e.createComponent(e.Portal,{get children(){return[(()=>{var t=In(),o=t.firstChild;return t.$$click=()=>{Ht(!1),j(),rt()},o.$$click=n=>n.stopPropagation(),e.insert(o,e.createComponent(ze,{side:!0,inline:!0}),null),e.insert(o,e.createComponent(Ue,{inline:!0,showUpdate:!0}),null),t})(),e.createComponent(m.Show,{get when(){return e.memo(()=>!!H())()&&W()},get children(){return e.createComponent(St,{extra:"overall-costs-agents",width:()=>st,pos:()=>({left:W().left,top:W().top,bottom:W().bottom}),onMouseEnter:()=>N(),get children(){return e.createComponent(Oe,{})}})}})]}})}})}:void 0),g("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const ne=t=>{try{const o=[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")],n=o.map((s,r)=>{const l=s.getBoundingClientRect(),i=getComputedStyle(s),c=s.firstElementChild;return`#${r} ${Math.round(l.width)}x${Math.round(l.height)}@(${Math.round(l.x)},${Math.round(l.y)}) justify=${i.justifyContent} firstX=${c?Math.round(c.getBoundingClientRect().x):"?"} text="${(s.textContent??"").slice(0,50)}"`}).join(" ; ");g(`DOM[${t}]: ${o.length} Karte(n): ${n||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${Vt()} modus=${E}`)}catch(o){g(`DOM[${t}]: Messung fehlerhaft: ${o instanceof Error?o.message:String(o)}`)}};return D&&(window.setTimeout(()=>ne("4s"),4e3),window.setTimeout(()=>ne("12s"),12e3),$&&window.setTimeout(()=>{const t=document.querySelector(".overall-costs-head");t?gt($,t):g("shot: kein Kopf-Element gefunden")},4e3)),m.onCleanup(()=>window.removeEventListener("resize",ce)),()=>clearInterval(ho)},main(a){if(a.provide(so,{update:$=>(async()=>{await import("node:url");const T=await import("node:path"),g=String($?.current??"");try{const ct=await a.client.plugin?.list?.(),Ut=Array.isArray(ct)?ct:[],F=M=>M.replace(/[\\/]+$/,"").split(/[\\/]/).pop()?.toLowerCase()??"",B=Ut.find(M=>M?.id===a.id||M?.source?.type==="local"&&M.source.path&&F(M.source.path)===F("overallcost")),Z=B?.source&&B.source.type==="local"?String(B.source.path):B?.source?.type==="package"&&B.source.target?String(B.source.target):void 0;if(typeof Z!="string"||!Z)return{ok:!1,version:g,message:"kein lokales Installationsverzeichnis im Inventar"};const dt=await import("node:child_process"),J=await new Promise(M=>{dt.execFile("git",["-C",Z,"pull","--ff-only"],{timeout:2e4,maxBuffer:1024*1024},(xt,lt,it)=>{const O=String(lt??""),kt=String(it??"");M({stdout:O,stderr:kt,ok:!xt})})});if(!J.ok)return{ok:!1,version:g,message:`git pull fehlgeschlagen: ${[J.stderr,J.stdout].map(M=>M.trim()).filter(Boolean).join(" · ").slice(0,200)}`};const jt=await import("node:fs");let Ct=g;try{const M=JSON.parse(jt.readFileSync(T.join(Z,"package.json"),"utf8"));typeof M?.version=="string"&&(Ct=M.version)}catch{}return{ok:!0,version:Ct,message:(J.stdout||J.stderr).trim().slice(0,200)}}catch(E){return{ok:!1,version:g,message:E instanceof Error?E.message:String(E)}}})()}),a.provide(no,{open:$=>{try{const T=String($??"");if(!/^https:\/\/github\.com\/M-BSquared\/OverAllCost/.test(T))return;import("node:child_process").then(g=>{const E=process.platform==="darwin"?"open":"xdg-open";g.spawn(E,[T],{detached:!0,stdio:"ignore"}).unref()})}catch{}}}),(a.options??{}).debug!==!0)return;const h="/tmp/opencode/overall-costs-eval.log",D="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then($=>{$.appendFileSync(h,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then($=>{$.appendFileSync(D,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}a.provide(oo,{log:$=>{try{import("node:fs").then(T=>{T.appendFileSync(D,`${$}
`)})}catch{}}})}});e.delegateEvents(["click"]);exports.default=Nn;
