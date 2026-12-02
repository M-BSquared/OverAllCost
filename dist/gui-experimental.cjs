"use strict";var vo=Object.create;var xe=Object.defineProperty;var fo=Object.getOwnPropertyDescriptor;var bo=Object.getOwnPropertyNames;var wo=Object.getPrototypeOf,yo=Object.prototype.hasOwnProperty;var xo=(a,d,k,M)=>{if(d&&typeof d=="object"||typeof d=="function")for(let _ of bo(d))!yo.call(a,_)&&_!==k&&xe(a,_,{get:()=>d[_],enumerable:!(M=fo(d,_))||M.enumerable});return a};var ft=(a,d,k)=>(k=a!=null?vo(wo(a)):{},xo(d||!a||!a.__esModule?xe(k,"default",{value:a,enumerable:!0}):k,a));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const e=require("solid-js/web"),_e=require("effect"),j=require("@opencode/plugin/gui"),u=require("solid-js"),So=`<svg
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
`,Co=`<svg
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
`,$o=`<svg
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
`,ko=`<svg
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
`,Mo=`<svg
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
`;var _o=e.template("<div class=overall-costs-models-tabs><button type=button></button><button type=button></button><button type=button></button><button type=button>"),Ao=e.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),Pt=e.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),To=e.template("<span class=overall-costs-model-sub>in <!> · out "),Do=e.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),Eo=e.template('<button type=button class="overall-costs-row overall-costs-stats"><span class=overall-costs-lbl>'),Io=e.template("<div class=overall-costs-models-tabs><button type=button></button><button type=button></button><button type=button>"),Lo=e.template("<svg><text x=1 y=8 font-size=8.5 fill=rgba(240,240,244,0.42)></svg>",!1,!0,!1),Po=e.template('<svg><polyline fill=none stroke=rgba(240,240,244,0.5) stroke-width=1.5 stroke-dasharray="3 3"></svg>',!1,!0,!1),Ro=e.template("<svg height=110><line x1=0 y1=94.5 y2=94.5 stroke=rgba(255,255,255,0.14)>"),Oo=e.template("<svg><text y=106 text-anchor=middle></svg>",!1,!0,!1),Ho=e.template("<svg><rect></svg>",!1,!0,!1),No=e.template("<svg><circle r=1.7 fill=rgba(240,240,244,0.6)></svg>",!1,!0,!1),Fo=e.template("<svg><rect y=0 height=110 fill=transparent></svg>",!1,!0,!1),Bo=e.template("<span class=overall-costs-chart-more>+"),zo=e.template("<div class=overall-costs-chart-models>"),Uo=e.template("<span class=overall-costs-chart-model><span class=overall-costs-chart-dot></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>"),jo=e.template('<span class=overall-costs-chart-model><span class=overall-costs-chart-dot style="background:rgba(240, 240, 244, 0.28)"></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>'),qo=e.template("<div class=overall-costs-chart-info>"),Vo=e.template("<div class=overall-costs-chart-plot>"),Se=e.template("<button type=button class=overall-costs-chartbtn>"),Wo=e.template("<div class=overall-costs-models>"),Go=e.template("<div><span>"),Yo=e.template('<div class="overall-costs-row overall-costs-row--up"title="New release available on GitHub — click to open the releases page"><span class="overall-costs-lbl overall-costs-up-lbl">⬆ Update</span><span class=overall-costs-val>'),Ko=e.template("<div><span class=overall-costs-lbl></span><span class=overall-costs-val>"),Zo=e.template("<div>"),Jo=e.template("<div class=overall-costs-models style=position:fixed;top:auto;right:auto>"),Xo=e.template('<div class="overall-costs-models overall-costs-chart"style=position:fixed;right:auto>'),Qo=e.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),ts=e.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const es=new Set(["USD","EUR","GBP","JPY","CNY"]),os=(a,d)=>a==="USD"?k=>"$"+new Intl.NumberFormat(d??"de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(k,0)):k=>new Intl.NumberFormat(d??"de-DE",{style:"currency",currency:a}).format(Math.max(k,0)),Ce="1.6.0",ss="https://github.com/M-BSquared/OverAllCost/releases/latest",ns="https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest",$e="M-BSquared.overall-cost.update-check",ke=j.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:_e.Schema.String}}}),Me=j.Ipc.define({id:"M-BSquared.overall-cost.open-external",methods:{open:{input:_e.Schema.String}}});async function K(a,d,k,M){const _=a,b=_.session?.stats??_.experimental?.session?.stats;if(typeof b!="function")throw new Error("session stats API not available");const L={};return d!==void 0&&(L.from=d),k!==void 0&&(L.to=k),M!==void 0&&(L.tools=M),b.call(_,Object.keys(L).length>0?L:void 0)}const rs=`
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
`,as=j.Plugin.define({icons:{coins:So,calendar:Co,session:$o,bot:ko,chart:Mo},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…","costs.chart.open":"Show history","costs.chart.toggle":"Stats","costs.chart.sum":"Sum","costs.chart.steps":"Steps","costs.chart.unavailable":"History not available"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…","costs.chart.open":"Verlauf anzeigen","costs.chart.toggle":"Statistik","costs.chart.sum":"Summe","costs.chart.steps":"Schritte","costs.chart.unavailable":"Verlauf nicht verfügbar"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.agents":"Agents","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…","costs.chart.open":"Voir l'historique","costs.chart.toggle":"Stats","costs.chart.sum":"Somme","costs.chart.steps":"Étapes","costs.chart.unavailable":"Historique indisponible"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…","costs.chart.open":"Ver historial","costs.chart.toggle":"Estadísticas","costs.chart.sum":"Suma","costs.chart.steps":"Pasos","costs.chart.unavailable":"Historial no disponible"}},setup(a){const d=a.options??{},k=d.debug===!0,M=d.debugShot==="total"||d.debugShot==="today"||d.debugShot==="week"||d.debugShot==="month"?d.debugShot:void 0,_=d.hideZero!==!1,b=t=>{if(k)try{const o=a.main(ke).log(`${new Date().toISOString()} ${t}`);o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}},L=d.display==="card"?"card":d.display==="pill"?"pill":"auto",Rt=d.cardStyle==="table"?"table":"bar",Ae=d.align==="left"?"left":"right",bt=typeof d.models=="number"&&d.models>=1?Math.floor(d.models):6,Te=d.tokens!==!1,Ot=typeof d.narrowWidth=="number"&&d.narrowWidth>=320?Math.floor(d.narrowWidth):1e3,wt=d.chart===!1?"off":d.chart==="buttons"?"buttons":d.chart==="header"?"header":"panel",De=wt==="buttons",Ht=t=>t>=1e9?(t/1e9).toFixed(2).replace(".",",")+"Mrd.":t>=1e6?(t/1e6).toFixed(1).replace(".",",")+"M":t>=1e3?(t/1e3).toFixed(t<1e4?1:0).replace(".",",")+"k":String(Math.round(t)),Nt=`overall-costs-card${Rt==="bar"?` overall-costs-card--bar${Ae==="right"?" overall-costs-align-right":""}`:""}`,Ft=typeof d.currency=="string"&&es.has(d.currency.toUpperCase())?d.currency.toUpperCase():"USD",Ee=typeof d.numberLocale=="string"&&d.numberLocale.trim()?d.numberLocale.trim():void 0,N=os(Ft,Ee),Bt=t=>{const o=/^v?(\d+)\.(\d+)\.(\d+)/.exec(String(t??"").trim());return o?[Number(o[1]),Number(o[2]),Number(o[3])]:void 0},Ie=(t,o)=>{const n=Bt(t),s=Bt(o);return!n||!s?!1:n[0]!==s[0]?n[0]>s[0]:n[1]!==s[1]?n[1]>s[1]:n[2]>s[2]},[nt,Le]=u.createSignal(void 0);d.updateCheck!==!1&&(async()=>{try{let t,o=0;try{const n=JSON.parse(window.localStorage.getItem($e)??"null");typeof n?.ts=="number"&&typeof n.tag=="string"&&Date.now()-n.ts<6*36e5&&(o=n.ts,t=n.tag)}catch{}if(!t||!o){const n=await fetch(ns,{headers:{Accept:"application/vnd.github+json"}});if(!n.ok)return;const s=await n.json();t=typeof s?.tag_name=="string"?s.tag_name:void 0,o=Date.now();try{window.localStorage.setItem($e,JSON.stringify({ts:o,tag:t??""}))}catch{}}t&&Ie(t,Ce)&&Le(t),b(`update-check: lokal=${Ce} remote=${t??"?"} → ${nt()??"aktuell"}`)}catch{}})();const Pe=()=>{try{a.main(Me).open(ss)}catch{}};b(`setup startet (id=${a.id}, display=${L}, cardStyle=${Rt}, currency=${Ft})`);const Re=new Set(["total","today","week","month","session","agents"]),rt=["total","week","today","session","agents"],zt=t=>{const o=[];for(const n of t){if(typeof n!="string")continue;const s=n.trim().toLowerCase();Re.has(s)&&!o.includes(s)&&o.push(s)}return o.length>0?o:rt};let U;Array.isArray(d.barStats)?U=zt(d.barStats):typeof d.barStats=="string"&&d.barStats.length>0?U=zt(d.barStats.split(/[,\s]+/)):d.barStat==="weekly"?U=["week",...rt.slice(2)]:d.barStat==="monthly"?U=["month",...rt.slice(2)]:U=rt;const[O,Oe]=u.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let Ut=!1;const[yt,He]=u.createSignal(window.innerWidth<Ot),jt=()=>{He(window.innerWidth<Ot),J(void 0),z()};window.addEventListener("resize",jt);const Ne=()=>L==="card"||L==="auto"&&!yt(),qt=()=>L==="pill"||L==="auto"&&yt(),at=()=>{const t=a.sessions.current?.();if(!t?.id)return;const n=t.server?.data?.session?.cost?.(t.id);return typeof n=="number"?n:void 0},xt=()=>{const t=a.sessions.current?.();if(!t?.id)return;const o=t.server?.data;if(typeof o?.session?.list!="function")return;const n=o.session.list()??[];let s=0,r=0;const l=[];for(const i of n)!i||i.parentID!==t.id||t.projectID&&i.projectID&&i.projectID!==t.projectID||(s+=1,typeof i.cost=="number"&&(r+=i.cost),i.agent&&s<=3&&l.push(i.agent));return{count:s,cost:r,agents:l}},St=async()=>{try{const t=new Date;t.setHours(0,0,0,0);const o=new Date(t);o.setDate(t.getDate()-(t.getDay()+6)%7);const n=new Date(t.getFullYear(),t.getMonth(),1),[s,r,l,i]=await Promise.all([K(a.client),K(a.client,t.getTime()),K(a.client,o.getTime()),K(a.client,n.getTime())]),m=h=>h?.models??[];if(Oe({total:Number(s?.cost??0),today:Number(r?.cost??0),week:Number(l?.cost??0),month:Number(i?.cost??0),models:m(s),todayModels:m(r),weekModels:m(l),monthModels:m(i)}),!Ut){Ut=!0;const h=O(),p=at();b(`stats ok: gesamt=${h.total.toFixed(2)} heute=${h.today.toFixed(2)} session=${p?.toFixed(2)??"?"} modelle=${(h.models??[]).length}`)}return!0}catch(t){return b(`stats FEHLER: ${t instanceof Error?t.message:String(t)}`),!1}};(async()=>{for(let t=0;t<12;t+=1){if(await St())return;await new Promise(o=>setTimeout(o,5e3))}})();const Fe=setInterval(()=>{St(),se()},6e4);j.createKeyed(()=>a.servers.get("sidecar")?.data,t=>t?u.onCleanup(t.on("session.execution.succeeded",()=>{St(),se()})):void 0),a.add(j.Style,rs);const Be=450,[Z,lt]=u.createSignal(!1),[it,J]=u.createSignal(void 0),[F,X]=u.createSignal("total");let Ct;const[Q,Vt]=u.createSignal(!1),B=()=>{window.clearTimeout(Ct),Q()&&Vt(!1)},Wt=()=>{B(),lt(!0)},tt=(t,o,n)=>{if(B(),X(t),n){Z()||b(`panel: öffnen (inline, tab=${t})`),J(void 0),lt(!0);return}const s=(o??void 0)?.getBoundingClientRect();if(!s){b("panel: öffnen ohne Anker — verweigert");return}const r=Math.max(8,Math.min(s.left,window.innerWidth-8-420));J({left:r,bottom:Math.max(8,window.innerHeight-s.top+12)}),Z()||b(`panel: öffnen (portal @r.top=${Math.round(s.top)}, left=${Math.round(s.left)}, tab=${t})`),window.setTimeout(()=>Lt("open"),250),lt(!0)},ze=()=>{M||(B(),Vt(!0),Ct=window.setTimeout(()=>{b("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),B(),lt(!1),J(void 0),R()&&z()},Be))};u.onCleanup(()=>{B(),window.clearTimeout(Ct),J(void 0)});const[R,Gt]=u.createSignal(!1),[H,Yt]=u.createSignal("today"),[q,V]=u.createSignal(void 0),[Ue,Kt]=u.createSignal(!1),[je,$t]=u.createSignal(!1),[W,Zt]=u.createSignal([]),[kt,ct]=u.createSignal(-1),Mt=["rgb(255, 203, 107)","rgb(130, 170, 255)","rgb(183, 148, 244)","rgb(110, 197, 141)","rgb(240, 133, 120)","rgb(96, 200, 220)"],Jt="rgba(240, 240, 244, 0.28)",dt="__other__",[ut,ht]=u.createSignal({items:[]}),Xt=()=>W().reduce((t,o)=>t+o.cost,0),_t=()=>W().reduce((t,o)=>t+o.steps,0),At=(t,o)=>o<=0?"0 %":`${String(Math.round(t/o*1e3)/10).replace(".",",")} %`,qe=(t,o)=>t.length>o?`${t.slice(0,o-1)}…`:t,Ve=t=>{const o=Date.now(),n=new Date;n.setHours(0,0,0,0);const s=n.getFullYear(),r=n.getMonth(),l=n.getDate();if(t==="today"){const h=new Date,p=new Intl.DateTimeFormat(void 0,{hour:"2-digit",minute:"2-digit"}),g=new Intl.DateTimeFormat(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});return Array.from({length:12},(D,w)=>{const E=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+w),v=E.getTime(),C=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+w+1).getTime(),y=E.toDateString()===h.toDateString()?`${p.format(v)}–${p.format(C)}`:`${g.format(v)}–${p.format(C)}`;return{from:v,to:C,label:String(E.getHours()),info:y,future:v>=o}})}if(t==="week"){const h=new Date(s,r,l-(n.getDay()+6)%7),p=h.getFullYear(),g=h.getMonth(),D=h.getDate(),w=new Intl.DateTimeFormat(void 0,{weekday:"short"}),E=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:7},(v,C)=>{const y=new Date(p,g,D+C).getTime(),c=new Date(p,g,D+C+1).getTime();return{from:y,to:c,label:w.format(y),info:E.format(y),future:y>=o}})}const i=new Date(s,r+1,0).getDate(),m=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:i},(h,p)=>{const g=new Date(s,r,1+p).getTime(),D=new Date(s,r,2+p).getTime();return{from:g,to:D,label:String(1+p),info:m.format(g),future:g>=o}})},Qt=t=>{const o=new Map;for(const n of Array.isArray(t)?t:[]){const s=n?.model?.id;!s||typeof n?.cost!="number"||o.set(s,(o.get(s)??0)+Math.max(n.cost,0))}return[...o].map(([n,s])=>({name:n,cost:s})).sort((n,s)=>s.cost-n.cost)},te=new Map,We=async(t,o,n,s=!1)=>{const r=te.get(t);if(r&&r.expires>Date.now()&&!(s&&r.expires!==Number.POSITIVE_INFINITY))return r;try{const l=await K(a.client,t,o,n?"none":void 0),i={cost:Number(l?.cost??0),steps:Number(l?.steps??0),models:Qt(l?.models),expires:o<=Date.now()?Number.POSITIVE_INFINITY:Date.now()+6e4};return te.set(t,i),i}catch{return}},ee=new Map,Ge=async(t,o=!1)=>{const n=ee.get(t);if(n&&n.expires>Date.now()&&!o)return n;try{const s=await K(a.client,t),r={cost:Number(s?.cost??0),steps:Number(s?.steps??0),models:Qt(s?.models),expires:Date.now()+6e4};return ee.set(t,r),r}catch{return}};let G;const Ye=async()=>{if(G)return G;const t=Date.now()-1,o=t-1;for(const n of[!0,!1])try{const s=await K(a.client,o,t,n?"none":void 0);if(Number(s?.range?.from)===o&&Number(s?.range?.to)===t)return G=n?"window":"window-notools",b(`chart: Fenster-Modus aktiv (${G})`),G}catch{}return G="cum",b("chart: to-Fenster nicht unterstützt — kumulativer Fallback"),G},Ke=async(t,o,n)=>{const s=new Array(t.length);let r=0;const l=async()=>{for(;;){const i=r;if(i>=t.length)return;r+=1,s[i]=await n(t[i])}};return await Promise.all(Array.from({length:Math.min(Math.max(o,1),t.length)},l)),s};let Y=0,oe=0;const Tt=async(t,o=!1)=>{const n=++Y;oe=Date.now(),Kt(!0),$t(!1);try{const s=Ve(t),r=s.filter(c=>!c.future);if(r.length===0){n===Y&&(Zt(s.map(c=>({label:c.label,info:c.info,cost:0,steps:0,parts:[]}))),ht({items:[]}));return}const l=await Ye(),i=await Ke(r,6,c=>l==="cum"?Ge(c.from,o):We(c.from,c.to,l==="window",o));if(n!==Y)return;if(i.every(c=>c===void 0)){$t(!0),ht({items:[]}),b(`chart(${t}): stats nicht abrufbar`);return}const m=(c,f)=>{const S=new Map;for(const $ of c??[])S.set($.name,$.cost);for(const $ of f??[])S.set($.name,(S.get($.name)??0)-$.cost);return[...S].map(([$,A])=>({name:$,cost:Math.max(A,0)})).sort(($,A)=>A.cost-$.cost)},h=s.map((c,f)=>{if(f>=r.length)return{label:c.label,info:c.info,cost:0,steps:0,models:[]};const S=i[f];if(l==="cum"){const $=f+1<r.length?i[f+1]:void 0;return{label:c.label,info:c.info,cost:Math.max((S?.cost??0)-($?.cost??0),0),steps:Math.max((S?.steps??0)-($?.steps??0),0),models:m(S?.models,$?.models)}}return{label:c.label,info:c.info,cost:S?.cost??0,steps:S?.steps??0,models:S?.models??[]}});if(n!==Y)return;const p=new Map;let g=0;for(const c of h){for(const f of c.models)p.set(f.name,(p.get(f.name)??0)+f.cost);g+=c.cost}const D=[...p].filter(([,c])=>c>0).sort((c,f)=>f[1]-c[1]),w=D.slice(0,Mt.length).map(([c,f],S)=>({name:c,color:Mt[S],cost:f,share:At(f,g)})),E=D.slice(Mt.length).reduce((c,[,f])=>c+f,0),v={items:w,other:E>0?{cost:E,share:At(E,g)}:void 0},C=new Set(w.map(c=>c.name)),y=h.map(c=>{const f=new Map(c.models.map(A=>[A.name,A.cost])),S=w.map(A=>({name:A.name,cost:Math.max(f.get(A.name)??0,0)})).filter(A=>A.cost>1e-9),$=c.models.reduce((A,x)=>A+(C.has(x.name)?0:x.cost),0);return $>1e-9&&S.push({name:dt,cost:$}),{label:c.label,info:c.info,cost:c.cost,steps:c.steps,parts:S}});if(n!==Y)return;Zt(y),ht(v),b(`chart(${t}): ${r.length}/${s.length} Buckets (${l}), Summe=${y.reduce((c,f)=>c+f.cost,0).toFixed(2)}, Modelle=${w.length}${v.other?"+weitere":""}`)}catch(s){n===Y&&($t(!0),ht({items:[]})),b(`chart(${t}) FEHLER: ${s instanceof Error?s.message:String(s)}`)}finally{n===Y&&Kt(!1)}},se=()=>{R()&&(Date.now()-oe<3e3||Tt(H(),!0))},et=t=>{if(t==="week")return 7;if(t==="today")return 12;const o=new Date;return o.setHours(0,0,0,0),new Date(o.getFullYear(),o.getMonth()+1,0).getDate()},ne=t=>t<=7?44:t<=12?28:12,ot=t=>ne(t)*t+26,mt=4,re=208,Ze=()=>document.querySelector(".overall-costs-models:not(.overall-costs-chart)"),Je=(t,o)=>{const n=Ze()?.getBoundingClientRect();if(n){const l=Math.max(8,n.left-ot(et(t))-mt);return n.bottom-n.top>=re?V({left:l,top:n.top,bottom:null,flushBottom:n.bottom,anchorLeft:n.left}):V({left:l,top:null,bottom:window.innerHeight-n.bottom,flushBottom:n.bottom,anchorLeft:n.left}),!0}const s=o?.closest?.(".overall-costs-card"),r=(s??o)?.getBoundingClientRect();return r?(s?.classList.contains("overall-costs-card--bar")?V({left:10,top:null,bottom:Math.max(8,window.innerHeight-r.top+8)}):r.bottom-r.top>=re?V({left:Math.max(8,r.left-ot(et(t))-mt),top:r.top,bottom:null,flushBottom:r.bottom,anchorLeft:r.left}):V({left:Math.max(8,r.left-ot(et(t))-mt),top:null,bottom:window.innerHeight-r.bottom,flushBottom:r.bottom,anchorLeft:r.left}),!0):!1};let st;const Dt=()=>{const t=q();if(!t)return;let{left:o,top:n,bottom:s}=t;if(t.anchorLeft!==void 0&&(o=Math.max(8,t.anchorLeft-ot(et(H()))-mt)),n!==null&&t.flushBottom!==void 0){const r=document.querySelector(".overall-costs-chart");if(r){const l=r.getBoundingClientRect().height;n+l>t.flushBottom+1&&(n=null,s=window.innerHeight-t.flushBottom)}}(o!==t.left||n!==t.top||s!==t.bottom)&&V({...t,left:o,top:n,bottom:s})},pt=(t,o)=>{if(Yt(t),!Je(t,o)){b("chart: öffnen ohne Anker — verweigert");return}B(),ct(-1),Gt(!0),b(`chart: öffnen (${t})`),Tt(t,!0),queueMicrotask(Dt)},z=()=>{Gt(!1),V(void 0),ct(-1),st?.disconnect()},ae=()=>{const t=F();return t==="week"||t==="month"||t==="today"?t:H()},Xe=()=>{R()||pt(ae())},Qe=()=>{R()?z():pt(ae())},to=(t,o)=>{R()&&H()===t?z():pt(t,o)},eo=t=>{R()?z():pt(H(),t)},Et=t=>{t!==H()&&(Yt(t),Tt(t,!0))},gt=t=>{const o=t==="today"?O().todayModels:t==="week"?O().weekModels:t==="month"?O().monthModels:O().models,n=new Map;for(const s of o??[]){const r=String(s?.model?.id??"?"),l=n.get(r)??{id:r,cost:0,input:0,output:0};typeof s?.cost=="number"&&(l.cost+=s.cost);const i=s?.tokens;typeof i?.input=="number"&&(l.input+=i.input),typeof i?.output=="number"&&(l.output+=i.output),n.set(r,l)}return[...n.values()].sort((s,r)=>r.cost-s.cost)},oo=()=>(()=>{var t=_o(),o=t.firstChild,n=o.nextSibling,s=n.nextSibling,r=s.nextSibling;return o.$$click=()=>X("total"),e.insert(o,()=>a.t("costs.total")),n.$$click=()=>X("month"),e.insert(n,()=>a.t("costs.month")),s.$$click=()=>X("week"),e.insert(s,()=>a.t("costs.week")),r.$$click=()=>X("today"),e.insert(r,()=>a.t("costs.today")),e.effect(l=>{var i=F()==="total",m=F()==="month",h=F()==="week",p=F()==="today";return i!==l.e&&e.setAttribute(o,"data-active",l.e=i),m!==l.t&&e.setAttribute(n,"data-active",l.t=m),h!==l.a&&e.setAttribute(s,"data-active",l.a=h),p!==l.o&&e.setAttribute(r,"data-active",l.o=p),l},{e:void 0,t:void 0,a:void 0,o:void 0}),t})(),so=()=>e.createComponent(u.Show,{get when(){return gt(F()).length>0},get fallback(){return(()=>{var t=Pt(),o=t.firstChild;return e.insert(o,()=>a.t("costs.models.none")),t})()},get children(){return[e.createComponent(u.For,{get each(){return gt(F()).slice(0,bt)},children:t=>(()=>{var o=Do(),n=o.firstChild,s=n.firstChild,r=n.nextSibling;return e.insert(s,()=>t.id),e.insert(n,e.createComponent(u.Show,{get when(){return Te&&t.input+t.output>0},get children(){var l=To(),i=l.firstChild,m=i.nextSibling;return m.nextSibling,e.insert(l,()=>Ht(t.input),m),e.insert(l,()=>Ht(t.output),null),l}}),null),e.insert(r,()=>N(t.cost)),o})()}),e.createComponent(u.Show,{get when(){return gt(F()).length>bt},get children(){var t=Ao(),o=t.firstChild,n=o.firstChild,s=n.nextSibling;return s.nextSibling,e.insert(o,()=>gt(F()).length-bt,s),e.insert(o,()=>a.t("costs.models.more"),null),t}})]}}),le=()=>[e.createComponent(oo,{}),e.createComponent(so,{}),e.createComponent(u.Show,{when:wt==="panel",get children(){var t=Eo(),o=t.firstChild;return t.$$click=()=>Qe(),t.addEventListener("mouseenter",()=>Xe()),e.insert(t,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"}),o),e.insert(o,()=>a.t("costs.chart.toggle")),e.effect(n=>{var s=a.t("costs.chart.open"),r=a.t("costs.chart.open"),l=R();return s!==n.e&&e.setAttribute(t,"title",n.e=s),r!==n.t&&e.setAttribute(t,"aria-label",n.t=r),l!==n.a&&e.setAttribute(t,"data-active",n.a=l),n},{e:void 0,t:void 0,a:void 0}),t}})],no=()=>(()=>{var t=Io(),o=t.firstChild,n=o.nextSibling,s=n.nextSibling;return o.$$click=()=>Et("today"),e.insert(o,()=>a.t("costs.today")),n.$$click=()=>Et("week"),e.insert(n,()=>a.t("costs.week")),s.$$click=()=>Et("month"),e.insert(s,()=>a.t("costs.month")),e.effect(r=>{var l=H()==="today",i=H()==="week",m=H()==="month";return l!==r.e&&e.setAttribute(o,"data-active",r.e=l),i!==r.t&&e.setAttribute(n,"data-active",r.t=i),m!==r.a&&e.setAttribute(s,"data-active",r.a=m),r},{e:void 0,t:void 0,a:void 0}),t})(),ro=t=>{const o=t.rows,n=o.length;if(n===0)return[];const s=ne(n),r=Math.max(4,s-(n<=7?10:n<=12?6:5)),l=12,i=82,m=l+i,h=s*n,p=m+16,g=Math.max(...o.map(w=>w.cost),0),D=Math.max(...o.map(w=>w.steps),0);return(()=>{var w=Ro(),E=w.firstChild;return e.setAttribute(w,"width",h),e.setAttribute(w,"viewBox",`0 0 ${h} ${p}`),e.insert(w,e.createComponent(u.Show,{when:g>0,get children(){var v=Lo();return e.insert(v,()=>N(g)),v}}),E),e.setAttribute(E,"x2",h),e.insert(w,e.createComponent(u.For,{each:o,children:(v,C)=>{const y=g>0&&v.cost>0?Math.max(v.cost/g*i,2):0,c=v.parts.length>0?v.parts:[{name:dt,cost:v.cost}],f=v.cost>0?v.cost:1,S=new Map(ut().items.map(x=>[x.name,x.color])),$=x=>x===dt?Jt:S.get(x)??Jt,A=[];{let x=0;for(let P=0;P<c.length;P++){const I=P===c.length-1?Math.max(y-x,0):c[P].cost/f*y;A.push({name:c[P].name,color:$(c[P].name),y:m-x-I,h:I}),x+=I}}return[e.createComponent(u.For,{each:A,children:(x,P)=>(()=>{var I=Ho();return e.setAttribute(I,"width",r),e.effect(T=>{var ge=C()*s+(s-r)/2,ve=x.y,fe=Math.max(x.h,1),be=P()===A.length-1?n<=12?2.5:1:0,we=x.color,ye=kt()===C()?1:.85;return ge!==T.e&&e.setAttribute(I,"x",T.e=ge),ve!==T.t&&e.setAttribute(I,"y",T.t=ve),fe!==T.a&&e.setAttribute(I,"height",T.a=fe),be!==T.o&&e.setAttribute(I,"rx",T.o=be),we!==T.i&&e.setAttribute(I,"fill",T.i=we),ye!==T.n&&e.setAttribute(I,"opacity",T.n=ye),T},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),I})()}),(()=>{var x=Oo();return e.setAttribute(x,"font-size",n<=12?"9.5":"8.5"),e.insert(x,()=>v.label),e.effect(P=>{var I=C()*s+s/2,T=kt()===C()?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.5)";return I!==P.e&&e.setAttribute(x,"x",P.e=I),T!==P.t&&e.setAttribute(x,"fill",P.t=T),P},{e:void 0,t:void 0}),x})()]}}),null),e.insert(w,e.createComponent(u.Show,{when:D>0,get children(){return[(()=>{var v=Po();return e.effect(()=>e.setAttribute(v,"points",o.map((C,y)=>`${y*s+s/2},${m-3-C.steps/D*(i-8)}`).join(" "))),v})(),e.createComponent(u.For,{each:o,children:(v,C)=>(()=>{var y=No();return e.effect(c=>{var f=C()*s+s/2,S=m-3-v.steps/D*(i-8);return f!==c.e&&e.setAttribute(y,"cx",c.e=f),S!==c.t&&e.setAttribute(y,"cy",c.t=S),c},{e:void 0,t:void 0}),y})()})]}}),null),e.insert(w,e.createComponent(u.For,{each:o,children:(v,C)=>(()=>{var y=Fo();return y.addEventListener("mouseleave",()=>ct(-1)),y.addEventListener("mouseenter",()=>ct(C())),e.setAttribute(y,"width",s),e.effect(()=>e.setAttribute(y,"x",C()*s)),y})()}),null),w})()},ie=3,ao=()=>{const t=()=>ut().items.slice(ie),o=()=>t().map(n=>`${n.name} · ${N(n.cost)} · ${n.share}`).join(`
`);return(()=>{var n=zo();return e.insert(n,e.createComponent(u.For,{get each(){return ut().items.slice(0,ie)},children:s=>(()=>{var r=Uo(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return e.insert(i,()=>s.name),e.insert(m,()=>s.share),e.effect(h=>{var p=`${s.name} · ${N(s.cost)} · ${s.share}`,g=s.color;return p!==h.e&&e.setAttribute(r,"title",h.e=p),g!==h.t&&e.setStyleProperty(l,"background",h.t=g),h},{e:void 0,t:void 0}),r})()}),null),e.insert(n,e.createComponent(u.Show,{get when(){return ut().other},keyed:!0,children:s=>(()=>{var r=jo(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return e.insert(i,()=>a.t("costs.models.more")),e.insert(m,()=>s.share),e.effect(()=>e.setAttribute(r,"title",`${a.t("costs.models.more")} · ${N(s.cost)} · ${s.share}`)),r})()}),null),e.insert(n,e.createComponent(u.Show,{get when(){return t().length>0},get children(){var s=Bo();return s.firstChild,e.insert(s,()=>t().length,null),e.effect(()=>e.setAttribute(s,"title",o())),s}}),null),n})()},lo=()=>{const t=()=>{if(Ue()&&W().length===0)return a.t("costs.loading");const o=kt(),n=o>=0?W()[o]:void 0;if(n){const r=[...n.parts].sort((m,h)=>h.cost-m.cost)[0],l=r&&r.name!==dt?`${qe(r.name,22)} ${At(r.cost,n.cost)}`:"",i=l?` · ${l}`:"";return`${n.info} · ${N(n.cost)} · ${n.steps} ${a.t("costs.chart.steps")}${i}`}const s=_t()>0?` · ${_t()} ${a.t("costs.chart.steps")}`:"";return`${a.t("costs.chart.sum")} ${N(Xt())}${s}`};return(()=>{var o=qo();return e.insert(o,t),o})()},io=()=>[e.createComponent(no,{}),e.createComponent(u.Show,{get when(){return!je()},get fallback(){return(()=>{var t=Pt(),o=t.firstChild;return e.insert(o,()=>a.t("costs.chart.unavailable")),t})()},get children(){return[(()=>{var t=Vo();return e.insert(t,e.createComponent(u.Show,{get when(){return W().length===0||Xt()===0&&_t()===0},get fallback(){return e.createComponent(u.Show,{get when(){return W()},keyed:!0,children:o=>e.createComponent(ro,{rows:o})})},get children(){var o=Pt(),n=o.firstChild;return e.insert(n,(()=>{var s=e.memo(()=>W().length===0);return()=>s()?a.t("costs.loading"):a.t("costs.models.none")})()),o}})),t})(),e.createComponent(ao,{}),e.createComponent(lo,{})]}})],co=(t,o)=>{const s=[];for(const r of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])s.push(r.getBoundingClientRect());return s.some(r=>t>=r.left-12&&t<=r.right+12&&o>=r.top-12&&o<=r.bottom+12)},ce=t=>{if(!M){if(!Z()&&!it()&&!R()){B();return}if(co(t.clientX,t.clientY)){B();return}Q()||ze()}};document.addEventListener("mousemove",ce),u.onCleanup(()=>{document.removeEventListener("mousemove",ce),B()});const de=t=>(()=>{var o=Go(),n=o.firstChild;return o.addEventListener("mouseenter",s=>{t.inline?tt("total",void 0,!0):tt("total",s.currentTarget)}),e.insert(o,e.createComponent(a.ui.Icon,{get name(){return a.icons.coins},size:"small"}),n),e.insert(n,()=>a.t("costs.title")),e.insert(o,e.createComponent(u.Show,{when:wt==="header",get children(){var s=Se();return s.$$click=r=>{r.stopPropagation(),eo(r.currentTarget)},e.insert(s,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(r=>{var l=a.t("costs.chart.open"),i=a.t("costs.chart.open"),m=R();return l!==r.e&&e.setAttribute(s,"title",r.e=l),i!==r.t&&e.setAttribute(s,"aria-label",r.t=i),m!==r.a&&e.setAttribute(s,"data-active",r.a=m),r},{e:void 0,t:void 0,a:void 0}),s}}),null),e.insert(o,e.createComponent(u.Show,{get when(){return e.memo(()=>!!t.inline)()&&Z()},get children(){var s=Wo();return s.addEventListener("mouseenter",()=>Wt()),e.insert(s,e.createComponent(le,{})),e.effect(()=>e.setAttribute(s,"data-fading",Q()?"true":void 0)),s}}),null),e.effect(()=>e.className(o,"overall-costs-head"+(t.up?" overall-costs-head--up":"")+(t.side?" overall-costs-head--side":""))),o})(),uo={total:a.icons.coins,today:a.icons.calendar,week:a.icons.calendar,month:a.icons.calendar,session:a.icons.session,agents:a.icons.bot},ho={total:a.t("costs.total"),today:a.t("costs.today"),week:a.t("costs.week"),month:a.t("costs.month"),session:a.t("costs.session"),agents:a.t("costs.agents")},It=t=>{if(t==="total")return Math.max(O().total,0);if(t==="today")return Math.max(O().today,0);if(t==="week")return Math.max(O().week,0);if(t==="month")return Math.max(O().month,0);if(t==="session"){const n=at();return typeof n=="number"?n:0}const o=xt();return o&&o.cost>0?o.cost:0},mo=t=>{if(!_)return!0;if(t==="agents"){const o=xt();return o!==void 0&&o.count>0&&o.cost>0}return t==="session"?at()!==void 0:It(t)>0},po=()=>U.filter(mo),ue=()=>po().length>0||nt()!==void 0;function he(t={}){const o=()=>xt(),n=()=>{if(!_)return U;const s=o();return U.filter(r=>r==="agents"?s!==void 0&&s.count>0&&s.cost>0:r==="session"?at()!==void 0:It(r)>0)};return[e.createComponent(u.For,{get each(){return n()},children:s=>{const r=s==="total"||s==="today"||s==="week"||s==="month"?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:i=>{t.inline?tt(s,void 0,!0):tt(s,i.currentTarget)}}:{class:"overall-costs-row"},l=s==="today"||s==="week"||s==="month";return(()=>{var i=Ko(),m=i.firstChild,h=m.nextSibling;return e.spread(i,r,!1,!0),e.insert(i,e.createComponent(a.ui.Icon,{get name(){return uo[s]},size:"small"}),m),e.insert(m,()=>ho[s],null),e.insert(m,(()=>{var p=e.memo(()=>s==="agents"&&(o()?.count??0)>1);return()=>p()?` (${o()?.count})`:""})(),null),e.insert(h,()=>N(It(s))),e.insert(i,e.createComponent(u.Show,{when:De&&l,get children(){var p=Se();return p.$$click=g=>{g.stopPropagation(),to(s,g.currentTarget)},e.insert(p,e.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),e.effect(g=>{var D=a.t("costs.chart.open"),w=a.t("costs.chart.open"),E=R()&&H()===s;return D!==g.e&&e.setAttribute(p,"title",g.e=D),w!==g.t&&e.setAttribute(p,"aria-label",g.t=w),E!==g.a&&e.setAttribute(p,"data-active",g.a=E),g},{e:void 0,t:void 0,a:void 0}),p}}),null),i})()}}),e.createComponent(u.Show,{get when(){return e.memo(()=>!!t.showUpdate)()&&nt()},get children(){var s=Yo(),r=s.firstChild,l=r.nextSibling;return s.$$click=Pe,e.insert(l,nt),s}})]}const[go,vt]=u.createSignal(!1),me=t=>{if(t.key==="Escape"){if(R()){z();return}vt(!1)}};document.addEventListener("keydown",me,!0);const pe=t=>{if(!R())return;const o=t.target;o&&typeof o.closest=="function"&&o.closest(".overall-costs-card, .overall-costs-models")||z()};document.addEventListener("mousedown",pe),u.onCleanup(()=>{document.removeEventListener("keydown",me,!0),document.removeEventListener("mousedown",pe),z(),vt(!1)}),a.add(j.Slot,()=>Ne()?{at:"window.bottom",order:20,render:()=>[e.createComponent(u.Show,{get when(){return O().total>=0},get fallback(){return(()=>{var t=Qo(),o=t.firstChild,n=o.firstChild;return e.className(t,Nt),e.insert(n,()=>a.t("costs.loading")),t})()},get children(){return e.createComponent(u.Show,{get when(){return ue()},get children(){var t=Zo();return e.className(t,Nt),e.insert(t,e.createComponent(de,{up:!0}),null),e.insert(t,e.createComponent(he,{showUpdate:!0}),null),t}})}}),e.createComponent(u.Show,{get when(){return it()},get children(){return e.createComponent(e.Portal,{get children(){var t=Jo();return t.addEventListener("mouseenter",()=>{Z()||b("panel: mouseenter NACH hide — Race erkannt"),Wt()}),e.insert(t,e.createComponent(le,{})),e.effect(o=>{var n=Q()?"true":void 0,s=`${it().left}px`,r=`${it().bottom}px`;return n!==o.e&&e.setAttribute(t,"data-fading",o.e=n),s!==o.t&&e.setStyleProperty(t,"left",o.t=s),r!==o.a&&e.setStyleProperty(t,"bottom",o.a=r),o},{e:void 0,t:void 0,a:void 0}),t}})}}),e.createComponent(u.Show,{get when(){return e.memo(()=>!!R())()&&q()},get children(){return e.createComponent(e.Portal,{get children(){var t=Xo();return e.use(o=>{st?.disconnect(),!st&&typeof ResizeObserver<"u"&&(st=new ResizeObserver(()=>Dt())),st?.observe(o),queueMicrotask(Dt)},t),e.insert(t,e.createComponent(io,{})),e.effect(o=>{var n=Q()?"true":void 0,s=`${q().left}px`,r=`${ot(et(H()))}px`,l=q().top===null?"auto":`${q().top}px`,i=q().bottom===null?"auto":`${q().bottom}px`;return n!==o.e&&e.setAttribute(t,"data-fading",o.e=n),s!==o.t&&e.setStyleProperty(t,"left",o.t=s),r!==o.a&&e.setStyleProperty(t,"width",o.a=r),l!==o.o&&e.setStyleProperty(t,"top",o.o=l),i!==o.i&&e.setStyleProperty(t,"bottom",o.i=i),o},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),t}})}})]}:void 0),a.add(j.ComposerPill,()=>{if(qt())return{id:"overall",order:60,show:t=>{const o=O();if(!(o.total<0)&&ue())return{icon:a.icons.coins,label:`${N(o.total)}`,title:a.t("costs.summary.title"),run:()=>vt(n=>!n)}}}}),a.add(j.Slot,()=>qt()?{at:"window.bottom",order:21,render:()=>e.createComponent(u.Show,{get when(){return go()},get children(){return e.createComponent(e.Portal,{get children(){var t=ts(),o=t.firstChild;return t.$$click=()=>{vt(!1),z()},o.$$click=n=>n.stopPropagation(),e.insert(o,e.createComponent(de,{side:!0,inline:!0}),null),e.insert(o,e.createComponent(he,{inline:!0,showUpdate:!0}),null),t}})}})}:void 0),b("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const Lt=t=>{try{const o=[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")],n=o.map((s,r)=>{const l=s.getBoundingClientRect(),i=getComputedStyle(s),m=s.firstElementChild;return`#${r} ${Math.round(l.width)}x${Math.round(l.height)}@(${Math.round(l.x)},${Math.round(l.y)}) justify=${i.justifyContent} firstX=${m?Math.round(m.getBoundingClientRect().x):"?"} text="${(s.textContent??"").slice(0,50)}"`}).join(" ; ");b(`DOM[${t}]: ${o.length} Karte(n): ${n||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${yt()} modus=${L}`)}catch(o){b(`DOM[${t}]: Messung fehlerhaft: ${o instanceof Error?o.message:String(o)}`)}};return k&&(window.setTimeout(()=>Lt("4s"),4e3),window.setTimeout(()=>Lt("12s"),12e3),M&&window.setTimeout(()=>{const t=document.querySelector(".overall-costs-head");t?tt(M,t):b("shot: kein Kopf-Element gefunden")},4e3)),u.onCleanup(()=>window.removeEventListener("resize",jt)),()=>clearInterval(Fe)},main(a){if(a.provide(Me,{open:M=>{try{const _=String(M??"");if(!/^https:\/\/github\.com\/M-BSquared\/OverAllCost/.test(_))return;import("node:child_process").then(b=>{const L=process.platform==="darwin"?"open":"xdg-open";b.spawn(L,[_],{detached:!0,stdio:"ignore"}).unref()})}catch{}}}),(a.options??{}).debug!==!0)return;const d="/tmp/opencode/overall-costs-eval.log",k="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then(M=>{M.appendFileSync(d,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then(M=>{M.appendFileSync(k,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}a.provide(ke,{log:M=>{try{import("node:fs").then(_=>{_.appendFileSync(k,`${M}
`)})}catch{}}})}});e.delegateEvents(["click"]);exports.default=as;
