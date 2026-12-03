"use strict";var tn=Object.create;var Qe=Object.defineProperty;var en=Object.getOwnPropertyDescriptor;var on=Object.getOwnPropertyNames;var nn=Object.getPrototypeOf,sn=Object.prototype.hasOwnProperty;var rn=(a,m,I,$)=>{if(m&&typeof m=="object"||typeof m=="function")for(let T of on(m))!sn.call(a,T)&&T!==I&&Qe(a,T,{get:()=>m[T],enumerable:!($=en(m,T))||$.enumerable});return a};var J=(a,m,I)=>(I=a!=null?tn(nn(a)):{},rn(m||!a||!a.__esModule?Qe(I,"default",{value:a,enumerable:!0}):I,a));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),X=require("effect"),W=require("@opencode/plugin/gui"),h=require("solid-js"),le="1.6.7",an=`<svg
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
`,ln=`<svg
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
`,cn=`<svg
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
`,dn=`<svg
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
`,un=`<svg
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
`;var to=e.template("<div>"),hn=e.template("<div class=overall-costs-models-tabs>"),mn=e.template("<button type=button>"),ie=e.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),xt=e.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),eo=e.template("<span class=overall-costs-model-sub>in <!> · out "),ce=e.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),pn=e.template('<div class="overall-costs-row overall-costs-agents-head"><span class=overall-costs-lbl></span><span class=overall-costs-val>'),gn=e.template("<span class=overall-costs-model-sub>"),fn=e.template('<button type=button class="overall-costs-row overall-costs-stats"><span class=overall-costs-lbl>'),vn=e.template('<svg><polyline fill=none stroke=rgba(240,240,244,0.5) stroke-width=1.5 stroke-dasharray="3 3"></svg>',!1,!0,!1),bn=e.template("<svg><line x1=0 stroke=rgba(255,255,255,0.14)>"),wn=e.template("<svg><text text-anchor=middle></svg>",!1,!0,!1),Sn=e.template("<svg><rect></svg>",!1,!0,!1),yn=e.template("<svg><circle r=1.7 fill=rgba(240,240,244,0.6)></svg>",!1,!0,!1),xn=e.template("<svg><text></svg>",!1,!0,!1),Cn=e.template("<svg><rect y=0 fill=transparent></svg>",!1,!0,!1),kn=e.template("<span class=overall-costs-chart-more>+"),$n=e.template("<div class=overall-costs-chart-models>"),Mn=e.template("<span class=overall-costs-chart-model><span class=overall-costs-chart-dot></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>"),_n=e.template('<span class=overall-costs-chart-model><span class=overall-costs-chart-dot style="background:rgba(240, 240, 244, 0.28)"></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>'),An=e.template("<div class=overall-costs-chart-info>"),Tn=e.template("<div class=overall-costs-chart-plot>"),oo=e.template("<button type=button class=overall-costs-chartbtn>"),En=e.template("<div><span>"),Dn=e.template('<div class="overall-costs-row overall-costs-row--up"><span class="overall-costs-lbl overall-costs-up-lbl"></span><span class=overall-costs-val>'),In=e.template("<div><span class=overall-costs-lbl></span><span class=overall-costs-val>"),Pn=e.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),Ln=e.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const Rn=new Set(["USD","EUR","GBP","JPY","CNY"]),On=(a,m)=>a==="USD"?I=>"$"+new Intl.NumberFormat(m??"de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(I,0)):I=>new Intl.NumberFormat(m??"de-DE",{style:"currency",currency:a}).format(Math.max(I,0)),Fn="https://github.com/M-BSquared/OverAllCost/releases/latest",Bn="https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest",no="M-BSquared.overall-cost.update-check",so=W.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:X.Schema.String}}}),ro=W.Ipc.define({id:"M-BSquared.overall-cost.open-external",methods:{open:{input:X.Schema.String}}}),ao=W.Ipc.define({id:"M-BSquared.overall-cost.update-self",methods:{update:{input:X.Schema.Struct({current:X.Schema.String}),output:X.Schema.Struct({ok:X.Schema.Boolean,version:X.Schema.String,message:X.Schema.String})}}});async function at(a,m,I,$){const T=a,g=T.session?.stats??T.experimental?.session?.stats;if(typeof g!="function")throw new Error("session stats API not available");const E={};return m!==void 0&&(E.from=m),I!==void 0&&(E.to=I),$!==void 0&&(E.tools=$),g.call(T,Object.keys(E).length>0?E:void 0)}const Nn=`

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

`,zn=W.Plugin.define({icons:{coins:an,calendar:ln,session:cn,bot:dn,chart:un},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.agents.more":"more agents","costs.sessions.more":"more sessions","costs.sessions.unnamed":"(untitled)","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…","costs.chart.open":"Show history","costs.chart.toggle":"Stats","costs.chart.sum":"Sum","costs.chart.steps":"Steps","costs.chart.unavailable":"History not available"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.agents.more":"weitere Agenten","costs.sessions.more":"weitere Sessions","costs.sessions.unnamed":"(unbenannt)","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…","costs.chart.open":"Verlauf anzeigen","costs.chart.toggle":"Statistik","costs.chart.sum":"Summe","costs.chart.steps":"Schritte","costs.chart.unavailable":"Verlauf nicht verfügbar"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.agents":"Agents","costs.agents.more":"plus d'agents","costs.sessions.more":"plus de sessions","costs.sessions.unnamed":"(sans titre)","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…","costs.chart.open":"Voir l'historique","costs.chart.toggle":"Stats","costs.chart.sum":"Somme","costs.chart.steps":"Étapes","costs.chart.unavailable":"Historique indisponible"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.agents.more":"más agentes","costs.sessions.more":"más sesiones","costs.sessions.unnamed":"(sin título)","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…","costs.chart.open":"Ver historial","costs.chart.toggle":"Estadísticas","costs.chart.sum":"Suma","costs.chart.steps":"Pasos","costs.chart.unavailable":"Historial no disponible"}},setup(a){const m=a.options??{},I=m.debug===!0,$=m.debugShot==="total"||m.debugShot==="today"||m.debugShot==="week"||m.debugShot==="month"?m.debugShot:void 0,T=m.hideZero!==!1,g=t=>{if(I)try{const o=a.main(so).log(`${new Date().toISOString()} ${t}`);o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}},E=m.display==="card"?"card":m.display==="pill"?"pill":"auto",ct=m.cardStyle==="table"?"table":"bar",Ut=m.align==="left"?"left":"right",F=typeof m.models=="number"&&m.models>=1?Math.floor(m.models):6,z=m.tokens!==!1,Q=typeof m.narrowWidth=="number"&&m.narrowWidth>=320?Math.floor(m.narrowWidth):1e3,dt=m.chart===!1?"off":m.chart==="buttons"?"buttons":m.chart==="header"?"header":"panel",tt=dt==="buttons",qt=m.sessionPanel===!0,Ct=m.agentsPanel!==!1,_=t=>t>=1e9?(t/1e9).toFixed(2).replace(".",",")+"Mrd.":t>=1e6?(t/1e6).toFixed(1).replace(".",",")+"M":t>=1e3?(t/1e3).toFixed(t<1e4?1:0).replace(".",",")+"k":String(Math.round(t)),kt=`overall-costs-card${ct==="bar"?` overall-costs-card--bar${Ut==="right"?" overall-costs-align-right":""}`:""}`,lt=typeof m.currency=="string"&&Rn.has(m.currency.toUpperCase())?m.currency.toUpperCase():"USD",it=typeof m.numberLocale=="string"&&m.numberLocale.trim()?m.numberLocale.trim():void 0,O=On(lt,it),$t=t=>{const o=/^v?(\d+)\.(\d+)\.(\d+)/.exec(String(t??"").trim());return o?[Number(o[1]),Number(o[2]),Number(o[3])]:void 0},lo=(t,o)=>{const n=$t(t),s=$t(o);return!n||!s?!1:n[0]!==s[0]?n[0]>s[0]:n[1]!==s[1]?n[1]>s[1]:n[2]>s[2]},[ut,io]=h.createSignal(void 0);m.updateCheck!==!1&&(async()=>{try{let t,o=0;try{const n=JSON.parse(window.localStorage.getItem(no)??"null");typeof n?.ts=="number"&&typeof n.tag=="string"&&Date.now()-n.ts<6*36e5&&(o=n.ts,t=n.tag)}catch{}if(!t||!o){const n=await fetch(Bn,{headers:{Accept:"application/vnd.github+json"}});if(!n.ok)return;const s=await n.json();t=typeof s?.tag_name=="string"?s.tag_name:void 0,o=Date.now();try{window.localStorage.setItem(no,JSON.stringify({ts:o,tag:t??""}))}catch{}}t&&lo(t,le)&&io(t),g(`update-check: lokal=${le} remote=${t??"?"} → ${ut()??"aktuell"}`)}catch{}})();const[ht,jt]=h.createSignal("idle"),co=()=>{jt(o=>o==="running"?o:"running");const t=o=>jt(o);try{Promise.resolve(a.main(ao).update({current:le})).then(o=>{o?.ok===!0?(t("done"),g(`self-update: ok ${o.version} ${o.message}`)):(t("idle"),g(`self-update: fehl — ${o?.message??"kein Ergebnis"}`),Mt())}).catch(o=>{t("idle"),g(`self-update: abgebrochen — ${o instanceof Error?o.message:String(o)}`),Mt()})}catch{t("idle"),Mt()}window.setTimeout(()=>{ht()==="running"&&(jt("idle"),Mt())},45e3)},Mt=()=>{try{a.main(ro).open(Fn)}catch{}};g(`setup startet (id=${a.id}, display=${E}, cardStyle=${ct}, currency=${lt})`);const uo=new Set(["total","today","week","month","session","agents"]),_t=["total","week","today","session","agents"],de=t=>{const o=[];for(const n of t){if(typeof n!="string")continue;const s=n.trim().toLowerCase();uo.has(s)&&!o.includes(s)&&o.push(s)}return o.length>0?o:_t};let K;Array.isArray(m.barStats)?K=de(m.barStats):typeof m.barStats=="string"&&m.barStats.length>0?K=de(m.barStats.split(/[,\s]+/)):m.barStat==="weekly"?K=["week",..._t.slice(2)]:m.barStat==="monthly"?K=["month",..._t.slice(2)]:K=_t;const[H,ho]=h.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let ue=!1;const[Vt,mo]=h.createSignal(window.innerWidth<Q),he=()=>{mo(window.innerWidth<Q),pt(void 0),V(),Z()};window.addEventListener("resize",he);const po=()=>E==="card"||E==="auto"&&!Vt(),me=()=>E==="pill"||E==="auto"&&Vt(),At=()=>{const t=a.sessions.current?.();if(!t?.id)return;const n=t.server?.data?.session?.cost?.(t.id);return typeof n=="number"?n:void 0},pe=()=>{const t=a.sessions.current?.();if(!t?.id)return;const o=t.server?.data;if(typeof o?.session?.list!="function")return;let n;try{n=o.session.list({limit:ge,order:"desc"})}catch{n=void 0}n==null&&(n=o.session.list());const s=n??[],r=new Map;let l=0,i=0;for(const d of s){if(!d||d.parentID!==t.id||t.projectID&&d.projectID&&d.projectID!==t.projectID)continue;l+=1;const u=typeof d.cost=="number"?d.cost:0;i+=u;const p=typeof d.agent=="string"&&d.agent?d.agent:"?",S=r.get(p)??{id:p,cost:0,input:0,output:0,count:0};S.count+=1,S.cost+=u,S.input+=typeof d.tokens?.input=="number"?d.tokens.input:0,S.output+=typeof d.tokens?.output=="number"?d.tokens.output:0,r.set(p,S)}return{rows:[...r.values()].sort((d,u)=>u.cost-d.cost),count:l,cost:i}},Gt=()=>{const t=pe();return t?{count:t.count,cost:t.cost,agents:t.rows.slice(0,3).map(o=>o.id)}:void 0},ge=500,Tt=()=>{const t=a.sessions.current?.();if(!t?.id)return[];const o=t.server?.data;if(typeof o?.session?.list!="function")return[];let n;try{n=o.session.list({limit:ge,order:"desc"})}catch{n=void 0}n==null&&(n=o.session.list());const s=[];for(const r of n??[]){if(!r||r.parentID!==null)continue;const l=typeof r.cost=="number"?r.cost:0;if(l<=0)continue;const i=typeof r.title=="string"&&r.title.trim()?r.title:a.t("costs.sessions.unnamed"),d=typeof r.tokens?.input=="number"?r.tokens.input:0,u=typeof r.tokens?.output=="number"?r.tokens.output:0;s.push({id:r.id,title:i,cost:l,tokens:d+u>0?{input:d,output:u}:void 0})}return s.sort((r,l)=>l.cost-r.cost)},Wt=async()=>{try{const t=new Date;t.setHours(0,0,0,0);const o=new Date(t);o.setDate(t.getDate()-(t.getDay()+6)%7);const n=new Date(t.getFullYear(),t.getMonth(),1),[s,r,l,i]=await Promise.all([at(a.client),at(a.client,t.getTime()),at(a.client,o.getTime()),at(a.client,n.getTime())]),d=u=>u?.models??[];if(ho({total:Number(s?.cost??0),today:Number(r?.cost??0),week:Number(l?.cost??0),month:Number(i?.cost??0),models:d(s),todayModels:d(r),weekModels:d(l),monthModels:d(i)}),!ue){ue=!0;const u=H(),p=At();g(`stats ok: gesamt=${u.total.toFixed(2)} heute=${u.today.toFixed(2)} session=${p?.toFixed(2)??"?"} modelle=${(u.models??[]).length}`)}return!0}catch(t){return g(`stats FEHLER: ${t instanceof Error?t.message:String(t)}`),!1}};(async()=>{for(let t=0;t<12;t+=1){if(await Wt())return;await new Promise(o=>setTimeout(o,5e3))}})();const go=setInterval(()=>{Wt(),oe()},6e4),fo=setInterval(()=>{oe()},15e3);W.createKeyed(()=>a.servers.get("sidecar")?.data,t=>t?h.onCleanup(t.on("session.execution.succeeded",()=>{Wt(),oe()})):void 0),a.add(W.Style,Nn);const vo=450,[mt,Et]=h.createSignal(!1),[Dt,pt]=h.createSignal(void 0),[et,fe]=h.createSignal("total");let Kt;const[Yt,ve]=h.createSignal(!1),B=()=>{window.clearTimeout(Kt),Yt()&&ve(!1)},be=()=>{B(),Et(!0)},Zt=()=>{queueMicrotask(()=>{if(!N())return;const t=ne()?.getBoundingClientRect(),o=document.querySelector(".overall-costs-agents")?.getBoundingClientRect();if(!t||!o)return;const n=Math.min(o.right,t.right)-Math.max(o.left,t.left),s=Math.min(o.bottom,t.bottom)-Math.max(o.top,t.top);n>1&&s>1&&!se()&&Z()})},gt=(t,o,n)=>{if(B(),Oe(t),n){mt()||g(`panel: öffnen (inline, tab=${t})`),pt(void 0),Et(!0),Zt();return}const s=(o??void 0)?.getBoundingClientRect();if(!s){g("panel: öffnen ohne Anker — verweigert");return}const r=Math.max(8,Math.min(s.left,window.innerWidth-8-420));pt({left:r,bottom:Math.max(8,window.innerHeight-s.top+12)}),Zt();const l=D()?j():void 0;l&&l.anchorLeft===void 0&&queueMicrotask(()=>{const i=D()?j():void 0;i&&i.anchorLeft===void 0&&De(U()),Zt()}),mt()||g(`panel: öffnen (portal @r.top=${Math.round(s.top)}, left=${Math.round(s.left)}, tab=${t})`),window.setTimeout(()=>ae("open"),250),Nt("panel"),Et(!0)},bo=()=>{$||(B(),ve(!0),Kt=window.setTimeout(()=>{g("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),B(),Et(!1),pt(void 0),D()&&V(),N()&&Z()},vo))};h.onCleanup(()=>{B(),window.clearTimeout(Kt),pt(void 0)});const[D,we]=h.createSignal(!1),[U,Se]=h.createSignal("today"),[j,ot]=h.createSignal(void 0),[wo,ye]=h.createSignal(!1),[So,Jt]=h.createSignal(!1),[nt,xe]=h.createSignal([]),[It,Pt]=h.createSignal(-1),Xt=["var(--oc-accent)","rgb(130, 170, 255)","rgb(183, 148, 244)","rgb(110, 197, 141)","rgb(240, 133, 120)","rgb(96, 200, 220)"],Ce="rgba(240, 240, 244, 0.28)",Lt="__other__",[Rt,Ot]=h.createSignal({items:[]}),ke=()=>nt().reduce((t,o)=>t+o.cost,0),Qt=()=>nt().reduce((t,o)=>t+o.steps,0),yo=new Intl.NumberFormat(it??"de-DE",{maximumFractionDigits:0}),xo=t=>lt==="USD"?"$"+yo.format(Math.max(Math.round(t),0)):new Intl.NumberFormat(it??"de-DE",{style:"currency",currency:lt,maximumFractionDigits:0}).format(Math.max(Math.round(t),0)),Co=new Intl.NumberFormat(it??"de-DE",{maximumFractionDigits:1}),te=(t,o)=>o<=0?"0 %":`${Co.format(t/o*100)} %`,ko=(t,o)=>t.length>o?`${t.slice(0,o-1)}…`:t,$o=t=>t===Lt?Ce:Rt().items.find(n=>n.name===t)?.color??Ce,Mo=t=>{const o=Date.now(),n=new Date;n.setHours(0,0,0,0);const s=n.getFullYear(),r=n.getMonth(),l=n.getDate();if(t==="today"){const u=new Date,p=new Intl.DateTimeFormat(void 0,{hour:"2-digit",minute:"2-digit"}),S=new Intl.DateTimeFormat(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});return Array.from({length:12},(x,b)=>{const v=new Date(u.getFullYear(),u.getMonth(),u.getDate(),u.getHours()-11+b),A=v.getTime(),w=new Date(u.getFullYear(),u.getMonth(),u.getDate(),u.getHours()-11+b+1).getTime(),C=v.toDateString()===u.toDateString()?`${p.format(A)}–${p.format(w)}`:`${S.format(A)}–${p.format(w)}`;return{from:A,to:w,label:String(v.getHours()),info:C,future:A>=o}})}if(t==="week"){const u=new Date(s,r,l-(n.getDay()+6)%7),p=u.getFullYear(),S=u.getMonth(),x=u.getDate(),b=new Intl.DateTimeFormat(void 0,{weekday:"short"}),v=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:7},(A,w)=>{const C=new Date(p,S,x+w).getTime(),c=new Date(p,S,x+w+1).getTime();return{from:C,to:c,label:b.format(C),info:v.format(C),future:C>=o}})}const i=new Date(s,r+1,0).getDate(),d=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:i},(u,p)=>{const S=new Date(s,r,1+p).getTime(),x=new Date(s,r,2+p).getTime();return{from:S,to:x,label:String(1+p),info:d.format(S),future:S>=o}})},$e=t=>{const o=new Map;for(const n of Array.isArray(t)?t:[]){const s=n?.model?.id;!s||typeof n?.cost!="number"||o.set(s,(o.get(s)??0)+Math.max(n.cost,0))}return[...o].map(([n,s])=>({name:n,cost:s})).sort((n,s)=>s.cost-n.cost)},Me=new Map,_o=async(t,o,n,s=!1)=>{const r=Me.get(t);if(r&&r.expires>Date.now()&&!(s&&r.expires!==Number.POSITIVE_INFINITY))return r;try{const l=await at(a.client,t,o,n?"none":void 0),i={cost:Number(l?.cost??0),steps:Number(l?.steps??0),models:$e(l?.models),expires:o<=Date.now()?Number.POSITIVE_INFINITY:Date.now()+6e4};return Me.set(t,i),i}catch{return}},_e=new Map,Ao=async(t,o=!1)=>{const n=_e.get(t);if(n&&n.expires>Date.now()&&!o)return n;try{const s=await at(a.client,t),r={cost:Number(s?.cost??0),steps:Number(s?.steps??0),models:$e(s?.models),expires:Date.now()+6e4};return _e.set(t,r),r}catch{return}};let st;const To=async()=>{if(st)return st;const t=Date.now()-1,o=t-1;for(const n of[!0,!1])try{const s=await at(a.client,o,t,n?"none":void 0);if(Number(s?.range?.from)===o&&Number(s?.range?.to)===t)return st=n?"window":"window-notools",g(`chart: Fenster-Modus aktiv (${st})`),st}catch{}return st="cum",g("chart: to-Fenster nicht unterstützt — kumulativer Fallback"),st},Eo=async(t,o,n)=>{const s=new Array(t.length);let r=0;const l=async()=>{for(;;){const i=r;if(i>=t.length)return;r+=1,s[i]=await n(t[i])}};return await Promise.all(Array.from({length:Math.min(Math.max(o,1),t.length)},l)),s};let rt=0,Ae=0;const ee=async(t,o=!1)=>{const n=++rt;Ae=Date.now(),ye(!0),Jt(!1);try{const s=Mo(t),r=s.filter(c=>!c.future);if(r.length===0){n===rt&&(xe(s.map(c=>({label:c.label,info:c.info,cost:0,steps:0,parts:[]}))),Ot({items:[]}));return}const l=await To(),i=await Eo(r,6,c=>l==="cum"?Ao(c.from,o):_o(c.from,c.to,l==="window",o));if(n!==rt)return;if(i.every(c=>c===void 0)){Jt(!0),Ot({items:[]}),g(`chart(${t}): stats nicht abrufbar`);return}for(let c=0;c<r.length;c++)i[c]===void 0&&g(`chart(${t})[${r[c]?.label??c}] ${l} from=${new Date(r[c].from).toISOString()} to=${new Date(r[c].to).toISOString()} — Einzel-Bucket fehlgeschlagen`);g(`chart(${t}) raw: [${i.map(c=>c?"$"+c.cost.toFixed(2):"??").join(" · ")}] mode=${l}`);const d=(c,f)=>{const M=new Map;for(const k of c??[])M.set(k.name,k.cost);for(const k of f??[])M.set(k.name,(M.get(k.name)??0)-k.cost);return[...M].map(([k,y])=>({name:k,cost:Math.max(y,0)})).sort((k,y)=>y.cost-k.cost)},u=s.map((c,f)=>{if(f>=r.length)return{label:c.label,info:c.info,cost:0,steps:0,models:[]};const M=i[f];if(l==="cum"){const k=f+1<r.length?i[f+1]:void 0;return{label:c.label,info:c.info,cost:Math.max((M?.cost??0)-(k?.cost??0),0),steps:Math.max((M?.steps??0)-(k?.steps??0),0),models:d(M?.models,k?.models)}}return{label:c.label,info:c.info,cost:M?.cost??0,steps:M?.steps??0,models:M?.models??[]}});if(n!==rt)return;const p=new Map;let S=0;for(const c of u){for(const f of c.models)p.set(f.name,(p.get(f.name)??0)+f.cost);S+=c.cost}const x=[...p].filter(([,c])=>c>0).sort((c,f)=>f[1]-c[1]),b=x.slice(0,Xt.length).map(([c,f],M)=>({name:c,color:Xt[M],cost:f,share:te(f,S)})),v=x.slice(Xt.length).reduce((c,[,f])=>c+f,0),A={items:b,other:v>0?{cost:v,share:te(v,S)}:void 0},w=new Set(b.map(c=>c.name)),C=u.map(c=>{const f=new Map(c.models.map(y=>[y.name,y.cost])),M=b.map(y=>({name:y.name,cost:Math.max(f.get(y.name)??0,0)})).filter(y=>y.cost>1e-9),k=c.models.reduce((y,P)=>y+(w.has(P.name)?0:P.cost),0);return k>1e-9&&M.push({name:Lt,cost:k}),{label:c.label,info:c.info,cost:c.cost,steps:c.steps,parts:M}});if(n!==rt)return;Ot(A),xe(C),g(`chart(${t}): ${r.length}/${s.length} Buckets (${l}), Summe=${C.reduce((c,f)=>c+f.cost,0).toFixed(2)}, Modelle=${b.length}${A.other?"+weitere":""}`)}catch(s){n===rt&&(Jt(!0),Ot({items:[]})),g(`chart(${t}) FEHLER: ${s instanceof Error?s.message:String(s)}`)}finally{n===rt&&ye(!1)}},oe=()=>{D()&&(Date.now()-Ae<3e3||ee(U(),!0))},ft=t=>{if(t==="week")return 7;if(t==="today")return 12;const o=new Date;return o.setHours(0,0,0,0),new Date(o.getFullYear(),o.getMonth()+1,0).getDate()},Te=t=>t<=7?44:t<=12?28:12,vt=t=>Te(t)*t+26,q=4,Ee=214,ne=()=>document.querySelector(".overall-costs-models:not(.overall-costs-chart):not(.overall-costs-agents)"),Ft=t=>{let o=t-Do();return o<8&&N()&&(g("chart: kein Platz links neben der Agents-Card — sie schließt"),Z(),o=t),Math.max(8,o)},De=(t,o)=>{const n=ne()?.getBoundingClientRect();if(n){const l=Ft(n.left-vt(ft(t))-q);return n.bottom-n.top>=Ee?ot({left:l,top:n.top,bottom:null,flushBottom:n.bottom,anchorLeft:n.left}):ot({left:l,top:null,bottom:window.innerHeight-n.bottom,flushBottom:n.bottom,anchorLeft:n.left}),!0}const s=o?.closest?.(".overall-costs-card"),r=(s??o)?.getBoundingClientRect();return r?(s?.classList.contains("overall-costs-card--bar")?ot({left:10,top:null,bottom:Math.max(8,window.innerHeight-r.top+8)}):r.bottom-r.top>=Ee?ot({left:Ft(r.left-vt(ft(t))-q),top:r.top,bottom:null,flushBottom:r.bottom,anchorLeft:r.left}):ot({left:Ft(r.left-vt(ft(t))-q),top:null,bottom:window.innerHeight-r.bottom,flushBottom:r.bottom,anchorLeft:r.left}),!0):!1};let bt;const Bt=()=>{const t=j();if(!t)return;let{left:o,top:n,bottom:s}=t;if(t.anchorLeft!==void 0&&(o=Ft(t.anchorLeft-vt(ft(U()))-q)),n!==null&&t.flushBottom!==void 0){const r=document.querySelector(".overall-costs-chart");if(r){const l=r.getBoundingClientRect().height;n+l>t.flushBottom+1&&(n=null,s=window.innerHeight-t.flushBottom)}}(o!==t.left||n!==t.top||s!==t.bottom)&&(ot({...t,left:o,top:n,bottom:s}),Nt("graph-fix"))},wt=(t,o)=>{if(Se(t),!De(t,o)){g("chart: öffnen ohne Anker — verweigert");return}B(),Pt(-1),we(!0),g(`chart: öffnen (${t})`),ee(t,!0),queueMicrotask(Bt),Nt("graph")},V=()=>{we(!1),ot(void 0),Pt(-1),bt?.disconnect(),N()&&se()},G=240,[N,Ie]=h.createSignal(!1),[Y,St]=h.createSignal(void 0),Do=()=>N()?G+q:0,se=t=>{if(t?.closest?.(".overall-costs-card")?.classList.contains("overall-costs-card--bar")&&t){const d=t.getBoundingClientRect();let u=Math.max(8,Math.min(d.left,window.innerWidth-8-G));const p=[];for(const x of[".overall-costs-models:not(.overall-costs-chart):not(.overall-costs-agents)",".overall-costs-chart"]){const b=document.querySelector(x)?.getBoundingClientRect();b&&b.width>0&&b.height>0&&p.push(b)}const S=x=>p.every(b=>x>=b.right+q||b.left>=x+G+q);if(!S(u)){u=-1;for(const x of[u,...p.map(b=>b.right+q)].sort((b,v)=>b-v))if(x>=8&&x<=window.innerWidth-8-G&&S(x)){u=x;break}if(u<8)return g("agents: kein kollisionsfreier Platz im Leisten-Kontext — verweigert"),!1}return St({left:u,top:null,bottom:Math.max(8,window.innerHeight-d.top+12)}),!0}if(D()&&j()){const d=j(),u=d.left-G-q;return u<8?(g("agents: kein Platz links neben dem Graph — verweigert"),!1):(St(d.top!==null?{left:u,top:d.top,bottom:null}:{left:u,top:null,bottom:d.bottom}),!0)}const n=ne()?.getBoundingClientRect();if(n){const d=n.left-G-q;return d<8?(g("agents: kein Platz links neben dem Panel — verweigert"),!1):(St({left:d,top:null,bottom:Math.max(8,window.innerHeight-n.bottom)}),!0)}const l=(t?.closest?.(".overall-costs-card")??t??document.querySelector(".overall-costs-card"))?.getBoundingClientRect();if(!l)return!1;const i=l.left-G-q;return i<8?(g("agents: kein Platz links neben der Karte — verweigert"),!1):(St({left:i,top:null,bottom:Math.max(8,window.innerHeight-l.bottom)}),!0)},Io=t=>{if(B(),!se(t)){g("agents: öffnen ohne Anker — verweigert");return}Ie(!0),g("agents: öffnen"),Nt("agents")},Z=()=>{Ie(!1),St(void 0),D()&&queueMicrotask(Bt)},Pe=t=>{N()||Io(t)},Po=t=>{const o=[],n=(s,r)=>{const l=document.querySelector(s);if(!l)return;const i=l.getBoundingClientRect();i.width>0&&i.height>0&&o.push({name:r,r:i})};n(".overall-costs-card","Karte"),n(".overall-costs-models:not(.overall-costs-chart):not(.overall-costs-agents)","Panel"),n(".overall-costs-chart","Graph"),n(".overall-costs-agents","Agents");for(let s=0;s<o.length;s++)for(let r=s+1;r<o.length;r++){const l=o[s].r,i=o[r].r,d=Math.min(l.right,i.right)-Math.max(l.left,i.left),u=Math.min(l.bottom,i.bottom)-Math.max(l.top,i.top);d>1&&u>1&&g(`Überdeckung[${t}]: ${o[s].name} ↔ ${o[r].name} (${Math.round(d)}×${Math.round(u)} px) | Karten: `+o.map(p=>`${p.name}@${Math.round(p.r.left)},${Math.round(p.r.top)}`).join(" "))}},Nt=t=>{window.setTimeout(()=>Po(t),90)},Le=()=>{const t=et();return t==="week"||t==="month"||t==="today"?t:U()},Lo=()=>{D()||wt(Le())},Ro=()=>{D()?V():wt(Le())},Oo=(t,o)=>{D()&&U()===t?V():wt(t,o)},Fo=t=>{D()?V():wt(U(),t)},Re=t=>{t!==U()&&(Se(t),ee(t,!0),fe(t))},Bo=t=>{D()&&(t!=="today"&&t!=="week"&&t!=="month"||U()!==t&&Re(t))},Oe=t=>{fe(t),Bo(t)},zt=t=>{const o=t==="today"?H().todayModels:t==="week"?H().weekModels:t==="month"?H().monthModels:H().models,n=new Map;for(const s of o??[]){const r=String(s?.model?.id??"?"),l=n.get(r)??{id:r,cost:0,input:0,output:0};typeof s?.cost=="number"&&(l.cost+=s.cost);const i=s?.tokens;typeof i?.input=="number"&&(l.input+=i.input),typeof i?.output=="number"&&(l.output+=i.output),n.set(r,l)}return[...n.values()].sort((s,r)=>r.cost-s.cost)},yt=t=>{const o=()=>t.pos?.()??{},n=()=>t.width?t.width():void 0,s=o().left!==void 0||o().right!==void 0||o().top!==void 0||o().bottom!==void 0,r=l=>l==null?"auto":`${l}px`;return(()=>{var l=to();return e.use(i=>t.onElement?.(i),l),l.addEventListener("mouseenter",i=>t.onMouseEnter?.(i)),e.insert(l,()=>t.children),e.effect(i=>{var d=t.extra?`overall-costs-models ${t.extra}`:"overall-costs-models",u=Yt()?"true":void 0,p=s?{position:"fixed",left:r(o().left),right:r(o().right),top:r(o().top),bottom:r(o().bottom),width:n()===void 0?void 0:`${n()}px`}:{};return d!==i.e&&e.className(l,i.e=d),u!==i.t&&e.setAttribute(l,"data-fading",i.t=u),i.a=e.style(l,p,i.a),i},{e:void 0,t:void 0,a:void 0}),l})()},Fe=t=>(()=>{var o=hn();return e.insert(o,e.createComponent(h.For,{get each(){return t.tabs},children:n=>(()=>{var s=mn();return s.$$click=()=>t.onSelect?.(n.id),e.insert(s,()=>n.label),e.effect(()=>e.setAttribute(s,"data-active",t.active()===n.id)),s})()})),o})(),No=()=>e.createComponent(Fe,{get tabs(){return[{id:"total",label:a.t("costs.total")},{id:"month",label:a.t("costs.month")},{id:"week",label:a.t("costs.week")},{id:"today",label:a.t("costs.today")}]},active:()=>et(),onSelect:t=>Oe(t)}),zo=()=>e.createComponent(h.Show,{get when(){return zt(et()).length>0},get fallback(){return(()=>{var t=xt(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(h.For,{get each(){return zt(et()).slice(0,F)},children:t=>(()=>{var o=ce(),n=o.firstChild,s=n.firstChild,r=n.nextSibling;return e.insert(s,()=>t.id),e.insert(n,e.createComponent(h.Show,{get when(){return z&&t.input+t.output>0},get children(){var l=eo(),i=l.firstChild,d=i.nextSibling;return d.nextSibling,e.insert(l,()=>_(t.input),d),e.insert(l,()=>_(t.output),null),l}}),null),e.insert(r,()=>O(t.cost)),o})()}),e.createComponent(h.Show,{get when(){return zt(et()).length>F},get children(){var t=ie(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>zt(et()).length-F,s),e.insert(o,()=>a.t("costs.models.more"),null),t}})]}}),Ho=()=>e.createComponent(h.Show,{get when(){return Tt().length>0},get fallback(){return(()=>{var t=xt(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(h.For,{get each(){return Tt().slice(0,F)},children:t=>{const o=t.tokens?.input??0,n=t.tokens?.output??0;return(()=>{var s=ce(),r=s.firstChild,l=r.firstChild,i=r.nextSibling;return e.insert(l,()=>t.title),e.insert(r,e.createComponent(h.Show,{when:z&&o+n>0,get children(){var d=eo(),u=d.firstChild,p=u.nextSibling;return p.nextSibling,e.insert(d,()=>_(o),p),e.insert(d,()=>_(n),null),d}}),null),e.insert(i,()=>O(t.cost)),s})()}}),e.createComponent(h.Show,{get when(){return Tt().length>F},get children(){var t=ie(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>Tt().length-F,s),e.insert(o,()=>a.t("costs.sessions.more"),null),t}})]}}),Be=()=>{const t=()=>pe(),o=()=>(t()?.rows??[]).filter(n=>n.cost>0||n.input+n.output>0);return e.createComponent(h.Show,{get when(){return o().length>0},get fallback(){return(()=>{var n=xt(),s=n.firstChild;return e.insert(s,()=>a.t("costs.models.none")),n})()},get children(){return[(()=>{var n=pn(),s=n.firstChild,r=s.nextSibling;return e.insert(n,e.createComponent(a.ui.Icon,{get name(){return a.icons.bot},size:"small"}),s),e.insert(s,()=>a.t("costs.agents"),null),e.insert(s,(()=>{var l=e.memo(()=>(t()?.count??0)>1);return()=>l()?` (${t()?.count})`:""})(),null),e.insert(r,()=>O(t()?.cost??0)),n})(),e.createComponent(h.For,{get each(){return o().slice(0,F)},children:n=>(()=>{var s=ce(),r=s.firstChild,l=r.firstChild,i=r.nextSibling;return e.insert(l,()=>n.id),e.insert(r,e.createComponent(h.Show,{get when(){return z&&n.input+n.output>0||n.count>1},get children(){var d=gn();return e.insert(d,()=>[z&&n.input+n.output>0?`in ${_(n.input)} · out ${_(n.output)}`:"",n.count>1?`${n.count}×`:""].filter(Boolean).join(" · ")),d}}),null),e.insert(i,()=>O(n.cost)),s})()}),e.createComponent(h.Show,{get when(){return o().length>F},get children(){var n=ie(),s=n.firstChild,r=s.firstChild,l=r.nextSibling;return l.nextSibling,e.insert(s,()=>o().length-F,l),e.insert(s,()=>a.t("costs.agents.more"),null),n}})]}})},Ne=()=>[e.createComponent(No,{}),e.createComponent(h.Show,{get when(){return et()!=="sessions"},get fallback(){return e.createComponent(Ho,{})},get children(){return e.createComponent(zo,{})}}),e.createComponent(h.Show,{when:dt==="panel",get children(){var t=fn(),o=t.firstChild;return t.$$click=()=>Ro(),t.addEventListener("mouseenter",()=>Lo()),e.insert(t,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"}),o),e.insert(o,()=>a.t("costs.chart.toggle")),e.effect(n=>{var s=a.t("costs.chart.open"),r=D();return s!==n.e&&e.setAttribute(t,"aria-label",n.e=s),r!==n.t&&e.setAttribute(t,"data-active",n.t=r),n},{e:void 0,t:void 0}),t}})],Uo=()=>e.createComponent(Fe,{get tabs(){return[{id:"today",label:a.t("costs.today")},{id:"week",label:a.t("costs.week")},{id:"month",label:a.t("costs.month")}]},active:()=>U(),onSelect:t=>Re(t)}),qo=t=>{const o=t.rows,n=o.length;if(n===0)return[];const s=Te(n),r=Math.max(4,s-(n<=7?10:n<=12?6:5)),l=n>12?26:12,i=82,d=l+i,u=s*n,p=d+16,S=Math.max(...o.map(v=>v.cost),0),x=Math.max(...o.map(v=>v.steps),0),b=[];for(let v=0;v<o.length;v++){const A=o[v];if(Math.round(A.cost)<=0)continue;const w=S>0&&A.cost>0?Math.max(A.cost/S*i,2):0;b.push({i:v,x:v*s+s/2,y:d-w-(n>12?2:3),text:xo(A.cost)})}return(()=>{var v=bn(),A=v.firstChild;return e.setAttribute(v,"width",u),e.setAttribute(v,"height",p),e.setAttribute(v,"viewBox",`0 0 ${u} ${p}`),e.setAttribute(A,"x2",u),e.setAttribute(A,"y1",d+.5),e.setAttribute(A,"y2",d+.5),e.insert(v,e.createComponent(h.For,{each:o,children:(w,C)=>{const c=S>0&&w.cost>0?Math.max(w.cost/S*i,2):0,f=w.parts.length>0?w.parts:[{name:Lt,cost:w.cost}],M=w.cost>0?w.cost:1,k=[];{let y=0;for(let P=0;P<f.length;P++){const R=P===f.length-1?Math.max(c-y,0):f[P].cost/M*c;k.push({name:f[P].name,y:d-y-R,h:R}),y+=R}}return[e.createComponent(h.For,{each:k,children:(y,P)=>(()=>{var R=Sn();return e.setAttribute(R,"width",r),e.effect(L=>{var We=C()*s+(s-r)/2,Ke=y.y,Ye=Math.max(y.h,1),Ze=P()===k.length-1?n<=12?2.5:1:0,Je=$o(y.name),Xe=It()===C()?1:.85;return We!==L.e&&e.setAttribute(R,"x",L.e=We),Ke!==L.t&&e.setAttribute(R,"y",L.t=Ke),Ye!==L.a&&e.setAttribute(R,"height",L.a=Ye),Ze!==L.o&&e.setAttribute(R,"rx",L.o=Ze),Je!==L.i&&e.setAttribute(R,"fill",L.i=Je),Xe!==L.n&&e.setAttribute(R,"opacity",L.n=Xe),L},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),R})()}),(()=>{var y=wn();return e.setAttribute(y,"y",d+12),e.setAttribute(y,"font-size",n<=12?"9.5":"8.5"),e.insert(y,()=>w.label),e.effect(P=>{var R=C()*s+s/2,L=It()===C()?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.5)";return R!==P.e&&e.setAttribute(y,"x",P.e=R),L!==P.t&&e.setAttribute(y,"fill",P.t=L),P},{e:void 0,t:void 0}),y})()]}}),null),e.insert(v,e.createComponent(h.Show,{when:x>0,get children(){return[(()=>{var w=vn();return e.effect(()=>e.setAttribute(w,"points",o.map((C,c)=>`${c*s+s/2},${d-3-C.steps/x*(i-8)}`).join(" "))),w})(),e.createComponent(h.For,{each:o,children:(w,C)=>(()=>{var c=yn();return e.effect(f=>{var M=C()*s+s/2,k=d-3-w.steps/x*(i-8);return M!==f.e&&e.setAttribute(c,"cx",f.e=M),k!==f.t&&e.setAttribute(c,"cy",f.t=k),f},{e:void 0,t:void 0}),c})()})]}}),null),e.insert(v,e.createComponent(h.For,{each:b,children:w=>(()=>{var C=xn();return e.setAttribute(C,"text-anchor",n>12?"start":"middle"),e.setAttribute(C,"font-size",n<=7?"9.5":n<=12?"9":"8.5"),e.insert(C,()=>w.text),e.effect(c=>{var f=w.x,M=w.y,k=It()===w.i?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.6)",y=n>12?`rotate(-90 ${w.x} ${w.y})`:void 0;return f!==c.e&&e.setAttribute(C,"x",c.e=f),M!==c.t&&e.setAttribute(C,"y",c.t=M),k!==c.a&&e.setAttribute(C,"fill",c.a=k),y!==c.o&&e.setAttribute(C,"transform",c.o=y),c},{e:void 0,t:void 0,a:void 0,o:void 0}),C})()}),null),e.insert(v,e.createComponent(h.For,{each:o,children:(w,C)=>(()=>{var c=Cn();return c.addEventListener("mouseleave",()=>Pt(-1)),c.addEventListener("mouseenter",()=>Pt(C())),e.setAttribute(c,"width",s),e.setAttribute(c,"height",p),e.effect(()=>e.setAttribute(c,"x",C()*s)),c})()}),null),v})()},ze=3,jo=()=>{const t=()=>Rt().items.slice(ze),o=()=>t().map(n=>`${n.name} · ${O(n.cost)} · ${n.share}`).join(`
`);return(()=>{var n=$n();return e.insert(n,e.createComponent(h.For,{get each(){return Rt().items.slice(0,ze)},children:s=>(()=>{var r=Mn(),l=r.firstChild,i=l.nextSibling,d=i.nextSibling;return e.insert(i,()=>s.name),e.insert(d,()=>s.share),e.effect(u=>{var p=`${s.name} · ${O(s.cost)} · ${s.share}`,S=s.color;return p!==u.e&&e.setAttribute(r,"title",u.e=p),S!==u.t&&e.setStyleProperty(l,"background",u.t=S),u},{e:void 0,t:void 0}),r})()}),null),e.insert(n,e.createComponent(h.Show,{get when(){return Rt().other},keyed:!0,children:s=>(()=>{var r=_n(),l=r.firstChild,i=l.nextSibling,d=i.nextSibling;return e.insert(i,()=>a.t("costs.models.more")),e.insert(d,()=>s.share),e.effect(()=>e.setAttribute(r,"title",`${a.t("costs.models.more")} · ${O(s.cost)} · ${s.share}`)),r})()}),null),e.insert(n,e.createComponent(h.Show,{get when(){return t().length>0},get children(){var s=kn();return s.firstChild,e.insert(s,()=>t().length,null),e.effect(()=>e.setAttribute(s,"title",o())),s}}),null),n})()},Vo=()=>{const t=()=>{if(wo()&&nt().length===0)return a.t("costs.loading");const o=It(),n=o>=0?nt()[o]:void 0;if(n){const r=[...n.parts].sort((d,u)=>u.cost-d.cost)[0],l=r&&r.name!==Lt?`${ko(r.name,22)} ${te(r.cost,n.cost)}`:"",i=l?` · ${l}`:"";return`${n.info} · ${O(n.cost)} · ${n.steps} ${a.t("costs.chart.steps")}${i}`}const s=Qt()>0?` · ${Qt()} ${a.t("costs.chart.steps")}`:"";return`${a.t("costs.chart.sum")} ${O(ke())}${s}`};return(()=>{var o=An();return e.insert(o,t),o})()},Go=()=>[e.createComponent(Uo,{}),e.createComponent(h.Show,{get when(){return!So()},get fallback(){return(()=>{var t=xt(),o=t.firstChild;return e.insert(o,()=>a.t("costs.chart.unavailable")),t})()},get children(){return[(()=>{var t=Tn();return e.insert(t,e.createComponent(h.Show,{get when(){return nt().length===0||ke()===0&&Qt()===0},get fallback(){return e.createComponent(h.Show,{get when(){return nt()},keyed:!0,children:o=>e.createComponent(qo,{rows:o})})},get children(){var o=xt(),n=o.firstChild;return e.insert(n,(()=>{var s=e.memo(()=>nt().length===0);return()=>s()?a.t("costs.loading"):a.t("costs.models.none")})()),o}})),t})(),e.createComponent(jo,{}),e.createComponent(Vo,{})]}})],Wo=(t,o)=>{const s=[];for(const r of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])s.push(r.getBoundingClientRect());return s.some(r=>t>=r.left-12&&t<=r.right+12&&o>=r.top-12&&o<=r.bottom+12)},He=t=>{if(!$){if(!mt()&&!Dt()&&!D()&&!N()){B();return}if(Wo(t.clientX,t.clientY)){B();return}Yt()||bo()}};document.addEventListener("mousemove",He),h.onCleanup(()=>{document.removeEventListener("mousemove",He),B()});const Ue=t=>(()=>{var o=En(),n=o.firstChild;return o.addEventListener("mouseenter",s=>{t.inline?gt("total",void 0,!0):gt("total",s.currentTarget)}),e.insert(o,e.createComponent(a.ui.Icon,{get name(){return a.icons.coins},size:"small"}),n),e.insert(n,()=>a.t("costs.title")),e.insert(o,e.createComponent(h.Show,{when:dt==="header",get children(){var s=oo();return s.$$click=r=>{r.stopPropagation(),Fo(r.currentTarget)},e.insert(s,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(r=>{var l=a.t("costs.chart.open"),i=D();return l!==r.e&&e.setAttribute(s,"aria-label",r.e=l),i!==r.t&&e.setAttribute(s,"data-active",r.t=i),r},{e:void 0,t:void 0}),s}}),null),e.insert(o,e.createComponent(h.Show,{get when(){return e.memo(()=>!!t.inline)()&&mt()},get children(){return e.createComponent(yt,{onMouseEnter:()=>be(),get children(){return e.createComponent(Ne,{})}})}}),null),e.effect(()=>e.className(o,"overall-costs-head"+(t.up?" overall-costs-head--up":"")+(t.side?" overall-costs-head--side":""))),o})(),Ko={total:a.icons.coins,today:a.icons.calendar,week:a.icons.calendar,month:a.icons.calendar,session:a.icons.session,agents:a.icons.bot},Yo={total:a.t("costs.total"),today:a.t("costs.today"),week:a.t("costs.week"),month:a.t("costs.month"),session:a.t("costs.session"),agents:a.t("costs.agents")},re=t=>{if(t==="total")return Math.max(H().total,0);if(t==="today")return Math.max(H().today,0);if(t==="week")return Math.max(H().week,0);if(t==="month")return Math.max(H().month,0);if(t==="session"){const n=At();return typeof n=="number"?n:0}const o=Gt();return o&&o.cost>0?o.cost:0},Zo=t=>{if(!T)return!0;if(t==="agents"){const o=Gt();return o!==void 0&&o.count>0&&o.cost>0}return t==="session"?At()!==void 0:re(t)>0},Jo=()=>K.filter(Zo),qe=()=>Jo().length>0||ut()!==void 0,Xo={total:"total",today:"today",week:"week",month:"month",...qt?{session:"sessions"}:{}};function je(t={}){const o=()=>Gt(),n=()=>{if(!T)return K;const s=o();return K.filter(r=>r==="agents"?s!==void 0&&s.count>0&&s.cost>0:r==="session"?At()!==void 0:re(r)>0)};return[e.createComponent(h.For,{get each(){return n()},children:s=>{const r=Xo[s],i=r!==void 0?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:u=>{t.inline?gt(r,void 0,!0):gt(r,u.currentTarget)}}:s==="agents"&&Ct?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:u=>Pe(u.currentTarget),onClick:u=>Pe(u.currentTarget)}:{class:"overall-costs-row"},d=s==="today"||s==="week"||s==="month";return(()=>{var u=In(),p=u.firstChild,S=p.nextSibling;return e.spread(u,i,!1,!0),e.insert(u,e.createComponent(a.ui.Icon,{get name(){return Ko[s]},size:"small"}),p),e.insert(p,()=>Yo[s],null),e.insert(p,(()=>{var x=e.memo(()=>s==="agents"&&(o()?.count??0)>1);return()=>x()?` (${o()?.count})`:""})(),null),e.insert(S,()=>O(re(s))),e.insert(u,e.createComponent(h.Show,{when:tt&&d,get children(){var x=oo();return x.$$click=b=>{b.stopPropagation(),Oo(s,b.currentTarget)},e.insert(x,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(b=>{var v=a.t("costs.chart.open"),A=D()&&U()===s;return v!==b.e&&e.setAttribute(x,"aria-label",b.e=v),A!==b.t&&e.setAttribute(x,"data-active",b.t=A),b},{e:void 0,t:void 0}),x}}),null),u})()}}),e.createComponent(h.Show,{get when(){return e.memo(()=>!!t.showUpdate)()&&ut()},get children(){var s=Dn(),r=s.firstChild,l=r.nextSibling;return e.addEventListener(s,"click",ht()==="running"?void 0:co,!0),e.insert(r,(()=>{var i=e.memo(()=>ht()==="running");return()=>i()?"⏳ Update…":ht()==="done"?"✓ Update":"⬆ Update"})()),e.insert(l,ut),e.effect(()=>e.setAttribute(s,"title",ht()==="done"?"Update installiert - Plugin wird neu geladen":"Klicken installiert "+(ut()??"")+" (git pull)")),s}})]}const[Qo,Ht]=h.createSignal(!1),Ve=t=>{if(t.key==="Escape"){if(D()){V();return}if(N()){Z();return}Ht(!1)}};document.addEventListener("keydown",Ve,!0);const Ge=t=>{if(!D()&&!N())return;const o=t.target;o&&typeof o.closest=="function"&&o.closest(".overall-costs-card, .overall-costs-models")||(D()&&V(),N()&&Z())};document.addEventListener("mousedown",Ge),h.onCleanup(()=>{document.removeEventListener("keydown",Ve,!0),document.removeEventListener("mousedown",Ge),V(),Z(),Ht(!1)}),a.add(W.Slot,()=>po()?{at:"window.bottom",order:20,render:()=>[e.createComponent(h.Show,{get when(){return H().total>=0},get fallback(){return(()=>{var t=Pn(),o=t.firstChild,n=o.firstChild;return e.className(t,kt),e.insert(n,()=>a.t("costs.loading")),t})()},get children(){return e.createComponent(h.Show,{get when(){return qe()},get children(){var t=to();return e.className(t,kt),e.insert(t,e.createComponent(Ue,{up:!0}),null),e.insert(t,e.createComponent(je,{showUpdate:!0}),null),t}})}}),e.createComponent(h.Show,{get when(){return Dt()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(yt,{pos:()=>({left:Dt().left,bottom:Dt().bottom}),onMouseEnter:()=>{mt()||g("panel: mouseenter NACH hide — Race erkannt"),be()},get children(){return e.createComponent(Ne,{})}})}})}}),e.createComponent(h.Show,{get when(){return e.memo(()=>!!D())()&&j()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(yt,{extra:"overall-costs-chart",width:()=>vt(ft(U())),pos:()=>({left:j().left,top:j().top,bottom:j().bottom}),onElement:t=>{bt?.disconnect(),!bt&&typeof ResizeObserver<"u"&&(bt=new ResizeObserver(()=>Bt())),bt?.observe(t),queueMicrotask(Bt)},get children(){return e.createComponent(Go,{})}})}})}}),e.createComponent(h.Show,{get when(){return e.memo(()=>!!N())()&&Y()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(yt,{extra:"overall-costs-agents",width:()=>G,pos:()=>({left:Y().left,top:Y().top,bottom:Y().bottom}),onMouseEnter:()=>B(),get children(){return e.createComponent(Be,{})}})}})}})]}:void 0),a.add(W.ComposerPill,()=>{if(me())return{id:"overall",order:60,show:t=>{const o=H();if(!(o.total<0)&&qe())return{icon:a.icons.coins,label:`${O(o.total)}`,title:a.t("costs.summary.title"),run:()=>Ht(n=>!n)}}}}),a.add(W.Slot,()=>me()?{at:"window.bottom",order:21,render:()=>e.createComponent(h.Show,{get when(){return Qo()},get children(){return e.createComponent(e.Portal,{get children(){return[(()=>{var t=Ln(),o=t.firstChild;return t.$$click=()=>{Ht(!1),V(),Z()},o.$$click=n=>n.stopPropagation(),e.insert(o,e.createComponent(Ue,{side:!0,inline:!0}),null),e.insert(o,e.createComponent(je,{inline:!0,showUpdate:!0}),null),t})(),e.createComponent(h.Show,{get when(){return e.memo(()=>!!N())()&&Y()},get children(){return e.createComponent(yt,{extra:"overall-costs-agents",width:()=>G,pos:()=>({left:Y().left,top:Y().top,bottom:Y().bottom}),onMouseEnter:()=>B(),get children(){return e.createComponent(Be,{})}})}})]}})}})}:void 0),g("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const ae=t=>{try{const o=[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")],n=o.map((s,r)=>{const l=s.getBoundingClientRect(),i=getComputedStyle(s),d=s.firstElementChild;return`#${r} ${Math.round(l.width)}x${Math.round(l.height)}@(${Math.round(l.x)},${Math.round(l.y)}) justify=${i.justifyContent} firstX=${d?Math.round(d.getBoundingClientRect().x):"?"} text="${(s.textContent??"").slice(0,50)}"`}).join(" ; ");g(`DOM[${t}]: ${o.length} Karte(n): ${n||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${Vt()} modus=${E}`)}catch(o){g(`DOM[${t}]: Messung fehlerhaft: ${o instanceof Error?o.message:String(o)}`)}};return I&&(window.setTimeout(()=>ae("4s"),4e3),window.setTimeout(()=>ae("12s"),12e3),$&&window.setTimeout(()=>{const t=document.querySelector(".overall-costs-head");t?gt($,t):g("shot: kein Kopf-Element gefunden"),($==="today"||$==="week"||$==="month")&&wt($)},4e3)),h.onCleanup(()=>window.removeEventListener("resize",he)),()=>{clearInterval(go),clearInterval(fo)}},main(a){if(a.provide(ao,{update:$=>(async()=>{await import("node:url");const T=await import("node:path"),g=String($?.current??"");try{const ct=await a.client.plugin?.list?.(),Ut=Array.isArray(ct)?ct:[],F=_=>_.replace(/[\\/]+$/,"").split(/[\\/]/).pop()?.toLowerCase()??"",z=Ut.find(_=>_?.id===a.id||_?.source?.type==="local"&&_.source.path&&F(_.source.path)===F("overallcost")),Q=z?.source&&z.source.type==="local"?String(z.source.path):z?.source?.type==="package"&&z.source.target?String(z.source.target):void 0;if(typeof Q!="string"||!Q)return{ok:!1,version:g,message:"kein lokales Installationsverzeichnis im Inventar"};const dt=await import("node:child_process"),tt=await new Promise(_=>{dt.execFile("git",["-C",Q,"pull","--ff-only"],{timeout:2e4,maxBuffer:1024*1024},(kt,lt,it)=>{const O=String(lt??""),$t=String(it??"");_({stdout:O,stderr:$t,ok:!kt})})});if(!tt.ok)return{ok:!1,version:g,message:`git pull fehlgeschlagen: ${[tt.stderr,tt.stdout].map(_=>_.trim()).filter(Boolean).join(" · ").slice(0,200)}`};const qt=await import("node:fs");let Ct=g;try{const _=JSON.parse(qt.readFileSync(T.join(Q,"package.json"),"utf8"));typeof _?.version=="string"&&(Ct=_.version)}catch{}return{ok:!0,version:Ct,message:(tt.stdout||tt.stderr).trim().slice(0,200)}}catch(E){return{ok:!1,version:g,message:E instanceof Error?E.message:String(E)}}})()}),a.provide(ro,{open:$=>{try{const T=String($??"");if(!/^https:\/\/github\.com\/M-BSquared\/OverAllCost/.test(T))return;import("node:child_process").then(g=>{const E=process.platform==="darwin"?"open":"xdg-open";g.spawn(E,[T],{detached:!0,stdio:"ignore"}).unref()})}catch{}}}),(a.options??{}).debug!==!0)return;const m="/tmp/opencode/overall-costs-eval.log",I="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then($=>{$.appendFileSync(m,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then($=>{$.appendFileSync(I,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}a.provide(so,{log:$=>{try{import("node:fs").then(T=>{T.appendFileSync(I,`${$}
`)})}catch{}}})}});e.delegateEvents(["click"]);exports.default=zn;
