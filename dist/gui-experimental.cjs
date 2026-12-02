"use strict";var go=Object.create;var we=Object.defineProperty;var vo=Object.getOwnPropertyDescriptor;var fo=Object.getOwnPropertyNames;var bo=Object.getPrototypeOf,wo=Object.prototype.hasOwnProperty;var yo=(a,d,k,M)=>{if(d&&typeof d=="object"||typeof d=="function")for(let A of fo(d))!wo.call(a,A)&&A!==k&&we(a,A,{get:()=>d[A],enumerable:!(M=vo(d,A))||M.enumerable});return a};var gt=(a,d,k)=>(k=a!=null?go(bo(a)):{},yo(d||!a||!a.__esModule?we(k,"default",{value:a,enumerable:!0}):k,a));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),ke=require("effect"),z=require("@opencode/plugin/gui"),u=require("solid-js"),xo=`<svg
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
`,So=`<svg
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
`,Co=`<svg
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
`,$o=`<svg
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
`,ko=`<svg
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
`;var Mo=e.template("<div class=overall-costs-models-tabs><button type=button></button><button type=button></button><button type=button></button><button type=button>"),_o=e.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),It=e.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),Ao=e.template("<span class=overall-costs-model-sub>in <!> · out "),To=e.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),Do=e.template('<button type=button class="overall-costs-row overall-costs-stats"><span class=overall-costs-lbl>'),Eo=e.template("<div class=overall-costs-models-tabs><button type=button></button><button type=button></button><button type=button>"),Io=e.template("<svg><text x=1 y=8 font-size=8.5 fill=rgba(240,240,244,0.42)></svg>",!1,!0,!1),Lo=e.template('<svg><polyline fill=none stroke=rgba(240,240,244,0.5) stroke-width=1.5 stroke-dasharray="3 3"></svg>',!1,!0,!1),Po=e.template("<svg height=110><line x1=0 y1=94.5 y2=94.5 stroke=rgba(255,255,255,0.14)>"),Ro=e.template("<svg><text y=106 text-anchor=middle></svg>",!1,!0,!1),Oo=e.template("<svg><rect></svg>",!1,!0,!1),Ho=e.template("<svg><circle r=1.7 fill=rgba(240,240,244,0.6)></svg>",!1,!0,!1),No=e.template("<svg><rect y=0 height=110 fill=transparent></svg>",!1,!0,!1),Fo=e.template("<span class=overall-costs-chart-more>+"),Bo=e.template("<div class=overall-costs-chart-models>"),zo=e.template("<span class=overall-costs-chart-model><span class=overall-costs-chart-dot></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>"),Uo=e.template('<span class=overall-costs-chart-model><span class=overall-costs-chart-dot style="background:rgba(240, 240, 244, 0.28)"></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>'),jo=e.template("<div class=overall-costs-chart-info>"),qo=e.template("<div class=overall-costs-chart-plot>"),ye=e.template("<button type=button class=overall-costs-chartbtn>"),Vo=e.template("<div class=overall-costs-models>"),Wo=e.template("<div><span>"),Go=e.template('<div class="overall-costs-row overall-costs-row--up"title="New release available on GitHub — click to open the releases page"><span class="overall-costs-lbl overall-costs-up-lbl">⬆ Update</span><span class=overall-costs-val>'),Yo=e.template("<div><span class=overall-costs-lbl></span><span class=overall-costs-val>"),Ko=e.template("<div>"),Zo=e.template("<div class=overall-costs-models style=position:fixed;top:auto;right:auto>"),Jo=e.template('<div class="overall-costs-models overall-costs-chart"style=position:fixed;right:auto>'),Xo=e.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),Qo=e.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const ts=new Set(["USD","EUR","GBP","JPY","CNY"]),es=(a,d)=>a==="USD"?k=>"$"+new Intl.NumberFormat(d??"de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(k,0)):k=>new Intl.NumberFormat(d??"de-DE",{style:"currency",currency:a}).format(Math.max(k,0)),xe="1.6.0",os="https://github.com/M-BSquared/OverAllCost/releases/latest",ss="https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest",Se="M-BSquared.overall-cost.update-check",Ce=z.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:ke.Schema.String}}}),$e=z.Ipc.define({id:"M-BSquared.overall-cost.open-external",methods:{open:{input:ke.Schema.String}}});async function G(a,d,k,M){const A=a,y=A.session?.stats??A.experimental?.session?.stats;if(typeof y!="function")throw new Error("session stats API not available");const I={};return d!==void 0&&(I.from=d),k!==void 0&&(I.to=k),M!==void 0&&(I.tools=M),y.call(A,Object.keys(I).length>0?I:void 0)}const ns=`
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
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  font-size: 10px;
  line-height: 14px;
  color: rgba(240, 240, 244, 0.6);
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
`,rs=z.Plugin.define({icons:{coins:xo,calendar:So,session:Co,bot:$o,chart:ko},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…","costs.chart.open":"Show history","costs.chart.toggle":"Stats","costs.chart.sum":"Sum","costs.chart.steps":"Steps","costs.chart.unavailable":"History not available"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…","costs.chart.open":"Verlauf anzeigen","costs.chart.toggle":"Statistik","costs.chart.sum":"Summe","costs.chart.steps":"Schritte","costs.chart.unavailable":"Verlauf nicht verfügbar"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.agents":"Agents","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…","costs.chart.open":"Voir l'historique","costs.chart.toggle":"Stats","costs.chart.sum":"Somme","costs.chart.steps":"Étapes","costs.chart.unavailable":"Historique indisponible"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…","costs.chart.open":"Ver historial","costs.chart.toggle":"Estadísticas","costs.chart.sum":"Suma","costs.chart.steps":"Pasos","costs.chart.unavailable":"Historial no disponible"}},setup(a){const d=a.options??{},k=d.debug===!0,M=d.debugShot==="total"||d.debugShot==="today"||d.debugShot==="week"||d.debugShot==="month"?d.debugShot:void 0,A=d.hideZero!==!1,y=t=>{if(k)try{const o=a.main(Ce).log(`${new Date().toISOString()} ${t}`);o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}},I=d.display==="card"?"card":d.display==="pill"?"pill":"auto",Lt=d.cardStyle==="table"?"table":"bar",Me=d.align==="left"?"left":"right",vt=typeof d.models=="number"&&d.models>=1?Math.floor(d.models):6,_e=d.tokens!==!1,Pt=typeof d.narrowWidth=="number"&&d.narrowWidth>=320?Math.floor(d.narrowWidth):1e3,ft=d.chart===!1?"off":d.chart==="buttons"?"buttons":d.chart==="header"?"header":"panel",Ae=ft==="buttons",Rt=t=>t>=1e9?(t/1e9).toFixed(2).replace(".",",")+"Mrd.":t>=1e6?(t/1e6).toFixed(1).replace(".",",")+"M":t>=1e3?(t/1e3).toFixed(t<1e4?1:0).replace(".",",")+"k":String(Math.round(t)),Ot=`overall-costs-card${Lt==="bar"?` overall-costs-card--bar${Me==="right"?" overall-costs-align-right":""}`:""}`,Ht=typeof d.currency=="string"&&ts.has(d.currency.toUpperCase())?d.currency.toUpperCase():"USD",Te=typeof d.numberLocale=="string"&&d.numberLocale.trim()?d.numberLocale.trim():void 0,O=es(Ht,Te),Nt=t=>{const o=/^v?(\d+)\.(\d+)\.(\d+)/.exec(String(t??"").trim());return o?[Number(o[1]),Number(o[2]),Number(o[3])]:void 0},De=(t,o)=>{const n=Nt(t),s=Nt(o);return!n||!s?!1:n[0]!==s[0]?n[0]>s[0]:n[1]!==s[1]?n[1]>s[1]:n[2]>s[2]},[ot,Ee]=u.createSignal(void 0);d.updateCheck!==!1&&(async()=>{try{let t,o=0;try{const n=JSON.parse(window.localStorage.getItem(Se)??"null");typeof n?.ts=="number"&&typeof n.tag=="string"&&Date.now()-n.ts<6*36e5&&(o=n.ts,t=n.tag)}catch{}if(!t||!o){const n=await fetch(ss,{headers:{Accept:"application/vnd.github+json"}});if(!n.ok)return;const s=await n.json();t=typeof s?.tag_name=="string"?s.tag_name:void 0,o=Date.now();try{window.localStorage.setItem(Se,JSON.stringify({ts:o,tag:t??""}))}catch{}}t&&De(t,xe)&&Ee(t),y(`update-check: lokal=${xe} remote=${t??"?"} → ${ot()??"aktuell"}`)}catch{}})();const Ie=()=>{try{a.main($e).open(os)}catch{}};y(`setup startet (id=${a.id}, display=${I}, cardStyle=${Lt}, currency=${Ht})`);const Le=new Set(["total","today","week","month","session","agents"]),st=["total","week","today","session","agents"],Ft=t=>{const o=[];for(const n of t){if(typeof n!="string")continue;const s=n.trim().toLowerCase();Le.has(s)&&!o.includes(s)&&o.push(s)}return o.length>0?o:st};let B;Array.isArray(d.barStats)?B=Ft(d.barStats):typeof d.barStats=="string"&&d.barStats.length>0?B=Ft(d.barStats.split(/[,\s]+/)):d.barStat==="weekly"?B=["week",...st.slice(2)]:d.barStat==="monthly"?B=["month",...st.slice(2)]:B=st;const[P,Pe]=u.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let Bt=!1;const[bt,Re]=u.createSignal(window.innerWidth<Pt),zt=()=>{Re(window.innerWidth<Pt),K(void 0),F()};window.addEventListener("resize",zt);const Oe=()=>I==="card"||I==="auto"&&!bt(),Ut=()=>I==="pill"||I==="auto"&&bt(),nt=()=>{const t=a.sessions.current?.();if(!t?.id)return;const n=t.server?.data?.session?.cost?.(t.id);return typeof n=="number"?n:void 0},wt=()=>{const t=a.sessions.current?.();if(!t?.id)return;const o=t.server?.data;if(typeof o?.session?.list!="function")return;const n=o.session.list()??[];let s=0,r=0;const l=[];for(const i of n)!i||i.parentID!==t.id||t.projectID&&i.projectID&&i.projectID!==t.projectID||(s+=1,typeof i.cost=="number"&&(r+=i.cost),i.agent&&s<=3&&l.push(i.agent));return{count:s,cost:r,agents:l}},yt=async()=>{try{const t=new Date;t.setHours(0,0,0,0);const o=new Date(t);o.setDate(t.getDate()-(t.getDay()+6)%7);const n=new Date(t.getFullYear(),t.getMonth(),1),[s,r,l,i]=await Promise.all([G(a.client),G(a.client,t.getTime()),G(a.client,o.getTime()),G(a.client,n.getTime())]),m=h=>h?.models??[];if(Pe({total:Number(s?.cost??0),today:Number(r?.cost??0),week:Number(l?.cost??0),month:Number(i?.cost??0),models:m(s),todayModels:m(r),weekModels:m(l),monthModels:m(i)}),!Bt){Bt=!0;const h=P(),p=nt();y(`stats ok: gesamt=${h.total.toFixed(2)} heute=${h.today.toFixed(2)} session=${p?.toFixed(2)??"?"} modelle=${(h.models??[]).length}`)}return!0}catch(t){return y(`stats FEHLER: ${t instanceof Error?t.message:String(t)}`),!1}};(async()=>{for(let t=0;t<12;t+=1){if(await yt())return;await new Promise(o=>setTimeout(o,5e3))}})();const He=setInterval(()=>{yt(),ee()},6e4);z.createKeyed(()=>a.servers.get("sidecar")?.data,t=>t?u.onCleanup(t.on("session.execution.succeeded",()=>{yt(),ee()})):void 0),a.add(z.Style,ns);const Ne=450,[Y,rt]=u.createSignal(!1),[at,K]=u.createSignal(void 0),[H,Z]=u.createSignal("total");let xt;const[J,jt]=u.createSignal(!1),N=()=>{window.clearTimeout(xt),J()&&jt(!1)},qt=()=>{N(),rt(!0)},X=(t,o,n)=>{if(N(),Z(t),n){Y()||y(`panel: öffnen (inline, tab=${t})`),K(void 0),rt(!0);return}const s=(o??void 0)?.getBoundingClientRect();if(!s){y("panel: öffnen ohne Anker — verweigert");return}const r=Math.max(8,Math.min(s.left,window.innerWidth-8-420));K({left:r,bottom:Math.max(8,window.innerHeight-s.top+12)}),Y()||y(`panel: öffnen (portal @r.top=${Math.round(s.top)}, left=${Math.round(s.left)}, tab=${t})`),window.setTimeout(()=>Et("open"),250),rt(!0)},Fe=()=>{M||(N(),jt(!0),xt=window.setTimeout(()=>{y("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),N(),rt(!1),K(void 0),L()&&F()},Ne))};u.onCleanup(()=>{N(),window.clearTimeout(xt),K(void 0)});const[L,Vt]=u.createSignal(!1),[R,Wt]=u.createSignal("today"),[U,j]=u.createSignal(void 0),[Be,Gt]=u.createSignal(!1),[ze,St]=u.createSignal(!1),[q,Yt]=u.createSignal([]),[Ct,lt]=u.createSignal(-1),$t=["rgb(255, 203, 107)","rgb(130, 170, 255)","rgb(183, 148, 244)","rgb(110, 197, 141)","rgb(240, 133, 120)","rgb(96, 200, 220)"],Kt="rgba(240, 240, 244, 0.28)",it="__other__",[ct,dt]=u.createSignal({items:[]}),Zt=()=>q().reduce((t,o)=>t+o.cost,0),kt=()=>q().reduce((t,o)=>t+o.steps,0),Mt=(t,o)=>o<=0?"0 %":`${String(Math.round(t/o*1e3)/10).replace(".",",")} %`,Ue=(t,o)=>t.length>o?`${t.slice(0,o-1)}…`:t,je=t=>t===it?Kt:ct().items.find(n=>n.name===t)?.color??Kt,qe=t=>{const o=Date.now(),n=new Date;n.setHours(0,0,0,0);const s=n.getFullYear(),r=n.getMonth(),l=n.getDate();if(t==="today"){const h=new Date,p=new Intl.DateTimeFormat(void 0,{hour:"2-digit",minute:"2-digit"}),g=new Intl.DateTimeFormat(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});return Array.from({length:12},(D,x)=>{const E=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+x),b=E.getTime(),$=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+x+1).getTime(),S=E.toDateString()===h.toDateString()?`${p.format(b)}–${p.format($)}`:`${g.format(b)}–${p.format($)}`;return{from:b,to:$,label:String(E.getHours()),info:S,future:b>=o}})}if(t==="week"){const h=new Date(s,r,l-(n.getDay()+6)%7),p=h.getFullYear(),g=h.getMonth(),D=h.getDate(),x=new Intl.DateTimeFormat(void 0,{weekday:"short"}),E=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:7},(b,$)=>{const S=new Date(p,g,D+$).getTime(),c=new Date(p,g,D+$+1).getTime();return{from:S,to:c,label:x.format(S),info:E.format(S),future:S>=o}})}const i=new Date(s,r+1,0).getDate(),m=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:i},(h,p)=>{const g=new Date(s,r,1+p).getTime(),D=new Date(s,r,2+p).getTime();return{from:g,to:D,label:String(1+p),info:m.format(g),future:g>=o}})},Jt=t=>{const o=new Map;for(const n of Array.isArray(t)?t:[]){const s=n?.model?.id;!s||typeof n?.cost!="number"||o.set(s,(o.get(s)??0)+Math.max(n.cost,0))}return[...o].map(([n,s])=>({name:n,cost:s})).sort((n,s)=>s.cost-n.cost)},Xt=new Map,Ve=async(t,o,n,s=!1)=>{const r=Xt.get(t);if(r&&r.expires>Date.now()&&!(s&&r.expires!==Number.POSITIVE_INFINITY))return r;try{const l=await G(a.client,t,o,n?"none":void 0),i={cost:Number(l?.cost??0),steps:Number(l?.steps??0),models:Jt(l?.models),expires:o<=Date.now()?Number.POSITIVE_INFINITY:Date.now()+6e4};return Xt.set(t,i),i}catch{return}},Qt=new Map,We=async(t,o=!1)=>{const n=Qt.get(t);if(n&&n.expires>Date.now()&&!o)return n;try{const s=await G(a.client,t),r={cost:Number(s?.cost??0),steps:Number(s?.steps??0),models:Jt(s?.models),expires:Date.now()+6e4};return Qt.set(t,r),r}catch{return}};let V;const Ge=async()=>{if(V)return V;const t=Date.now()-1,o=t-1;for(const n of[!0,!1])try{const s=await G(a.client,o,t,n?"none":void 0);if(Number(s?.range?.from)===o&&Number(s?.range?.to)===t)return V=n?"window":"window-notools",y(`chart: Fenster-Modus aktiv (${V})`),V}catch{}return V="cum",y("chart: to-Fenster nicht unterstützt — kumulativer Fallback"),V},Ye=async(t,o,n)=>{const s=new Array(t.length);let r=0;const l=async()=>{for(;;){const i=r;if(i>=t.length)return;r+=1,s[i]=await n(t[i])}};return await Promise.all(Array.from({length:Math.min(Math.max(o,1),t.length)},l)),s};let W=0,te=0;const _t=async(t,o=!1)=>{const n=++W;te=Date.now(),Gt(!0),St(!1);try{const s=qe(t),r=s.filter(c=>!c.future);if(r.length===0){n===W&&(Yt(s.map(c=>({label:c.label,info:c.info,cost:0,steps:0,parts:[]}))),dt({items:[]}));return}const l=await Ge(),i=await Ye(r,6,c=>l==="cum"?We(c.from,o):Ve(c.from,c.to,l==="window",o));if(n!==W)return;if(i.every(c=>c===void 0)){St(!0),dt({items:[]}),y(`chart(${t}): stats nicht abrufbar`);return}const m=(c,w)=>{const C=new Map;for(const v of c??[])C.set(v.name,v.cost);for(const v of w??[])C.set(v.name,(C.get(v.name)??0)-v.cost);return[...C].map(([v,f])=>({name:v,cost:Math.max(f,0)})).sort((v,f)=>f.cost-v.cost)},h=s.map((c,w)=>{if(w>=r.length)return{label:c.label,info:c.info,cost:0,steps:0,models:[]};const C=i[w];if(l==="cum"){const v=w+1<r.length?i[w+1]:void 0;return{label:c.label,info:c.info,cost:Math.max((C?.cost??0)-(v?.cost??0),0),steps:Math.max((C?.steps??0)-(v?.steps??0),0),models:m(C?.models,v?.models)}}return{label:c.label,info:c.info,cost:C?.cost??0,steps:C?.steps??0,models:C?.models??[]}});if(n!==W)return;const p=new Map;let g=0;for(const c of h){for(const w of c.models)p.set(w.name,(p.get(w.name)??0)+w.cost);g+=c.cost}const D=[...p].filter(([,c])=>c>0).sort((c,w)=>w[1]-c[1]),x=D.slice(0,$t.length).map(([c,w],C)=>({name:c,color:$t[C],cost:w,share:Mt(w,g)})),E=D.slice($t.length).reduce((c,[,w])=>c+w,0),b={items:x,other:E>0?{cost:E,share:Mt(E,g)}:void 0},$=new Set(x.map(c=>c.name)),S=h.map(c=>{const w=new Map(c.models.map(f=>[f.name,f.cost])),C=x.map(f=>({name:f.name,cost:Math.max(w.get(f.name)??0,0)})).filter(f=>f.cost>1e-9),v=c.models.reduce((f,_)=>f+($.has(_.name)?0:_.cost),0);return v>1e-9&&C.push({name:it,cost:v}),{label:c.label,info:c.info,cost:c.cost,steps:c.steps,parts:C}});if(n!==W)return;dt(b),Yt(S),y(`chart(${t}): ${r.length}/${s.length} Buckets (${l}), Summe=${S.reduce((c,w)=>c+w.cost,0).toFixed(2)}, Modelle=${x.length}${b.other?"+weitere":""}`)}catch(s){n===W&&(St(!0),dt({items:[]})),y(`chart(${t}) FEHLER: ${s instanceof Error?s.message:String(s)}`)}finally{n===W&&Gt(!1)}},ee=()=>{L()&&(Date.now()-te<3e3||_t(R(),!0))},Q=t=>{if(t==="week")return 7;if(t==="today")return 12;const o=new Date;return o.setHours(0,0,0,0),new Date(o.getFullYear(),o.getMonth()+1,0).getDate()},oe=t=>t<=7?44:t<=12?28:12,tt=t=>oe(t)*t+26,ut=4,se=208,Ke=()=>document.querySelector(".overall-costs-models:not(.overall-costs-chart)"),Ze=(t,o)=>{const n=Ke()?.getBoundingClientRect();if(n){const l=Math.max(8,n.left-tt(Q(t))-ut);return n.bottom-n.top>=se?j({left:l,top:n.top,bottom:null,flushBottom:n.bottom,anchorLeft:n.left}):j({left:l,top:null,bottom:window.innerHeight-n.bottom,flushBottom:n.bottom,anchorLeft:n.left}),!0}const s=o?.closest?.(".overall-costs-card"),r=(s??o)?.getBoundingClientRect();return r?(s?.classList.contains("overall-costs-card--bar")?j({left:10,top:null,bottom:Math.max(8,window.innerHeight-r.top+8)}):r.bottom-r.top>=se?j({left:Math.max(8,r.left-tt(Q(t))-ut),top:r.top,bottom:null,flushBottom:r.bottom,anchorLeft:r.left}):j({left:Math.max(8,r.left-tt(Q(t))-ut),top:null,bottom:window.innerHeight-r.bottom,flushBottom:r.bottom,anchorLeft:r.left}),!0):!1};let et;const At=()=>{const t=U();if(!t)return;let{left:o,top:n,bottom:s}=t;if(t.anchorLeft!==void 0&&(o=Math.max(8,t.anchorLeft-tt(Q(R()))-ut)),n!==null&&t.flushBottom!==void 0){const r=document.querySelector(".overall-costs-chart");if(r){const l=r.getBoundingClientRect().height;n+l>t.flushBottom+1&&(n=null,s=window.innerHeight-t.flushBottom)}}(o!==t.left||n!==t.top||s!==t.bottom)&&j({...t,left:o,top:n,bottom:s})},ht=(t,o)=>{if(Wt(t),!Ze(t,o)){y("chart: öffnen ohne Anker — verweigert");return}N(),lt(-1),Vt(!0),y(`chart: öffnen (${t})`),_t(t,!0),queueMicrotask(At)},F=()=>{Vt(!1),j(void 0),lt(-1),et?.disconnect()},ne=()=>{const t=H();return t==="week"||t==="month"||t==="today"?t:R()},Je=()=>{L()||ht(ne())},Xe=()=>{L()?F():ht(ne())},Qe=(t,o)=>{L()&&R()===t?F():ht(t,o)},to=t=>{L()?F():ht(R(),t)},Tt=t=>{t!==R()&&(Wt(t),_t(t,!0))},mt=t=>{const o=t==="today"?P().todayModels:t==="week"?P().weekModels:t==="month"?P().monthModels:P().models,n=new Map;for(const s of o??[]){const r=String(s?.model?.id??"?"),l=n.get(r)??{id:r,cost:0,input:0,output:0};typeof s?.cost=="number"&&(l.cost+=s.cost);const i=s?.tokens;typeof i?.input=="number"&&(l.input+=i.input),typeof i?.output=="number"&&(l.output+=i.output),n.set(r,l)}return[...n.values()].sort((s,r)=>r.cost-s.cost)},eo=()=>(()=>{var t=Mo(),o=t.firstChild,n=o.nextSibling,s=n.nextSibling,r=s.nextSibling;return o.$$click=()=>Z("total"),e.insert(o,()=>a.t("costs.total")),n.$$click=()=>Z("month"),e.insert(n,()=>a.t("costs.month")),s.$$click=()=>Z("week"),e.insert(s,()=>a.t("costs.week")),r.$$click=()=>Z("today"),e.insert(r,()=>a.t("costs.today")),e.effect(l=>{var i=H()==="total",m=H()==="month",h=H()==="week",p=H()==="today";return i!==l.e&&e.setAttribute(o,"data-active",l.e=i),m!==l.t&&e.setAttribute(n,"data-active",l.t=m),h!==l.a&&e.setAttribute(s,"data-active",l.a=h),p!==l.o&&e.setAttribute(r,"data-active",l.o=p),l},{e:void 0,t:void 0,a:void 0,o:void 0}),t})(),oo=()=>e.createComponent(u.Show,{get when(){return mt(H()).length>0},get fallback(){return(()=>{var t=It(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(u.For,{get each(){return mt(H()).slice(0,vt)},children:t=>(()=>{var o=To(),n=o.firstChild,s=n.firstChild,r=n.nextSibling;return e.insert(s,()=>t.id),e.insert(n,e.createComponent(u.Show,{get when(){return _e&&t.input+t.output>0},get children(){var l=Ao(),i=l.firstChild,m=i.nextSibling;return m.nextSibling,e.insert(l,()=>Rt(t.input),m),e.insert(l,()=>Rt(t.output),null),l}}),null),e.insert(r,()=>O(t.cost)),o})()}),e.createComponent(u.Show,{get when(){return mt(H()).length>vt},get children(){var t=_o(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>mt(H()).length-vt,s),e.insert(o,()=>a.t("costs.models.more"),null),t}})]}}),re=()=>[e.createComponent(eo,{}),e.createComponent(oo,{}),e.createComponent(u.Show,{when:ft==="panel",get children(){var t=Do(),o=t.firstChild;return t.$$click=()=>Xe(),t.addEventListener("mouseenter",()=>Je()),e.insert(t,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"}),o),e.insert(o,()=>a.t("costs.chart.toggle")),e.effect(n=>{var s=a.t("costs.chart.open"),r=a.t("costs.chart.open"),l=L();return s!==n.e&&e.setAttribute(t,"title",n.e=s),r!==n.t&&e.setAttribute(t,"aria-label",n.t=r),l!==n.a&&e.setAttribute(t,"data-active",n.a=l),n},{e:void 0,t:void 0,a:void 0}),t}})],so=()=>(()=>{var t=Eo(),o=t.firstChild,n=o.nextSibling,s=n.nextSibling;return o.$$click=()=>Tt("today"),e.insert(o,()=>a.t("costs.today")),n.$$click=()=>Tt("week"),e.insert(n,()=>a.t("costs.week")),s.$$click=()=>Tt("month"),e.insert(s,()=>a.t("costs.month")),e.effect(r=>{var l=R()==="today",i=R()==="week",m=R()==="month";return l!==r.e&&e.setAttribute(o,"data-active",r.e=l),i!==r.t&&e.setAttribute(n,"data-active",r.t=i),m!==r.a&&e.setAttribute(s,"data-active",r.a=m),r},{e:void 0,t:void 0,a:void 0}),t})(),no=t=>{const o=t.rows,n=o.length;if(n===0)return[];const s=oe(n),r=Math.max(4,s-(n<=7?10:n<=12?6:5)),l=12,i=82,m=l+i,h=s*n,p=m+16,g=Math.max(...o.map(x=>x.cost),0),D=Math.max(...o.map(x=>x.steps),0);return(()=>{var x=Po(),E=x.firstChild;return e.setAttribute(x,"width",h),e.setAttribute(x,"viewBox",`0 0 ${h} ${p}`),e.insert(x,e.createComponent(u.Show,{when:g>0,get children(){var b=Io();return e.insert(b,()=>O(g)),b}}),E),e.setAttribute(E,"x2",h),e.insert(x,e.createComponent(u.For,{each:o,children:(b,$)=>{const S=g>0&&b.cost>0?Math.max(b.cost/g*i,2):0,c=b.parts.length>0?b.parts:[{name:it,cost:b.cost}],w=b.cost>0?b.cost:1,C=[];{let v=0;for(let f=0;f<c.length;f++){const _=f===c.length-1?Math.max(S-v,0):c[f].cost/w*S;C.push({name:c[f].name,y:m-v-_,h:_}),v+=_}}return[e.createComponent(u.For,{each:C,children:(v,f)=>(()=>{var _=Oo();return e.setAttribute(_,"width",r),e.effect(T=>{var me=$()*s+(s-r)/2,pe=v.y,ge=Math.max(v.h,1),ve=f()===C.length-1?n<=12?2.5:1:0,fe=je(v.name),be=Ct()===$()?1:.85;return me!==T.e&&e.setAttribute(_,"x",T.e=me),pe!==T.t&&e.setAttribute(_,"y",T.t=pe),ge!==T.a&&e.setAttribute(_,"height",T.a=ge),ve!==T.o&&e.setAttribute(_,"rx",T.o=ve),fe!==T.i&&e.setAttribute(_,"fill",T.i=fe),be!==T.n&&e.setAttribute(_,"opacity",T.n=be),T},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),_})()}),(()=>{var v=Ro();return e.setAttribute(v,"font-size",n<=12?"9.5":"8.5"),e.insert(v,()=>b.label),e.effect(f=>{var _=$()*s+s/2,T=Ct()===$()?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.5)";return _!==f.e&&e.setAttribute(v,"x",f.e=_),T!==f.t&&e.setAttribute(v,"fill",f.t=T),f},{e:void 0,t:void 0}),v})()]}}),null),e.insert(x,e.createComponent(u.Show,{when:D>0,get children(){return[(()=>{var b=Lo();return e.effect(()=>e.setAttribute(b,"points",o.map(($,S)=>`${S*s+s/2},${m-3-$.steps/D*(i-8)}`).join(" "))),b})(),e.createComponent(u.For,{each:o,children:(b,$)=>(()=>{var S=Ho();return e.effect(c=>{var w=$()*s+s/2,C=m-3-b.steps/D*(i-8);return w!==c.e&&e.setAttribute(S,"cx",c.e=w),C!==c.t&&e.setAttribute(S,"cy",c.t=C),c},{e:void 0,t:void 0}),S})()})]}}),null),e.insert(x,e.createComponent(u.For,{each:o,children:(b,$)=>(()=>{var S=No();return S.addEventListener("mouseleave",()=>lt(-1)),S.addEventListener("mouseenter",()=>lt($())),e.setAttribute(S,"width",s),e.effect(()=>e.setAttribute(S,"x",$()*s)),S})()}),null),x})()},ae=3,ro=()=>{const t=()=>ct().items.slice(ae),o=()=>t().map(n=>`${n.name} · ${O(n.cost)} · ${n.share}`).join(`
`);return(()=>{var n=Bo();return e.insert(n,e.createComponent(u.For,{get each(){return ct().items.slice(0,ae)},children:s=>(()=>{var r=zo(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return e.insert(i,()=>s.name),e.insert(m,()=>s.share),e.effect(h=>{var p=`${s.name} · ${O(s.cost)} · ${s.share}`,g=s.color;return p!==h.e&&e.setAttribute(r,"title",h.e=p),g!==h.t&&e.setStyleProperty(l,"background",h.t=g),h},{e:void 0,t:void 0}),r})()}),null),e.insert(n,e.createComponent(u.Show,{get when(){return ct().other},keyed:!0,children:s=>(()=>{var r=Uo(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return e.insert(i,()=>a.t("costs.models.more")),e.insert(m,()=>s.share),e.effect(()=>e.setAttribute(r,"title",`${a.t("costs.models.more")} · ${O(s.cost)} · ${s.share}`)),r})()}),null),e.insert(n,e.createComponent(u.Show,{get when(){return t().length>0},get children(){var s=Fo();return s.firstChild,e.insert(s,()=>t().length,null),e.effect(()=>e.setAttribute(s,"title",o())),s}}),null),n})()},ao=()=>{const t=()=>{if(Be()&&q().length===0)return a.t("costs.loading");const o=Ct(),n=o>=0?q()[o]:void 0;if(n){const r=[...n.parts].sort((m,h)=>h.cost-m.cost)[0],l=r&&r.name!==it?`${Ue(r.name,22)} ${Mt(r.cost,n.cost)}`:"",i=l?` · ${l}`:"";return`${n.info} · ${O(n.cost)} · ${n.steps} ${a.t("costs.chart.steps")}${i}`}const s=kt()>0?` · ${kt()} ${a.t("costs.chart.steps")}`:"";return`${a.t("costs.chart.sum")} ${O(Zt())}${s}`};return(()=>{var o=jo();return e.insert(o,t),o})()},lo=()=>[e.createComponent(so,{}),e.createComponent(u.Show,{get when(){return!ze()},get fallback(){return(()=>{var t=It(),o=t.firstChild;return e.insert(o,()=>a.t("costs.chart.unavailable")),t})()},get children(){return[(()=>{var t=qo();return e.insert(t,e.createComponent(u.Show,{get when(){return q().length===0||Zt()===0&&kt()===0},get fallback(){return e.createComponent(u.Show,{get when(){return q()},keyed:!0,children:o=>e.createComponent(no,{rows:o})})},get children(){var o=It(),n=o.firstChild;return e.insert(n,(()=>{var s=e.memo(()=>q().length===0);return()=>s()?a.t("costs.loading"):a.t("costs.models.none")})()),o}})),t})(),e.createComponent(ro,{}),e.createComponent(ao,{})]}})],io=(t,o)=>{const s=[];for(const r of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])s.push(r.getBoundingClientRect());return s.some(r=>t>=r.left-12&&t<=r.right+12&&o>=r.top-12&&o<=r.bottom+12)},le=t=>{if(!M){if(!Y()&&!at()&&!L()){N();return}if(io(t.clientX,t.clientY)){N();return}J()||Fe()}};document.addEventListener("mousemove",le),u.onCleanup(()=>{document.removeEventListener("mousemove",le),N()});const ie=t=>(()=>{var o=Wo(),n=o.firstChild;return o.addEventListener("mouseenter",s=>{t.inline?X("total",void 0,!0):X("total",s.currentTarget)}),e.insert(o,e.createComponent(a.ui.Icon,{get name(){return a.icons.coins},size:"small"}),n),e.insert(n,()=>a.t("costs.title")),e.insert(o,e.createComponent(u.Show,{when:ft==="header",get children(){var s=ye();return s.$$click=r=>{r.stopPropagation(),to(r.currentTarget)},e.insert(s,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(r=>{var l=a.t("costs.chart.open"),i=a.t("costs.chart.open"),m=L();return l!==r.e&&e.setAttribute(s,"title",r.e=l),i!==r.t&&e.setAttribute(s,"aria-label",r.t=i),m!==r.a&&e.setAttribute(s,"data-active",r.a=m),r},{e:void 0,t:void 0,a:void 0}),s}}),null),e.insert(o,e.createComponent(u.Show,{get when(){return e.memo(()=>!!t.inline)()&&Y()},get children(){var s=Vo();return s.addEventListener("mouseenter",()=>qt()),e.insert(s,e.createComponent(re,{})),e.effect(()=>e.setAttribute(s,"data-fading",J()?"true":void 0)),s}}),null),e.effect(()=>e.className(o,"overall-costs-head"+(t.up?" overall-costs-head--up":"")+(t.side?" overall-costs-head--side":""))),o})(),co={total:a.icons.coins,today:a.icons.calendar,week:a.icons.calendar,month:a.icons.calendar,session:a.icons.session,agents:a.icons.bot},uo={total:a.t("costs.total"),today:a.t("costs.today"),week:a.t("costs.week"),month:a.t("costs.month"),session:a.t("costs.session"),agents:a.t("costs.agents")},Dt=t=>{if(t==="total")return Math.max(P().total,0);if(t==="today")return Math.max(P().today,0);if(t==="week")return Math.max(P().week,0);if(t==="month")return Math.max(P().month,0);if(t==="session"){const n=nt();return typeof n=="number"?n:0}const o=wt();return o&&o.cost>0?o.cost:0},ho=t=>{if(!A)return!0;if(t==="agents"){const o=wt();return o!==void 0&&o.count>0&&o.cost>0}return t==="session"?nt()!==void 0:Dt(t)>0},mo=()=>B.filter(ho),ce=()=>mo().length>0||ot()!==void 0;function de(t={}){const o=()=>wt(),n=()=>{if(!A)return B;const s=o();return B.filter(r=>r==="agents"?s!==void 0&&s.count>0&&s.cost>0:r==="session"?nt()!==void 0:Dt(r)>0)};return[e.createComponent(u.For,{get each(){return n()},children:s=>{const r=s==="total"||s==="today"||s==="week"||s==="month"?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:i=>{t.inline?X(s,void 0,!0):X(s,i.currentTarget)}}:{class:"overall-costs-row"},l=s==="today"||s==="week"||s==="month";return(()=>{var i=Yo(),m=i.firstChild,h=m.nextSibling;return e.spread(i,r,!1,!0),e.insert(i,e.createComponent(a.ui.Icon,{get name(){return co[s]},size:"small"}),m),e.insert(m,()=>uo[s],null),e.insert(m,(()=>{var p=e.memo(()=>s==="agents"&&(o()?.count??0)>1);return()=>p()?` (${o()?.count})`:""})(),null),e.insert(h,()=>O(Dt(s))),e.insert(i,e.createComponent(u.Show,{when:Ae&&l,get children(){var p=ye();return p.$$click=g=>{g.stopPropagation(),Qe(s,g.currentTarget)},e.insert(p,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(g=>{var D=a.t("costs.chart.open"),x=a.t("costs.chart.open"),E=L()&&R()===s;return D!==g.e&&e.setAttribute(p,"title",g.e=D),x!==g.t&&e.setAttribute(p,"aria-label",g.t=x),E!==g.a&&e.setAttribute(p,"data-active",g.a=E),g},{e:void 0,t:void 0,a:void 0}),p}}),null),i})()}}),e.createComponent(u.Show,{get when(){return e.memo(()=>!!t.showUpdate)()&&ot()},get children(){var s=Go(),r=s.firstChild,l=r.nextSibling;return s.$$click=Ie,e.insert(l,ot),s}})]}const[po,pt]=u.createSignal(!1),ue=t=>{if(t.key==="Escape"){if(L()){F();return}pt(!1)}};document.addEventListener("keydown",ue,!0);const he=t=>{if(!L())return;const o=t.target;o&&typeof o.closest=="function"&&o.closest(".overall-costs-card, .overall-costs-models")||F()};document.addEventListener("mousedown",he),u.onCleanup(()=>{document.removeEventListener("keydown",ue,!0),document.removeEventListener("mousedown",he),F(),pt(!1)}),a.add(z.Slot,()=>Oe()?{at:"window.bottom",order:20,render:()=>[e.createComponent(u.Show,{get when(){return P().total>=0},get fallback(){return(()=>{var t=Xo(),o=t.firstChild,n=o.firstChild;return e.className(t,Ot),e.insert(n,()=>a.t("costs.loading")),t})()},get children(){return e.createComponent(u.Show,{get when(){return ce()},get children(){var t=Ko();return e.className(t,Ot),e.insert(t,e.createComponent(ie,{up:!0}),null),e.insert(t,e.createComponent(de,{showUpdate:!0}),null),t}})}}),e.createComponent(u.Show,{get when(){return at()},get children(){return e.createComponent(e.Portal,{get children(){var t=Zo();return t.addEventListener("mouseenter",()=>{Y()||y("panel: mouseenter NACH hide — Race erkannt"),qt()}),e.insert(t,e.createComponent(re,{})),e.effect(o=>{var n=J()?"true":void 0,s=`${at().left}px`,r=`${at().bottom}px`;return n!==o.e&&e.setAttribute(t,"data-fading",o.e=n),s!==o.t&&e.setStyleProperty(t,"left",o.t=s),r!==o.a&&e.setStyleProperty(t,"bottom",o.a=r),o},{e:void 0,t:void 0,a:void 0}),t}})}}),e.createComponent(u.Show,{get when(){return e.memo(()=>!!L())()&&U()},get children(){return e.createComponent(e.Portal,{get children(){var t=Jo();return e.use(o=>{et?.disconnect(),!et&&typeof ResizeObserver<"u"&&(et=new ResizeObserver(()=>At())),et?.observe(o),queueMicrotask(At)},t),e.insert(t,e.createComponent(lo,{})),e.effect(o=>{var n=J()?"true":void 0,s=`${U().left}px`,r=`${tt(Q(R()))}px`,l=U().top===null?"auto":`${U().top}px`,i=U().bottom===null?"auto":`${U().bottom}px`;return n!==o.e&&e.setAttribute(t,"data-fading",o.e=n),s!==o.t&&e.setStyleProperty(t,"left",o.t=s),r!==o.a&&e.setStyleProperty(t,"width",o.a=r),l!==o.o&&e.setStyleProperty(t,"top",o.o=l),i!==o.i&&e.setStyleProperty(t,"bottom",o.i=i),o},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),t}})}})]}:void 0),a.add(z.ComposerPill,()=>{if(Ut())return{id:"overall",order:60,show:t=>{const o=P();if(!(o.total<0)&&ce())return{icon:a.icons.coins,label:`${O(o.total)}`,title:a.t("costs.summary.title"),run:()=>pt(n=>!n)}}}}),a.add(z.Slot,()=>Ut()?{at:"window.bottom",order:21,render:()=>e.createComponent(u.Show,{get when(){return po()},get children(){return e.createComponent(e.Portal,{get children(){var t=Qo(),o=t.firstChild;return t.$$click=()=>{pt(!1),F()},o.$$click=n=>n.stopPropagation(),e.insert(o,e.createComponent(ie,{side:!0,inline:!0}),null),e.insert(o,e.createComponent(de,{inline:!0,showUpdate:!0}),null),t}})}})}:void 0),y("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const Et=t=>{try{const o=[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")],n=o.map((s,r)=>{const l=s.getBoundingClientRect(),i=getComputedStyle(s),m=s.firstElementChild;return`#${r} ${Math.round(l.width)}x${Math.round(l.height)}@(${Math.round(l.x)},${Math.round(l.y)}) justify=${i.justifyContent} firstX=${m?Math.round(m.getBoundingClientRect().x):"?"} text="${(s.textContent??"").slice(0,50)}"`}).join(" ; ");y(`DOM[${t}]: ${o.length} Karte(n): ${n||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${bt()} modus=${I}`)}catch(o){y(`DOM[${t}]: Messung fehlerhaft: ${o instanceof Error?o.message:String(o)}`)}};return k&&(window.setTimeout(()=>Et("4s"),4e3),window.setTimeout(()=>Et("12s"),12e3),M&&window.setTimeout(()=>{const t=document.querySelector(".overall-costs-head");t?X(M,t):y("shot: kein Kopf-Element gefunden")},4e3)),u.onCleanup(()=>window.removeEventListener("resize",zt)),()=>clearInterval(He)},main(a){if(a.provide($e,{open:M=>{try{const A=String(M??"");if(!/^https:\/\/github\.com\/M-BSquared\/OverAllCost/.test(A))return;import("node:child_process").then(y=>{const I=process.platform==="darwin"?"open":"xdg-open";y.spawn(I,[A],{detached:!0,stdio:"ignore"}).unref()})}catch{}}}),(a.options??{}).debug!==!0)return;const d="/tmp/opencode/overall-costs-eval.log",k="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then(M=>{M.appendFileSync(d,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then(M=>{M.appendFileSync(k,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}a.provide(Ce,{log:M=>{try{import("node:fs").then(A=>{A.appendFileSync(k,`${M}
`)})}catch{}}})}});e.delegateEvents(["click"]);exports.default=rs;
