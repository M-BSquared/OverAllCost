"use strict";var Po=Object.create;var Le=Object.defineProperty;var Oo=Object.getOwnPropertyDescriptor;var Ro=Object.getOwnPropertyNames;var Fo=Object.getPrototypeOf,No=Object.prototype.hasOwnProperty;var Ho=(a,u,T,$)=>{if(u&&typeof u=="object"||typeof u=="function")for(let A of Ro(u))!No.call(a,A)&&A!==T&&Le(a,A,{get:()=>u[A],enumerable:!($=Oo(u,A))||$.enumerable});return a};var q=(a,u,T)=>(T=a!=null?Po(Fo(a)):{},Ho(u||!a||!a.__esModule?Le(T,"default",{value:a,enumerable:!0}):T,a));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),W=require("effect"),j=require("@opencode/plugin/gui"),d=require("solid-js"),Bo=`<svg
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
`,zo=`<svg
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
`,Uo=`<svg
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
`,jo=`<svg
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
`,Vo=`<svg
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
`;var Pe=e.template("<div>"),qo=e.template("<div class=overall-costs-models-tabs>"),Wo=e.template("<button type=button>"),Oe=e.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),Et=e.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),Re=e.template("<span class=overall-costs-model-sub>in <!> · out "),Fe=e.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),Go=e.template('<button type=button class="overall-costs-row overall-costs-stats"><span class=overall-costs-lbl>'),Ko=e.template('<svg><polyline fill=none stroke=rgba(240,240,244,0.5) stroke-width=1.5 stroke-dasharray="3 3"></svg>',!1,!0,!1),Yo=e.template("<svg><line x1=0 stroke=rgba(255,255,255,0.14)>"),Zo=e.template("<svg><text text-anchor=middle></svg>",!1,!0,!1),Jo=e.template("<svg><rect></svg>",!1,!0,!1),Xo=e.template("<svg><circle r=1.7 fill=rgba(240,240,244,0.6)></svg>",!1,!0,!1),Qo=e.template("<svg><text></svg>",!1,!0,!1),ts=e.template("<svg><rect y=0 fill=transparent></svg>",!1,!0,!1),es=e.template("<span class=overall-costs-chart-more>+"),os=e.template("<div class=overall-costs-chart-models>"),ss=e.template("<span class=overall-costs-chart-model><span class=overall-costs-chart-dot></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>"),ns=e.template('<span class=overall-costs-chart-model><span class=overall-costs-chart-dot style="background:rgba(240, 240, 244, 0.28)"></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>'),rs=e.template("<div class=overall-costs-chart-info>"),as=e.template("<div class=overall-costs-chart-plot>"),Ne=e.template("<button type=button class=overall-costs-chartbtn>"),ls=e.template("<div><span>"),is=e.template('<div class="overall-costs-row overall-costs-row--up"><span class="overall-costs-lbl overall-costs-up-lbl"></span><span class=overall-costs-val>'),cs=e.template("<div><span class=overall-costs-lbl></span><span class=overall-costs-val>"),ds=e.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),us=e.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const ms=new Set(["USD","EUR","GBP","JPY","CNY"]),hs=(a,u)=>a==="USD"?T=>"$"+new Intl.NumberFormat(u??"de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(T,0)):T=>new Intl.NumberFormat(u??"de-DE",{style:"currency",currency:a}).format(Math.max(T,0)),Yt="1.6.1",ps="https://github.com/M-BSquared/OverAllCost/releases/latest",gs="https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest",He="M-BSquared.overall-cost.update-check",Be=j.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:W.Schema.String}}}),ze=j.Ipc.define({id:"M-BSquared.overall-cost.open-external",methods:{open:{input:W.Schema.String}}}),Ue=j.Ipc.define({id:"M-BSquared.overall-cost.update-self",methods:{update:{input:W.Schema.Struct({current:W.Schema.String}),output:W.Schema.Struct({ok:W.Schema.Boolean,version:W.Schema.String,message:W.Schema.String})}}});async function et(a,u,T,$){const A=a,g=A.session?.stats??A.experimental?.session?.stats;if(typeof g!="function")throw new Error("session stats API not available");const _={};return u!==void 0&&(_.from=u),T!==void 0&&(_.to=T),$!==void 0&&(_.tools=$),g.call(A,Object.keys(_).length>0?_:void 0)}const fs=`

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

`,vs=j.Plugin.define({icons:{coins:Bo,calendar:zo,session:Uo,bot:jo,chart:Vo},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.sessions.more":"more sessions","costs.sessions.unnamed":"(untitled)","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…","costs.chart.open":"Show history","costs.chart.toggle":"Stats","costs.chart.sum":"Sum","costs.chart.steps":"Steps","costs.chart.unavailable":"History not available"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.sessions.more":"weitere Sessions","costs.sessions.unnamed":"(unbenannt)","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…","costs.chart.open":"Verlauf anzeigen","costs.chart.toggle":"Statistik","costs.chart.sum":"Summe","costs.chart.steps":"Schritte","costs.chart.unavailable":"Verlauf nicht verfügbar"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.agents":"Agents","costs.sessions.more":"plus de sessions","costs.sessions.unnamed":"(sans titre)","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…","costs.chart.open":"Voir l'historique","costs.chart.toggle":"Stats","costs.chart.sum":"Somme","costs.chart.steps":"Étapes","costs.chart.unavailable":"Historique indisponible"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.sessions.more":"más sesiones","costs.sessions.unnamed":"(sin título)","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…","costs.chart.open":"Ver historial","costs.chart.toggle":"Estadísticas","costs.chart.sum":"Suma","costs.chart.steps":"Pasos","costs.chart.unavailable":"Historial no disponible"}},setup(a){const u=a.options??{},T=u.debug===!0,$=u.debugShot==="total"||u.debugShot==="today"||u.debugShot==="week"||u.debugShot==="month"?u.debugShot:void 0,A=u.hideZero!==!1,g=t=>{if(T)try{const o=a.main(Be).log(`${new Date().toISOString()} ${t}`);o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}},_=u.display==="card"?"card":u.display==="pill"?"pill":"auto",nt=u.cardStyle==="table"?"table":"bar",Dt=u.align==="left"?"left":"right",N=typeof u.models=="number"&&u.models>=1?Math.floor(u.models):6,H=u.tokens!==!1,G=typeof u.narrowWidth=="number"&&u.narrowWidth>=320?Math.floor(u.narrowWidth):1e3,rt=u.chart===!1?"off":u.chart==="buttons"?"buttons":u.chart==="header"?"header":"panel",K=rt==="buttons",It=u.sessionPanel===!0,Y=t=>t>=1e9?(t/1e9).toFixed(2).replace(".",",")+"Mrd.":t>=1e6?(t/1e6).toFixed(1).replace(".",",")+"M":t>=1e3?(t/1e3).toFixed(t<1e4?1:0).replace(".",",")+"k":String(Math.round(t)),E=`overall-costs-card${nt==="bar"?` overall-costs-card--bar${Dt==="right"?" overall-costs-align-right":""}`:""}`,ot=typeof u.currency=="string"&&ms.has(u.currency.toUpperCase())?u.currency.toUpperCase():"USD",st=typeof u.numberLocale=="string"&&u.numberLocale.trim()?u.numberLocale.trim():void 0,R=hs(ot,st),pt=t=>{const o=/^v?(\d+)\.(\d+)\.(\d+)/.exec(String(t??"").trim());return o?[Number(o[1]),Number(o[2]),Number(o[3])]:void 0},Lt=(t,o)=>{const n=pt(t),s=pt(o);return!n||!s?!1:n[0]!==s[0]?n[0]>s[0]:n[1]!==s[1]?n[1]>s[1]:n[2]>s[2]},[at,je]=d.createSignal(void 0);u.updateCheck!==!1&&(async()=>{try{let t,o=0;try{const n=JSON.parse(window.localStorage.getItem(He)??"null");typeof n?.ts=="number"&&typeof n.tag=="string"&&Date.now()-n.ts<6*36e5&&(o=n.ts,t=n.tag)}catch{}if(!t||!o){const n=await fetch(gs,{headers:{Accept:"application/vnd.github+json"}});if(!n.ok)return;const s=await n.json();t=typeof s?.tag_name=="string"?s.tag_name:void 0,o=Date.now();try{window.localStorage.setItem(He,JSON.stringify({ts:o,tag:t??""}))}catch{}}t&&Lt(t,Yt)&&je(t),g(`update-check: lokal=${Yt} remote=${t??"?"} → ${at()??"aktuell"}`)}catch{}})();const[gt,Zt]=d.createSignal("idle"),Ve=()=>{Zt(o=>o==="running"?o:"running");const t=o=>Zt(o);try{Promise.resolve(a.main(Ue).update({current:Yt})).then(o=>{o?.ok===!0?(t("done"),g(`self-update: ok ${o.version} ${o.message}`)):(t("idle"),g(`self-update: fehl — ${o?.message??"kein Ergebnis"}`),Pt())}).catch(o=>{t("idle"),g(`self-update: abgebrochen — ${o instanceof Error?o.message:String(o)}`),Pt()})}catch{t("idle"),Pt()}},Pt=()=>{try{a.main(ze).open(ps)}catch{}};g(`setup startet (id=${a.id}, display=${_}, cardStyle=${nt}, currency=${ot})`);const qe=new Set(["total","today","week","month","session","agents"]),ft=["total","week","today","session","agents"],Jt=t=>{const o=[];for(const n of t){if(typeof n!="string")continue;const s=n.trim().toLowerCase();qe.has(s)&&!o.includes(s)&&o.push(s)}return o.length>0?o:ft};let V;Array.isArray(u.barStats)?V=Jt(u.barStats):typeof u.barStats=="string"&&u.barStats.length>0?V=Jt(u.barStats.split(/[,\s]+/)):u.barStat==="weekly"?V=["week",...ft.slice(2)]:u.barStat==="monthly"?V=["month",...ft.slice(2)]:V=ft;const[F,We]=d.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let Xt=!1;const[Ot,Ge]=d.createSignal(window.innerWidth<G),Qt=()=>{Ge(window.innerWidth<G),it(void 0),U()};window.addEventListener("resize",Qt);const Ke=()=>_==="card"||_==="auto"&&!Ot(),te=()=>_==="pill"||_==="auto"&&Ot(),vt=()=>{const t=a.sessions.current?.();if(!t?.id)return;const n=t.server?.data?.session?.cost?.(t.id);return typeof n=="number"?n:void 0},Rt=()=>{const t=a.sessions.current?.();if(!t?.id)return;const o=t.server?.data;if(typeof o?.session?.list!="function")return;const n=o.session.list()??[];let s=0,r=0;const l=[];for(const i of n)!i||i.parentID!==t.id||t.projectID&&i.projectID&&i.projectID!==t.projectID||(s+=1,typeof i.cost=="number"&&(r+=i.cost),i.agent&&s<=3&&l.push(i.agent));return{count:s,cost:r,agents:l}},Ye=500,bt=()=>{const t=a.sessions.current?.();if(!t?.id)return[];const o=t.server?.data;if(typeof o?.session?.list!="function")return[];let n;try{n=o.session.list({limit:Ye,order:"desc"})}catch{n=void 0}n==null&&(n=o.session.list());const s=[];for(const r of n??[]){if(!r||r.parentID!==null)continue;const l=typeof r.cost=="number"?r.cost:0;if(l<=0)continue;const i=typeof r.title=="string"&&r.title.trim()?r.title:a.t("costs.sessions.unnamed"),m=typeof r.tokens?.input=="number"?r.tokens.input:0,h=typeof r.tokens?.output=="number"?r.tokens.output:0;s.push({id:r.id,title:i,cost:l,tokens:m+h>0?{input:m,output:h}:void 0})}return s.sort((r,l)=>l.cost-r.cost)},Ft=async()=>{try{const t=new Date;t.setHours(0,0,0,0);const o=new Date(t);o.setDate(t.getDate()-(t.getDay()+6)%7);const n=new Date(t.getFullYear(),t.getMonth(),1),[s,r,l,i]=await Promise.all([et(a.client),et(a.client,t.getTime()),et(a.client,o.getTime()),et(a.client,n.getTime())]),m=h=>h?.models??[];if(We({total:Number(s?.cost??0),today:Number(r?.cost??0),week:Number(l?.cost??0),month:Number(i?.cost??0),models:m(s),todayModels:m(r),weekModels:m(l),monthModels:m(i)}),!Xt){Xt=!0;const h=F(),w=vt();g(`stats ok: gesamt=${h.total.toFixed(2)} heute=${h.today.toFixed(2)} session=${w?.toFixed(2)??"?"} modelle=${(h.models??[]).length}`)}return!0}catch(t){return g(`stats FEHLER: ${t instanceof Error?t.message:String(t)}`),!1}};(async()=>{for(let t=0;t<12;t+=1){if(await Ft())return;await new Promise(o=>setTimeout(o,5e3))}})();const Ze=setInterval(()=>{Ft(),pe()},6e4);j.createKeyed(()=>a.servers.get("sidecar")?.data,t=>t?d.onCleanup(t.on("session.execution.succeeded",()=>{Ft(),pe()})):void 0),a.add(j.Style,fs);const Je=450,[lt,wt]=d.createSignal(!1),[yt,it]=d.createSignal(void 0),[Z,ee]=d.createSignal("total");let Nt;const[Ht,oe]=d.createSignal(!1),B=()=>{window.clearTimeout(Nt),Ht()&&oe(!1)},se=()=>{B(),wt(!0)},ct=(t,o,n)=>{if(B(),ee(t),n){lt()||g(`panel: öffnen (inline, tab=${t})`),it(void 0),wt(!0);return}const s=(o??void 0)?.getBoundingClientRect();if(!s){g("panel: öffnen ohne Anker — verweigert");return}const r=Math.max(8,Math.min(s.left,window.innerWidth-8-420));it({left:r,bottom:Math.max(8,window.innerHeight-s.top+12)}),lt()||g(`panel: öffnen (portal @r.top=${Math.round(s.top)}, left=${Math.round(s.left)}, tab=${t})`),window.setTimeout(()=>Kt("open"),250),wt(!0)},Xe=()=>{$||(B(),oe(!0),Nt=window.setTimeout(()=>{g("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),B(),wt(!1),it(void 0),O()&&U()},Je))};d.onCleanup(()=>{B(),window.clearTimeout(Nt),it(void 0)});const[O,ne]=d.createSignal(!1),[z,re]=d.createSignal("today"),[dt,J]=d.createSignal(void 0),[Qe,ae]=d.createSignal(!1),[to,Bt]=d.createSignal(!1),[X,le]=d.createSignal([]),[St,xt]=d.createSignal(-1),zt=["var(--oc-accent)","rgb(130, 170, 255)","rgb(183, 148, 244)","rgb(110, 197, 141)","rgb(240, 133, 120)","rgb(96, 200, 220)"],ie="rgba(240, 240, 244, 0.28)",Ct="__other__",[kt,$t]=d.createSignal({items:[]}),ce=()=>X().reduce((t,o)=>t+o.cost,0),Ut=()=>X().reduce((t,o)=>t+o.steps,0),eo=new Intl.NumberFormat(st??"de-DE",{maximumFractionDigits:0}),oo=t=>ot==="USD"?"$"+eo.format(Math.max(Math.round(t),0)):new Intl.NumberFormat(st??"de-DE",{style:"currency",currency:ot,maximumFractionDigits:0}).format(Math.max(Math.round(t),0)),so=new Intl.NumberFormat(st??"de-DE",{maximumFractionDigits:1}),jt=(t,o)=>o<=0?"0 %":`${so.format(t/o*100)} %`,no=(t,o)=>t.length>o?`${t.slice(0,o-1)}…`:t,ro=t=>t===Ct?ie:kt().items.find(n=>n.name===t)?.color??ie,ao=t=>{const o=Date.now(),n=new Date;n.setHours(0,0,0,0);const s=n.getFullYear(),r=n.getMonth(),l=n.getDate();if(t==="today"){const h=new Date,w=new Intl.DateTimeFormat(void 0,{hour:"2-digit",minute:"2-digit"}),S=new Intl.DateTimeFormat(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});return Array.from({length:12},(k,L)=>{const f=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+L),M=f.getTime(),v=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+L+1).getTime(),y=f.toDateString()===h.toDateString()?`${w.format(M)}–${w.format(v)}`:`${S.format(M)}–${w.format(v)}`;return{from:M,to:v,label:String(f.getHours()),info:y,future:M>=o}})}if(t==="week"){const h=new Date(s,r,l-(n.getDay()+6)%7),w=h.getFullYear(),S=h.getMonth(),k=h.getDate(),L=new Intl.DateTimeFormat(void 0,{weekday:"short"}),f=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:7},(M,v)=>{const y=new Date(w,S,k+v).getTime(),c=new Date(w,S,k+v+1).getTime();return{from:y,to:c,label:L.format(y),info:f.format(y),future:y>=o}})}const i=new Date(s,r+1,0).getDate(),m=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:i},(h,w)=>{const S=new Date(s,r,1+w).getTime(),k=new Date(s,r,2+w).getTime();return{from:S,to:k,label:String(1+w),info:m.format(S),future:S>=o}})},de=t=>{const o=new Map;for(const n of Array.isArray(t)?t:[]){const s=n?.model?.id;!s||typeof n?.cost!="number"||o.set(s,(o.get(s)??0)+Math.max(n.cost,0))}return[...o].map(([n,s])=>({name:n,cost:s})).sort((n,s)=>s.cost-n.cost)},ue=new Map,lo=async(t,o,n,s=!1)=>{const r=ue.get(t);if(r&&r.expires>Date.now()&&!(s&&r.expires!==Number.POSITIVE_INFINITY))return r;try{const l=await et(a.client,t,o,n?"none":void 0),i={cost:Number(l?.cost??0),steps:Number(l?.steps??0),models:de(l?.models),expires:o<=Date.now()?Number.POSITIVE_INFINITY:Date.now()+6e4};return ue.set(t,i),i}catch{return}},me=new Map,io=async(t,o=!1)=>{const n=me.get(t);if(n&&n.expires>Date.now()&&!o)return n;try{const s=await et(a.client,t),r={cost:Number(s?.cost??0),steps:Number(s?.steps??0),models:de(s?.models),expires:Date.now()+6e4};return me.set(t,r),r}catch{return}};let Q;const co=async()=>{if(Q)return Q;const t=Date.now()-1,o=t-1;for(const n of[!0,!1])try{const s=await et(a.client,o,t,n?"none":void 0);if(Number(s?.range?.from)===o&&Number(s?.range?.to)===t)return Q=n?"window":"window-notools",g(`chart: Fenster-Modus aktiv (${Q})`),Q}catch{}return Q="cum",g("chart: to-Fenster nicht unterstützt — kumulativer Fallback"),Q},uo=async(t,o,n)=>{const s=new Array(t.length);let r=0;const l=async()=>{for(;;){const i=r;if(i>=t.length)return;r+=1,s[i]=await n(t[i])}};return await Promise.all(Array.from({length:Math.min(Math.max(o,1),t.length)},l)),s};let tt=0,he=0;const Vt=async(t,o=!1)=>{const n=++tt;he=Date.now(),ae(!0),Bt(!1);try{const s=ao(t),r=s.filter(c=>!c.future);if(r.length===0){n===tt&&(le(s.map(c=>({label:c.label,info:c.info,cost:0,steps:0,parts:[]}))),$t({items:[]}));return}const l=await co(),i=await uo(r,6,c=>l==="cum"?io(c.from,o):lo(c.from,c.to,l==="window",o));if(n!==tt)return;if(i.every(c=>c===void 0)){Bt(!0),$t({items:[]}),g(`chart(${t}): stats nicht abrufbar`);return}const m=(c,p)=>{const C=new Map;for(const x of c??[])C.set(x.name,x.cost);for(const x of p??[])C.set(x.name,(C.get(x.name)??0)-x.cost);return[...C].map(([x,b])=>({name:x,cost:Math.max(b,0)})).sort((x,b)=>b.cost-x.cost)},h=s.map((c,p)=>{if(p>=r.length)return{label:c.label,info:c.info,cost:0,steps:0,models:[]};const C=i[p];if(l==="cum"){const x=p+1<r.length?i[p+1]:void 0;return{label:c.label,info:c.info,cost:Math.max((C?.cost??0)-(x?.cost??0),0),steps:Math.max((C?.steps??0)-(x?.steps??0),0),models:m(C?.models,x?.models)}}return{label:c.label,info:c.info,cost:C?.cost??0,steps:C?.steps??0,models:C?.models??[]}});if(n!==tt)return;const w=new Map;let S=0;for(const c of h){for(const p of c.models)w.set(p.name,(w.get(p.name)??0)+p.cost);S+=c.cost}const k=[...w].filter(([,c])=>c>0).sort((c,p)=>p[1]-c[1]),L=k.slice(0,zt.length).map(([c,p],C)=>({name:c,color:zt[C],cost:p,share:jt(p,S)})),f=k.slice(zt.length).reduce((c,[,p])=>c+p,0),M={items:L,other:f>0?{cost:f,share:jt(f,S)}:void 0},v=new Set(L.map(c=>c.name)),y=h.map(c=>{const p=new Map(c.models.map(b=>[b.name,b.cost])),C=L.map(b=>({name:b.name,cost:Math.max(p.get(b.name)??0,0)})).filter(b=>b.cost>1e-9),x=c.models.reduce((b,D)=>b+(v.has(D.name)?0:D.cost),0);return x>1e-9&&C.push({name:Ct,cost:x}),{label:c.label,info:c.info,cost:c.cost,steps:c.steps,parts:C}});if(n!==tt)return;$t(M),le(y),g(`chart(${t}): ${r.length}/${s.length} Buckets (${l}), Summe=${y.reduce((c,p)=>c+p.cost,0).toFixed(2)}, Modelle=${L.length}${M.other?"+weitere":""}`)}catch(s){n===tt&&(Bt(!0),$t({items:[]})),g(`chart(${t}) FEHLER: ${s instanceof Error?s.message:String(s)}`)}finally{n===tt&&ae(!1)}},pe=()=>{O()&&(Date.now()-he<3e3||Vt(z(),!0))},ut=t=>{if(t==="week")return 7;if(t==="today")return 12;const o=new Date;return o.setHours(0,0,0,0),new Date(o.getFullYear(),o.getMonth()+1,0).getDate()},ge=t=>t<=7?44:t<=12?28:12,mt=t=>ge(t)*t+26,Mt=4,fe=214,mo=()=>document.querySelector(".overall-costs-models:not(.overall-costs-chart)"),ho=(t,o)=>{const n=mo()?.getBoundingClientRect();if(n){const l=Math.max(8,n.left-mt(ut(t))-Mt);return n.bottom-n.top>=fe?J({left:l,top:n.top,bottom:null,flushBottom:n.bottom,anchorLeft:n.left}):J({left:l,top:null,bottom:window.innerHeight-n.bottom,flushBottom:n.bottom,anchorLeft:n.left}),!0}const s=o?.closest?.(".overall-costs-card"),r=(s??o)?.getBoundingClientRect();return r?(s?.classList.contains("overall-costs-card--bar")?J({left:10,top:null,bottom:Math.max(8,window.innerHeight-r.top+8)}):r.bottom-r.top>=fe?J({left:Math.max(8,r.left-mt(ut(t))-Mt),top:r.top,bottom:null,flushBottom:r.bottom,anchorLeft:r.left}):J({left:Math.max(8,r.left-mt(ut(t))-Mt),top:null,bottom:window.innerHeight-r.bottom,flushBottom:r.bottom,anchorLeft:r.left}),!0):!1};let ht;const qt=()=>{const t=dt();if(!t)return;let{left:o,top:n,bottom:s}=t;if(t.anchorLeft!==void 0&&(o=Math.max(8,t.anchorLeft-mt(ut(z()))-Mt)),n!==null&&t.flushBottom!==void 0){const r=document.querySelector(".overall-costs-chart");if(r){const l=r.getBoundingClientRect().height;n+l>t.flushBottom+1&&(n=null,s=window.innerHeight-t.flushBottom)}}(o!==t.left||n!==t.top||s!==t.bottom)&&J({...t,left:o,top:n,bottom:s})},At=(t,o)=>{if(re(t),!ho(t,o)){g("chart: öffnen ohne Anker — verweigert");return}B(),xt(-1),ne(!0),g(`chart: öffnen (${t})`),Vt(t,!0),queueMicrotask(qt)},U=()=>{ne(!1),J(void 0),xt(-1),ht?.disconnect()},ve=()=>{const t=Z();return t==="week"||t==="month"||t==="today"?t:z()},po=()=>{O()||At(ve())},go=()=>{O()?U():At(ve())},fo=(t,o)=>{O()&&z()===t?U():At(t,o)},vo=t=>{O()?U():At(z(),t)},bo=t=>{t!==z()&&(re(t),Vt(t,!0))},_t=t=>{const o=t==="today"?F().todayModels:t==="week"?F().weekModels:t==="month"?F().monthModels:F().models,n=new Map;for(const s of o??[]){const r=String(s?.model?.id??"?"),l=n.get(r)??{id:r,cost:0,input:0,output:0};typeof s?.cost=="number"&&(l.cost+=s.cost);const i=s?.tokens;typeof i?.input=="number"&&(l.input+=i.input),typeof i?.output=="number"&&(l.output+=i.output),n.set(r,l)}return[...n.values()].sort((s,r)=>r.cost-s.cost)},Wt=t=>{const o=()=>t.pos?.()??{},n=()=>t.width?t.width():void 0,s=o().left!==void 0||o().right!==void 0||o().top!==void 0||o().bottom!==void 0,r=l=>l==null?"auto":`${l}px`;return(()=>{var l=Pe();return e.use(i=>t.onElement?.(i),l),l.addEventListener("mouseenter",i=>t.onMouseEnter?.(i)),e.insert(l,()=>t.children),e.effect(i=>{var m=t.extra?`overall-costs-models ${t.extra}`:"overall-costs-models",h=Ht()?"true":void 0,w=s?{position:"fixed",left:r(o().left),right:r(o().right),top:r(o().top),bottom:r(o().bottom),width:n()===void 0?void 0:`${n()}px`}:{};return m!==i.e&&e.className(l,i.e=m),h!==i.t&&e.setAttribute(l,"data-fading",i.t=h),i.a=e.style(l,w,i.a),i},{e:void 0,t:void 0,a:void 0}),l})()},be=t=>(()=>{var o=qo();return e.insert(o,e.createComponent(d.For,{get each(){return t.tabs},children:n=>(()=>{var s=Wo();return s.$$click=()=>t.onSelect?.(n.id),e.insert(s,()=>n.label),e.effect(()=>e.setAttribute(s,"data-active",t.active()===n.id)),s})()})),o})(),wo=()=>e.createComponent(be,{get tabs(){return[{id:"total",label:a.t("costs.total")},{id:"month",label:a.t("costs.month")},{id:"week",label:a.t("costs.week")},{id:"today",label:a.t("costs.today")}]},active:()=>Z(),onSelect:t=>ee(t)}),yo=()=>e.createComponent(d.Show,{get when(){return _t(Z()).length>0},get fallback(){return(()=>{var t=Et(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(d.For,{get each(){return _t(Z()).slice(0,N)},children:t=>(()=>{var o=Fe(),n=o.firstChild,s=n.firstChild,r=n.nextSibling;return e.insert(s,()=>t.id),e.insert(n,e.createComponent(d.Show,{get when(){return H&&t.input+t.output>0},get children(){var l=Re(),i=l.firstChild,m=i.nextSibling;return m.nextSibling,e.insert(l,()=>Y(t.input),m),e.insert(l,()=>Y(t.output),null),l}}),null),e.insert(r,()=>R(t.cost)),o})()}),e.createComponent(d.Show,{get when(){return _t(Z()).length>N},get children(){var t=Oe(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>_t(Z()).length-N,s),e.insert(o,()=>a.t("costs.models.more"),null),t}})]}}),So=()=>e.createComponent(d.Show,{get when(){return bt().length>0},get fallback(){return(()=>{var t=Et(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(d.For,{get each(){return bt().slice(0,N)},children:t=>{const o=t.tokens?.input??0,n=t.tokens?.output??0;return(()=>{var s=Fe(),r=s.firstChild,l=r.firstChild,i=r.nextSibling;return e.insert(l,()=>t.title),e.insert(r,e.createComponent(d.Show,{when:H&&o+n>0,get children(){var m=Re(),h=m.firstChild,w=h.nextSibling;return w.nextSibling,e.insert(m,()=>Y(o),w),e.insert(m,()=>Y(n),null),m}}),null),e.insert(i,()=>R(t.cost)),s})()}}),e.createComponent(d.Show,{get when(){return bt().length>N},get children(){var t=Oe(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>bt().length-N,s),e.insert(o,()=>a.t("costs.sessions.more"),null),t}})]}}),we=()=>[e.createComponent(wo,{}),e.createComponent(d.Show,{get when(){return Z()!=="sessions"},get fallback(){return e.createComponent(So,{})},get children(){return e.createComponent(yo,{})}}),e.createComponent(d.Show,{when:rt==="panel",get children(){var t=Go(),o=t.firstChild;return t.$$click=()=>go(),t.addEventListener("mouseenter",()=>po()),e.insert(t,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"}),o),e.insert(o,()=>a.t("costs.chart.toggle")),e.effect(n=>{var s=a.t("costs.chart.open"),r=a.t("costs.chart.open"),l=O();return s!==n.e&&e.setAttribute(t,"title",n.e=s),r!==n.t&&e.setAttribute(t,"aria-label",n.t=r),l!==n.a&&e.setAttribute(t,"data-active",n.a=l),n},{e:void 0,t:void 0,a:void 0}),t}})],xo=()=>e.createComponent(be,{get tabs(){return[{id:"today",label:a.t("costs.today")},{id:"week",label:a.t("costs.week")},{id:"month",label:a.t("costs.month")}]},active:()=>z(),onSelect:t=>bo(t)}),Co=t=>{const o=t.rows,n=o.length;if(n===0)return[];const s=ge(n),r=Math.max(4,s-(n<=7?10:n<=12?6:5)),l=n>12?26:12,i=82,m=l+i,h=s*n,w=m+16,S=Math.max(...o.map(f=>f.cost),0),k=Math.max(...o.map(f=>f.steps),0),L=[];for(let f=0;f<o.length;f++){const M=o[f];if(Math.round(M.cost)<=0)continue;const v=S>0&&M.cost>0?Math.max(M.cost/S*i,2):0;L.push({i:f,x:f*s+s/2,y:m-v-(n>12?2:3),text:oo(M.cost)})}return(()=>{var f=Yo(),M=f.firstChild;return e.setAttribute(f,"width",h),e.setAttribute(f,"height",w),e.setAttribute(f,"viewBox",`0 0 ${h} ${w}`),e.setAttribute(M,"x2",h),e.setAttribute(M,"y1",m+.5),e.setAttribute(M,"y2",m+.5),e.insert(f,e.createComponent(d.For,{each:o,children:(v,y)=>{const c=S>0&&v.cost>0?Math.max(v.cost/S*i,2):0,p=v.parts.length>0?v.parts:[{name:Ct,cost:v.cost}],C=v.cost>0?v.cost:1,x=[];{let b=0;for(let D=0;D<p.length;D++){const P=D===p.length-1?Math.max(c-b,0):p[D].cost/C*c;x.push({name:p[D].name,y:m-b-P,h:P}),b+=P}}return[e.createComponent(d.For,{each:x,children:(b,D)=>(()=>{var P=Jo();return e.setAttribute(P,"width",r),e.effect(I=>{var Ae=y()*s+(s-r)/2,_e=b.y,Te=Math.max(b.h,1),Ee=D()===x.length-1?n<=12?2.5:1:0,De=ro(b.name),Ie=St()===y()?1:.85;return Ae!==I.e&&e.setAttribute(P,"x",I.e=Ae),_e!==I.t&&e.setAttribute(P,"y",I.t=_e),Te!==I.a&&e.setAttribute(P,"height",I.a=Te),Ee!==I.o&&e.setAttribute(P,"rx",I.o=Ee),De!==I.i&&e.setAttribute(P,"fill",I.i=De),Ie!==I.n&&e.setAttribute(P,"opacity",I.n=Ie),I},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),P})()}),(()=>{var b=Zo();return e.setAttribute(b,"y",m+12),e.setAttribute(b,"font-size",n<=12?"9.5":"8.5"),e.insert(b,()=>v.label),e.effect(D=>{var P=y()*s+s/2,I=St()===y()?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.5)";return P!==D.e&&e.setAttribute(b,"x",D.e=P),I!==D.t&&e.setAttribute(b,"fill",D.t=I),D},{e:void 0,t:void 0}),b})()]}}),null),e.insert(f,e.createComponent(d.Show,{when:k>0,get children(){return[(()=>{var v=Ko();return e.effect(()=>e.setAttribute(v,"points",o.map((y,c)=>`${c*s+s/2},${m-3-y.steps/k*(i-8)}`).join(" "))),v})(),e.createComponent(d.For,{each:o,children:(v,y)=>(()=>{var c=Xo();return e.effect(p=>{var C=y()*s+s/2,x=m-3-v.steps/k*(i-8);return C!==p.e&&e.setAttribute(c,"cx",p.e=C),x!==p.t&&e.setAttribute(c,"cy",p.t=x),p},{e:void 0,t:void 0}),c})()})]}}),null),e.insert(f,e.createComponent(d.For,{each:L,children:v=>(()=>{var y=Qo();return e.setAttribute(y,"text-anchor",n>12?"start":"middle"),e.setAttribute(y,"font-size",n<=7?"9.5":n<=12?"9":"8.5"),e.insert(y,()=>v.text),e.effect(c=>{var p=v.x,C=v.y,x=St()===v.i?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.6)",b=n>12?`rotate(-90 ${v.x} ${v.y})`:void 0;return p!==c.e&&e.setAttribute(y,"x",c.e=p),C!==c.t&&e.setAttribute(y,"y",c.t=C),x!==c.a&&e.setAttribute(y,"fill",c.a=x),b!==c.o&&e.setAttribute(y,"transform",c.o=b),c},{e:void 0,t:void 0,a:void 0,o:void 0}),y})()}),null),e.insert(f,e.createComponent(d.For,{each:o,children:(v,y)=>(()=>{var c=ts();return c.addEventListener("mouseleave",()=>xt(-1)),c.addEventListener("mouseenter",()=>xt(y())),e.setAttribute(c,"width",s),e.setAttribute(c,"height",w),e.effect(()=>e.setAttribute(c,"x",y()*s)),c})()}),null),f})()},ye=3,ko=()=>{const t=()=>kt().items.slice(ye),o=()=>t().map(n=>`${n.name} · ${R(n.cost)} · ${n.share}`).join(`
`);return(()=>{var n=os();return e.insert(n,e.createComponent(d.For,{get each(){return kt().items.slice(0,ye)},children:s=>(()=>{var r=ss(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return e.insert(i,()=>s.name),e.insert(m,()=>s.share),e.effect(h=>{var w=`${s.name} · ${R(s.cost)} · ${s.share}`,S=s.color;return w!==h.e&&e.setAttribute(r,"title",h.e=w),S!==h.t&&e.setStyleProperty(l,"background",h.t=S),h},{e:void 0,t:void 0}),r})()}),null),e.insert(n,e.createComponent(d.Show,{get when(){return kt().other},keyed:!0,children:s=>(()=>{var r=ns(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return e.insert(i,()=>a.t("costs.models.more")),e.insert(m,()=>s.share),e.effect(()=>e.setAttribute(r,"title",`${a.t("costs.models.more")} · ${R(s.cost)} · ${s.share}`)),r})()}),null),e.insert(n,e.createComponent(d.Show,{get when(){return t().length>0},get children(){var s=es();return s.firstChild,e.insert(s,()=>t().length,null),e.effect(()=>e.setAttribute(s,"title",o())),s}}),null),n})()},$o=()=>{const t=()=>{if(Qe()&&X().length===0)return a.t("costs.loading");const o=St(),n=o>=0?X()[o]:void 0;if(n){const r=[...n.parts].sort((m,h)=>h.cost-m.cost)[0],l=r&&r.name!==Ct?`${no(r.name,22)} ${jt(r.cost,n.cost)}`:"",i=l?` · ${l}`:"";return`${n.info} · ${R(n.cost)} · ${n.steps} ${a.t("costs.chart.steps")}${i}`}const s=Ut()>0?` · ${Ut()} ${a.t("costs.chart.steps")}`:"";return`${a.t("costs.chart.sum")} ${R(ce())}${s}`};return(()=>{var o=rs();return e.insert(o,t),o})()},Mo=()=>[e.createComponent(xo,{}),e.createComponent(d.Show,{get when(){return!to()},get fallback(){return(()=>{var t=Et(),o=t.firstChild;return e.insert(o,()=>a.t("costs.chart.unavailable")),t})()},get children(){return[(()=>{var t=as();return e.insert(t,e.createComponent(d.Show,{get when(){return X().length===0||ce()===0&&Ut()===0},get fallback(){return e.createComponent(d.Show,{get when(){return X()},keyed:!0,children:o=>e.createComponent(Co,{rows:o})})},get children(){var o=Et(),n=o.firstChild;return e.insert(n,(()=>{var s=e.memo(()=>X().length===0);return()=>s()?a.t("costs.loading"):a.t("costs.models.none")})()),o}})),t})(),e.createComponent(ko,{}),e.createComponent($o,{})]}})],Ao=(t,o)=>{const s=[];for(const r of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])s.push(r.getBoundingClientRect());return s.some(r=>t>=r.left-12&&t<=r.right+12&&o>=r.top-12&&o<=r.bottom+12)},Se=t=>{if(!$){if(!lt()&&!yt()&&!O()){B();return}if(Ao(t.clientX,t.clientY)){B();return}Ht()||Xe()}};document.addEventListener("mousemove",Se),d.onCleanup(()=>{document.removeEventListener("mousemove",Se),B()});const xe=t=>(()=>{var o=ls(),n=o.firstChild;return o.addEventListener("mouseenter",s=>{t.inline?ct("total",void 0,!0):ct("total",s.currentTarget)}),e.insert(o,e.createComponent(a.ui.Icon,{get name(){return a.icons.coins},size:"small"}),n),e.insert(n,()=>a.t("costs.title")),e.insert(o,e.createComponent(d.Show,{when:rt==="header",get children(){var s=Ne();return s.$$click=r=>{r.stopPropagation(),vo(r.currentTarget)},e.insert(s,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(r=>{var l=a.t("costs.chart.open"),i=a.t("costs.chart.open"),m=O();return l!==r.e&&e.setAttribute(s,"title",r.e=l),i!==r.t&&e.setAttribute(s,"aria-label",r.t=i),m!==r.a&&e.setAttribute(s,"data-active",r.a=m),r},{e:void 0,t:void 0,a:void 0}),s}}),null),e.insert(o,e.createComponent(d.Show,{get when(){return e.memo(()=>!!t.inline)()&&lt()},get children(){return e.createComponent(Wt,{onMouseEnter:()=>se(),get children(){return e.createComponent(we,{})}})}}),null),e.effect(()=>e.className(o,"overall-costs-head"+(t.up?" overall-costs-head--up":"")+(t.side?" overall-costs-head--side":""))),o})(),_o={total:a.icons.coins,today:a.icons.calendar,week:a.icons.calendar,month:a.icons.calendar,session:a.icons.session,agents:a.icons.bot},To={total:a.t("costs.total"),today:a.t("costs.today"),week:a.t("costs.week"),month:a.t("costs.month"),session:a.t("costs.session"),agents:a.t("costs.agents")},Gt=t=>{if(t==="total")return Math.max(F().total,0);if(t==="today")return Math.max(F().today,0);if(t==="week")return Math.max(F().week,0);if(t==="month")return Math.max(F().month,0);if(t==="session"){const n=vt();return typeof n=="number"?n:0}const o=Rt();return o&&o.cost>0?o.cost:0},Eo=t=>{if(!A)return!0;if(t==="agents"){const o=Rt();return o!==void 0&&o.count>0&&o.cost>0}return t==="session"?vt()!==void 0:Gt(t)>0},Do=()=>V.filter(Eo),Ce=()=>Do().length>0||at()!==void 0,Io={total:"total",today:"today",week:"week",month:"month",...It?{session:"sessions"}:{}};function ke(t={}){const o=()=>Rt(),n=()=>{if(!A)return V;const s=o();return V.filter(r=>r==="agents"?s!==void 0&&s.count>0&&s.cost>0:r==="session"?vt()!==void 0:Gt(r)>0)};return[e.createComponent(d.For,{get each(){return n()},children:s=>{const r=Io[s],l=r!==void 0?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:m=>{t.inline?ct(r,void 0,!0):ct(r,m.currentTarget)}}:{class:"overall-costs-row"},i=s==="today"||s==="week"||s==="month";return(()=>{var m=cs(),h=m.firstChild,w=h.nextSibling;return e.spread(m,l,!1,!0),e.insert(m,e.createComponent(a.ui.Icon,{get name(){return _o[s]},size:"small"}),h),e.insert(h,()=>To[s],null),e.insert(h,(()=>{var S=e.memo(()=>s==="agents"&&(o()?.count??0)>1);return()=>S()?` (${o()?.count})`:""})(),null),e.insert(w,()=>R(Gt(s))),e.insert(m,e.createComponent(d.Show,{when:K&&i,get children(){var S=Ne();return S.$$click=k=>{k.stopPropagation(),fo(s,k.currentTarget)},e.insert(S,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(k=>{var L=a.t("costs.chart.open"),f=a.t("costs.chart.open"),M=O()&&z()===s;return L!==k.e&&e.setAttribute(S,"title",k.e=L),f!==k.t&&e.setAttribute(S,"aria-label",k.t=f),M!==k.a&&e.setAttribute(S,"data-active",k.a=M),k},{e:void 0,t:void 0,a:void 0}),S}}),null),m})()}}),e.createComponent(d.Show,{get when(){return e.memo(()=>!!t.showUpdate)()&&at()},get children(){var s=is(),r=s.firstChild,l=r.nextSibling;return e.addEventListener(s,"click",gt()==="running"?void 0:Ve,!0),e.insert(r,(()=>{var i=e.memo(()=>gt()==="running");return()=>i()?"⏳ Update…":gt()==="done"?"✓ Update":"⬆ Update"})()),e.insert(l,at),e.effect(()=>e.setAttribute(s,"title",gt()==="done"?"Update installiert - Plugin wird neu geladen":"Klicken installiert "+(at()??"")+" (git pull)")),s}})]}const[Lo,Tt]=d.createSignal(!1),$e=t=>{if(t.key==="Escape"){if(O()){U();return}Tt(!1)}};document.addEventListener("keydown",$e,!0);const Me=t=>{if(!O())return;const o=t.target;o&&typeof o.closest=="function"&&o.closest(".overall-costs-card, .overall-costs-models")||U()};document.addEventListener("mousedown",Me),d.onCleanup(()=>{document.removeEventListener("keydown",$e,!0),document.removeEventListener("mousedown",Me),U(),Tt(!1)}),a.add(j.Slot,()=>Ke()?{at:"window.bottom",order:20,render:()=>[e.createComponent(d.Show,{get when(){return F().total>=0},get fallback(){return(()=>{var t=ds(),o=t.firstChild,n=o.firstChild;return e.className(t,E),e.insert(n,()=>a.t("costs.loading")),t})()},get children(){return e.createComponent(d.Show,{get when(){return Ce()},get children(){var t=Pe();return e.className(t,E),e.insert(t,e.createComponent(xe,{up:!0}),null),e.insert(t,e.createComponent(ke,{showUpdate:!0}),null),t}})}}),e.createComponent(d.Show,{get when(){return yt()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(Wt,{pos:()=>({left:yt().left,bottom:yt().bottom}),onMouseEnter:()=>{lt()||g("panel: mouseenter NACH hide — Race erkannt"),se()},get children(){return e.createComponent(we,{})}})}})}}),e.createComponent(d.Show,{get when(){return e.memo(()=>!!O())()&&dt()},get children(){return e.createComponent(e.Portal,{get children(){return e.createComponent(Wt,{extra:"overall-costs-chart",width:()=>mt(ut(z())),pos:()=>({left:dt().left,top:dt().top,bottom:dt().bottom}),onElement:t=>{ht?.disconnect(),!ht&&typeof ResizeObserver<"u"&&(ht=new ResizeObserver(()=>qt())),ht?.observe(t),queueMicrotask(qt)},get children(){return e.createComponent(Mo,{})}})}})}})]}:void 0),a.add(j.ComposerPill,()=>{if(te())return{id:"overall",order:60,show:t=>{const o=F();if(!(o.total<0)&&Ce())return{icon:a.icons.coins,label:`${R(o.total)}`,title:a.t("costs.summary.title"),run:()=>Tt(n=>!n)}}}}),a.add(j.Slot,()=>te()?{at:"window.bottom",order:21,render:()=>e.createComponent(d.Show,{get when(){return Lo()},get children(){return e.createComponent(e.Portal,{get children(){var t=us(),o=t.firstChild;return t.$$click=()=>{Tt(!1),U()},o.$$click=n=>n.stopPropagation(),e.insert(o,e.createComponent(xe,{side:!0,inline:!0}),null),e.insert(o,e.createComponent(ke,{inline:!0,showUpdate:!0}),null),t}})}})}:void 0),g("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const Kt=t=>{try{const o=[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")],n=o.map((s,r)=>{const l=s.getBoundingClientRect(),i=getComputedStyle(s),m=s.firstElementChild;return`#${r} ${Math.round(l.width)}x${Math.round(l.height)}@(${Math.round(l.x)},${Math.round(l.y)}) justify=${i.justifyContent} firstX=${m?Math.round(m.getBoundingClientRect().x):"?"} text="${(s.textContent??"").slice(0,50)}"`}).join(" ; ");g(`DOM[${t}]: ${o.length} Karte(n): ${n||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${Ot()} modus=${_}`)}catch(o){g(`DOM[${t}]: Messung fehlerhaft: ${o instanceof Error?o.message:String(o)}`)}};return T&&(window.setTimeout(()=>Kt("4s"),4e3),window.setTimeout(()=>Kt("12s"),12e3),$&&window.setTimeout(()=>{const t=document.querySelector(".overall-costs-head");t?ct($,t):g("shot: kein Kopf-Element gefunden")},4e3)),d.onCleanup(()=>window.removeEventListener("resize",Qt)),()=>clearInterval(Ze)},main(a){if(a.provide(Ue,{update:$=>(async()=>{await import("node:url");const A=await import("node:path"),g=String($?.current??"");try{const nt=await a.client.plugin?.list?.(),Dt=Array.isArray(nt)?nt:[],N=E=>E.replace(/[\\/]+$/,"").split(/[\\/]/).pop()?.toLowerCase()??"",H=Dt.find(E=>E?.id===a.id||E?.source?.type==="local"&&E.source.path&&N(E.source.path)===N("overallcost")),G=H?.source&&H.source.type==="local"?String(H.source.path):H?.source?.type==="package"&&H.source.target?String(H.source.target):void 0;if(typeof G!="string"||!G)return{ok:!1,version:g,message:"kein lokales Installationsverzeichnis im Inventar"};const rt=await import("node:child_process"),K=await new Promise(E=>{rt.execFile("git",["-C",G,"pull","--ff-only"],{timeout:2e4,maxBuffer:1024*1024},(ot,st,R)=>{const pt=String(st??""),Lt=String(R??"");E({stdout:pt,stderr:Lt,ok:!ot})})});if(!K.ok)return{ok:!1,version:g,message:`git pull fehlgeschlagen: ${[K.stderr,K.stdout].map(E=>E.trim()).filter(Boolean).join(" · ").slice(0,200)}`};const It=await import("node:fs");let Y=g;try{const E=JSON.parse(It.readFileSync(A.join(G,"package.json"),"utf8"));typeof E?.version=="string"&&(Y=E.version)}catch{}return{ok:!0,version:Y,message:(K.stdout||K.stderr).trim().slice(0,200)}}catch(_){return{ok:!1,version:g,message:_ instanceof Error?_.message:String(_)}}})()}),a.provide(ze,{open:$=>{try{const A=String($??"");if(!/^https:\/\/github\.com\/M-BSquared\/OverAllCost/.test(A))return;import("node:child_process").then(g=>{const _=process.platform==="darwin"?"open":"xdg-open";g.spawn(_,[A],{detached:!0,stdio:"ignore"}).unref()})}catch{}}}),(a.options??{}).debug!==!0)return;const u="/tmp/opencode/overall-costs-eval.log",T="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then($=>{$.appendFileSync(u,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then($=>{$.appendFileSync(T,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}a.provide(Be,{log:$=>{try{import("node:fs").then(A=>{A.appendFileSync(T,`${$}
`)})}catch{}}})}});e.delegateEvents(["click"]);exports.default=vs;
