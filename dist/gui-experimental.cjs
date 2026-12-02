"use strict";var Do=Object.create;var It=Object.defineProperty;var Io=Object.getOwnPropertyDescriptor;var Lo=Object.getOwnPropertyNames;var Po=Object.getPrototypeOf,Oo=Object.prototype.hasOwnProperty;var Ro=(a,u,T,$)=>{if(u&&typeof u=="object"||typeof u=="function")for(let _ of Lo(u))!Oo.call(a,_)&&_!==T&&It(a,_,{get:()=>u[_],enumerable:!($=Io(u,_))||$.enumerable});return a};var V=(a,u,T)=>(T=a!=null?Do(Po(a)):{},Ro(u||!a||!a.__esModule?It(T,"default",{value:a,enumerable:!0}):T,a));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const t=require("solid-js/web"),q=require("effect"),U=require("@opencode/plugin/gui"),c=require("solid-js"),Fo=`<svg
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
`,No=`<svg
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
`,Bo=`<svg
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
`,Ho=`<svg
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
`,zo=`<svg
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
`;var Lt=t.template("<div>"),Uo=t.template("<div class=overall-costs-models-tabs>"),jo=t.template("<button type=button>"),Pt=t.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),Ae=t.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),Ot=t.template("<span class=overall-costs-model-sub>in <!> · out "),Rt=t.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),Vo=t.template('<button type=button class="overall-costs-row overall-costs-stats"><span class=overall-costs-lbl>'),qo=t.template("<svg><text x=1 y=8 font-size=8.5 fill=rgba(240,240,244,0.42)></svg>",!1,!0,!1),Wo=t.template('<svg><polyline fill=none stroke=rgba(240,240,244,0.5) stroke-width=1.5 stroke-dasharray="3 3"></svg>',!1,!0,!1),Go=t.template("<svg height=110><line x1=0 y1=94.5 y2=94.5 stroke=rgba(255,255,255,0.14)>"),Ko=t.template("<svg><text y=106 text-anchor=middle></svg>",!1,!0,!1),Yo=t.template("<svg><rect></svg>",!1,!0,!1),Zo=t.template("<svg><circle r=1.7 fill=rgba(240,240,244,0.6)></svg>",!1,!0,!1),Jo=t.template("<svg><rect y=0 height=110 fill=transparent></svg>",!1,!0,!1),Xo=t.template("<span class=overall-costs-chart-more>+"),Qo=t.template("<div class=overall-costs-chart-models>"),es=t.template("<span class=overall-costs-chart-model><span class=overall-costs-chart-dot></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>"),ts=t.template('<span class=overall-costs-chart-model><span class=overall-costs-chart-dot style="background:rgba(240, 240, 244, 0.28)"></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>'),os=t.template("<div class=overall-costs-chart-info>"),ss=t.template("<div class=overall-costs-chart-plot>"),Ft=t.template("<button type=button class=overall-costs-chartbtn>"),ns=t.template("<div><span>"),rs=t.template('<div class="overall-costs-row overall-costs-row--up"><span class="overall-costs-lbl overall-costs-up-lbl"></span><span class=overall-costs-val>'),as=t.template("<div><span class=overall-costs-lbl></span><span class=overall-costs-val>"),ls=t.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),is=t.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const cs=new Set(["USD","EUR","GBP","JPY","CNY"]),ds=(a,u)=>a==="USD"?T=>"$"+new Intl.NumberFormat(u??"de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(T,0)):T=>new Intl.NumberFormat(u??"de-DE",{style:"currency",currency:a}).format(Math.max(T,0)),Ke="1.6.1",us="https://github.com/M-BSquared/OverAllCost/releases/latest",hs="https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest",Nt="M-BSquared.overall-cost.update-check",Bt=U.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:q.Schema.String}}}),Ht=U.Ipc.define({id:"M-BSquared.overall-cost.open-external",methods:{open:{input:q.Schema.String}}}),zt=U.Ipc.define({id:"M-BSquared.overall-cost.update-self",methods:{update:{input:q.Schema.Struct({current:q.Schema.String}),output:q.Schema.Struct({ok:q.Schema.Boolean,version:q.Schema.String,message:q.Schema.String})}}});async function ee(a,u,T,$){const _=a,p=_.session?.stats??_.experimental?.session?.stats;if(typeof p!="function")throw new Error("session stats API not available");const A={};return u!==void 0&&(A.from=u),T!==void 0&&(A.to=T),$!==void 0&&(A.tools=$),p.call(_,Object.keys(A).length>0?A:void 0)}const ms=`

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

`,ps=U.Plugin.define({icons:{coins:Fo,calendar:No,session:Bo,bot:Ho,chart:zo},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.sessions.more":"more sessions","costs.sessions.unnamed":"(untitled)","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…","costs.chart.open":"Show history","costs.chart.toggle":"Stats","costs.chart.sum":"Sum","costs.chart.steps":"Steps","costs.chart.unavailable":"History not available"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.sessions.more":"weitere Sessions","costs.sessions.unnamed":"(unbenannt)","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…","costs.chart.open":"Verlauf anzeigen","costs.chart.toggle":"Statistik","costs.chart.sum":"Summe","costs.chart.steps":"Schritte","costs.chart.unavailable":"Verlauf nicht verfügbar"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.agents":"Agents","costs.sessions.more":"plus de sessions","costs.sessions.unnamed":"(sans titre)","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…","costs.chart.open":"Voir l'historique","costs.chart.toggle":"Stats","costs.chart.sum":"Somme","costs.chart.steps":"Étapes","costs.chart.unavailable":"Historique indisponible"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.sessions.more":"más sesiones","costs.sessions.unnamed":"(sin título)","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…","costs.chart.open":"Ver historial","costs.chart.toggle":"Estadísticas","costs.chart.sum":"Suma","costs.chart.steps":"Pasos","costs.chart.unavailable":"Historial no disponible"}},setup(a){const u=a.options??{},T=u.debug===!0,$=u.debugShot==="total"||u.debugShot==="today"||u.debugShot==="week"||u.debugShot==="month"?u.debugShot:void 0,_=u.hideZero!==!1,p=e=>{if(T)try{const o=a.main(Bt).log(`${new Date().toISOString()} ${e}`);o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}},A=u.display==="card"?"card":u.display==="pill"?"pill":"auto",te=u.cardStyle==="table"?"table":"bar",Te=u.align==="left"?"left":"right",F=typeof u.models=="number"&&u.models>=1?Math.floor(u.models):6,N=u.tokens!==!1,W=typeof u.narrowWidth=="number"&&u.narrowWidth>=320?Math.floor(u.narrowWidth):1e3,oe=u.chart===!1?"off":u.chart==="buttons"?"buttons":u.chart==="header"?"header":"panel",G=oe==="buttons",Ee=u.sessionPanel===!0,K=e=>e>=1e9?(e/1e9).toFixed(2).replace(".",",")+"Mrd.":e>=1e6?(e/1e6).toFixed(1).replace(".",",")+"M":e>=1e3?(e/1e3).toFixed(e<1e4?1:0).replace(".",",")+"k":String(Math.round(e)),D=`overall-costs-card${te==="bar"?` overall-costs-card--bar${Te==="right"?" overall-costs-align-right":""}`:""}`,ue=typeof u.currency=="string"&&cs.has(u.currency.toUpperCase())?u.currency.toUpperCase():"USD",he=typeof u.numberLocale=="string"&&u.numberLocale.trim()?u.numberLocale.trim():void 0,O=ds(ue,he),me=e=>{const o=/^v?(\d+)\.(\d+)\.(\d+)/.exec(String(e??"").trim());return o?[Number(o[1]),Number(o[2]),Number(o[3])]:void 0},De=(e,o)=>{const n=me(e),s=me(o);return!n||!s?!1:n[0]!==s[0]?n[0]>s[0]:n[1]!==s[1]?n[1]>s[1]:n[2]>s[2]},[se,Ut]=c.createSignal(void 0);u.updateCheck!==!1&&(async()=>{try{let e,o=0;try{const n=JSON.parse(window.localStorage.getItem(Nt)??"null");typeof n?.ts=="number"&&typeof n.tag=="string"&&Date.now()-n.ts<6*36e5&&(o=n.ts,e=n.tag)}catch{}if(!e||!o){const n=await fetch(hs,{headers:{Accept:"application/vnd.github+json"}});if(!n.ok)return;const s=await n.json();e=typeof s?.tag_name=="string"?s.tag_name:void 0,o=Date.now();try{window.localStorage.setItem(Nt,JSON.stringify({ts:o,tag:e??""}))}catch{}}e&&De(e,Ke)&&Ut(e),p(`update-check: lokal=${Ke} remote=${e??"?"} → ${se()??"aktuell"}`)}catch{}})();const[pe,Ye]=c.createSignal("idle"),jt=()=>{Ye(o=>o==="running"?o:"running");const e=o=>Ye(o);try{Promise.resolve(a.main(zt).update({current:Ke})).then(o=>{o?.ok===!0?(e("done"),p(`self-update: ok ${o.version} ${o.message}`)):(e("idle"),p(`self-update: fehl — ${o?.message??"kein Ergebnis"}`),Ie())}).catch(o=>{e("idle"),p(`self-update: abgebrochen — ${o instanceof Error?o.message:String(o)}`),Ie()})}catch{e("idle"),Ie()}},Ie=()=>{try{a.main(Ht).open(us)}catch{}};p(`setup startet (id=${a.id}, display=${A}, cardStyle=${te}, currency=${ue})`);const Vt=new Set(["total","today","week","month","session","agents"]),ge=["total","week","today","session","agents"],Ze=e=>{const o=[];for(const n of e){if(typeof n!="string")continue;const s=n.trim().toLowerCase();Vt.has(s)&&!o.includes(s)&&o.push(s)}return o.length>0?o:ge};let j;Array.isArray(u.barStats)?j=Ze(u.barStats):typeof u.barStats=="string"&&u.barStats.length>0?j=Ze(u.barStats.split(/[,\s]+/)):u.barStat==="weekly"?j=["week",...ge.slice(2)]:u.barStat==="monthly"?j=["month",...ge.slice(2)]:j=ge;const[R,qt]=c.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let Je=!1;const[Le,Wt]=c.createSignal(window.innerWidth<W),Xe=()=>{Wt(window.innerWidth<W),re(void 0),z()};window.addEventListener("resize",Xe);const Gt=()=>A==="card"||A==="auto"&&!Le(),Qe=()=>A==="pill"||A==="auto"&&Le(),fe=()=>{const e=a.sessions.current?.();if(!e?.id)return;const n=e.server?.data?.session?.cost?.(e.id);return typeof n=="number"?n:void 0},Pe=()=>{const e=a.sessions.current?.();if(!e?.id)return;const o=e.server?.data;if(typeof o?.session?.list!="function")return;const n=o.session.list()??[];let s=0,r=0;const l=[];for(const i of n)!i||i.parentID!==e.id||e.projectID&&i.projectID&&i.projectID!==e.projectID||(s+=1,typeof i.cost=="number"&&(r+=i.cost),i.agent&&s<=3&&l.push(i.agent));return{count:s,cost:r,agents:l}},Kt=500,ve=()=>{const e=a.sessions.current?.();if(!e?.id)return[];const o=e.server?.data;if(typeof o?.session?.list!="function")return[];let n;try{n=o.session.list({limit:Kt,order:"desc"})}catch{n=void 0}n==null&&(n=o.session.list());const s=[];for(const r of n??[]){if(!r||r.parentID!==null)continue;const l=typeof r.cost=="number"?r.cost:0;if(l<=0)continue;const i=typeof r.title=="string"&&r.title.trim()?r.title:a.t("costs.sessions.unnamed"),m=typeof r.tokens?.input=="number"?r.tokens.input:0,h=typeof r.tokens?.output=="number"?r.tokens.output:0;s.push({id:r.id,title:i,cost:l,tokens:m+h>0?{input:m,output:h}:void 0})}return s.sort((r,l)=>l.cost-r.cost)},Oe=async()=>{try{const e=new Date;e.setHours(0,0,0,0);const o=new Date(e);o.setDate(e.getDate()-(e.getDay()+6)%7);const n=new Date(e.getFullYear(),e.getMonth(),1),[s,r,l,i]=await Promise.all([ee(a.client),ee(a.client,e.getTime()),ee(a.client,o.getTime()),ee(a.client,n.getTime())]),m=h=>h?.models??[];if(qt({total:Number(s?.cost??0),today:Number(r?.cost??0),week:Number(l?.cost??0),month:Number(i?.cost??0),models:m(s),todayModels:m(r),weekModels:m(l),monthModels:m(i)}),!Je){Je=!0;const h=R(),b=fe();p(`stats ok: gesamt=${h.total.toFixed(2)} heute=${h.today.toFixed(2)} session=${b?.toFixed(2)??"?"} modelle=${(h.models??[]).length}`)}return!0}catch(e){return p(`stats FEHLER: ${e instanceof Error?e.message:String(e)}`),!1}};(async()=>{for(let e=0;e<12;e+=1){if(await Oe())return;await new Promise(o=>setTimeout(o,5e3))}})();const Yt=setInterval(()=>{Oe(),mt()},6e4);U.createKeyed(()=>a.servers.get("sidecar")?.data,e=>e?c.onCleanup(e.on("session.execution.succeeded",()=>{Oe(),mt()})):void 0),a.add(U.Style,ms);const Zt=450,[ne,be]=c.createSignal(!1),[we,re]=c.createSignal(void 0),[Y,et]=c.createSignal("total");let Re;const[Fe,tt]=c.createSignal(!1),B=()=>{window.clearTimeout(Re),Fe()&&tt(!1)},ot=()=>{B(),be(!0)},ae=(e,o,n)=>{if(B(),et(e),n){ne()||p(`panel: öffnen (inline, tab=${e})`),re(void 0),be(!0);return}const s=(o??void 0)?.getBoundingClientRect();if(!s){p("panel: öffnen ohne Anker — verweigert");return}const r=Math.max(8,Math.min(s.left,window.innerWidth-8-420));re({left:r,bottom:Math.max(8,window.innerHeight-s.top+12)}),ne()||p(`panel: öffnen (portal @r.top=${Math.round(s.top)}, left=${Math.round(s.left)}, tab=${e})`),window.setTimeout(()=>Ge("open"),250),be(!0)},Jt=()=>{$||(B(),tt(!0),Re=window.setTimeout(()=>{p("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),B(),be(!1),re(void 0),P()&&z()},Zt))};c.onCleanup(()=>{B(),window.clearTimeout(Re),re(void 0)});const[P,st]=c.createSignal(!1),[H,nt]=c.createSignal("today"),[le,Z]=c.createSignal(void 0),[Xt,rt]=c.createSignal(!1),[Qt,Ne]=c.createSignal(!1),[J,at]=c.createSignal([]),[Be,Se]=c.createSignal(-1),He=["var(--oc-accent)","rgb(130, 170, 255)","rgb(183, 148, 244)","rgb(110, 197, 141)","rgb(240, 133, 120)","rgb(96, 200, 220)"],lt="rgba(240, 240, 244, 0.28)",ye="__other__",[xe,Ce]=c.createSignal({items:[]}),it=()=>J().reduce((e,o)=>e+o.cost,0),ze=()=>J().reduce((e,o)=>e+o.steps,0),eo=new Intl.NumberFormat(he??"de-DE",{maximumFractionDigits:1}),Ue=(e,o)=>o<=0?"0 %":`${eo.format(e/o*100)} %`,to=(e,o)=>e.length>o?`${e.slice(0,o-1)}…`:e,oo=e=>e===ye?lt:xe().items.find(n=>n.name===e)?.color??lt,so=e=>{const o=Date.now(),n=new Date;n.setHours(0,0,0,0);const s=n.getFullYear(),r=n.getMonth(),l=n.getDate();if(e==="today"){const h=new Date,b=new Intl.DateTimeFormat(void 0,{hour:"2-digit",minute:"2-digit"}),f=new Intl.DateTimeFormat(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});return Array.from({length:12},(C,y)=>{const L=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+y),v=L.getTime(),M=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+y+1).getTime(),x=L.toDateString()===h.toDateString()?`${b.format(v)}–${b.format(M)}`:`${f.format(v)}–${b.format(M)}`;return{from:v,to:M,label:String(L.getHours()),info:x,future:v>=o}})}if(e==="week"){const h=new Date(s,r,l-(n.getDay()+6)%7),b=h.getFullYear(),f=h.getMonth(),C=h.getDate(),y=new Intl.DateTimeFormat(void 0,{weekday:"short"}),L=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:7},(v,M)=>{const x=new Date(b,f,C+M).getTime(),d=new Date(b,f,C+M+1).getTime();return{from:x,to:d,label:y.format(x),info:L.format(x),future:x>=o}})}const i=new Date(s,r+1,0).getDate(),m=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:i},(h,b)=>{const f=new Date(s,r,1+b).getTime(),C=new Date(s,r,2+b).getTime();return{from:f,to:C,label:String(1+b),info:m.format(f),future:f>=o}})},ct=e=>{const o=new Map;for(const n of Array.isArray(e)?e:[]){const s=n?.model?.id;!s||typeof n?.cost!="number"||o.set(s,(o.get(s)??0)+Math.max(n.cost,0))}return[...o].map(([n,s])=>({name:n,cost:s})).sort((n,s)=>s.cost-n.cost)},dt=new Map,no=async(e,o,n,s=!1)=>{const r=dt.get(e);if(r&&r.expires>Date.now()&&!(s&&r.expires!==Number.POSITIVE_INFINITY))return r;try{const l=await ee(a.client,e,o,n?"none":void 0),i={cost:Number(l?.cost??0),steps:Number(l?.steps??0),models:ct(l?.models),expires:o<=Date.now()?Number.POSITIVE_INFINITY:Date.now()+6e4};return dt.set(e,i),i}catch{return}},ut=new Map,ro=async(e,o=!1)=>{const n=ut.get(e);if(n&&n.expires>Date.now()&&!o)return n;try{const s=await ee(a.client,e),r={cost:Number(s?.cost??0),steps:Number(s?.steps??0),models:ct(s?.models),expires:Date.now()+6e4};return ut.set(e,r),r}catch{return}};let X;const ao=async()=>{if(X)return X;const e=Date.now()-1,o=e-1;for(const n of[!0,!1])try{const s=await ee(a.client,o,e,n?"none":void 0);if(Number(s?.range?.from)===o&&Number(s?.range?.to)===e)return X=n?"window":"window-notools",p(`chart: Fenster-Modus aktiv (${X})`),X}catch{}return X="cum",p("chart: to-Fenster nicht unterstützt — kumulativer Fallback"),X},lo=async(e,o,n)=>{const s=new Array(e.length);let r=0;const l=async()=>{for(;;){const i=r;if(i>=e.length)return;r+=1,s[i]=await n(e[i])}};return await Promise.all(Array.from({length:Math.min(Math.max(o,1),e.length)},l)),s};let Q=0,ht=0;const je=async(e,o=!1)=>{const n=++Q;ht=Date.now(),rt(!0),Ne(!1);try{const s=so(e),r=s.filter(d=>!d.future);if(r.length===0){n===Q&&(at(s.map(d=>({label:d.label,info:d.info,cost:0,steps:0,parts:[]}))),Ce({items:[]}));return}const l=await ao(),i=await lo(r,6,d=>l==="cum"?ro(d.from,o):no(d.from,d.to,l==="window",o));if(n!==Q)return;if(i.every(d=>d===void 0)){Ne(!0),Ce({items:[]}),p(`chart(${e}): stats nicht abrufbar`);return}const m=(d,S)=>{const k=new Map;for(const g of d??[])k.set(g.name,g.cost);for(const g of S??[])k.set(g.name,(k.get(g.name)??0)-g.cost);return[...k].map(([g,w])=>({name:g,cost:Math.max(w,0)})).sort((g,w)=>w.cost-g.cost)},h=s.map((d,S)=>{if(S>=r.length)return{label:d.label,info:d.info,cost:0,steps:0,models:[]};const k=i[S];if(l==="cum"){const g=S+1<r.length?i[S+1]:void 0;return{label:d.label,info:d.info,cost:Math.max((k?.cost??0)-(g?.cost??0),0),steps:Math.max((k?.steps??0)-(g?.steps??0),0),models:m(k?.models,g?.models)}}return{label:d.label,info:d.info,cost:k?.cost??0,steps:k?.steps??0,models:k?.models??[]}});if(n!==Q)return;const b=new Map;let f=0;for(const d of h){for(const S of d.models)b.set(S.name,(b.get(S.name)??0)+S.cost);f+=d.cost}const C=[...b].filter(([,d])=>d>0).sort((d,S)=>S[1]-d[1]),y=C.slice(0,He.length).map(([d,S],k)=>({name:d,color:He[k],cost:S,share:Ue(S,f)})),L=C.slice(He.length).reduce((d,[,S])=>d+S,0),v={items:y,other:L>0?{cost:L,share:Ue(L,f)}:void 0},M=new Set(y.map(d=>d.name)),x=h.map(d=>{const S=new Map(d.models.map(w=>[w.name,w.cost])),k=y.map(w=>({name:w.name,cost:Math.max(S.get(w.name)??0,0)})).filter(w=>w.cost>1e-9),g=d.models.reduce((w,E)=>w+(M.has(E.name)?0:E.cost),0);return g>1e-9&&k.push({name:ye,cost:g}),{label:d.label,info:d.info,cost:d.cost,steps:d.steps,parts:k}});if(n!==Q)return;Ce(v),at(x),p(`chart(${e}): ${r.length}/${s.length} Buckets (${l}), Summe=${x.reduce((d,S)=>d+S.cost,0).toFixed(2)}, Modelle=${y.length}${v.other?"+weitere":""}`)}catch(s){n===Q&&(Ne(!0),Ce({items:[]})),p(`chart(${e}) FEHLER: ${s instanceof Error?s.message:String(s)}`)}finally{n===Q&&rt(!1)}},mt=()=>{P()&&(Date.now()-ht<3e3||je(H(),!0))},ie=e=>{if(e==="week")return 7;if(e==="today")return 12;const o=new Date;return o.setHours(0,0,0,0),new Date(o.getFullYear(),o.getMonth()+1,0).getDate()},pt=e=>e<=7?44:e<=12?28:12,ce=e=>pt(e)*e+26,ke=4,gt=208,io=()=>document.querySelector(".overall-costs-models:not(.overall-costs-chart)"),co=(e,o)=>{const n=io()?.getBoundingClientRect();if(n){const l=Math.max(8,n.left-ce(ie(e))-ke);return n.bottom-n.top>=gt?Z({left:l,top:n.top,bottom:null,flushBottom:n.bottom,anchorLeft:n.left}):Z({left:l,top:null,bottom:window.innerHeight-n.bottom,flushBottom:n.bottom,anchorLeft:n.left}),!0}const s=o?.closest?.(".overall-costs-card"),r=(s??o)?.getBoundingClientRect();return r?(s?.classList.contains("overall-costs-card--bar")?Z({left:10,top:null,bottom:Math.max(8,window.innerHeight-r.top+8)}):r.bottom-r.top>=gt?Z({left:Math.max(8,r.left-ce(ie(e))-ke),top:r.top,bottom:null,flushBottom:r.bottom,anchorLeft:r.left}):Z({left:Math.max(8,r.left-ce(ie(e))-ke),top:null,bottom:window.innerHeight-r.bottom,flushBottom:r.bottom,anchorLeft:r.left}),!0):!1};let de;const Ve=()=>{const e=le();if(!e)return;let{left:o,top:n,bottom:s}=e;if(e.anchorLeft!==void 0&&(o=Math.max(8,e.anchorLeft-ce(ie(H()))-ke)),n!==null&&e.flushBottom!==void 0){const r=document.querySelector(".overall-costs-chart");if(r){const l=r.getBoundingClientRect().height;n+l>e.flushBottom+1&&(n=null,s=window.innerHeight-e.flushBottom)}}(o!==e.left||n!==e.top||s!==e.bottom)&&Z({...e,left:o,top:n,bottom:s})},$e=(e,o)=>{if(nt(e),!co(e,o)){p("chart: öffnen ohne Anker — verweigert");return}B(),Se(-1),st(!0),p(`chart: öffnen (${e})`),je(e,!0),queueMicrotask(Ve)},z=()=>{st(!1),Z(void 0),Se(-1),de?.disconnect()},ft=()=>{const e=Y();return e==="week"||e==="month"||e==="today"?e:H()},uo=()=>{P()||$e(ft())},ho=()=>{P()?z():$e(ft())},mo=(e,o)=>{P()&&H()===e?z():$e(e,o)},po=e=>{P()?z():$e(H(),e)},go=e=>{e!==H()&&(nt(e),je(e,!0))},Me=e=>{const o=e==="today"?R().todayModels:e==="week"?R().weekModels:e==="month"?R().monthModels:R().models,n=new Map;for(const s of o??[]){const r=String(s?.model?.id??"?"),l=n.get(r)??{id:r,cost:0,input:0,output:0};typeof s?.cost=="number"&&(l.cost+=s.cost);const i=s?.tokens;typeof i?.input=="number"&&(l.input+=i.input),typeof i?.output=="number"&&(l.output+=i.output),n.set(r,l)}return[...n.values()].sort((s,r)=>r.cost-s.cost)},qe=e=>{const o=()=>e.pos?.()??{},n=()=>e.width?e.width():void 0,s=o().left!==void 0||o().right!==void 0||o().top!==void 0||o().bottom!==void 0,r=l=>l==null?"auto":`${l}px`;return(()=>{var l=Lt();return t.use(i=>e.onElement?.(i),l),l.addEventListener("mouseenter",i=>e.onMouseEnter?.(i)),t.insert(l,()=>e.children),t.effect(i=>{var m=e.extra?`overall-costs-models ${e.extra}`:"overall-costs-models",h=Fe()?"true":void 0,b=s?{position:"fixed",left:r(o().left),right:r(o().right),top:r(o().top),bottom:r(o().bottom),width:n()===void 0?void 0:`${n()}px`}:{};return m!==i.e&&t.className(l,i.e=m),h!==i.t&&t.setAttribute(l,"data-fading",i.t=h),i.a=t.style(l,b,i.a),i},{e:void 0,t:void 0,a:void 0}),l})()},vt=e=>(()=>{var o=Uo();return t.insert(o,t.createComponent(c.For,{get each(){return e.tabs},children:n=>(()=>{var s=jo();return s.$$click=()=>e.onSelect?.(n.id),t.insert(s,()=>n.label),t.effect(()=>t.setAttribute(s,"data-active",e.active()===n.id)),s})()})),o})(),fo=()=>t.createComponent(vt,{get tabs(){return[{id:"total",label:a.t("costs.total")},{id:"month",label:a.t("costs.month")},{id:"week",label:a.t("costs.week")},{id:"today",label:a.t("costs.today")}]},active:()=>Y(),onSelect:e=>et(e)}),vo=()=>t.createComponent(c.Show,{get when(){return Me(Y()).length>0},get fallback(){return(()=>{var e=Ae(),o=e.firstChild;return t.insert(o,()=>a.t("costs.models.none")),e})()},get children(){return[t.createComponent(c.For,{get each(){return Me(Y()).slice(0,F)},children:e=>(()=>{var o=Rt(),n=o.firstChild,s=n.firstChild,r=n.nextSibling;return t.insert(s,()=>e.id),t.insert(n,t.createComponent(c.Show,{get when(){return N&&e.input+e.output>0},get children(){var l=Ot(),i=l.firstChild,m=i.nextSibling;return m.nextSibling,t.insert(l,()=>K(e.input),m),t.insert(l,()=>K(e.output),null),l}}),null),t.insert(r,()=>O(e.cost)),o})()}),t.createComponent(c.Show,{get when(){return Me(Y()).length>F},get children(){var e=Pt(),o=e.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,t.insert(o,()=>Me(Y()).length-F,s),t.insert(o,()=>a.t("costs.models.more"),null),e}})]}}),bo=()=>t.createComponent(c.Show,{get when(){return ve().length>0},get fallback(){return(()=>{var e=Ae(),o=e.firstChild;return t.insert(o,()=>a.t("costs.models.none")),e})()},get children(){return[t.createComponent(c.For,{get each(){return ve().slice(0,F)},children:e=>{const o=e.tokens?.input??0,n=e.tokens?.output??0;return(()=>{var s=Rt(),r=s.firstChild,l=r.firstChild,i=r.nextSibling;return t.insert(l,()=>e.title),t.insert(r,t.createComponent(c.Show,{when:N&&o+n>0,get children(){var m=Ot(),h=m.firstChild,b=h.nextSibling;return b.nextSibling,t.insert(m,()=>K(o),b),t.insert(m,()=>K(n),null),m}}),null),t.insert(i,()=>O(e.cost)),s})()}}),t.createComponent(c.Show,{get when(){return ve().length>F},get children(){var e=Pt(),o=e.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,t.insert(o,()=>ve().length-F,s),t.insert(o,()=>a.t("costs.sessions.more"),null),e}})]}}),bt=()=>[t.createComponent(fo,{}),t.createComponent(c.Show,{get when(){return Y()!=="sessions"},get fallback(){return t.createComponent(bo,{})},get children(){return t.createComponent(vo,{})}}),t.createComponent(c.Show,{when:oe==="panel",get children(){var e=Vo(),o=e.firstChild;return e.$$click=()=>ho(),e.addEventListener("mouseenter",()=>uo()),t.insert(e,t.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"}),o),t.insert(o,()=>a.t("costs.chart.toggle")),t.effect(n=>{var s=a.t("costs.chart.open"),r=a.t("costs.chart.open"),l=P();return s!==n.e&&t.setAttribute(e,"title",n.e=s),r!==n.t&&t.setAttribute(e,"aria-label",n.t=r),l!==n.a&&t.setAttribute(e,"data-active",n.a=l),n},{e:void 0,t:void 0,a:void 0}),e}})],wo=()=>t.createComponent(vt,{get tabs(){return[{id:"today",label:a.t("costs.today")},{id:"week",label:a.t("costs.week")},{id:"month",label:a.t("costs.month")}]},active:()=>H(),onSelect:e=>go(e)}),So=e=>{const o=e.rows,n=o.length;if(n===0)return[];const s=pt(n),r=Math.max(4,s-(n<=7?10:n<=12?6:5)),l=12,i=82,m=l+i,h=s*n,b=m+16,f=Math.max(...o.map(y=>y.cost),0),C=Math.max(...o.map(y=>y.steps),0);return(()=>{var y=Go(),L=y.firstChild;return t.setAttribute(y,"width",h),t.setAttribute(y,"viewBox",`0 0 ${h} ${b}`),t.insert(y,t.createComponent(c.Show,{when:f>0,get children(){var v=qo();return t.insert(v,()=>O(f)),v}}),L),t.setAttribute(L,"x2",h),t.insert(y,t.createComponent(c.For,{each:o,children:(v,M)=>{const x=f>0&&v.cost>0?Math.max(v.cost/f*i,2):0,d=v.parts.length>0?v.parts:[{name:ye,cost:v.cost}],S=v.cost>0?v.cost:1,k=[];{let g=0;for(let w=0;w<d.length;w++){const E=w===d.length-1?Math.max(x-g,0):d[w].cost/S*x;k.push({name:d[w].name,y:m-g-E,h:E}),g+=E}}return[t.createComponent(c.For,{each:k,children:(g,w)=>(()=>{var E=Yo();return t.setAttribute(E,"width",r),t.effect(I=>{var Mt=M()*s+(s-r)/2,_t=g.y,At=Math.max(g.h,1),Tt=w()===k.length-1?n<=12?2.5:1:0,Et=oo(g.name),Dt=Be()===M()?1:.85;return Mt!==I.e&&t.setAttribute(E,"x",I.e=Mt),_t!==I.t&&t.setAttribute(E,"y",I.t=_t),At!==I.a&&t.setAttribute(E,"height",I.a=At),Tt!==I.o&&t.setAttribute(E,"rx",I.o=Tt),Et!==I.i&&t.setAttribute(E,"fill",I.i=Et),Dt!==I.n&&t.setAttribute(E,"opacity",I.n=Dt),I},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),E})()}),(()=>{var g=Ko();return t.setAttribute(g,"font-size",n<=12?"9.5":"8.5"),t.insert(g,()=>v.label),t.effect(w=>{var E=M()*s+s/2,I=Be()===M()?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.5)";return E!==w.e&&t.setAttribute(g,"x",w.e=E),I!==w.t&&t.setAttribute(g,"fill",w.t=I),w},{e:void 0,t:void 0}),g})()]}}),null),t.insert(y,t.createComponent(c.Show,{when:C>0,get children(){return[(()=>{var v=Wo();return t.effect(()=>t.setAttribute(v,"points",o.map((M,x)=>`${x*s+s/2},${m-3-M.steps/C*(i-8)}`).join(" "))),v})(),t.createComponent(c.For,{each:o,children:(v,M)=>(()=>{var x=Zo();return t.effect(d=>{var S=M()*s+s/2,k=m-3-v.steps/C*(i-8);return S!==d.e&&t.setAttribute(x,"cx",d.e=S),k!==d.t&&t.setAttribute(x,"cy",d.t=k),d},{e:void 0,t:void 0}),x})()})]}}),null),t.insert(y,t.createComponent(c.For,{each:o,children:(v,M)=>(()=>{var x=Jo();return x.addEventListener("mouseleave",()=>Se(-1)),x.addEventListener("mouseenter",()=>Se(M())),t.setAttribute(x,"width",s),t.effect(()=>t.setAttribute(x,"x",M()*s)),x})()}),null),y})()},wt=3,yo=()=>{const e=()=>xe().items.slice(wt),o=()=>e().map(n=>`${n.name} · ${O(n.cost)} · ${n.share}`).join(`
`);return(()=>{var n=Qo();return t.insert(n,t.createComponent(c.For,{get each(){return xe().items.slice(0,wt)},children:s=>(()=>{var r=es(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return t.insert(i,()=>s.name),t.insert(m,()=>s.share),t.effect(h=>{var b=`${s.name} · ${O(s.cost)} · ${s.share}`,f=s.color;return b!==h.e&&t.setAttribute(r,"title",h.e=b),f!==h.t&&t.setStyleProperty(l,"background",h.t=f),h},{e:void 0,t:void 0}),r})()}),null),t.insert(n,t.createComponent(c.Show,{get when(){return xe().other},keyed:!0,children:s=>(()=>{var r=ts(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return t.insert(i,()=>a.t("costs.models.more")),t.insert(m,()=>s.share),t.effect(()=>t.setAttribute(r,"title",`${a.t("costs.models.more")} · ${O(s.cost)} · ${s.share}`)),r})()}),null),t.insert(n,t.createComponent(c.Show,{get when(){return e().length>0},get children(){var s=Xo();return s.firstChild,t.insert(s,()=>e().length,null),t.effect(()=>t.setAttribute(s,"title",o())),s}}),null),n})()},xo=()=>{const e=()=>{if(Xt()&&J().length===0)return a.t("costs.loading");const o=Be(),n=o>=0?J()[o]:void 0;if(n){const r=[...n.parts].sort((m,h)=>h.cost-m.cost)[0],l=r&&r.name!==ye?`${to(r.name,22)} ${Ue(r.cost,n.cost)}`:"",i=l?` · ${l}`:"";return`${n.info} · ${O(n.cost)} · ${n.steps} ${a.t("costs.chart.steps")}${i}`}const s=ze()>0?` · ${ze()} ${a.t("costs.chart.steps")}`:"";return`${a.t("costs.chart.sum")} ${O(it())}${s}`};return(()=>{var o=os();return t.insert(o,e),o})()},Co=()=>[t.createComponent(wo,{}),t.createComponent(c.Show,{get when(){return!Qt()},get fallback(){return(()=>{var e=Ae(),o=e.firstChild;return t.insert(o,()=>a.t("costs.chart.unavailable")),e})()},get children(){return[(()=>{var e=ss();return t.insert(e,t.createComponent(c.Show,{get when(){return J().length===0||it()===0&&ze()===0},get fallback(){return t.createComponent(c.Show,{get when(){return J()},keyed:!0,children:o=>t.createComponent(So,{rows:o})})},get children(){var o=Ae(),n=o.firstChild;return t.insert(n,(()=>{var s=t.memo(()=>J().length===0);return()=>s()?a.t("costs.loading"):a.t("costs.models.none")})()),o}})),e})(),t.createComponent(yo,{}),t.createComponent(xo,{})]}})],ko=(e,o)=>{const s=[];for(const r of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])s.push(r.getBoundingClientRect());return s.some(r=>e>=r.left-12&&e<=r.right+12&&o>=r.top-12&&o<=r.bottom+12)},St=e=>{if(!$){if(!ne()&&!we()&&!P()){B();return}if(ko(e.clientX,e.clientY)){B();return}Fe()||Jt()}};document.addEventListener("mousemove",St),c.onCleanup(()=>{document.removeEventListener("mousemove",St),B()});const yt=e=>(()=>{var o=ns(),n=o.firstChild;return o.addEventListener("mouseenter",s=>{e.inline?ae("total",void 0,!0):ae("total",s.currentTarget)}),t.insert(o,t.createComponent(a.ui.Icon,{get name(){return a.icons.coins},size:"small"}),n),t.insert(n,()=>a.t("costs.title")),t.insert(o,t.createComponent(c.Show,{when:oe==="header",get children(){var s=Ft();return s.$$click=r=>{r.stopPropagation(),po(r.currentTarget)},t.insert(s,t.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),t.effect(r=>{var l=a.t("costs.chart.open"),i=a.t("costs.chart.open"),m=P();return l!==r.e&&t.setAttribute(s,"title",r.e=l),i!==r.t&&t.setAttribute(s,"aria-label",r.t=i),m!==r.a&&t.setAttribute(s,"data-active",r.a=m),r},{e:void 0,t:void 0,a:void 0}),s}}),null),t.insert(o,t.createComponent(c.Show,{get when(){return t.memo(()=>!!e.inline)()&&ne()},get children(){return t.createComponent(qe,{onMouseEnter:()=>ot(),get children(){return t.createComponent(bt,{})}})}}),null),t.effect(()=>t.className(o,"overall-costs-head"+(e.up?" overall-costs-head--up":"")+(e.side?" overall-costs-head--side":""))),o})(),$o={total:a.icons.coins,today:a.icons.calendar,week:a.icons.calendar,month:a.icons.calendar,session:a.icons.session,agents:a.icons.bot},Mo={total:a.t("costs.total"),today:a.t("costs.today"),week:a.t("costs.week"),month:a.t("costs.month"),session:a.t("costs.session"),agents:a.t("costs.agents")},We=e=>{if(e==="total")return Math.max(R().total,0);if(e==="today")return Math.max(R().today,0);if(e==="week")return Math.max(R().week,0);if(e==="month")return Math.max(R().month,0);if(e==="session"){const n=fe();return typeof n=="number"?n:0}const o=Pe();return o&&o.cost>0?o.cost:0},_o=e=>{if(!_)return!0;if(e==="agents"){const o=Pe();return o!==void 0&&o.count>0&&o.cost>0}return e==="session"?fe()!==void 0:We(e)>0},Ao=()=>j.filter(_o),xt=()=>Ao().length>0||se()!==void 0,To={total:"total",today:"today",week:"week",month:"month",...Ee?{session:"sessions"}:{}};function Ct(e={}){const o=()=>Pe(),n=()=>{if(!_)return j;const s=o();return j.filter(r=>r==="agents"?s!==void 0&&s.count>0&&s.cost>0:r==="session"?fe()!==void 0:We(r)>0)};return[t.createComponent(c.For,{get each(){return n()},children:s=>{const r=To[s],l=r!==void 0?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:m=>{e.inline?ae(r,void 0,!0):ae(r,m.currentTarget)}}:{class:"overall-costs-row"},i=s==="today"||s==="week"||s==="month";return(()=>{var m=as(),h=m.firstChild,b=h.nextSibling;return t.spread(m,l,!1,!0),t.insert(m,t.createComponent(a.ui.Icon,{get name(){return $o[s]},size:"small"}),h),t.insert(h,()=>Mo[s],null),t.insert(h,(()=>{var f=t.memo(()=>s==="agents"&&(o()?.count??0)>1);return()=>f()?` (${o()?.count})`:""})(),null),t.insert(b,()=>O(We(s))),t.insert(m,t.createComponent(c.Show,{when:G&&i,get children(){var f=Ft();return f.$$click=C=>{C.stopPropagation(),mo(s,C.currentTarget)},t.insert(f,t.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),t.effect(C=>{var y=a.t("costs.chart.open"),L=a.t("costs.chart.open"),v=P()&&H()===s;return y!==C.e&&t.setAttribute(f,"title",C.e=y),L!==C.t&&t.setAttribute(f,"aria-label",C.t=L),v!==C.a&&t.setAttribute(f,"data-active",C.a=v),C},{e:void 0,t:void 0,a:void 0}),f}}),null),m})()}}),t.createComponent(c.Show,{get when(){return t.memo(()=>!!e.showUpdate)()&&se()},get children(){var s=rs(),r=s.firstChild,l=r.nextSibling;return t.addEventListener(s,"click",pe()==="running"?void 0:jt,!0),t.insert(r,(()=>{var i=t.memo(()=>pe()==="running");return()=>i()?"⏳ Update…":pe()==="done"?"✓ Update":"⬆ Update"})()),t.insert(l,se),t.effect(()=>t.setAttribute(s,"title",pe()==="done"?"Update installiert - Plugin wird neu geladen":"Klicken installiert "+(se()??"")+" (git pull)")),s}})]}const[Eo,_e]=c.createSignal(!1),kt=e=>{if(e.key==="Escape"){if(P()){z();return}_e(!1)}};document.addEventListener("keydown",kt,!0);const $t=e=>{if(!P())return;const o=e.target;o&&typeof o.closest=="function"&&o.closest(".overall-costs-card, .overall-costs-models")||z()};document.addEventListener("mousedown",$t),c.onCleanup(()=>{document.removeEventListener("keydown",kt,!0),document.removeEventListener("mousedown",$t),z(),_e(!1)}),a.add(U.Slot,()=>Gt()?{at:"window.bottom",order:20,render:()=>[t.createComponent(c.Show,{get when(){return R().total>=0},get fallback(){return(()=>{var e=ls(),o=e.firstChild,n=o.firstChild;return t.className(e,D),t.insert(n,()=>a.t("costs.loading")),e})()},get children(){return t.createComponent(c.Show,{get when(){return xt()},get children(){var e=Lt();return t.className(e,D),t.insert(e,t.createComponent(yt,{up:!0}),null),t.insert(e,t.createComponent(Ct,{showUpdate:!0}),null),e}})}}),t.createComponent(c.Show,{get when(){return we()},get children(){return t.createComponent(t.Portal,{get children(){return t.createComponent(qe,{pos:()=>({left:we().left,bottom:we().bottom}),onMouseEnter:()=>{ne()||p("panel: mouseenter NACH hide — Race erkannt"),ot()},get children(){return t.createComponent(bt,{})}})}})}}),t.createComponent(c.Show,{get when(){return t.memo(()=>!!P())()&&le()},get children(){return t.createComponent(t.Portal,{get children(){return t.createComponent(qe,{extra:"overall-costs-chart",width:()=>ce(ie(H())),pos:()=>({left:le().left,top:le().top,bottom:le().bottom}),onElement:e=>{de?.disconnect(),!de&&typeof ResizeObserver<"u"&&(de=new ResizeObserver(()=>Ve())),de?.observe(e),queueMicrotask(Ve)},get children(){return t.createComponent(Co,{})}})}})}})]}:void 0),a.add(U.ComposerPill,()=>{if(Qe())return{id:"overall",order:60,show:e=>{const o=R();if(!(o.total<0)&&xt())return{icon:a.icons.coins,label:`${O(o.total)}`,title:a.t("costs.summary.title"),run:()=>_e(n=>!n)}}}}),a.add(U.Slot,()=>Qe()?{at:"window.bottom",order:21,render:()=>t.createComponent(c.Show,{get when(){return Eo()},get children(){return t.createComponent(t.Portal,{get children(){var e=is(),o=e.firstChild;return e.$$click=()=>{_e(!1),z()},o.$$click=n=>n.stopPropagation(),t.insert(o,t.createComponent(yt,{side:!0,inline:!0}),null),t.insert(o,t.createComponent(Ct,{inline:!0,showUpdate:!0}),null),e}})}})}:void 0),p("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const Ge=e=>{try{const o=[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")],n=o.map((s,r)=>{const l=s.getBoundingClientRect(),i=getComputedStyle(s),m=s.firstElementChild;return`#${r} ${Math.round(l.width)}x${Math.round(l.height)}@(${Math.round(l.x)},${Math.round(l.y)}) justify=${i.justifyContent} firstX=${m?Math.round(m.getBoundingClientRect().x):"?"} text="${(s.textContent??"").slice(0,50)}"`}).join(" ; ");p(`DOM[${e}]: ${o.length} Karte(n): ${n||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${Le()} modus=${A}`)}catch(o){p(`DOM[${e}]: Messung fehlerhaft: ${o instanceof Error?o.message:String(o)}`)}};return T&&(window.setTimeout(()=>Ge("4s"),4e3),window.setTimeout(()=>Ge("12s"),12e3),$&&window.setTimeout(()=>{const e=document.querySelector(".overall-costs-head");e?ae($,e):p("shot: kein Kopf-Element gefunden")},4e3)),c.onCleanup(()=>window.removeEventListener("resize",Xe)),()=>clearInterval(Yt)},main(a){if(a.provide(zt,{update:$=>(async()=>{await import("node:url");const _=await import("node:path"),p=String($?.current??"");try{const te=await a.client.plugin?.list?.(),Te=Array.isArray(te)?te:[],F=D=>D.replace(/[\\/]+$/,"").split(/[\\/]/).pop()?.toLowerCase()??"",N=Te.find(D=>D?.id===a.id||D?.source?.type==="local"&&D.source.path&&F(D.source.path)===F("overallcost")),W=N?.source&&N.source.type==="local"?String(N.source.path):N?.source?.type==="package"&&N.source.target?String(N.source.target):void 0;if(typeof W!="string"||!W)return{ok:!1,version:p,message:"kein lokales Installationsverzeichnis im Inventar"};const oe=await import("node:child_process"),G=await new Promise(D=>{oe.execFile("git",["-C",W,"pull","--ff-only"],{timeout:2e4,maxBuffer:1024*1024},(ue,he,O)=>{const me=String(he??""),De=String(O??"");D({stdout:me,stderr:De,ok:!ue})})});if(!G.ok)return{ok:!1,version:p,message:`git pull fehlgeschlagen: ${[G.stderr,G.stdout].map(D=>D.trim()).filter(Boolean).join(" · ").slice(0,200)}`};const Ee=await import("node:fs");let K=p;try{const D=JSON.parse(Ee.readFileSync(_.join(W,"package.json"),"utf8"));typeof D?.version=="string"&&(K=D.version)}catch{}return{ok:!0,version:K,message:(G.stdout||G.stderr).trim().slice(0,200)}}catch(A){return{ok:!1,version:p,message:A instanceof Error?A.message:String(A)}}})()}),a.provide(Ht,{open:$=>{try{const _=String($??"");if(!/^https:\/\/github\.com\/M-BSquared\/OverAllCost/.test(_))return;import("node:child_process").then(p=>{const A=process.platform==="darwin"?"open":"xdg-open";p.spawn(A,[_],{detached:!0,stdio:"ignore"}).unref()})}catch{}}}),(a.options??{}).debug!==!0)return;const u="/tmp/opencode/overall-costs-eval.log",T="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then($=>{$.appendFileSync(u,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then($=>{$.appendFileSync(T,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}a.provide(Bt,{log:$=>{try{import("node:fs").then(_=>{_.appendFileSync(T,`${$}
`)})}catch{}}})}});t.delegateEvents(["click"]);exports.default=ps;
