"use strict";var _o=Object.create;var Se=Object.defineProperty;var Ao=Object.getOwnPropertyDescriptor;var To=Object.getOwnPropertyNames;var Eo=Object.getPrototypeOf,Do=Object.prototype.hasOwnProperty;var Io=(a,u,M,_)=>{if(u&&typeof u=="object"||typeof u=="function")for(let T of To(u))!Do.call(a,T)&&T!==M&&Se(a,T,{get:()=>u[T],enumerable:!(_=Ao(u,T))||_.enumerable});return a};var vt=(a,u,M)=>(M=a!=null?_o(Eo(a)):{},Io(u||!a||!a.__esModule?Se(M,"default",{value:a,enumerable:!0}):M,a));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),Le=require("effect"),z=require("@opencode/plugin/gui"),d=require("solid-js"),Lo=`<svg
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
`,Oo=`<svg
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
`,Po=`<svg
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
`,Ro=`<svg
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
`,Fo=`<svg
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
`;var $e=e.template("<div>"),No=e.template("<div class=overall-costs-models-tabs>"),Ho=e.template("<button type=button>"),ke=e.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),ft=e.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),Me=e.template("<span class=overall-costs-model-sub>in <!> · out "),_e=e.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),zo=e.template('<button type=button class="overall-costs-row overall-costs-stats"><span class=overall-costs-lbl>'),Bo=e.template("<svg><text x=1 y=8 font-size=8.5 fill=rgba(240,240,244,0.42)></svg>",!1,!0,!1),Uo=e.template('<svg><polyline fill=none stroke=rgba(240,240,244,0.5) stroke-width=1.5 stroke-dasharray="3 3"></svg>',!1,!0,!1),Vo=e.template("<svg height=110><line x1=0 y1=94.5 y2=94.5 stroke=rgba(255,255,255,0.14)>"),jo=e.template("<svg><text y=106 text-anchor=middle></svg>",!1,!0,!1),qo=e.template("<svg><rect></svg>",!1,!0,!1),Wo=e.template("<svg><circle r=1.7 fill=rgba(240,240,244,0.6)></svg>",!1,!0,!1),Go=e.template("<svg><rect y=0 height=110 fill=transparent></svg>",!1,!0,!1),Ko=e.template("<span class=overall-costs-chart-more>+"),Yo=e.template("<div class=overall-costs-chart-models>"),Zo=e.template("<span class=overall-costs-chart-model><span class=overall-costs-chart-dot></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>"),Jo=e.template('<span class=overall-costs-chart-model><span class=overall-costs-chart-dot style="background:rgba(240, 240, 244, 0.28)"></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>'),Xo=e.template("<div class=overall-costs-chart-info>"),Qo=e.template("<div class=overall-costs-chart-plot>"),Ae=e.template("<button type=button class=overall-costs-chartbtn>"),ts=e.template("<div><span>"),es=e.template('<div class="overall-costs-row overall-costs-row--up"title="New release available on GitHub — click to open the releases page"><span class="overall-costs-lbl overall-costs-up-lbl">⬆ Update</span><span class=overall-costs-val>'),os=e.template("<div><span class=overall-costs-lbl></span><span class=overall-costs-val>"),ss=e.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),ns=e.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const rs=new Set(["USD","EUR","GBP","JPY","CNY"]),as=(a,u)=>a==="USD"?M=>"$"+new Intl.NumberFormat(u??"de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(M,0)):M=>new Intl.NumberFormat(u??"de-DE",{style:"currency",currency:a}).format(Math.max(M,0)),Te="1.6.0",ls="https://github.com/M-BSquared/OverAllCost/releases/latest",is="https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest",Ee="M-BSquared.overall-cost.update-check",De=z.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:Le.Schema.String}}}),Ie=z.Ipc.define({id:"M-BSquared.overall-cost.open-external",methods:{open:{input:Le.Schema.String}}});async function W(a,u,M,_){const T=a,x=T.session?.stats??T.experimental?.session?.stats;if(typeof x!="function")throw new Error("session stats API not available");const I={};return u!==void 0&&(I.from=u),M!==void 0&&(I.to=M),_!==void 0&&(I.tools=_),x.call(T,Object.keys(I).length>0?I:void 0)}const cs=`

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

`,ds=z.Plugin.define({icons:{coins:Lo,calendar:Oo,session:Po,bot:Ro,chart:Fo},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.sessions.more":"more sessions","costs.sessions.unnamed":"(untitled)","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…","costs.chart.open":"Show history","costs.chart.toggle":"Stats","costs.chart.sum":"Sum","costs.chart.steps":"Steps","costs.chart.unavailable":"History not available"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.sessions.more":"weitere Sessions","costs.sessions.unnamed":"(unbenannt)","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…","costs.chart.open":"Verlauf anzeigen","costs.chart.toggle":"Statistik","costs.chart.sum":"Summe","costs.chart.steps":"Schritte","costs.chart.unavailable":"Verlauf nicht verfügbar"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.agents":"Agents","costs.sessions.more":"plus de sessions","costs.sessions.unnamed":"(sans titre)","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…","costs.chart.open":"Voir l'historique","costs.chart.toggle":"Stats","costs.chart.sum":"Somme","costs.chart.steps":"Étapes","costs.chart.unavailable":"Historique indisponible"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.sessions.more":"más sesiones","costs.sessions.unnamed":"(sin título)","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…","costs.chart.open":"Ver historial","costs.chart.toggle":"Estadísticas","costs.chart.sum":"Suma","costs.chart.steps":"Pasos","costs.chart.unavailable":"Historial no disponible"}},setup(a){const u=a.options??{},M=u.debug===!0,_=u.debugShot==="total"||u.debugShot==="today"||u.debugShot==="week"||u.debugShot==="month"?u.debugShot:void 0,T=u.hideZero!==!1,x=t=>{if(M)try{const o=a.main(De).log(`${new Date().toISOString()} ${t}`);o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}},I=u.display==="card"?"card":u.display==="pill"?"pill":"auto",Ot=u.cardStyle==="table"?"table":"bar",Oe=u.align==="left"?"left":"right",G=typeof u.models=="number"&&u.models>=1?Math.floor(u.models):6,Pt=u.tokens!==!1,Rt=typeof u.narrowWidth=="number"&&u.narrowWidth>=320?Math.floor(u.narrowWidth):1e3,bt=u.chart===!1?"off":u.chart==="buttons"?"buttons":u.chart==="header"?"header":"panel",Pe=bt==="buttons",Re=u.sessionPanel===!0,et=t=>t>=1e9?(t/1e9).toFixed(2).replace(".",",")+"Mrd.":t>=1e6?(t/1e6).toFixed(1).replace(".",",")+"M":t>=1e3?(t/1e3).toFixed(t<1e4?1:0).replace(".",",")+"k":String(Math.round(t)),Ft=`overall-costs-card${Ot==="bar"?` overall-costs-card--bar${Oe==="right"?" overall-costs-align-right":""}`:""}`,Nt=typeof u.currency=="string"&&rs.has(u.currency.toUpperCase())?u.currency.toUpperCase():"USD",Ht=typeof u.numberLocale=="string"&&u.numberLocale.trim()?u.numberLocale.trim():void 0,P=as(Nt,Ht),zt=t=>{const o=/^v?(\d+)\.(\d+)\.(\d+)/.exec(String(t??"").trim());return o?[Number(o[1]),Number(o[2]),Number(o[3])]:void 0},Fe=(t,o)=>{const n=zt(t),s=zt(o);return!n||!s?!1:n[0]!==s[0]?n[0]>s[0]:n[1]!==s[1]?n[1]>s[1]:n[2]>s[2]},[ot,Ne]=d.createSignal(void 0);u.updateCheck!==!1&&(async()=>{try{let t,o=0;try{const n=JSON.parse(window.localStorage.getItem(Ee)??"null");typeof n?.ts=="number"&&typeof n.tag=="string"&&Date.now()-n.ts<6*36e5&&(o=n.ts,t=n.tag)}catch{}if(!t||!o){const n=await fetch(is,{headers:{Accept:"application/vnd.github+json"}});if(!n.ok)return;const s=await n.json();t=typeof s?.tag_name=="string"?s.tag_name:void 0,o=Date.now();try{window.localStorage.setItem(Ee,JSON.stringify({ts:o,tag:t??""}))}catch{}}t&&Fe(t,Te)&&Ne(t),x(`update-check: lokal=${Te} remote=${t??"?"} → ${ot()??"aktuell"}`)}catch{}})();const He=()=>{try{a.main(Ie).open(ls)}catch{}};x(`setup startet (id=${a.id}, display=${I}, cardStyle=${Ot}, currency=${Nt})`);const ze=new Set(["total","today","week","month","session","agents"]),st=["total","week","today","session","agents"],Bt=t=>{const o=[];for(const n of t){if(typeof n!="string")continue;const s=n.trim().toLowerCase();ze.has(s)&&!o.includes(s)&&o.push(s)}return o.length>0?o:st};let H;Array.isArray(u.barStats)?H=Bt(u.barStats):typeof u.barStats=="string"&&u.barStats.length>0?H=Bt(u.barStats.split(/[,\s]+/)):u.barStat==="weekly"?H=["week",...st.slice(2)]:u.barStat==="monthly"?H=["month",...st.slice(2)]:H=st;const[O,Be]=d.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let Ut=!1;const[wt,Ue]=d.createSignal(window.innerWidth<Rt),Vt=()=>{Ue(window.innerWidth<Rt),Y(void 0),N()};window.addEventListener("resize",Vt);const Ve=()=>I==="card"||I==="auto"&&!wt(),jt=()=>I==="pill"||I==="auto"&&wt(),nt=()=>{const t=a.sessions.current?.();if(!t?.id)return;const n=t.server?.data?.session?.cost?.(t.id);return typeof n=="number"?n:void 0},xt=()=>{const t=a.sessions.current?.();if(!t?.id)return;const o=t.server?.data;if(typeof o?.session?.list!="function")return;const n=o.session.list()??[];let s=0,r=0;const l=[];for(const i of n)!i||i.parentID!==t.id||t.projectID&&i.projectID&&i.projectID!==t.projectID||(s+=1,typeof i.cost=="number"&&(r+=i.cost),i.agent&&s<=3&&l.push(i.agent));return{count:s,cost:r,agents:l}},je=500,rt=()=>{const t=a.sessions.current?.();if(!t?.id)return[];const o=t.server?.data;if(typeof o?.session?.list!="function")return[];let n;try{n=o.session.list({limit:je,order:"desc"})}catch{n=void 0}n==null&&(n=o.session.list());const s=[];for(const r of n??[]){if(!r||r.parentID!==null)continue;const l=typeof r.cost=="number"?r.cost:0;if(l<=0)continue;const i=typeof r.title=="string"&&r.title.trim()?r.title:a.t("costs.sessions.unnamed"),m=typeof r.tokens?.input=="number"?r.tokens.input:0,h=typeof r.tokens?.output=="number"?r.tokens.output:0;s.push({id:r.id,title:i,cost:l,tokens:m+h>0?{input:m,output:h}:void 0})}return s.sort((r,l)=>l.cost-r.cost)},yt=async()=>{try{const t=new Date;t.setHours(0,0,0,0);const o=new Date(t);o.setDate(t.getDate()-(t.getDay()+6)%7);const n=new Date(t.getFullYear(),t.getMonth(),1),[s,r,l,i]=await Promise.all([W(a.client),W(a.client,t.getTime()),W(a.client,o.getTime()),W(a.client,n.getTime())]),m=h=>h?.models??[];if(Be({total:Number(s?.cost??0),today:Number(r?.cost??0),week:Number(l?.cost??0),month:Number(i?.cost??0),models:m(s),todayModels:m(r),weekModels:m(l),monthModels:m(i)}),!Ut){Ut=!0;const h=O(),f=nt();x(`stats ok: gesamt=${h.total.toFixed(2)} heute=${h.today.toFixed(2)} session=${f?.toFixed(2)??"?"} modelle=${(h.models??[]).length}`)}return!0}catch(t){return x(`stats FEHLER: ${t instanceof Error?t.message:String(t)}`),!1}};(async()=>{for(let t=0;t<12;t+=1){if(await yt())return;await new Promise(o=>setTimeout(o,5e3))}})();const qe=setInterval(()=>{yt(),ne()},6e4);z.createKeyed(()=>a.servers.get("sidecar")?.data,t=>t?d.onCleanup(t.on("session.execution.succeeded",()=>{yt(),ne()})):void 0),a.add(z.Style,cs);const We=450,[K,at]=d.createSignal(!1),[lt,Y]=d.createSignal(void 0),[B,qt]=d.createSignal("total");let Ct;const[St,Wt]=d.createSignal(!1),R=()=>{window.clearTimeout(Ct),St()&&Wt(!1)},Gt=()=>{R(),at(!0)},Z=(t,o,n)=>{if(R(),qt(t),n){K()||x(`panel: öffnen (inline, tab=${t})`),Y(void 0),at(!0);return}const s=(o??void 0)?.getBoundingClientRect();if(!s){x("panel: öffnen ohne Anker — verweigert");return}const r=Math.max(8,Math.min(s.left,window.innerWidth-8-420));Y({left:r,bottom:Math.max(8,window.innerHeight-s.top+12)}),K()||x(`panel: öffnen (portal @r.top=${Math.round(s.top)}, left=${Math.round(s.left)}, tab=${t})`),window.setTimeout(()=>Lt("open"),250),at(!0)},Ge=()=>{_||(R(),Wt(!0),Ct=window.setTimeout(()=>{x("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),R(),at(!1),Y(void 0),L()&&N()},We))};d.onCleanup(()=>{R(),window.clearTimeout(Ct),Y(void 0)});const[L,Kt]=d.createSignal(!1),[F,Yt]=d.createSignal("today"),[J,U]=d.createSignal(void 0),[Ke,Zt]=d.createSignal(!1),[Ye,$t]=d.createSignal(!1),[V,Jt]=d.createSignal([]),[kt,it]=d.createSignal(-1),Mt=["var(--oc-accent)","rgb(130, 170, 255)","rgb(183, 148, 244)","rgb(110, 197, 141)","rgb(240, 133, 120)","rgb(96, 200, 220)"],Xt="rgba(240, 240, 244, 0.28)",ct="__other__",[dt,ut]=d.createSignal({items:[]}),Qt=()=>V().reduce((t,o)=>t+o.cost,0),_t=()=>V().reduce((t,o)=>t+o.steps,0),Ze=new Intl.NumberFormat(Ht??"de-DE",{maximumFractionDigits:1}),At=(t,o)=>o<=0?"0 %":`${Ze.format(t/o*100)} %`,Je=(t,o)=>t.length>o?`${t.slice(0,o-1)}…`:t,Xe=t=>t===ct?Xt:dt().items.find(n=>n.name===t)?.color??Xt,Qe=t=>{const o=Date.now(),n=new Date;n.setHours(0,0,0,0);const s=n.getFullYear(),r=n.getMonth(),l=n.getDate();if(t==="today"){const h=new Date,f=new Intl.DateTimeFormat(void 0,{hour:"2-digit",minute:"2-digit"}),g=new Intl.DateTimeFormat(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});return Array.from({length:12},(S,y)=>{const D=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+y),v=D.getTime(),k=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+y+1).getTime(),C=D.toDateString()===h.toDateString()?`${f.format(v)}–${f.format(k)}`:`${g.format(v)}–${f.format(k)}`;return{from:v,to:k,label:String(D.getHours()),info:C,future:v>=o}})}if(t==="week"){const h=new Date(s,r,l-(n.getDay()+6)%7),f=h.getFullYear(),g=h.getMonth(),S=h.getDate(),y=new Intl.DateTimeFormat(void 0,{weekday:"short"}),D=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:7},(v,k)=>{const C=new Date(f,g,S+k).getTime(),c=new Date(f,g,S+k+1).getTime();return{from:C,to:c,label:y.format(C),info:D.format(C),future:C>=o}})}const i=new Date(s,r+1,0).getDate(),m=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:i},(h,f)=>{const g=new Date(s,r,1+f).getTime(),S=new Date(s,r,2+f).getTime();return{from:g,to:S,label:String(1+f),info:m.format(g),future:g>=o}})},te=t=>{const o=new Map;for(const n of Array.isArray(t)?t:[]){const s=n?.model?.id;!s||typeof n?.cost!="number"||o.set(s,(o.get(s)??0)+Math.max(n.cost,0))}return[...o].map(([n,s])=>({name:n,cost:s})).sort((n,s)=>s.cost-n.cost)},ee=new Map,to=async(t,o,n,s=!1)=>{const r=ee.get(t);if(r&&r.expires>Date.now()&&!(s&&r.expires!==Number.POSITIVE_INFINITY))return r;try{const l=await W(a.client,t,o,n?"none":void 0),i={cost:Number(l?.cost??0),steps:Number(l?.steps??0),models:te(l?.models),expires:o<=Date.now()?Number.POSITIVE_INFINITY:Date.now()+6e4};return ee.set(t,i),i}catch{return}},oe=new Map,eo=async(t,o=!1)=>{const n=oe.get(t);if(n&&n.expires>Date.now()&&!o)return n;try{const s=await W(a.client,t),r={cost:Number(s?.cost??0),steps:Number(s?.steps??0),models:te(s?.models),expires:Date.now()+6e4};return oe.set(t,r),r}catch{return}};let j;const oo=async()=>{if(j)return j;const t=Date.now()-1,o=t-1;for(const n of[!0,!1])try{const s=await W(a.client,o,t,n?"none":void 0);if(Number(s?.range?.from)===o&&Number(s?.range?.to)===t)return j=n?"window":"window-notools",x(`chart: Fenster-Modus aktiv (${j})`),j}catch{}return j="cum",x("chart: to-Fenster nicht unterstützt — kumulativer Fallback"),j},so=async(t,o,n)=>{const s=new Array(t.length);let r=0;const l=async()=>{for(;;){const i=r;if(i>=t.length)return;r+=1,s[i]=await n(t[i])}};return await Promise.all(Array.from({length:Math.min(Math.max(o,1),t.length)},l)),s};let q=0,se=0;const Tt=async(t,o=!1)=>{const n=++q;se=Date.now(),Zt(!0),$t(!1);try{const s=Qe(t),r=s.filter(c=>!c.future);if(r.length===0){n===q&&(Jt(s.map(c=>({label:c.label,info:c.info,cost:0,steps:0,parts:[]}))),ut({items:[]}));return}const l=await oo(),i=await so(r,6,c=>l==="cum"?eo(c.from,o):to(c.from,c.to,l==="window",o));if(n!==q)return;if(i.every(c=>c===void 0)){$t(!0),ut({items:[]}),x(`chart(${t}): stats nicht abrufbar`);return}const m=(c,w)=>{const $=new Map;for(const p of c??[])$.set(p.name,p.cost);for(const p of w??[])$.set(p.name,($.get(p.name)??0)-p.cost);return[...$].map(([p,b])=>({name:p,cost:Math.max(b,0)})).sort((p,b)=>b.cost-p.cost)},h=s.map((c,w)=>{if(w>=r.length)return{label:c.label,info:c.info,cost:0,steps:0,models:[]};const $=i[w];if(l==="cum"){const p=w+1<r.length?i[w+1]:void 0;return{label:c.label,info:c.info,cost:Math.max(($?.cost??0)-(p?.cost??0),0),steps:Math.max(($?.steps??0)-(p?.steps??0),0),models:m($?.models,p?.models)}}return{label:c.label,info:c.info,cost:$?.cost??0,steps:$?.steps??0,models:$?.models??[]}});if(n!==q)return;const f=new Map;let g=0;for(const c of h){for(const w of c.models)f.set(w.name,(f.get(w.name)??0)+w.cost);g+=c.cost}const S=[...f].filter(([,c])=>c>0).sort((c,w)=>w[1]-c[1]),y=S.slice(0,Mt.length).map(([c,w],$)=>({name:c,color:Mt[$],cost:w,share:At(w,g)})),D=S.slice(Mt.length).reduce((c,[,w])=>c+w,0),v={items:y,other:D>0?{cost:D,share:At(D,g)}:void 0},k=new Set(y.map(c=>c.name)),C=h.map(c=>{const w=new Map(c.models.map(b=>[b.name,b.cost])),$=y.map(b=>({name:b.name,cost:Math.max(w.get(b.name)??0,0)})).filter(b=>b.cost>1e-9),p=c.models.reduce((b,A)=>b+(k.has(A.name)?0:A.cost),0);return p>1e-9&&$.push({name:ct,cost:p}),{label:c.label,info:c.info,cost:c.cost,steps:c.steps,parts:$}});if(n!==q)return;ut(v),Jt(C),x(`chart(${t}): ${r.length}/${s.length} Buckets (${l}), Summe=${C.reduce((c,w)=>c+w.cost,0).toFixed(2)}, Modelle=${y.length}${v.other?"+weitere":""}`)}catch(s){n===q&&($t(!0),ut({items:[]})),x(`chart(${t}) FEHLER: ${s instanceof Error?s.message:String(s)}`)}finally{n===q&&Zt(!1)}},ne=()=>{L()&&(Date.now()-se<3e3||Tt(F(),!0))},X=t=>{if(t==="week")return 7;if(t==="today")return 12;const o=new Date;return o.setHours(0,0,0,0),new Date(o.getFullYear(),o.getMonth()+1,0).getDate()},re=t=>t<=7?44:t<=12?28:12,Q=t=>re(t)*t+26,ht=4,ae=208,no=()=>document.querySelector(".overall-costs-models:not(.overall-costs-chart)"),ro=(t,o)=>{const n=no()?.getBoundingClientRect();if(n){const l=Math.max(8,n.left-Q(X(t))-ht);return n.bottom-n.top>=ae?U({left:l,top:n.top,bottom:null,flushBottom:n.bottom,anchorLeft:n.left}):U({left:l,top:null,bottom:window.innerHeight-n.bottom,flushBottom:n.bottom,anchorLeft:n.left}),!0}const s=o?.closest?.(".overall-costs-card"),r=(s??o)?.getBoundingClientRect();return r?(s?.classList.contains("overall-costs-card--bar")?U({left:10,top:null,bottom:Math.max(8,window.innerHeight-r.top+8)}):r.bottom-r.top>=ae?U({left:Math.max(8,r.left-Q(X(t))-ht),top:r.top,bottom:null,flushBottom:r.bottom,anchorLeft:r.left}):U({left:Math.max(8,r.left-Q(X(t))-ht),top:null,bottom:window.innerHeight-r.bottom,flushBottom:r.bottom,anchorLeft:r.left}),!0):!1};let tt;const Et=()=>{const t=J();if(!t)return;let{left:o,top:n,bottom:s}=t;if(t.anchorLeft!==void 0&&(o=Math.max(8,t.anchorLeft-Q(X(F()))-ht)),n!==null&&t.flushBottom!==void 0){const r=document.querySelector(".overall-costs-chart");if(r){const l=r.getBoundingClientRect().height;n+l>t.flushBottom+1&&(n=null,s=window.innerHeight-t.flushBottom)}}(o!==t.left||n!==t.top||s!==t.bottom)&&U({...t,left:o,top:n,bottom:s})},mt=(t,o)=>{if(Yt(t),!ro(t,o)){x("chart: öffnen ohne Anker — verweigert");return}R(),it(-1),Kt(!0),x(`chart: öffnen (${t})`),Tt(t,!0),queueMicrotask(Et)},N=()=>{Kt(!1),U(void 0),it(-1),tt?.disconnect()},le=()=>{const t=B();return t==="week"||t==="month"||t==="today"?t:F()},ao=()=>{L()||mt(le())},lo=()=>{L()?N():mt(le())},io=(t,o)=>{L()&&F()===t?N():mt(t,o)},co=t=>{L()?N():mt(F(),t)},uo=t=>{t!==F()&&(Yt(t),Tt(t,!0))},pt=t=>{const o=t==="today"?O().todayModels:t==="week"?O().weekModels:t==="month"?O().monthModels:O().models,n=new Map;for(const s of o??[]){const r=String(s?.model?.id??"?"),l=n.get(r)??{id:r,cost:0,input:0,output:0};typeof s?.cost=="number"&&(l.cost+=s.cost);const i=s?.tokens;typeof i?.input=="number"&&(l.input+=i.input),typeof i?.output=="number"&&(l.output+=i.output),n.set(r,l)}return[...n.values()].sort((s,r)=>r.cost-s.cost)},Dt=t=>{const o=()=>t.pos?.()??{},n=()=>t.width?t.width():void 0,s=o().left!==void 0||o().right!==void 0||o().top!==void 0||o().bottom!==void 0,r=l=>l==null?"auto":`${l}px`;return(()=>{var l=$e();return e.use(i=>t.onElement?.(i),l),l.addEventListener("mouseenter",i=>t.onMouseEnter?.(i)),e.insert(l,()=>t.children),e.effect(i=>{var m=t.extra?`overall-costs-models ${t.extra}`:"overall-costs-models",h=St()?"true":void 0,f=s?{position:"fixed",left:r(o().left),right:r(o().right),top:r(o().top),bottom:r(o().bottom),width:n()===void 0?void 0:`${n()}px`}:{};return m!==i.e&&e.className(l,i.e=m),h!==i.t&&e.setAttribute(l,"data-fading",i.t=h),i.a=e.style(l,f,i.a),i},{e:void 0,t:void 0,a:void 0}),l})()},ie=t=>(()=>{var o=No();return e.insert(o,e.createComponent(d.For,{get each(){return t.tabs},children:n=>(()=>{var s=Ho();return s.$$click=()=>t.onSelect?.(n.id),e.insert(s,()=>n.label),e.effect(()=>e.setAttribute(s,"data-active",t.active()===n.id)),s})()})),o})(),ho=()=>e.createComponent(ie,{get tabs(){return[{id:"total",label:a.t("costs.total")},{id:"month",label:a.t("costs.month")},{id:"week",label:a.t("costs.week")},{id:"today",label:a.t("costs.today")}]},active:()=>B(),onSelect:t=>qt(t)}),mo=()=>e.createComponent(d.Show,{get when(){return pt(B()).length>0},get fallback(){return(()=>{var t=ft(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(d.For,{get each(){return pt(B()).slice(0,G)},children:t=>(()=>{var o=_e(),n=o.firstChild,s=n.firstChild,r=n.nextSibling;return e.insert(s,()=>t.id),e.insert(n,e.createComponent(d.Show,{get when(){return Pt&&t.input+t.output>0},get children(){var l=Me(),i=l.firstChild,m=i.nextSibling;return m.nextSibling,e.insert(l,()=>et(t.input),m),e.insert(l,()=>et(t.output),null),l}}),null),e.insert(r,()=>P(t.cost)),o})()}),e.createComponent(d.Show,{get when(){return pt(B()).length>G},get children(){var t=ke(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>pt(B()).length-G,s),e.insert(o,()=>a.t("costs.models.more"),null),t}})]}}),po=()=>e.createComponent(d.Show,{get when(){return rt().length>0},get fallback(){return(()=>{var t=ft(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(d.For,{get each(){return rt().slice(0,G)},children:t=>{const o=t.tokens?.input??0,n=t.tokens?.output??0;return(()=>{var s=_e(),r=s.firstChild,l=r.firstChild,i=r.nextSibling;return e.insert(l,()=>t.title),e.insert(r,e.createComponent(d.Show,{when:Pt&&o+n>0,get children(){var m=Me(),h=m.firstChild,f=h.nextSibling;return f.nextSibling,e.insert(m,()=>et(o),f),e.insert(m,()=>et(n),null),m}}),null),e.insert(i,()=>P(t.cost)),s})()}}),e.createComponent(d.Show,{get when(){return rt().length>G},get children(){var t=ke(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>rt().length-G,s),e.insert(o,()=>a.t("costs.sessions.more"),null),t}})]}}),ce=()=>[e.createComponent(ho,{}),e.createComponent(d.Show,{get when(){return B()!=="sessions"},get fallback(){return e.createComponent(po,{})},get children(){return e.createComponent(mo,{})}}),e.createComponent(d.Show,{when:bt==="panel",get children(){var t=zo(),o=t.firstChild;return t.$$click=()=>lo(),t.addEventListener("mouseenter",()=>ao()),e.insert(t,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"}),o),e.insert(o,()=>a.t("costs.chart.toggle")),e.effect(n=>{var s=a.t("costs.chart.open"),r=a.t("costs.chart.open"),l=L();return s!==n.e&&e.setAttribute(t,"title",n.e=s),r!==n.t&&e.setAttribute(t,"aria-label",n.t=r),l!==n.a&&e.setAttribute(t,"data-active",n.a=l),n},{e:void 0,t:void 0,a:void 0}),t}})],go=()=>e.createComponent(ie,{get tabs(){return[{id:"today",label:a.t("costs.today")},{id:"week",label:a.t("costs.week")},{id:"month",label:a.t("costs.month")}]},active:()=>F(),onSelect:t=>uo(t)}),vo=t=>{const o=t.rows,n=o.length;if(n===0)return[];const s=re(n),r=Math.max(4,s-(n<=7?10:n<=12?6:5)),l=12,i=82,m=l+i,h=s*n,f=m+16,g=Math.max(...o.map(y=>y.cost),0),S=Math.max(...o.map(y=>y.steps),0);return(()=>{var y=Vo(),D=y.firstChild;return e.setAttribute(y,"width",h),e.setAttribute(y,"viewBox",`0 0 ${h} ${f}`),e.insert(y,e.createComponent(d.Show,{when:g>0,get children(){var v=Bo();return e.insert(v,()=>P(g)),v}}),D),e.setAttribute(D,"x2",h),e.insert(y,e.createComponent(d.For,{each:o,children:(v,k)=>{const C=g>0&&v.cost>0?Math.max(v.cost/g*i,2):0,c=v.parts.length>0?v.parts:[{name:ct,cost:v.cost}],w=v.cost>0?v.cost:1,$=[];{let p=0;for(let b=0;b<c.length;b++){const A=b===c.length-1?Math.max(C-p,0):c[b].cost/w*C;$.push({name:c[b].name,y:m-p-A,h:A}),p+=A}}return[e.createComponent(d.For,{each:$,children:(p,b)=>(()=>{var A=qo();return e.setAttribute(A,"width",r),e.effect(E=>{var fe=k()*s+(s-r)/2,be=p.y,we=Math.max(p.h,1),xe=b()===$.length-1?n<=12?2.5:1:0,ye=Xe(p.name),Ce=kt()===k()?1:.85;return fe!==E.e&&e.setAttribute(A,"x",E.e=fe),be!==E.t&&e.setAttribute(A,"y",E.t=be),we!==E.a&&e.setAttribute(A,"height",E.a=we),xe!==E.o&&e.setAttribute(A,"rx",E.o=xe),ye!==E.i&&e.setAttribute(A,"fill",E.i=ye),Ce!==E.n&&e.setAttribute(A,"opacity",E.n=Ce),E},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),A})()}),(()=>{var p=jo();return e.setAttribute(p,"font-size",n<=12?"9.5":"8.5"),e.insert(p,()=>v.label),e.effect(b=>{var A=k()*s+s/2,E=kt()===k()?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.5)";return A!==b.e&&e.setAttribute(p,"x",b.e=A),E!==b.t&&e.setAttribute(p,"fill",b.t=E),b},{e:void 0,t:void 0}),p})()]}}),null),e.insert(y,e.createComponent(d.Show,{when:S>0,get children(){return[(()=>{var v=Uo();return e.effect(()=>e.setAttribute(v,"points",o.map((k,C)=>`${C*s+s/2},${m-3-k.steps/S*(i-8)}`).join(" "))),v})(),e.createComponent(d.For,{each:o,children:(v,k)=>(()=>{var C=Wo();return e.effect(c=>{var w=k()*s+s/2,$=m-3-v.steps/S*(i-8);return w!==c.e&&e.setAttribute(C,"cx",c.e=w),$!==c.t&&e.setAttribute(C,"cy",c.t=$),c},{e:void 0,t:void 0}),C})()})]}}),null),e.insert(y,e.createComponent(d.For,{each:o,children:(v,k)=>(()=>{var C=Go();return C.addEventListener("mouseleave",()=>it(-1)),C.addEventListener("mouseenter",()=>it(k())),e.setAttribute(C,"width",s),e.effect(()=>e.setAttribute(C,"x",k()*s)),C})()}),null),y})()},de=3,fo=()=>{const t=()=>dt().items.slice(de),o=()=>t().map(n=>`${n.name} · ${P(n.cost)} · ${n.share}`).join(`
`);return(()=>{var n=Yo();return e.insert(n,e.createComponent(d.For,{get each(){return dt().items.slice(0,de)},children:s=>(()=>{var r=Zo(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return e.insert(i,()=>s.name),e.insert(m,()=>s.share),e.effect(h=>{var f=`${s.name} · ${P(s.cost)} · ${s.share}`,g=s.color;return f!==h.e&&e.setAttribute(r,"title",h.e=f),g!==h.t&&e.setStyleProperty(l,"background",h.t=g),h},{e:void 0,t:void 0}),r})()}),null),e.insert(n,e.createComponent(d.Show,{get when(){return dt().other},keyed:!0,children:s=>(()=>{var r=Jo(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return e.insert(i,()=>a.t("costs.models.more")),e.insert(m,()=>s.share),e.effect(()=>e.setAttribute(r,"title",`${a.t("costs.models.more")} · ${P(s.cost)} · ${s.share}`)),r})()}),null),e.insert(n,e.createComponent(d.Show,{get when(){return t().length>0},get children(){var s=Ko();return s.firstChild,e.insert(s,()=>t().length,null),e.effect(()=>e.setAttribute(s,"title",o())),s}}),null),n})()},bo=()=>{const t=()=>{if(Ke()&&V().length===0)return a.t("costs.loading");const o=kt(),n=o>=0?V()[o]:void 0;if(n){const r=[...n.parts].sort((m,h)=>h.cost-m.cost)[0],l=r&&r.name!==ct?`${Je(r.name,22)} ${At(r.cost,n.cost)}`:"",i=l?` · ${l}`:"";return`${n.info} · ${P(n.cost)} · ${n.steps} ${a.t("costs.chart.steps")}${i}`}const s=_t()>0?` · ${_t()} ${a.t("costs.chart.steps")}`:"";return`${a.t("costs.chart.sum")} ${P(Qt())}${s}`};return(()=>{var o=Xo();return e.insert(o,t),o})()},wo=()=>[e.createComponent(go,{}),e.createComponent(d.Show,{get when(){return!Ye()},get fallback(){return(()=>{var t=ft(),o=t.firstChild;return e.insert(o,()=>a.t("costs.chart.unavailable")),t})()},get children(){return[(()=>{var t=Qo();return e.insert(t,e.createComponent(d.Show,{get when(){return V().length===0||Qt()===0&&_t()===0},get fallback(){return e.createComponent(d.Show,{get when(){return V()},keyed:!0,children:o=>e.createComponent(vo,{rows:o})})},get children(){var o=ft(),n=o.firstChild;return e.insert(n,(()=>{var s=e.memo(()=>V().length===0);return()=>s()?a.t("costs.loading"):a.t("costs.models.none")})()),o}})),t})(),e.createComponent(fo,{}),e.createComponent(bo,{})]}})],xo=(t,o)=>{const s=[];for(const r of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])s.push(r.getBoundingClientRect());return s.some(r=>t>=r.left-12&&t<=r.right+12&&o>=r.top-12&&o<=r.bottom+12)},ue=t=>{if(!_){if(!K()&&!lt()&&!L()){R();return}if(xo(t.clientX,t.clientY)){R();return}St()||Ge()}};document.addEventListener("mousemove",ue),d.onCleanup(()=>{document.removeEventListener("mousemove",ue),R()});const he=t=>(()=>{var o=ts(),n=o.firstChild;return o.addEventListener("mouseenter",s=>{t.inline?Z("total",void 0,!0):Z("total",s.currentTarget)}),e.insert(o,e.createComponent(a.ui.Icon,{get name(){return a.icons.coins},size:"small"}),n),e.insert(n,()=>a.t("costs.title")),e.insert(o,e.createComponent(d.Show,{when:bt==="header",get children(){var s=Ae();return s.$$click=r=>{r.stopPropagation(),co(r.currentTarget)},e.insert(s,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(r=>{var l=a.t("costs.chart.open"),i=a.t("costs.chart.open"),m=L();return l!==r.e&&e.setAttribute(s,"title",r.e=l),i!==r.t&&e.setAttribute(s,"aria-label",r.t=i),m!==r.a&&e.setAttribute(s,"data-active",r.a=m),r},{e:void 0,t:void 0,a:void 0}),s}}),null),e.insert(o,e.createComponent(d.Show,{get when(){return e.memo(()=>!!t.inline)()&&K()},get children(){return e.createComponent(Dt,{onMouseEnter:()=>Gt(),get children(){return e.createComponent(ce,{})}})}}),null),e.effect(()=>e.className(o,"overall-costs-head"+(t.up?" overall-costs-head--up":"")+(t.side?" overall-costs-head--side":""))),o})(),yo={total:a.icons.coins,today:a.icons.calendar,week:a.icons.calendar,month:a.icons.calendar,session:a.icons.session,agents:a.icons.bot},Co={total:a.t("costs.total"),today:a.t("costs.today"),week:a.t("costs.week"),month:a.t("costs.month"),session:a.t("costs.session"),agents:a.t("costs.agents")},It=t=>{if(t==="total")return Math.max(O().total,0);if(t==="today")return Math.max(O().today,0);if(t==="week")return Math.max(O().week,0);if(t==="month")return Math.max(O().month,0);if(t==="session"){const n=nt();return typeof n=="number"?n:0}const o=xt();return o&&o.cost>0?o.cost:0},So=t=>{if(!T)return!0;if(t==="agents"){const o=xt();return o!==void 0&&o.count>0&&o.cost>0}return t==="session"?nt()!==void 0:It(t)>0},$o=()=>H.filter(So),me=()=>$o().length>0||ot()!==void 0,ko={total:"total",today:"today",week:"week",month:"month",...Re?{session:"sessions"}:{}};function pe(t={}){const o=()=>xt(),n=()=>{if(!T)return H;const s=o();return H.filter(r=>r==="agents"?s!==void 0&&s.count>0&&s.cost>0:r==="session"?nt()!==void 0:It(r)>0)};return[e.createComponent(d.For,{get each(){return n()},children:s=>{const r=ko[s],l=r!==void 0?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:m=>{t.inline?Z(r,void 0,!0):Z(r,m.currentTarget)}}:{class:"overall-costs-row"},i=s==="today"||s==="week"||s==="month";return(()=>{var m=os(),h=m.firstChild,f=h.nextSibling;return e.spread(m,l,!1,!0),e.insert(m,e.createComponent(a.ui.Icon,{get name(){return yo[s]},size:"small"}),h),e.insert(h,()=>Co[s],null),e.insert(h,(()=>{var g=e.memo(()=>s==="agents"&&(o()?.count??0)>1);return()=>g()?` (${o()?.count})`:""})(),null),e.insert(f,()=>P(It(s))),e.insert(m,e.createComponent(d.Show,{when:Pe&&i,get children(){var g=Ae();return g.$$click=S=>{S.stopPropagation(),io(s,S.currentTarget)},e.insert(g,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(S=>{var y=a.t("costs.chart.open"),D=a.t("costs.chart.open"),v=L()&&F()===s;return y!==S.e&&e.setAttribute(g,"title",S.e=y),D!==S.t&&e.setAttribute(g,"aria-label",S.t=D),v!==S.a&&e.setAttribute(g,"data-active",S.a=v),S},{e:void 0,t:void 0,a:void 0}),g}}),null),m})()}}),e.createComponent(d.Show,{get when(){return e.memo(()=>!!t.showUpdate)()&&ot()},get children(){var s=es(),r=s.firstChild,l=r.nextSibling;return s.$$click=He,e.insert(l,ot),s}})]}const[Mo,gt]=d.createSignal(!1),ge=t=>{if(t.key==="Escape"){if(L()){N();return}gt(!1)}};document.addEventListener("keydown",ge,!0);const ve=t=>{if(!L())return;const o=t.target;o&&typeof o.closest=="function"&&o.closest(".overall-costs-card, .overall-costs-models")||N()};document.addEventListener("mousedown",ve),d.onCleanup(()=>{document.removeEventListener("keydown",ge,!0),document.removeEventListener("mousedown",ve),N(),gt(!1)}),a.add(z.Slot,()=>Ve()?{at:"window.bottom",order:20,render:()=>[e.createComponent(d.Show,{get when(){return O().total>=0},get fallback(){return(()=>{var t=ss(),o=t.firstChild,n=o.firstChild;return e.className(t,Ft),e.insert(n,()=>a.t("costs.loading")),t})()},get children(){return e.createComponent(d.Show,{get when(){return me()},get children(){var t=$e();return e.className(t,Ft),e.insert(t,e.createComponent(he,{up:!0}),null),e.insert(t,e.createComponent(pe,{showUpdate:!0}),null),t}})}}),e.createComponent(d.Show,{get when(){return lt()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(Dt,{pos:()=>({left:lt().left,bottom:lt().bottom}),onMouseEnter:()=>{K()||x("panel: mouseenter NACH hide — Race erkannt"),Gt()},get children(){return e.createComponent(ce,{})}})}})}}),e.createComponent(d.Show,{get when(){return e.memo(()=>!!L())()&&J()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(Dt,{extra:"overall-costs-chart",width:()=>Q(X(F())),pos:()=>({left:J().left,top:J().top,bottom:J().bottom}),onElement:t=>{tt?.disconnect(),!tt&&typeof ResizeObserver<"u"&&(tt=new ResizeObserver(()=>Et())),tt?.observe(t),queueMicrotask(Et)},get children(){return e.createComponent(wo,{})}})}})}})]}:void 0),a.add(z.ComposerPill,()=>{if(jt())return{id:"overall",order:60,show:t=>{const o=O();if(!(o.total<0)&&me())return{icon:a.icons.coins,label:`${P(o.total)}`,title:a.t("costs.summary.title"),run:()=>gt(n=>!n)}}}}),a.add(z.Slot,()=>jt()?{at:"window.bottom",order:21,render:()=>e.createComponent(d.Show,{get when(){return Mo()},get children(){return e.createComponent(e.Portal,{get children(){var t=ns(),o=t.firstChild;return t.$$click=()=>{gt(!1),N()},o.$$click=n=>n.stopPropagation(),e.insert(o,e.createComponent(he,{side:!0,inline:!0}),null),e.insert(o,e.createComponent(pe,{inline:!0,showUpdate:!0}),null),t}})}})}:void 0),x("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const Lt=t=>{try{const o=[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")],n=o.map((s,r)=>{const l=s.getBoundingClientRect(),i=getComputedStyle(s),m=s.firstElementChild;return`#${r} ${Math.round(l.width)}x${Math.round(l.height)}@(${Math.round(l.x)},${Math.round(l.y)}) justify=${i.justifyContent} firstX=${m?Math.round(m.getBoundingClientRect().x):"?"} text="${(s.textContent??"").slice(0,50)}"`}).join(" ; ");x(`DOM[${t}]: ${o.length} Karte(n): ${n||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${wt()} modus=${I}`)}catch(o){x(`DOM[${t}]: Messung fehlerhaft: ${o instanceof Error?o.message:String(o)}`)}};return M&&(window.setTimeout(()=>Lt("4s"),4e3),window.setTimeout(()=>Lt("12s"),12e3),_&&window.setTimeout(()=>{const t=document.querySelector(".overall-costs-head");t?Z(_,t):x("shot: kein Kopf-Element gefunden")},4e3)),d.onCleanup(()=>window.removeEventListener("resize",Vt)),()=>clearInterval(qe)},main(a){if(a.provide(Ie,{open:_=>{try{const T=String(_??"");if(!/^https:\/\/github\.com\/M-BSquared\/OverAllCost/.test(T))return;import("node:child_process").then(x=>{const I=process.platform==="darwin"?"open":"xdg-open";x.spawn(I,[T],{detached:!0,stdio:"ignore"}).unref()})}catch{}}}),(a.options??{}).debug!==!0)return;const u="/tmp/opencode/overall-costs-eval.log",M="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then(_=>{_.appendFileSync(u,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then(_=>{_.appendFileSync(M,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}a.provide(De,{log:_=>{try{import("node:fs").then(T=>{T.appendFileSync(M,`${_}
`)})}catch{}}})}});e.delegateEvents(["click"]);exports.default=ds;
