"use strict";var Yo=Object.create;var Ze=Object.defineProperty;var Zo=Object.getOwnPropertyDescriptor;var Jo=Object.getOwnPropertyNames;var Xo=Object.getPrototypeOf,Qo=Object.prototype.hasOwnProperty;var tn=(a,h,D,$)=>{if(h&&typeof h=="object"||typeof h=="function")for(let T of Jo(h))!Qo.call(a,T)&&T!==D&&Ze(a,T,{get:()=>h[T],enumerable:!($=Zo(h,T))||$.enumerable});return a};var K=(a,h,D)=>(D=a!=null?Yo(Xo(a)):{},tn(h||!a||!a.__esModule?Ze(D,"default",{value:a,enumerable:!0}):D,a));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),Y=require("effect"),q=require("@opencode/plugin/gui"),d=require("solid-js"),en=`<svg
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
`,on=`<svg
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
`,nn=`<svg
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
`,sn=`<svg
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
`,rn=`<svg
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
`;var Je=e.template("<div>"),an=e.template("<div class=overall-costs-models-tabs>"),ln=e.template("<button type=button>"),oe=e.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),St=e.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),Xe=e.template("<span class=overall-costs-model-sub>in <!> · out "),ne=e.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),cn=e.template('<div class="overall-costs-row overall-costs-agents-head"><span class=overall-costs-lbl></span><span class=overall-costs-val>'),dn=e.template("<span class=overall-costs-model-sub>"),un=e.template('<button type=button class="overall-costs-row overall-costs-stats"><span class=overall-costs-lbl>'),mn=e.template('<svg><polyline fill=none stroke=rgba(240,240,244,0.5) stroke-width=1.5 stroke-dasharray="3 3"></svg>',!1,!0,!1),hn=e.template("<svg><line x1=0 stroke=rgba(255,255,255,0.14)>"),pn=e.template("<svg><text text-anchor=middle></svg>",!1,!0,!1),gn=e.template("<svg><rect></svg>",!1,!0,!1),fn=e.template("<svg><circle r=1.7 fill=rgba(240,240,244,0.6)></svg>",!1,!0,!1),vn=e.template("<svg><text></svg>",!1,!0,!1),bn=e.template("<svg><rect y=0 fill=transparent></svg>",!1,!0,!1),wn=e.template("<span class=overall-costs-chart-more>+"),Sn=e.template("<div class=overall-costs-chart-models>"),yn=e.template("<span class=overall-costs-chart-model><span class=overall-costs-chart-dot></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>"),xn=e.template('<span class=overall-costs-chart-model><span class=overall-costs-chart-dot style="background:rgba(240, 240, 244, 0.28)"></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>'),Cn=e.template("<div class=overall-costs-chart-info>"),kn=e.template("<div class=overall-costs-chart-plot>"),Qe=e.template("<button type=button class=overall-costs-chartbtn>"),$n=e.template("<div><span>"),Mn=e.template('<div class="overall-costs-row overall-costs-row--up"><span class="overall-costs-lbl overall-costs-up-lbl"></span><span class=overall-costs-val>'),_n=e.template("<div><span class=overall-costs-lbl></span><span class=overall-costs-val>"),An=e.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),Tn=e.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const En=new Set(["USD","EUR","GBP","JPY","CNY"]),Dn=(a,h)=>a==="USD"?D=>"$"+new Intl.NumberFormat(h??"de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(D,0)):D=>new Intl.NumberFormat(h??"de-DE",{style:"currency",currency:a}).format(Math.max(D,0)),se="1.6.3",In="https://github.com/M-BSquared/OverAllCost/releases/latest",Pn="https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest",to="M-BSquared.overall-cost.update-check",eo=q.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:Y.Schema.String}}}),oo=q.Ipc.define({id:"M-BSquared.overall-cost.open-external",methods:{open:{input:Y.Schema.String}}}),no=q.Ipc.define({id:"M-BSquared.overall-cost.update-self",methods:{update:{input:Y.Schema.Struct({current:Y.Schema.String}),output:Y.Schema.Struct({ok:Y.Schema.Boolean,version:Y.Schema.String,message:Y.Schema.String})}}});async function st(a,h,D,$){const T=a,g=T.session?.stats??T.experimental?.session?.stats;if(typeof g!="function")throw new Error("session stats API not available");const E={};return h!==void 0&&(E.from=h),D!==void 0&&(E.to=D),$!==void 0&&(E.tools=$),g.call(T,Object.keys(E).length>0?E:void 0)}const Ln=`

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

`,Rn=q.Plugin.define({icons:{coins:en,calendar:on,session:nn,bot:sn,chart:rn},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.agents.more":"more agents","costs.sessions.more":"more sessions","costs.sessions.unnamed":"(untitled)","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…","costs.chart.open":"Show history","costs.chart.toggle":"Stats","costs.chart.sum":"Sum","costs.chart.steps":"Steps","costs.chart.unavailable":"History not available"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.agents.more":"weitere Agenten","costs.sessions.more":"weitere Sessions","costs.sessions.unnamed":"(unbenannt)","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…","costs.chart.open":"Verlauf anzeigen","costs.chart.toggle":"Statistik","costs.chart.sum":"Summe","costs.chart.steps":"Schritte","costs.chart.unavailable":"Verlauf nicht verfügbar"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.agents":"Agents","costs.agents.more":"plus d'agents","costs.sessions.more":"plus de sessions","costs.sessions.unnamed":"(sans titre)","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…","costs.chart.open":"Voir l'historique","costs.chart.toggle":"Stats","costs.chart.sum":"Somme","costs.chart.steps":"Étapes","costs.chart.unavailable":"Historique indisponible"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.agents.more":"más agentes","costs.sessions.more":"más sesiones","costs.sessions.unnamed":"(sin título)","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…","costs.chart.open":"Ver historial","costs.chart.toggle":"Estadísticas","costs.chart.sum":"Suma","costs.chart.steps":"Pasos","costs.chart.unavailable":"Historial no disponible"}},setup(a){const h=a.options??{},D=h.debug===!0,$=h.debugShot==="total"||h.debugShot==="today"||h.debugShot==="week"||h.debugShot==="month"?h.debugShot:void 0,T=h.hideZero!==!1,g=t=>{if(D)try{const o=a.main(eo).log(`${new Date().toISOString()} ${t}`);o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}},E=h.display==="card"?"card":h.display==="pill"?"pill":"auto",ct=h.cardStyle==="table"?"table":"bar",zt=h.align==="left"?"left":"right",F=typeof h.models=="number"&&h.models>=1?Math.floor(h.models):6,B=h.tokens!==!1,Z=typeof h.narrowWidth=="number"&&h.narrowWidth>=320?Math.floor(h.narrowWidth):1e3,dt=h.chart===!1?"off":h.chart==="buttons"?"buttons":h.chart==="header"?"header":"panel",J=dt==="buttons",Ut=h.sessionPanel===!0,yt=h.agentsPanel!==!1,M=t=>t>=1e9?(t/1e9).toFixed(2).replace(".",",")+"Mrd.":t>=1e6?(t/1e6).toFixed(1).replace(".",",")+"M":t>=1e3?(t/1e3).toFixed(t<1e4?1:0).replace(".",",")+"k":String(Math.round(t)),xt=`overall-costs-card${ct==="bar"?` overall-costs-card--bar${zt==="right"?" overall-costs-align-right":""}`:""}`,rt=typeof h.currency=="string"&&En.has(h.currency.toUpperCase())?h.currency.toUpperCase():"USD",at=typeof h.numberLocale=="string"&&h.numberLocale.trim()?h.numberLocale.trim():void 0,O=Dn(rt,at),Ct=t=>{const o=/^v?(\d+)\.(\d+)\.(\d+)/.exec(String(t??"").trim());return o?[Number(o[1]),Number(o[2]),Number(o[3])]:void 0},so=(t,o)=>{const n=Ct(t),s=Ct(o);return!n||!s?!1:n[0]!==s[0]?n[0]>s[0]:n[1]!==s[1]?n[1]>s[1]:n[2]>s[2]},[ut,ro]=d.createSignal(void 0);h.updateCheck!==!1&&(async()=>{try{let t,o=0;try{const n=JSON.parse(window.localStorage.getItem(to)??"null");typeof n?.ts=="number"&&typeof n.tag=="string"&&Date.now()-n.ts<6*36e5&&(o=n.ts,t=n.tag)}catch{}if(!t||!o){const n=await fetch(Pn,{headers:{Accept:"application/vnd.github+json"}});if(!n.ok)return;const s=await n.json();t=typeof s?.tag_name=="string"?s.tag_name:void 0,o=Date.now();try{window.localStorage.setItem(to,JSON.stringify({ts:o,tag:t??""}))}catch{}}t&&so(t,se)&&ro(t),g(`update-check: lokal=${se} remote=${t??"?"} → ${ut()??"aktuell"}`)}catch{}})();const[mt,jt]=d.createSignal("idle"),ao=()=>{jt(o=>o==="running"?o:"running");const t=o=>jt(o);try{Promise.resolve(a.main(no).update({current:se})).then(o=>{o?.ok===!0?(t("done"),g(`self-update: ok ${o.version} ${o.message}`)):(t("idle"),g(`self-update: fehl — ${o?.message??"kein Ergebnis"}`),kt())}).catch(o=>{t("idle"),g(`self-update: abgebrochen — ${o instanceof Error?o.message:String(o)}`),kt()})}catch{t("idle"),kt()}window.setTimeout(()=>{mt()==="running"&&(jt("idle"),kt())},45e3)},kt=()=>{try{a.main(oo).open(In)}catch{}};g(`setup startet (id=${a.id}, display=${E}, cardStyle=${ct}, currency=${rt})`);const lo=new Set(["total","today","week","month","session","agents"]),$t=["total","week","today","session","agents"],re=t=>{const o=[];for(const n of t){if(typeof n!="string")continue;const s=n.trim().toLowerCase();lo.has(s)&&!o.includes(s)&&o.push(s)}return o.length>0?o:$t};let V;Array.isArray(h.barStats)?V=re(h.barStats):typeof h.barStats=="string"&&h.barStats.length>0?V=re(h.barStats.split(/[,\s]+/)):h.barStat==="weekly"?V=["week",...$t.slice(2)]:h.barStat==="monthly"?V=["month",...$t.slice(2)]:V=$t;const[H,io]=d.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let ae=!1;const[qt,co]=d.createSignal(window.innerWidth<Z),le=()=>{co(window.innerWidth<Z),pt(void 0),j(),it()};window.addEventListener("resize",le);const uo=()=>E==="card"||E==="auto"&&!qt(),ie=()=>E==="pill"||E==="auto"&&qt(),Mt=()=>{const t=a.sessions.current?.();if(!t?.id)return;const n=t.server?.data?.session?.cost?.(t.id);return typeof n=="number"?n:void 0},ce=()=>{const t=a.sessions.current?.();if(!t?.id)return;const o=t.server?.data;if(typeof o?.session?.list!="function")return;let n;try{n=o.session.list({limit:de,order:"desc"})}catch{n=void 0}n==null&&(n=o.session.list());const s=n??[],r=new Map;let l=0,i=0;for(const u of s){if(!u||u.parentID!==t.id||t.projectID&&u.projectID&&u.projectID!==t.projectID)continue;l+=1;const m=typeof u.cost=="number"?u.cost:0;i+=m;const p=typeof u.agent=="string"&&u.agent?u.agent:"?",y=r.get(p)??{id:p,cost:0,input:0,output:0,count:0};y.count+=1,y.cost+=m,y.input+=typeof u.tokens?.input=="number"?u.tokens.input:0,y.output+=typeof u.tokens?.output=="number"?u.tokens.output:0,r.set(p,y)}return{rows:[...r.values()].sort((u,m)=>m.cost-u.cost),count:l,cost:i}},Vt=()=>{const t=ce();return t?{count:t.count,cost:t.cost,agents:t.rows.slice(0,3).map(o=>o.id)}:void 0},de=500,_t=()=>{const t=a.sessions.current?.();if(!t?.id)return[];const o=t.server?.data;if(typeof o?.session?.list!="function")return[];let n;try{n=o.session.list({limit:de,order:"desc"})}catch{n=void 0}n==null&&(n=o.session.list());const s=[];for(const r of n??[]){if(!r||r.parentID!==null)continue;const l=typeof r.cost=="number"?r.cost:0;if(l<=0)continue;const i=typeof r.title=="string"&&r.title.trim()?r.title:a.t("costs.sessions.unnamed"),u=typeof r.tokens?.input=="number"?r.tokens.input:0,m=typeof r.tokens?.output=="number"?r.tokens.output:0;s.push({id:r.id,title:i,cost:l,tokens:u+m>0?{input:u,output:m}:void 0})}return s.sort((r,l)=>l.cost-r.cost)},Gt=async()=>{try{const t=new Date;t.setHours(0,0,0,0);const o=new Date(t);o.setDate(t.getDate()-(t.getDay()+6)%7);const n=new Date(t.getFullYear(),t.getMonth(),1),[s,r,l,i]=await Promise.all([st(a.client),st(a.client,t.getTime()),st(a.client,o.getTime()),st(a.client,n.getTime())]),u=m=>m?.models??[];if(io({total:Number(s?.cost??0),today:Number(r?.cost??0),week:Number(l?.cost??0),month:Number(i?.cost??0),models:u(s),todayModels:u(r),weekModels:u(l),monthModels:u(i)}),!ae){ae=!0;const m=H(),p=Mt();g(`stats ok: gesamt=${m.total.toFixed(2)} heute=${m.today.toFixed(2)} session=${p?.toFixed(2)??"?"} modelle=${(m.models??[]).length}`)}return!0}catch(t){return g(`stats FEHLER: ${t instanceof Error?t.message:String(t)}`),!1}};(async()=>{for(let t=0;t<12;t+=1){if(await Gt())return;await new Promise(o=>setTimeout(o,5e3))}})();const mo=setInterval(()=>{Gt(),ke()},6e4);q.createKeyed(()=>a.servers.get("sidecar")?.data,t=>t?d.onCleanup(t.on("session.execution.succeeded",()=>{Gt(),ke()})):void 0),a.add(q.Style,Ln);const ho=450,[ht,At]=d.createSignal(!1),[Tt,pt]=d.createSignal(void 0),[X,ue]=d.createSignal("total");let Wt;const[Kt,me]=d.createSignal(!1),N=()=>{window.clearTimeout(Wt),Kt()&&me(!1)},he=()=>{N(),At(!0)},gt=(t,o,n)=>{if(N(),Pe(t),n){ht()||g(`panel: öffnen (inline, tab=${t})`),pt(void 0),At(!0);return}const s=(o??void 0)?.getBoundingClientRect();if(!s){g("panel: öffnen ohne Anker — verweigert");return}const r=Math.max(8,Math.min(s.left,window.innerWidth-8-420));pt({left:r,bottom:Math.max(8,window.innerHeight-s.top+12)}),ht()||g(`panel: öffnen (portal @r.top=${Math.round(s.top)}, left=${Math.round(s.left)}, tab=${t})`),window.setTimeout(()=>ee("open"),250),At(!0)},po=()=>{$||(N(),me(!0),Wt=window.setTimeout(()=>{g("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),N(),At(!1),pt(void 0),I()&&j(),U()&&it()},ho))};d.onCleanup(()=>{N(),window.clearTimeout(Wt),pt(void 0)});const[I,pe]=d.createSignal(!1),[z,ge]=d.createSignal("today"),[Q,tt]=d.createSignal(void 0),[go,fe]=d.createSignal(!1),[fo,Yt]=d.createSignal(!1),[et,ve]=d.createSignal([]),[Et,Dt]=d.createSignal(-1),Zt=["var(--oc-accent)","rgb(130, 170, 255)","rgb(183, 148, 244)","rgb(110, 197, 141)","rgb(240, 133, 120)","rgb(96, 200, 220)"],be="rgba(240, 240, 244, 0.28)",It="__other__",[Pt,Lt]=d.createSignal({items:[]}),we=()=>et().reduce((t,o)=>t+o.cost,0),Jt=()=>et().reduce((t,o)=>t+o.steps,0),vo=new Intl.NumberFormat(at??"de-DE",{maximumFractionDigits:0}),bo=t=>rt==="USD"?"$"+vo.format(Math.max(Math.round(t),0)):new Intl.NumberFormat(at??"de-DE",{style:"currency",currency:rt,maximumFractionDigits:0}).format(Math.max(Math.round(t),0)),wo=new Intl.NumberFormat(at??"de-DE",{maximumFractionDigits:1}),Xt=(t,o)=>o<=0?"0 %":`${wo.format(t/o*100)} %`,So=(t,o)=>t.length>o?`${t.slice(0,o-1)}…`:t,yo=t=>t===It?be:Pt().items.find(n=>n.name===t)?.color??be,xo=t=>{const o=Date.now(),n=new Date;n.setHours(0,0,0,0);const s=n.getFullYear(),r=n.getMonth(),l=n.getDate();if(t==="today"){const m=new Date,p=new Intl.DateTimeFormat(void 0,{hour:"2-digit",minute:"2-digit"}),y=new Intl.DateTimeFormat(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});return Array.from({length:12},(_,k)=>{const v=new Date(m.getFullYear(),m.getMonth(),m.getDate(),m.getHours()-11+k),A=v.getTime(),b=new Date(m.getFullYear(),m.getMonth(),m.getDate(),m.getHours()-11+k+1).getTime(),S=v.toDateString()===m.toDateString()?`${p.format(A)}–${p.format(b)}`:`${y.format(A)}–${p.format(b)}`;return{from:A,to:b,label:String(v.getHours()),info:S,future:A>=o}})}if(t==="week"){const m=new Date(s,r,l-(n.getDay()+6)%7),p=m.getFullYear(),y=m.getMonth(),_=m.getDate(),k=new Intl.DateTimeFormat(void 0,{weekday:"short"}),v=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:7},(A,b)=>{const S=new Date(p,y,_+b).getTime(),c=new Date(p,y,_+b+1).getTime();return{from:S,to:c,label:k.format(S),info:v.format(S),future:S>=o}})}const i=new Date(s,r+1,0).getDate(),u=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:i},(m,p)=>{const y=new Date(s,r,1+p).getTime(),_=new Date(s,r,2+p).getTime();return{from:y,to:_,label:String(1+p),info:u.format(y),future:y>=o}})},Se=t=>{const o=new Map;for(const n of Array.isArray(t)?t:[]){const s=n?.model?.id;!s||typeof n?.cost!="number"||o.set(s,(o.get(s)??0)+Math.max(n.cost,0))}return[...o].map(([n,s])=>({name:n,cost:s})).sort((n,s)=>s.cost-n.cost)},ye=new Map,Co=async(t,o,n,s=!1)=>{const r=ye.get(t);if(r&&r.expires>Date.now()&&!(s&&r.expires!==Number.POSITIVE_INFINITY))return r;try{const l=await st(a.client,t,o,n?"none":void 0),i={cost:Number(l?.cost??0),steps:Number(l?.steps??0),models:Se(l?.models),expires:o<=Date.now()?Number.POSITIVE_INFINITY:Date.now()+6e4};return ye.set(t,i),i}catch{return}},xe=new Map,ko=async(t,o=!1)=>{const n=xe.get(t);if(n&&n.expires>Date.now()&&!o)return n;try{const s=await st(a.client,t),r={cost:Number(s?.cost??0),steps:Number(s?.steps??0),models:Se(s?.models),expires:Date.now()+6e4};return xe.set(t,r),r}catch{return}};let ot;const $o=async()=>{if(ot)return ot;const t=Date.now()-1,o=t-1;for(const n of[!0,!1])try{const s=await st(a.client,o,t,n?"none":void 0);if(Number(s?.range?.from)===o&&Number(s?.range?.to)===t)return ot=n?"window":"window-notools",g(`chart: Fenster-Modus aktiv (${ot})`),ot}catch{}return ot="cum",g("chart: to-Fenster nicht unterstützt — kumulativer Fallback"),ot},Mo=async(t,o,n)=>{const s=new Array(t.length);let r=0;const l=async()=>{for(;;){const i=r;if(i>=t.length)return;r+=1,s[i]=await n(t[i])}};return await Promise.all(Array.from({length:Math.min(Math.max(o,1),t.length)},l)),s};let nt=0,Ce=0;const Qt=async(t,o=!1)=>{const n=++nt;Ce=Date.now(),fe(!0),Yt(!1);try{const s=xo(t),r=s.filter(c=>!c.future);if(r.length===0){n===nt&&(ve(s.map(c=>({label:c.label,info:c.info,cost:0,steps:0,parts:[]}))),Lt({items:[]}));return}const l=await $o(),i=await Mo(r,6,c=>l==="cum"?ko(c.from,o):Co(c.from,c.to,l==="window",o));if(n!==nt)return;if(i.every(c=>c===void 0)){Yt(!0),Lt({items:[]}),g(`chart(${t}): stats nicht abrufbar`);return}const u=(c,f)=>{const C=new Map;for(const x of c??[])C.set(x.name,x.cost);for(const x of f??[])C.set(x.name,(C.get(x.name)??0)-x.cost);return[...C].map(([x,w])=>({name:x,cost:Math.max(w,0)})).sort((x,w)=>w.cost-x.cost)},m=s.map((c,f)=>{if(f>=r.length)return{label:c.label,info:c.info,cost:0,steps:0,models:[]};const C=i[f];if(l==="cum"){const x=f+1<r.length?i[f+1]:void 0;return{label:c.label,info:c.info,cost:Math.max((C?.cost??0)-(x?.cost??0),0),steps:Math.max((C?.steps??0)-(x?.steps??0),0),models:u(C?.models,x?.models)}}return{label:c.label,info:c.info,cost:C?.cost??0,steps:C?.steps??0,models:C?.models??[]}});if(n!==nt)return;const p=new Map;let y=0;for(const c of m){for(const f of c.models)p.set(f.name,(p.get(f.name)??0)+f.cost);y+=c.cost}const _=[...p].filter(([,c])=>c>0).sort((c,f)=>f[1]-c[1]),k=_.slice(0,Zt.length).map(([c,f],C)=>({name:c,color:Zt[C],cost:f,share:Xt(f,y)})),v=_.slice(Zt.length).reduce((c,[,f])=>c+f,0),A={items:k,other:v>0?{cost:v,share:Xt(v,y)}:void 0},b=new Set(k.map(c=>c.name)),S=m.map(c=>{const f=new Map(c.models.map(w=>[w.name,w.cost])),C=k.map(w=>({name:w.name,cost:Math.max(f.get(w.name)??0,0)})).filter(w=>w.cost>1e-9),x=c.models.reduce((w,P)=>w+(b.has(P.name)?0:P.cost),0);return x>1e-9&&C.push({name:It,cost:x}),{label:c.label,info:c.info,cost:c.cost,steps:c.steps,parts:C}});if(n!==nt)return;Lt(A),ve(S),g(`chart(${t}): ${r.length}/${s.length} Buckets (${l}), Summe=${S.reduce((c,f)=>c+f.cost,0).toFixed(2)}, Modelle=${k.length}${A.other?"+weitere":""}`)}catch(s){n===nt&&(Yt(!0),Lt({items:[]})),g(`chart(${t}) FEHLER: ${s instanceof Error?s.message:String(s)}`)}finally{n===nt&&fe(!1)}},ke=()=>{I()&&(Date.now()-Ce<3e3||Qt(z(),!0))},ft=t=>{if(t==="week")return 7;if(t==="today")return 12;const o=new Date;return o.setHours(0,0,0,0),new Date(o.getFullYear(),o.getMonth()+1,0).getDate()},$e=t=>t<=7?44:t<=12?28:12,vt=t=>$e(t)*t+26,G=4,Me=214,_e=()=>document.querySelector(".overall-costs-models:not(.overall-costs-chart):not(.overall-costs-agents)"),_o=(t,o)=>{const n=_e()?.getBoundingClientRect();if(n){const l=Math.max(8,n.left-vt(ft(t))-G-Nt());return n.bottom-n.top>=Me?tt({left:l,top:n.top,bottom:null,flushBottom:n.bottom,anchorLeft:n.left}):tt({left:l,top:null,bottom:window.innerHeight-n.bottom,flushBottom:n.bottom,anchorLeft:n.left}),!0}const s=o?.closest?.(".overall-costs-card"),r=(s??o)?.getBoundingClientRect();return r?(s?.classList.contains("overall-costs-card--bar")?tt({left:10,top:null,bottom:Math.max(8,window.innerHeight-r.top+8)}):r.bottom-r.top>=Me?tt({left:Math.max(8,r.left-vt(ft(t))-G-Nt()),top:r.top,bottom:null,flushBottom:r.bottom,anchorLeft:r.left}):tt({left:Math.max(8,r.left-vt(ft(t))-G-Nt()),top:null,bottom:window.innerHeight-r.bottom,flushBottom:r.bottom,anchorLeft:r.left}),!0):!1};let bt;const Rt=()=>{const t=Q();if(!t)return;let{left:o,top:n,bottom:s}=t;if(t.anchorLeft!==void 0&&(o=Math.max(8,t.anchorLeft-vt(ft(z()))-G-Nt())),n!==null&&t.flushBottom!==void 0){const r=document.querySelector(".overall-costs-chart");if(r){const l=r.getBoundingClientRect().height;n+l>t.flushBottom+1&&(n=null,s=window.innerHeight-t.flushBottom)}}(o!==t.left||n!==t.top||s!==t.bottom)&&tt({...t,left:o,top:n,bottom:s})},Ot=(t,o)=>{if(ge(t),!_o(t,o)){g("chart: öffnen ohne Anker — verweigert");return}N(),Dt(-1),pe(!0),g(`chart: öffnen (${t})`),Qt(t,!0),queueMicrotask(Rt)},j=()=>{pe(!1),tt(void 0),Dt(-1),bt?.disconnect(),U()&&Te()},lt=240,[U,Ae]=d.createSignal(!1),[W,Ft]=d.createSignal(void 0),Nt=()=>U()?lt+G:0,Te=t=>{if(I()&&Q()){const l=Q(),i=Math.max(8,l.left-lt-G);return Ft(l.top!==null?{left:i,top:l.top,bottom:null}:{left:i,top:null,bottom:l.bottom}),!0}const o=_e()?.getBoundingClientRect();if(o)return Ft({left:Math.max(8,o.left-lt-G),top:null,bottom:Math.max(8,window.innerHeight-o.bottom)}),!0;const r=(t?.closest?.(".overall-costs-card")??t??document.querySelector(".overall-costs-card"))?.getBoundingClientRect();return r?(Ft({left:Math.max(8,r.left-lt-G),top:null,bottom:Math.max(8,window.innerHeight-r.bottom)}),!0):!1},Ao=t=>{if(N(),!Te(t)){g("agents: öffnen ohne Anker — verweigert");return}Ae(!0),g("agents: öffnen")},it=()=>{Ae(!1),Ft(void 0),I()&&queueMicrotask(Rt)},Ee=t=>{U()||Ao(t)},De=()=>{const t=X();return t==="week"||t==="month"||t==="today"?t:z()},To=()=>{I()||Ot(De())},Eo=()=>{I()?j():Ot(De())},Do=(t,o)=>{I()&&z()===t?j():Ot(t,o)},Io=t=>{I()?j():Ot(z(),t)},Ie=t=>{t!==z()&&(ge(t),Qt(t,!0),ue(t))},Po=t=>{I()&&(t!=="today"&&t!=="week"&&t!=="month"||z()!==t&&Ie(t))},Pe=t=>{ue(t),Po(t)},Bt=t=>{const o=t==="today"?H().todayModels:t==="week"?H().weekModels:t==="month"?H().monthModels:H().models,n=new Map;for(const s of o??[]){const r=String(s?.model?.id??"?"),l=n.get(r)??{id:r,cost:0,input:0,output:0};typeof s?.cost=="number"&&(l.cost+=s.cost);const i=s?.tokens;typeof i?.input=="number"&&(l.input+=i.input),typeof i?.output=="number"&&(l.output+=i.output),n.set(r,l)}return[...n.values()].sort((s,r)=>r.cost-s.cost)},wt=t=>{const o=()=>t.pos?.()??{},n=()=>t.width?t.width():void 0,s=o().left!==void 0||o().right!==void 0||o().top!==void 0||o().bottom!==void 0,r=l=>l==null?"auto":`${l}px`;return(()=>{var l=Je();return e.use(i=>t.onElement?.(i),l),l.addEventListener("mouseenter",i=>t.onMouseEnter?.(i)),e.insert(l,()=>t.children),e.effect(i=>{var u=t.extra?`overall-costs-models ${t.extra}`:"overall-costs-models",m=Kt()?"true":void 0,p=s?{position:"fixed",left:r(o().left),right:r(o().right),top:r(o().top),bottom:r(o().bottom),width:n()===void 0?void 0:`${n()}px`}:{};return u!==i.e&&e.className(l,i.e=u),m!==i.t&&e.setAttribute(l,"data-fading",i.t=m),i.a=e.style(l,p,i.a),i},{e:void 0,t:void 0,a:void 0}),l})()},Le=t=>(()=>{var o=an();return e.insert(o,e.createComponent(d.For,{get each(){return t.tabs},children:n=>(()=>{var s=ln();return s.$$click=()=>t.onSelect?.(n.id),e.insert(s,()=>n.label),e.effect(()=>e.setAttribute(s,"data-active",t.active()===n.id)),s})()})),o})(),Lo=()=>e.createComponent(Le,{get tabs(){return[{id:"total",label:a.t("costs.total")},{id:"month",label:a.t("costs.month")},{id:"week",label:a.t("costs.week")},{id:"today",label:a.t("costs.today")}]},active:()=>X(),onSelect:t=>Pe(t)}),Ro=()=>e.createComponent(d.Show,{get when(){return Bt(X()).length>0},get fallback(){return(()=>{var t=St(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(d.For,{get each(){return Bt(X()).slice(0,F)},children:t=>(()=>{var o=ne(),n=o.firstChild,s=n.firstChild,r=n.nextSibling;return e.insert(s,()=>t.id),e.insert(n,e.createComponent(d.Show,{get when(){return B&&t.input+t.output>0},get children(){var l=Xe(),i=l.firstChild,u=i.nextSibling;return u.nextSibling,e.insert(l,()=>M(t.input),u),e.insert(l,()=>M(t.output),null),l}}),null),e.insert(r,()=>O(t.cost)),o})()}),e.createComponent(d.Show,{get when(){return Bt(X()).length>F},get children(){var t=oe(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>Bt(X()).length-F,s),e.insert(o,()=>a.t("costs.models.more"),null),t}})]}}),Oo=()=>e.createComponent(d.Show,{get when(){return _t().length>0},get fallback(){return(()=>{var t=St(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(d.For,{get each(){return _t().slice(0,F)},children:t=>{const o=t.tokens?.input??0,n=t.tokens?.output??0;return(()=>{var s=ne(),r=s.firstChild,l=r.firstChild,i=r.nextSibling;return e.insert(l,()=>t.title),e.insert(r,e.createComponent(d.Show,{when:B&&o+n>0,get children(){var u=Xe(),m=u.firstChild,p=m.nextSibling;return p.nextSibling,e.insert(u,()=>M(o),p),e.insert(u,()=>M(n),null),u}}),null),e.insert(i,()=>O(t.cost)),s})()}}),e.createComponent(d.Show,{get when(){return _t().length>F},get children(){var t=oe(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>_t().length-F,s),e.insert(o,()=>a.t("costs.sessions.more"),null),t}})]}}),Re=()=>{const t=()=>ce(),o=()=>(t()?.rows??[]).filter(n=>n.cost>0||n.input+n.output>0);return e.createComponent(d.Show,{get when(){return o().length>0},get fallback(){return(()=>{var n=St(),s=n.firstChild;return e.insert(s,()=>a.t("costs.models.none")),n})()},get children(){return[(()=>{var n=cn(),s=n.firstChild,r=s.nextSibling;return e.insert(n,e.createComponent(a.ui.Icon,{get name(){return a.icons.bot},size:"small"}),s),e.insert(s,()=>a.t("costs.agents"),null),e.insert(s,(()=>{var l=e.memo(()=>(t()?.count??0)>1);return()=>l()?` (${t()?.count})`:""})(),null),e.insert(r,()=>O(t()?.cost??0)),n})(),e.createComponent(d.For,{get each(){return o().slice(0,F)},children:n=>(()=>{var s=ne(),r=s.firstChild,l=r.firstChild,i=r.nextSibling;return e.insert(l,()=>n.id),e.insert(r,e.createComponent(d.Show,{get when(){return B&&n.input+n.output>0||n.count>1},get children(){var u=dn();return e.insert(u,()=>[B&&n.input+n.output>0?`in ${M(n.input)} · out ${M(n.output)}`:"",n.count>1?`${n.count}×`:""].filter(Boolean).join(" · ")),u}}),null),e.insert(i,()=>O(n.cost)),s})()}),e.createComponent(d.Show,{get when(){return o().length>F},get children(){var n=oe(),s=n.firstChild,r=s.firstChild,l=r.nextSibling;return l.nextSibling,e.insert(s,()=>o().length-F,l),e.insert(s,()=>a.t("costs.agents.more"),null),n}})]}})},Oe=()=>[e.createComponent(Lo,{}),e.createComponent(d.Show,{get when(){return X()!=="sessions"},get fallback(){return e.createComponent(Oo,{})},get children(){return e.createComponent(Ro,{})}}),e.createComponent(d.Show,{when:dt==="panel",get children(){var t=un(),o=t.firstChild;return t.$$click=()=>Eo(),t.addEventListener("mouseenter",()=>To()),e.insert(t,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"}),o),e.insert(o,()=>a.t("costs.chart.toggle")),e.effect(n=>{var s=a.t("costs.chart.open"),r=I();return s!==n.e&&e.setAttribute(t,"aria-label",n.e=s),r!==n.t&&e.setAttribute(t,"data-active",n.t=r),n},{e:void 0,t:void 0}),t}})],Fo=()=>e.createComponent(Le,{get tabs(){return[{id:"today",label:a.t("costs.today")},{id:"week",label:a.t("costs.week")},{id:"month",label:a.t("costs.month")}]},active:()=>z(),onSelect:t=>Ie(t)}),No=t=>{const o=t.rows,n=o.length;if(n===0)return[];const s=$e(n),r=Math.max(4,s-(n<=7?10:n<=12?6:5)),l=n>12?26:12,i=82,u=l+i,m=s*n,p=u+16,y=Math.max(...o.map(v=>v.cost),0),_=Math.max(...o.map(v=>v.steps),0),k=[];for(let v=0;v<o.length;v++){const A=o[v];if(Math.round(A.cost)<=0)continue;const b=y>0&&A.cost>0?Math.max(A.cost/y*i,2):0;k.push({i:v,x:v*s+s/2,y:u-b-(n>12?2:3),text:bo(A.cost)})}return(()=>{var v=hn(),A=v.firstChild;return e.setAttribute(v,"width",m),e.setAttribute(v,"height",p),e.setAttribute(v,"viewBox",`0 0 ${m} ${p}`),e.setAttribute(A,"x2",m),e.setAttribute(A,"y1",u+.5),e.setAttribute(A,"y2",u+.5),e.insert(v,e.createComponent(d.For,{each:o,children:(b,S)=>{const c=y>0&&b.cost>0?Math.max(b.cost/y*i,2):0,f=b.parts.length>0?b.parts:[{name:It,cost:b.cost}],C=b.cost>0?b.cost:1,x=[];{let w=0;for(let P=0;P<f.length;P++){const R=P===f.length-1?Math.max(c-w,0):f[P].cost/C*c;x.push({name:f[P].name,y:u-w-R,h:R}),w+=R}}return[e.createComponent(d.For,{each:x,children:(w,P)=>(()=>{var R=gn();return e.setAttribute(R,"width",r),e.effect(L=>{var qe=S()*s+(s-r)/2,Ve=w.y,Ge=Math.max(w.h,1),We=P()===x.length-1?n<=12?2.5:1:0,Ke=yo(w.name),Ye=Et()===S()?1:.85;return qe!==L.e&&e.setAttribute(R,"x",L.e=qe),Ve!==L.t&&e.setAttribute(R,"y",L.t=Ve),Ge!==L.a&&e.setAttribute(R,"height",L.a=Ge),We!==L.o&&e.setAttribute(R,"rx",L.o=We),Ke!==L.i&&e.setAttribute(R,"fill",L.i=Ke),Ye!==L.n&&e.setAttribute(R,"opacity",L.n=Ye),L},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),R})()}),(()=>{var w=pn();return e.setAttribute(w,"y",u+12),e.setAttribute(w,"font-size",n<=12?"9.5":"8.5"),e.insert(w,()=>b.label),e.effect(P=>{var R=S()*s+s/2,L=Et()===S()?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.5)";return R!==P.e&&e.setAttribute(w,"x",P.e=R),L!==P.t&&e.setAttribute(w,"fill",P.t=L),P},{e:void 0,t:void 0}),w})()]}}),null),e.insert(v,e.createComponent(d.Show,{when:_>0,get children(){return[(()=>{var b=mn();return e.effect(()=>e.setAttribute(b,"points",o.map((S,c)=>`${c*s+s/2},${u-3-S.steps/_*(i-8)}`).join(" "))),b})(),e.createComponent(d.For,{each:o,children:(b,S)=>(()=>{var c=fn();return e.effect(f=>{var C=S()*s+s/2,x=u-3-b.steps/_*(i-8);return C!==f.e&&e.setAttribute(c,"cx",f.e=C),x!==f.t&&e.setAttribute(c,"cy",f.t=x),f},{e:void 0,t:void 0}),c})()})]}}),null),e.insert(v,e.createComponent(d.For,{each:k,children:b=>(()=>{var S=vn();return e.setAttribute(S,"text-anchor",n>12?"start":"middle"),e.setAttribute(S,"font-size",n<=7?"9.5":n<=12?"9":"8.5"),e.insert(S,()=>b.text),e.effect(c=>{var f=b.x,C=b.y,x=Et()===b.i?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.6)",w=n>12?`rotate(-90 ${b.x} ${b.y})`:void 0;return f!==c.e&&e.setAttribute(S,"x",c.e=f),C!==c.t&&e.setAttribute(S,"y",c.t=C),x!==c.a&&e.setAttribute(S,"fill",c.a=x),w!==c.o&&e.setAttribute(S,"transform",c.o=w),c},{e:void 0,t:void 0,a:void 0,o:void 0}),S})()}),null),e.insert(v,e.createComponent(d.For,{each:o,children:(b,S)=>(()=>{var c=bn();return c.addEventListener("mouseleave",()=>Dt(-1)),c.addEventListener("mouseenter",()=>Dt(S())),e.setAttribute(c,"width",s),e.setAttribute(c,"height",p),e.effect(()=>e.setAttribute(c,"x",S()*s)),c})()}),null),v})()},Fe=3,Bo=()=>{const t=()=>Pt().items.slice(Fe),o=()=>t().map(n=>`${n.name} · ${O(n.cost)} · ${n.share}`).join(`
`);return(()=>{var n=Sn();return e.insert(n,e.createComponent(d.For,{get each(){return Pt().items.slice(0,Fe)},children:s=>(()=>{var r=yn(),l=r.firstChild,i=l.nextSibling,u=i.nextSibling;return e.insert(i,()=>s.name),e.insert(u,()=>s.share),e.effect(m=>{var p=`${s.name} · ${O(s.cost)} · ${s.share}`,y=s.color;return p!==m.e&&e.setAttribute(r,"title",m.e=p),y!==m.t&&e.setStyleProperty(l,"background",m.t=y),m},{e:void 0,t:void 0}),r})()}),null),e.insert(n,e.createComponent(d.Show,{get when(){return Pt().other},keyed:!0,children:s=>(()=>{var r=xn(),l=r.firstChild,i=l.nextSibling,u=i.nextSibling;return e.insert(i,()=>a.t("costs.models.more")),e.insert(u,()=>s.share),e.effect(()=>e.setAttribute(r,"title",`${a.t("costs.models.more")} · ${O(s.cost)} · ${s.share}`)),r})()}),null),e.insert(n,e.createComponent(d.Show,{get when(){return t().length>0},get children(){var s=wn();return s.firstChild,e.insert(s,()=>t().length,null),e.effect(()=>e.setAttribute(s,"title",o())),s}}),null),n})()},Ho=()=>{const t=()=>{if(go()&&et().length===0)return a.t("costs.loading");const o=Et(),n=o>=0?et()[o]:void 0;if(n){const r=[...n.parts].sort((u,m)=>m.cost-u.cost)[0],l=r&&r.name!==It?`${So(r.name,22)} ${Xt(r.cost,n.cost)}`:"",i=l?` · ${l}`:"";return`${n.info} · ${O(n.cost)} · ${n.steps} ${a.t("costs.chart.steps")}${i}`}const s=Jt()>0?` · ${Jt()} ${a.t("costs.chart.steps")}`:"";return`${a.t("costs.chart.sum")} ${O(we())}${s}`};return(()=>{var o=Cn();return e.insert(o,t),o})()},zo=()=>[e.createComponent(Fo,{}),e.createComponent(d.Show,{get when(){return!fo()},get fallback(){return(()=>{var t=St(),o=t.firstChild;return e.insert(o,()=>a.t("costs.chart.unavailable")),t})()},get children(){return[(()=>{var t=kn();return e.insert(t,e.createComponent(d.Show,{get when(){return et().length===0||we()===0&&Jt()===0},get fallback(){return e.createComponent(d.Show,{get when(){return et()},keyed:!0,children:o=>e.createComponent(No,{rows:o})})},get children(){var o=St(),n=o.firstChild;return e.insert(n,(()=>{var s=e.memo(()=>et().length===0);return()=>s()?a.t("costs.loading"):a.t("costs.models.none")})()),o}})),t})(),e.createComponent(Bo,{}),e.createComponent(Ho,{})]}})],Uo=(t,o)=>{const s=[];for(const r of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])s.push(r.getBoundingClientRect());return s.some(r=>t>=r.left-12&&t<=r.right+12&&o>=r.top-12&&o<=r.bottom+12)},Ne=t=>{if(!$){if(!ht()&&!Tt()&&!I()&&!U()){N();return}if(Uo(t.clientX,t.clientY)){N();return}Kt()||po()}};document.addEventListener("mousemove",Ne),d.onCleanup(()=>{document.removeEventListener("mousemove",Ne),N()});const Be=t=>(()=>{var o=$n(),n=o.firstChild;return o.addEventListener("mouseenter",s=>{t.inline?gt("total",void 0,!0):gt("total",s.currentTarget)}),e.insert(o,e.createComponent(a.ui.Icon,{get name(){return a.icons.coins},size:"small"}),n),e.insert(n,()=>a.t("costs.title")),e.insert(o,e.createComponent(d.Show,{when:dt==="header",get children(){var s=Qe();return s.$$click=r=>{r.stopPropagation(),Io(r.currentTarget)},e.insert(s,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(r=>{var l=a.t("costs.chart.open"),i=I();return l!==r.e&&e.setAttribute(s,"aria-label",r.e=l),i!==r.t&&e.setAttribute(s,"data-active",r.t=i),r},{e:void 0,t:void 0}),s}}),null),e.insert(o,e.createComponent(d.Show,{get when(){return e.memo(()=>!!t.inline)()&&ht()},get children(){return e.createComponent(wt,{onMouseEnter:()=>he(),get children(){return e.createComponent(Oe,{})}})}}),null),e.effect(()=>e.className(o,"overall-costs-head"+(t.up?" overall-costs-head--up":"")+(t.side?" overall-costs-head--side":""))),o})(),jo={total:a.icons.coins,today:a.icons.calendar,week:a.icons.calendar,month:a.icons.calendar,session:a.icons.session,agents:a.icons.bot},qo={total:a.t("costs.total"),today:a.t("costs.today"),week:a.t("costs.week"),month:a.t("costs.month"),session:a.t("costs.session"),agents:a.t("costs.agents")},te=t=>{if(t==="total")return Math.max(H().total,0);if(t==="today")return Math.max(H().today,0);if(t==="week")return Math.max(H().week,0);if(t==="month")return Math.max(H().month,0);if(t==="session"){const n=Mt();return typeof n=="number"?n:0}const o=Vt();return o&&o.cost>0?o.cost:0},Vo=t=>{if(!T)return!0;if(t==="agents"){const o=Vt();return o!==void 0&&o.count>0&&o.cost>0}return t==="session"?Mt()!==void 0:te(t)>0},Go=()=>V.filter(Vo),He=()=>Go().length>0||ut()!==void 0,Wo={total:"total",today:"today",week:"week",month:"month",...Ut?{session:"sessions"}:{}};function ze(t={}){const o=()=>Vt(),n=()=>{if(!T)return V;const s=o();return V.filter(r=>r==="agents"?s!==void 0&&s.count>0&&s.cost>0:r==="session"?Mt()!==void 0:te(r)>0)};return[e.createComponent(d.For,{get each(){return n()},children:s=>{const r=Wo[s],i=r!==void 0?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:m=>{t.inline?gt(r,void 0,!0):gt(r,m.currentTarget)}}:s==="agents"&&yt?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:m=>Ee(m.currentTarget),onClick:m=>Ee(m.currentTarget)}:{class:"overall-costs-row"},u=s==="today"||s==="week"||s==="month";return(()=>{var m=_n(),p=m.firstChild,y=p.nextSibling;return e.spread(m,i,!1,!0),e.insert(m,e.createComponent(a.ui.Icon,{get name(){return jo[s]},size:"small"}),p),e.insert(p,()=>qo[s],null),e.insert(p,(()=>{var _=e.memo(()=>s==="agents"&&(o()?.count??0)>1);return()=>_()?` (${o()?.count})`:""})(),null),e.insert(y,()=>O(te(s))),e.insert(m,e.createComponent(d.Show,{when:J&&u,get children(){var _=Qe();return _.$$click=k=>{k.stopPropagation(),Do(s,k.currentTarget)},e.insert(_,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(k=>{var v=a.t("costs.chart.open"),A=I()&&z()===s;return v!==k.e&&e.setAttribute(_,"aria-label",k.e=v),A!==k.t&&e.setAttribute(_,"data-active",k.t=A),k},{e:void 0,t:void 0}),_}}),null),m})()}}),e.createComponent(d.Show,{get when(){return e.memo(()=>!!t.showUpdate)()&&ut()},get children(){var s=Mn(),r=s.firstChild,l=r.nextSibling;return e.addEventListener(s,"click",mt()==="running"?void 0:ao,!0),e.insert(r,(()=>{var i=e.memo(()=>mt()==="running");return()=>i()?"⏳ Update…":mt()==="done"?"✓ Update":"⬆ Update"})()),e.insert(l,ut),e.effect(()=>e.setAttribute(s,"title",mt()==="done"?"Update installiert - Plugin wird neu geladen":"Klicken installiert "+(ut()??"")+" (git pull)")),s}})]}const[Ko,Ht]=d.createSignal(!1),Ue=t=>{if(t.key==="Escape"){if(I()){j();return}if(U()){it();return}Ht(!1)}};document.addEventListener("keydown",Ue,!0);const je=t=>{if(!I()&&!U())return;const o=t.target;o&&typeof o.closest=="function"&&o.closest(".overall-costs-card, .overall-costs-models")||(I()&&j(),U()&&it())};document.addEventListener("mousedown",je),d.onCleanup(()=>{document.removeEventListener("keydown",Ue,!0),document.removeEventListener("mousedown",je),j(),it(),Ht(!1)}),a.add(q.Slot,()=>uo()?{at:"window.bottom",order:20,render:()=>[e.createComponent(d.Show,{get when(){return H().total>=0},get fallback(){return(()=>{var t=An(),o=t.firstChild,n=o.firstChild;return e.className(t,xt),e.insert(n,()=>a.t("costs.loading")),t})()},get children(){return e.createComponent(d.Show,{get when(){return He()},get children(){var t=Je();return e.className(t,xt),e.insert(t,e.createComponent(Be,{up:!0}),null),e.insert(t,e.createComponent(ze,{showUpdate:!0}),null),t}})}}),e.createComponent(d.Show,{get when(){return Tt()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(wt,{pos:()=>({left:Tt().left,bottom:Tt().bottom}),onMouseEnter:()=>{ht()||g("panel: mouseenter NACH hide — Race erkannt"),he()},get children(){return e.createComponent(Oe,{})}})}})}}),e.createComponent(d.Show,{get when(){return e.memo(()=>!!I())()&&Q()},get children(){return[e.createComponent(e.Portal,{get children(){return e.createComponent(wt,{extra:"overall-costs-chart",width:()=>vt(ft(z())),pos:()=>({left:Q().left,top:Q().top,bottom:Q().bottom}),onElement:t=>{bt?.disconnect(),!bt&&typeof ResizeObserver<"u"&&(bt=new ResizeObserver(()=>Rt())),bt?.observe(t),queueMicrotask(Rt)},get children(){return e.createComponent(zo,{})}})}}),e.createComponent(d.Show,{get when(){return e.memo(()=>!!U())()&&W()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(wt,{extra:"overall-costs-agents",width:()=>lt,pos:()=>({left:W().left,top:W().top,bottom:W().bottom}),onMouseEnter:()=>N(),get children(){return e.createComponent(Re,{})}})}})}})," "]}})]}:void 0),a.add(q.ComposerPill,()=>{if(ie())return{id:"overall",order:60,show:t=>{const o=H();if(!(o.total<0)&&He())return{icon:a.icons.coins,label:`${O(o.total)}`,title:a.t("costs.summary.title"),run:()=>Ht(n=>!n)}}}}),a.add(q.Slot,()=>ie()?{at:"window.bottom",order:21,render:()=>e.createComponent(d.Show,{get when(){return Ko()},get children(){return e.createComponent(e.Portal,{get children(){return[(()=>{var t=Tn(),o=t.firstChild;return t.$$click=()=>{Ht(!1),j(),it()},o.$$click=n=>n.stopPropagation(),e.insert(o,e.createComponent(Be,{side:!0,inline:!0}),null),e.insert(o,e.createComponent(ze,{inline:!0,showUpdate:!0}),null),t})(),e.createComponent(d.Show,{get when(){return e.memo(()=>!!U())()&&W()},get children(){return e.createComponent(wt,{extra:"overall-costs-agents",width:()=>lt,pos:()=>({left:W().left,top:W().top,bottom:W().bottom}),onMouseEnter:()=>N(),get children(){return e.createComponent(Re,{})}})}})]}})}})}:void 0),g("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const ee=t=>{try{const o=[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")],n=o.map((s,r)=>{const l=s.getBoundingClientRect(),i=getComputedStyle(s),u=s.firstElementChild;return`#${r} ${Math.round(l.width)}x${Math.round(l.height)}@(${Math.round(l.x)},${Math.round(l.y)}) justify=${i.justifyContent} firstX=${u?Math.round(u.getBoundingClientRect().x):"?"} text="${(s.textContent??"").slice(0,50)}"`}).join(" ; ");g(`DOM[${t}]: ${o.length} Karte(n): ${n||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${qt()} modus=${E}`)}catch(o){g(`DOM[${t}]: Messung fehlerhaft: ${o instanceof Error?o.message:String(o)}`)}};return D&&(window.setTimeout(()=>ee("4s"),4e3),window.setTimeout(()=>ee("12s"),12e3),$&&window.setTimeout(()=>{const t=document.querySelector(".overall-costs-head");t?gt($,t):g("shot: kein Kopf-Element gefunden")},4e3)),d.onCleanup(()=>window.removeEventListener("resize",le)),()=>clearInterval(mo)},main(a){if(a.provide(no,{update:$=>(async()=>{await import("node:url");const T=await import("node:path"),g=String($?.current??"");try{const ct=await a.client.plugin?.list?.(),zt=Array.isArray(ct)?ct:[],F=M=>M.replace(/[\\/]+$/,"").split(/[\\/]/).pop()?.toLowerCase()??"",B=zt.find(M=>M?.id===a.id||M?.source?.type==="local"&&M.source.path&&F(M.source.path)===F("overallcost")),Z=B?.source&&B.source.type==="local"?String(B.source.path):B?.source?.type==="package"&&B.source.target?String(B.source.target):void 0;if(typeof Z!="string"||!Z)return{ok:!1,version:g,message:"kein lokales Installationsverzeichnis im Inventar"};const dt=await import("node:child_process"),J=await new Promise(M=>{dt.execFile("git",["-C",Z,"pull","--ff-only"],{timeout:2e4,maxBuffer:1024*1024},(xt,rt,at)=>{const O=String(rt??""),Ct=String(at??"");M({stdout:O,stderr:Ct,ok:!xt})})});if(!J.ok)return{ok:!1,version:g,message:`git pull fehlgeschlagen: ${[J.stderr,J.stdout].map(M=>M.trim()).filter(Boolean).join(" · ").slice(0,200)}`};const Ut=await import("node:fs");let yt=g;try{const M=JSON.parse(Ut.readFileSync(T.join(Z,"package.json"),"utf8"));typeof M?.version=="string"&&(yt=M.version)}catch{}return{ok:!0,version:yt,message:(J.stdout||J.stderr).trim().slice(0,200)}}catch(E){return{ok:!1,version:g,message:E instanceof Error?E.message:String(E)}}})()}),a.provide(oo,{open:$=>{try{const T=String($??"");if(!/^https:\/\/github\.com\/M-BSquared\/OverAllCost/.test(T))return;import("node:child_process").then(g=>{const E=process.platform==="darwin"?"open":"xdg-open";g.spawn(E,[T],{detached:!0,stdio:"ignore"}).unref()})}catch{}}}),(a.options??{}).debug!==!0)return;const h="/tmp/opencode/overall-costs-eval.log",D="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then($=>{$.appendFileSync(h,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then($=>{$.appendFileSync(D,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}a.provide(eo,{log:$=>{try{import("node:fs").then(T=>{T.appendFileSync(D,`${$}
`)})}catch{}}})}});e.delegateEvents(["click"]);exports.default=Rn;
