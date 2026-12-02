"use strict";var wo=Object.create;var yt=Object.defineProperty;var xo=Object.getOwnPropertyDescriptor;var yo=Object.getOwnPropertyNames;var Co=Object.getPrototypeOf,So=Object.prototype.hasOwnProperty;var $o=(a,d,k,M)=>{if(d&&typeof d=="object"||typeof d=="function")for(let A of yo(d))!So.call(a,A)&&A!==k&&yt(a,A,{get:()=>d[A],enumerable:!(M=xo(d,A))||M.enumerable});return a};var me=(a,d,k)=>(k=a!=null?wo(Co(a)):{},$o(d||!a||!a.__esModule?yt(k,"default",{value:a,enumerable:!0}):k,a));Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const t=require("solid-js/web"),At=require("effect"),z=require("@opencode/plugin/gui"),u=require("solid-js"),ko=`<svg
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
`,Mo=`<svg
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
`,_o=`<svg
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
`,Ao=`<svg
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
`,To=`<svg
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
`;var Ct=t.template("<div>"),Do=t.template("<div class=overall-costs-models-tabs>"),Eo=t.template("<button type=button>"),Lo=t.template('<div class="overall-costs-row overall-costs-more"><span class=overall-costs-lbl>+ <!> '),Ee=t.template('<div class="overall-costs-row overall-costs-models-none"><span class=overall-costs-lbl>'),Io=t.template("<span class=overall-costs-model-sub>in <!> · out "),Po=t.template('<div class=overall-costs-row><span class="overall-costs-lbl overall-costs-model-label"><span class=overall-costs-model-name></span></span><span class=overall-costs-val>'),Oo=t.template('<button type=button class="overall-costs-row overall-costs-stats"><span class=overall-costs-lbl>'),Ro=t.template("<svg><text x=1 y=8 font-size=8.5 fill=rgba(240,240,244,0.42)></svg>",!1,!0,!1),Fo=t.template('<svg><polyline fill=none stroke=rgba(240,240,244,0.5) stroke-width=1.5 stroke-dasharray="3 3"></svg>',!1,!0,!1),Ho=t.template("<svg height=110><line x1=0 y1=94.5 y2=94.5 stroke=rgba(255,255,255,0.14)>"),No=t.template("<svg><text y=106 text-anchor=middle></svg>",!1,!0,!1),zo=t.template("<svg><rect></svg>",!1,!0,!1),Bo=t.template("<svg><circle r=1.7 fill=rgba(240,240,244,0.6)></svg>",!1,!0,!1),Uo=t.template("<svg><rect y=0 height=110 fill=transparent></svg>",!1,!0,!1),Vo=t.template("<span class=overall-costs-chart-more>+"),jo=t.template("<div class=overall-costs-chart-models>"),qo=t.template("<span class=overall-costs-chart-model><span class=overall-costs-chart-dot></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>"),Wo=t.template('<span class=overall-costs-chart-model><span class=overall-costs-chart-dot style="background:rgba(240, 240, 244, 0.28)"></span><span class=overall-costs-chart-name></span><span class=overall-costs-chart-share>'),Go=t.template("<div class=overall-costs-chart-info>"),Ko=t.template("<div class=overall-costs-chart-plot>"),St=t.template("<button type=button class=overall-costs-chartbtn>"),Yo=t.template("<div><span>"),Zo=t.template('<div class="overall-costs-row overall-costs-row--up"title="New release available on GitHub — click to open the releases page"><span class="overall-costs-lbl overall-costs-up-lbl">⬆ Update</span><span class=overall-costs-val>'),Jo=t.template("<div><span class=overall-costs-lbl></span><span class=overall-costs-val>"),Xo=t.template("<div><div class=overall-costs-row><span class=overall-costs-lbl>"),Qo=t.template('<div class=overall-costs-backdrop><div class="overall-costs-card overall-costs-card--popup">');const en=new Set(["USD","EUR","GBP","JPY","CNY"]),tn=(a,d)=>a==="USD"?k=>"$"+new Intl.NumberFormat(d??"de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.max(k,0)):k=>new Intl.NumberFormat(d??"de-DE",{style:"currency",currency:a}).format(Math.max(k,0)),$t="1.6.0",on="https://github.com/M-BSquared/OverAllCost/releases/latest",nn="https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest",kt="M-BSquared.overall-cost.update-check",Mt=z.Ipc.define({id:"M-BSquared.overall-cost.devlog",methods:{log:{input:At.Schema.String}}}),_t=z.Ipc.define({id:"M-BSquared.overall-cost.open-external",methods:{open:{input:At.Schema.String}}});async function q(a,d,k,M){const A=a,x=A.session?.stats??A.experimental?.session?.stats;if(typeof x!="function")throw new Error("session stats API not available");const L={};return d!==void 0&&(L.from=d),k!==void 0&&(L.to=k),M!==void 0&&(L.tools=M),x.call(A,Object.keys(L).length>0?L:void 0)}const sn=`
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
`,rn=z.Plugin.define({icons:{coins:ko,calendar:Mo,session:_o,bot:Ao,chart:To},i18n:{en:{"costs.title":"Costs","costs.total":"Total","costs.today":"Today","costs.week":"Week","costs.month":"Month","costs.session":"Session","costs.agents":"Agents","costs.models.more":"more models","costs.models.none":"no usage recorded","costs.summary.title":"Costs — global, today and current session","costs.loading":"loading…","costs.chart.open":"Show history","costs.chart.toggle":"Stats","costs.chart.sum":"Sum","costs.chart.steps":"Steps","costs.chart.unavailable":"History not available"},de:{"costs.title":"Kosten","costs.total":"Gesamt","costs.today":"Heute","costs.week":"Woche","costs.month":"Monat","costs.session":"Session","costs.agents":"Agenten","costs.models.more":"weitere Modelle","costs.models.none":"noch keine Nutzung","costs.summary.title":"Kosten — gesamt, heute und aktuelle Session","costs.loading":"lädt…","costs.chart.open":"Verlauf anzeigen","costs.chart.toggle":"Statistik","costs.chart.sum":"Summe","costs.chart.steps":"Schritte","costs.chart.unavailable":"Verlauf nicht verfügbar"},fr:{"costs.title":"Coûts","costs.total":"Total","costs.today":"Aujourd'hui","costs.week":"Semaine","costs.month":"Mois","costs.session":"Session","costs.agents":"Agents","costs.models.more":"plus de modèles","costs.models.none":"aucune utilisation enregistrée","costs.summary.title":"Coûts — globaux, aujourd'hui et session courante","costs.loading":"chargement…","costs.chart.open":"Voir l'historique","costs.chart.toggle":"Stats","costs.chart.sum":"Somme","costs.chart.steps":"Étapes","costs.chart.unavailable":"Historique indisponible"},es:{"costs.title":"Costes","costs.total":"Total","costs.today":"Hoy","costs.week":"Semana","costs.month":"Mes","costs.session":"Sesión","costs.agents":"Agentes","costs.models.more":"más modelos","costs.models.none":"sin uso registrado","costs.summary.title":"Costes — global, hoy y sesión actual","costs.loading":"cargando…","costs.chart.open":"Ver historial","costs.chart.toggle":"Estadísticas","costs.chart.sum":"Suma","costs.chart.steps":"Pasos","costs.chart.unavailable":"Historial no disponible"}},setup(a){const d=a.options??{},k=d.debug===!0,M=d.debugShot==="total"||d.debugShot==="today"||d.debugShot==="week"||d.debugShot==="month"?d.debugShot:void 0,A=d.hideZero!==!1,x=e=>{if(k)try{const o=a.main(Mt).log(`${new Date().toISOString()} ${e}`);o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}},L=d.display==="card"?"card":d.display==="pill"?"pill":"auto",Le=d.cardStyle==="table"?"table":"bar",Tt=d.align==="left"?"left":"right",pe=typeof d.models=="number"&&d.models>=1?Math.floor(d.models):6,Dt=d.tokens!==!1,Ie=typeof d.narrowWidth=="number"&&d.narrowWidth>=320?Math.floor(d.narrowWidth):1e3,ge=d.chart===!1?"off":d.chart==="buttons"?"buttons":d.chart==="header"?"header":"panel",Et=ge==="buttons",Pe=e=>e>=1e9?(e/1e9).toFixed(2).replace(".",",")+"Mrd.":e>=1e6?(e/1e6).toFixed(1).replace(".",",")+"M":e>=1e3?(e/1e3).toFixed(e<1e4?1:0).replace(".",",")+"k":String(Math.round(e)),Oe=`overall-costs-card${Le==="bar"?` overall-costs-card--bar${Tt==="right"?" overall-costs-align-right":""}`:""}`,Re=typeof d.currency=="string"&&en.has(d.currency.toUpperCase())?d.currency.toUpperCase():"USD",Fe=typeof d.numberLocale=="string"&&d.numberLocale.trim()?d.numberLocale.trim():void 0,O=tn(Re,Fe),He=e=>{const o=/^v?(\d+)\.(\d+)\.(\d+)/.exec(String(e??"").trim());return o?[Number(o[1]),Number(o[2]),Number(o[3])]:void 0},Lt=(e,o)=>{const s=He(e),n=He(o);return!s||!n?!1:s[0]!==n[0]?s[0]>n[0]:s[1]!==n[1]?s[1]>n[1]:s[2]>n[2]},[ee,It]=u.createSignal(void 0);d.updateCheck!==!1&&(async()=>{try{let e,o=0;try{const s=JSON.parse(window.localStorage.getItem(kt)??"null");typeof s?.ts=="number"&&typeof s.tag=="string"&&Date.now()-s.ts<6*36e5&&(o=s.ts,e=s.tag)}catch{}if(!e||!o){const s=await fetch(nn,{headers:{Accept:"application/vnd.github+json"}});if(!s.ok)return;const n=await s.json();e=typeof n?.tag_name=="string"?n.tag_name:void 0,o=Date.now();try{window.localStorage.setItem(kt,JSON.stringify({ts:o,tag:e??""}))}catch{}}e&&Lt(e,$t)&&It(e),x(`update-check: lokal=${$t} remote=${e??"?"} → ${ee()??"aktuell"}`)}catch{}})();const Pt=()=>{try{a.main(_t).open(on)}catch{}};x(`setup startet (id=${a.id}, display=${L}, cardStyle=${Le}, currency=${Re})`);const Ot=new Set(["total","today","week","month","session","agents"]),te=["total","week","today","session","agents"],Ne=e=>{const o=[];for(const s of e){if(typeof s!="string")continue;const n=s.trim().toLowerCase();Ot.has(n)&&!o.includes(n)&&o.push(n)}return o.length>0?o:te};let N;Array.isArray(d.barStats)?N=Ne(d.barStats):typeof d.barStats=="string"&&d.barStats.length>0?N=Ne(d.barStats.split(/[,\s]+/)):d.barStat==="weekly"?N=["week",...te.slice(2)]:d.barStat==="monthly"?N=["month",...te.slice(2)]:N=te;const[P,Rt]=u.createSignal({total:-1,today:-1,week:-1,month:-1,models:[],todayModels:[],weekModels:[],monthModels:[]});let ze=!1;const[ve,Ft]=u.createSignal(window.innerWidth<Ie),Be=()=>{Ft(window.innerWidth<Ie),K(void 0),H()};window.addEventListener("resize",Be);const Ht=()=>L==="card"||L==="auto"&&!ve(),Ue=()=>L==="pill"||L==="auto"&&ve(),oe=()=>{const e=a.sessions.current?.();if(!e?.id)return;const s=e.server?.data?.session?.cost?.(e.id);return typeof s=="number"?s:void 0},fe=()=>{const e=a.sessions.current?.();if(!e?.id)return;const o=e.server?.data;if(typeof o?.session?.list!="function")return;const s=o.session.list()??[];let n=0,r=0;const l=[];for(const i of s)!i||i.parentID!==e.id||e.projectID&&i.projectID&&i.projectID!==e.projectID||(n+=1,typeof i.cost=="number"&&(r+=i.cost),i.agent&&n<=3&&l.push(i.agent));return{count:n,cost:r,agents:l}},be=async()=>{try{const e=new Date;e.setHours(0,0,0,0);const o=new Date(e);o.setDate(e.getDate()-(e.getDay()+6)%7);const s=new Date(e.getFullYear(),e.getMonth(),1),[n,r,l,i]=await Promise.all([q(a.client),q(a.client,e.getTime()),q(a.client,o.getTime()),q(a.client,s.getTime())]),m=h=>h?.models??[];if(Rt({total:Number(n?.cost??0),today:Number(r?.cost??0),week:Number(l?.cost??0),month:Number(i?.cost??0),models:m(n),todayModels:m(r),weekModels:m(l),monthModels:m(i)}),!ze){ze=!0;const h=P(),p=oe();x(`stats ok: gesamt=${h.total.toFixed(2)} heute=${h.today.toFixed(2)} session=${p?.toFixed(2)??"?"} modelle=${(h.models??[]).length}`)}return!0}catch(e){return x(`stats FEHLER: ${e instanceof Error?e.message:String(e)}`),!1}};(async()=>{for(let e=0;e<12;e+=1){if(await be())return;await new Promise(o=>setTimeout(o,5e3))}})();const Nt=setInterval(()=>{be(),ot()},6e4);z.createKeyed(()=>a.servers.get("sidecar")?.data,e=>e?u.onCleanup(e.on("session.execution.succeeded",()=>{be(),ot()})):void 0),a.add(z.Style,sn);const zt=450,[G,ne]=u.createSignal(!1),[se,K]=u.createSignal(void 0),[W,Ve]=u.createSignal("total");let we;const[xe,je]=u.createSignal(!1),R=()=>{window.clearTimeout(we),xe()&&je(!1)},qe=()=>{R(),ne(!0)},Y=(e,o,s)=>{if(R(),Ve(e),s){G()||x(`panel: öffnen (inline, tab=${e})`),K(void 0),ne(!0);return}const n=(o??void 0)?.getBoundingClientRect();if(!n){x("panel: öffnen ohne Anker — verweigert");return}const r=Math.max(8,Math.min(n.left,window.innerWidth-8-420));K({left:r,bottom:Math.max(8,window.innerHeight-n.top+12)}),G()||x(`panel: öffnen (portal @r.top=${Math.round(n.top)}, left=${Math.round(n.left)}, tab=${e})`),window.setTimeout(()=>De("open"),250),ne(!0)},Bt=()=>{M||(R(),je(!0),we=window.setTimeout(()=>{x("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)"),R(),ne(!1),K(void 0),I()&&H()},zt))};u.onCleanup(()=>{R(),window.clearTimeout(we),K(void 0)});const[I,We]=u.createSignal(!1),[F,Ge]=u.createSignal("today"),[Z,B]=u.createSignal(void 0),[Ut,Ke]=u.createSignal(!1),[Vt,ye]=u.createSignal(!1),[U,Ye]=u.createSignal([]),[Ce,re]=u.createSignal(-1),Se=["var(--oc-accent)","rgb(130, 170, 255)","rgb(183, 148, 244)","rgb(110, 197, 141)","rgb(240, 133, 120)","rgb(96, 200, 220)"],Ze="rgba(240, 240, 244, 0.28)",ae="__other__",[le,ie]=u.createSignal({items:[]}),Je=()=>U().reduce((e,o)=>e+o.cost,0),$e=()=>U().reduce((e,o)=>e+o.steps,0),jt=new Intl.NumberFormat(Fe??"de-DE",{maximumFractionDigits:1}),ke=(e,o)=>o<=0?"0 %":`${jt.format(e/o*100)} %`,qt=(e,o)=>e.length>o?`${e.slice(0,o-1)}…`:e,Wt=e=>e===ae?Ze:le().items.find(s=>s.name===e)?.color??Ze,Gt=e=>{const o=Date.now(),s=new Date;s.setHours(0,0,0,0);const n=s.getFullYear(),r=s.getMonth(),l=s.getDate();if(e==="today"){const h=new Date,p=new Intl.DateTimeFormat(void 0,{hour:"2-digit",minute:"2-digit"}),g=new Intl.DateTimeFormat(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});return Array.from({length:12},(D,y)=>{const E=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+y),b=E.getTime(),$=new Date(h.getFullYear(),h.getMonth(),h.getDate(),h.getHours()-11+y+1).getTime(),C=E.toDateString()===h.toDateString()?`${p.format(b)}–${p.format($)}`:`${g.format(b)}–${p.format($)}`;return{from:b,to:$,label:String(E.getHours()),info:C,future:b>=o}})}if(e==="week"){const h=new Date(n,r,l-(s.getDay()+6)%7),p=h.getFullYear(),g=h.getMonth(),D=h.getDate(),y=new Intl.DateTimeFormat(void 0,{weekday:"short"}),E=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:7},(b,$)=>{const C=new Date(p,g,D+$).getTime(),c=new Date(p,g,D+$+1).getTime();return{from:C,to:c,label:y.format(C),info:E.format(C),future:C>=o}})}const i=new Date(n,r+1,0).getDate(),m=new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short"});return Array.from({length:i},(h,p)=>{const g=new Date(n,r,1+p).getTime(),D=new Date(n,r,2+p).getTime();return{from:g,to:D,label:String(1+p),info:m.format(g),future:g>=o}})},Xe=e=>{const o=new Map;for(const s of Array.isArray(e)?e:[]){const n=s?.model?.id;!n||typeof s?.cost!="number"||o.set(n,(o.get(n)??0)+Math.max(s.cost,0))}return[...o].map(([s,n])=>({name:s,cost:n})).sort((s,n)=>n.cost-s.cost)},Qe=new Map,Kt=async(e,o,s,n=!1)=>{const r=Qe.get(e);if(r&&r.expires>Date.now()&&!(n&&r.expires!==Number.POSITIVE_INFINITY))return r;try{const l=await q(a.client,e,o,s?"none":void 0),i={cost:Number(l?.cost??0),steps:Number(l?.steps??0),models:Xe(l?.models),expires:o<=Date.now()?Number.POSITIVE_INFINITY:Date.now()+6e4};return Qe.set(e,i),i}catch{return}},et=new Map,Yt=async(e,o=!1)=>{const s=et.get(e);if(s&&s.expires>Date.now()&&!o)return s;try{const n=await q(a.client,e),r={cost:Number(n?.cost??0),steps:Number(n?.steps??0),models:Xe(n?.models),expires:Date.now()+6e4};return et.set(e,r),r}catch{return}};let V;const Zt=async()=>{if(V)return V;const e=Date.now()-1,o=e-1;for(const s of[!0,!1])try{const n=await q(a.client,o,e,s?"none":void 0);if(Number(n?.range?.from)===o&&Number(n?.range?.to)===e)return V=s?"window":"window-notools",x(`chart: Fenster-Modus aktiv (${V})`),V}catch{}return V="cum",x("chart: to-Fenster nicht unterstützt — kumulativer Fallback"),V},Jt=async(e,o,s)=>{const n=new Array(e.length);let r=0;const l=async()=>{for(;;){const i=r;if(i>=e.length)return;r+=1,n[i]=await s(e[i])}};return await Promise.all(Array.from({length:Math.min(Math.max(o,1),e.length)},l)),n};let j=0,tt=0;const Me=async(e,o=!1)=>{const s=++j;tt=Date.now(),Ke(!0),ye(!1);try{const n=Gt(e),r=n.filter(c=>!c.future);if(r.length===0){s===j&&(Ye(n.map(c=>({label:c.label,info:c.info,cost:0,steps:0,parts:[]}))),ie({items:[]}));return}const l=await Zt(),i=await Jt(r,6,c=>l==="cum"?Yt(c.from,o):Kt(c.from,c.to,l==="window",o));if(s!==j)return;if(i.every(c=>c===void 0)){ye(!0),ie({items:[]}),x(`chart(${e}): stats nicht abrufbar`);return}const m=(c,w)=>{const S=new Map;for(const v of c??[])S.set(v.name,v.cost);for(const v of w??[])S.set(v.name,(S.get(v.name)??0)-v.cost);return[...S].map(([v,f])=>({name:v,cost:Math.max(f,0)})).sort((v,f)=>f.cost-v.cost)},h=n.map((c,w)=>{if(w>=r.length)return{label:c.label,info:c.info,cost:0,steps:0,models:[]};const S=i[w];if(l==="cum"){const v=w+1<r.length?i[w+1]:void 0;return{label:c.label,info:c.info,cost:Math.max((S?.cost??0)-(v?.cost??0),0),steps:Math.max((S?.steps??0)-(v?.steps??0),0),models:m(S?.models,v?.models)}}return{label:c.label,info:c.info,cost:S?.cost??0,steps:S?.steps??0,models:S?.models??[]}});if(s!==j)return;const p=new Map;let g=0;for(const c of h){for(const w of c.models)p.set(w.name,(p.get(w.name)??0)+w.cost);g+=c.cost}const D=[...p].filter(([,c])=>c>0).sort((c,w)=>w[1]-c[1]),y=D.slice(0,Se.length).map(([c,w],S)=>({name:c,color:Se[S],cost:w,share:ke(w,g)})),E=D.slice(Se.length).reduce((c,[,w])=>c+w,0),b={items:y,other:E>0?{cost:E,share:ke(E,g)}:void 0},$=new Set(y.map(c=>c.name)),C=h.map(c=>{const w=new Map(c.models.map(f=>[f.name,f.cost])),S=y.map(f=>({name:f.name,cost:Math.max(w.get(f.name)??0,0)})).filter(f=>f.cost>1e-9),v=c.models.reduce((f,_)=>f+($.has(_.name)?0:_.cost),0);return v>1e-9&&S.push({name:ae,cost:v}),{label:c.label,info:c.info,cost:c.cost,steps:c.steps,parts:S}});if(s!==j)return;ie(b),Ye(C),x(`chart(${e}): ${r.length}/${n.length} Buckets (${l}), Summe=${C.reduce((c,w)=>c+w.cost,0).toFixed(2)}, Modelle=${y.length}${b.other?"+weitere":""}`)}catch(n){s===j&&(ye(!0),ie({items:[]})),x(`chart(${e}) FEHLER: ${n instanceof Error?n.message:String(n)}`)}finally{s===j&&Ke(!1)}},ot=()=>{I()&&(Date.now()-tt<3e3||Me(F(),!0))},J=e=>{if(e==="week")return 7;if(e==="today")return 12;const o=new Date;return o.setHours(0,0,0,0),new Date(o.getFullYear(),o.getMonth()+1,0).getDate()},nt=e=>e<=7?44:e<=12?28:12,X=e=>nt(e)*e+26,ce=4,st=208,Xt=()=>document.querySelector(".overall-costs-models:not(.overall-costs-chart)"),Qt=(e,o)=>{const s=Xt()?.getBoundingClientRect();if(s){const l=Math.max(8,s.left-X(J(e))-ce);return s.bottom-s.top>=st?B({left:l,top:s.top,bottom:null,flushBottom:s.bottom,anchorLeft:s.left}):B({left:l,top:null,bottom:window.innerHeight-s.bottom,flushBottom:s.bottom,anchorLeft:s.left}),!0}const n=o?.closest?.(".overall-costs-card"),r=(n??o)?.getBoundingClientRect();return r?(n?.classList.contains("overall-costs-card--bar")?B({left:10,top:null,bottom:Math.max(8,window.innerHeight-r.top+8)}):r.bottom-r.top>=st?B({left:Math.max(8,r.left-X(J(e))-ce),top:r.top,bottom:null,flushBottom:r.bottom,anchorLeft:r.left}):B({left:Math.max(8,r.left-X(J(e))-ce),top:null,bottom:window.innerHeight-r.bottom,flushBottom:r.bottom,anchorLeft:r.left}),!0):!1};let Q;const _e=()=>{const e=Z();if(!e)return;let{left:o,top:s,bottom:n}=e;if(e.anchorLeft!==void 0&&(o=Math.max(8,e.anchorLeft-X(J(F()))-ce)),s!==null&&e.flushBottom!==void 0){const r=document.querySelector(".overall-costs-chart");if(r){const l=r.getBoundingClientRect().height;s+l>e.flushBottom+1&&(s=null,n=window.innerHeight-e.flushBottom)}}(o!==e.left||s!==e.top||n!==e.bottom)&&B({...e,left:o,top:s,bottom:n})},de=(e,o)=>{if(Ge(e),!Qt(e,o)){x("chart: öffnen ohne Anker — verweigert");return}R(),re(-1),We(!0),x(`chart: öffnen (${e})`),Me(e,!0),queueMicrotask(_e)},H=()=>{We(!1),B(void 0),re(-1),Q?.disconnect()},rt=()=>{const e=W();return e==="week"||e==="month"||e==="today"?e:F()},eo=()=>{I()||de(rt())},to=()=>{I()?H():de(rt())},oo=(e,o)=>{I()&&F()===e?H():de(e,o)},no=e=>{I()?H():de(F(),e)},so=e=>{e!==F()&&(Ge(e),Me(e,!0))},ue=e=>{const o=e==="today"?P().todayModels:e==="week"?P().weekModels:e==="month"?P().monthModels:P().models,s=new Map;for(const n of o??[]){const r=String(n?.model?.id??"?"),l=s.get(r)??{id:r,cost:0,input:0,output:0};typeof n?.cost=="number"&&(l.cost+=n.cost);const i=n?.tokens;typeof i?.input=="number"&&(l.input+=i.input),typeof i?.output=="number"&&(l.output+=i.output),s.set(r,l)}return[...s.values()].sort((n,r)=>r.cost-n.cost)},Ae=e=>{const o=()=>e.pos?.()??{},s=()=>e.width?e.width():void 0,n=o().left!==void 0||o().right!==void 0||o().top!==void 0||o().bottom!==void 0,r=l=>l==null?"auto":`${l}px`;return(()=>{var l=Ct();return t.use(i=>e.onElement?.(i),l),l.addEventListener("mouseenter",i=>e.onMouseEnter?.(i)),t.insert(l,()=>e.children),t.effect(i=>{var m=e.extra?`overall-costs-models ${e.extra}`:"overall-costs-models",h=xe()?"true":void 0,p=n?{position:"fixed",left:r(o().left),right:r(o().right),top:r(o().top),bottom:r(o().bottom),width:s()===void 0?void 0:`${s()}px`}:{};return m!==i.e&&t.className(l,i.e=m),h!==i.t&&t.setAttribute(l,"data-fading",i.t=h),i.a=t.style(l,p,i.a),i},{e:void 0,t:void 0,a:void 0}),l})()},at=e=>(()=>{var o=Do();return t.insert(o,t.createComponent(u.For,{get each(){return e.tabs},children:s=>(()=>{var n=Eo();return n.$$click=()=>e.onSelect?.(s.id),t.insert(n,()=>s.label),t.effect(()=>t.setAttribute(n,"data-active",e.active()===s.id)),n})()})),o})(),ro=()=>t.createComponent(at,{get tabs(){return[{id:"total",label:a.t("costs.total")},{id:"month",label:a.t("costs.month")},{id:"week",label:a.t("costs.week")},{id:"today",label:a.t("costs.today")}]},active:()=>W(),onSelect:e=>Ve(e)}),ao=()=>t.createComponent(u.Show,{get when(){return ue(W()).length>0},get fallback(){return(()=>{var e=Ee(),o=e.firstChild;return t.insert(o,()=>a.t("costs.models.none")),e})()},get children(){return[t.createComponent(u.For,{get each(){return ue(W()).slice(0,pe)},children:e=>(()=>{var o=Po(),s=o.firstChild,n=s.firstChild,r=s.nextSibling;return t.insert(n,()=>e.id),t.insert(s,t.createComponent(u.Show,{get when(){return Dt&&e.input+e.output>0},get children(){var l=Io(),i=l.firstChild,m=i.nextSibling;return m.nextSibling,t.insert(l,()=>Pe(e.input),m),t.insert(l,()=>Pe(e.output),null),l}}),null),t.insert(r,()=>O(e.cost)),o})()}),t.createComponent(u.Show,{get when(){return ue(W()).length>pe},get children(){var e=Lo(),o=e.firstChild,s=o.firstChild,n=s.nextSibling;return n.nextSibling,t.insert(o,()=>ue(W()).length-pe,n),t.insert(o,()=>a.t("costs.models.more"),null),e}})]}}),lt=()=>[t.createComponent(ro,{}),t.createComponent(ao,{}),t.createComponent(u.Show,{when:ge==="panel",get children(){var e=Oo(),o=e.firstChild;return e.$$click=()=>to(),e.addEventListener("mouseenter",()=>eo()),t.insert(e,t.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"}),o),t.insert(o,()=>a.t("costs.chart.toggle")),t.effect(s=>{var n=a.t("costs.chart.open"),r=a.t("costs.chart.open"),l=I();return n!==s.e&&t.setAttribute(e,"title",s.e=n),r!==s.t&&t.setAttribute(e,"aria-label",s.t=r),l!==s.a&&t.setAttribute(e,"data-active",s.a=l),s},{e:void 0,t:void 0,a:void 0}),e}})],lo=()=>t.createComponent(at,{get tabs(){return[{id:"today",label:a.t("costs.today")},{id:"week",label:a.t("costs.week")},{id:"month",label:a.t("costs.month")}]},active:()=>F(),onSelect:e=>so(e)}),io=e=>{const o=e.rows,s=o.length;if(s===0)return[];const n=nt(s),r=Math.max(4,n-(s<=7?10:s<=12?6:5)),l=12,i=82,m=l+i,h=n*s,p=m+16,g=Math.max(...o.map(y=>y.cost),0),D=Math.max(...o.map(y=>y.steps),0);return(()=>{var y=Ho(),E=y.firstChild;return t.setAttribute(y,"width",h),t.setAttribute(y,"viewBox",`0 0 ${h} ${p}`),t.insert(y,t.createComponent(u.Show,{when:g>0,get children(){var b=Ro();return t.insert(b,()=>O(g)),b}}),E),t.setAttribute(E,"x2",h),t.insert(y,t.createComponent(u.For,{each:o,children:(b,$)=>{const C=g>0&&b.cost>0?Math.max(b.cost/g*i,2):0,c=b.parts.length>0?b.parts:[{name:ae,cost:b.cost}],w=b.cost>0?b.cost:1,S=[];{let v=0;for(let f=0;f<c.length;f++){const _=f===c.length-1?Math.max(C-v,0):c[f].cost/w*C;S.push({name:c[f].name,y:m-v-_,h:_}),v+=_}}return[t.createComponent(u.For,{each:S,children:(v,f)=>(()=>{var _=zo();return t.setAttribute(_,"width",r),t.effect(T=>{var gt=$()*n+(n-r)/2,vt=v.y,ft=Math.max(v.h,1),bt=f()===S.length-1?s<=12?2.5:1:0,wt=Wt(v.name),xt=Ce()===$()?1:.85;return gt!==T.e&&t.setAttribute(_,"x",T.e=gt),vt!==T.t&&t.setAttribute(_,"y",T.t=vt),ft!==T.a&&t.setAttribute(_,"height",T.a=ft),bt!==T.o&&t.setAttribute(_,"rx",T.o=bt),wt!==T.i&&t.setAttribute(_,"fill",T.i=wt),xt!==T.n&&t.setAttribute(_,"opacity",T.n=xt),T},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),_})()}),(()=>{var v=No();return t.setAttribute(v,"font-size",s<=12?"9.5":"8.5"),t.insert(v,()=>b.label),t.effect(f=>{var _=$()*n+n/2,T=Ce()===$()?"rgba(240,240,244,0.95)":"rgba(240,240,244,0.5)";return _!==f.e&&t.setAttribute(v,"x",f.e=_),T!==f.t&&t.setAttribute(v,"fill",f.t=T),f},{e:void 0,t:void 0}),v})()]}}),null),t.insert(y,t.createComponent(u.Show,{when:D>0,get children(){return[(()=>{var b=Fo();return t.effect(()=>t.setAttribute(b,"points",o.map(($,C)=>`${C*n+n/2},${m-3-$.steps/D*(i-8)}`).join(" "))),b})(),t.createComponent(u.For,{each:o,children:(b,$)=>(()=>{var C=Bo();return t.effect(c=>{var w=$()*n+n/2,S=m-3-b.steps/D*(i-8);return w!==c.e&&t.setAttribute(C,"cx",c.e=w),S!==c.t&&t.setAttribute(C,"cy",c.t=S),c},{e:void 0,t:void 0}),C})()})]}}),null),t.insert(y,t.createComponent(u.For,{each:o,children:(b,$)=>(()=>{var C=Uo();return C.addEventListener("mouseleave",()=>re(-1)),C.addEventListener("mouseenter",()=>re($())),t.setAttribute(C,"width",n),t.effect(()=>t.setAttribute(C,"x",$()*n)),C})()}),null),y})()},it=3,co=()=>{const e=()=>le().items.slice(it),o=()=>e().map(s=>`${s.name} · ${O(s.cost)} · ${s.share}`).join(`
`);return(()=>{var s=jo();return t.insert(s,t.createComponent(u.For,{get each(){return le().items.slice(0,it)},children:n=>(()=>{var r=qo(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return t.insert(i,()=>n.name),t.insert(m,()=>n.share),t.effect(h=>{var p=`${n.name} · ${O(n.cost)} · ${n.share}`,g=n.color;return p!==h.e&&t.setAttribute(r,"title",h.e=p),g!==h.t&&t.setStyleProperty(l,"background",h.t=g),h},{e:void 0,t:void 0}),r})()}),null),t.insert(s,t.createComponent(u.Show,{get when(){return le().other},keyed:!0,children:n=>(()=>{var r=Wo(),l=r.firstChild,i=l.nextSibling,m=i.nextSibling;return t.insert(i,()=>a.t("costs.models.more")),t.insert(m,()=>n.share),t.effect(()=>t.setAttribute(r,"title",`${a.t("costs.models.more")} · ${O(n.cost)} · ${n.share}`)),r})()}),null),t.insert(s,t.createComponent(u.Show,{get when(){return e().length>0},get children(){var n=Vo();return n.firstChild,t.insert(n,()=>e().length,null),t.effect(()=>t.setAttribute(n,"title",o())),n}}),null),s})()},uo=()=>{const e=()=>{if(Ut()&&U().length===0)return a.t("costs.loading");const o=Ce(),s=o>=0?U()[o]:void 0;if(s){const r=[...s.parts].sort((m,h)=>h.cost-m.cost)[0],l=r&&r.name!==ae?`${qt(r.name,22)} ${ke(r.cost,s.cost)}`:"",i=l?` · ${l}`:"";return`${s.info} · ${O(s.cost)} · ${s.steps} ${a.t("costs.chart.steps")}${i}`}const n=$e()>0?` · ${$e()} ${a.t("costs.chart.steps")}`:"";return`${a.t("costs.chart.sum")} ${O(Je())}${n}`};return(()=>{var o=Go();return t.insert(o,e),o})()},ho=()=>[t.createComponent(lo,{}),t.createComponent(u.Show,{get when(){return!Vt()},get fallback(){return(()=>{var e=Ee(),o=e.firstChild;return t.insert(o,()=>a.t("costs.chart.unavailable")),e})()},get children(){return[(()=>{var e=Ko();return t.insert(e,t.createComponent(u.Show,{get when(){return U().length===0||Je()===0&&$e()===0},get fallback(){return t.createComponent(u.Show,{get when(){return U()},keyed:!0,children:o=>t.createComponent(io,{rows:o})})},get children(){var o=Ee(),s=o.firstChild;return t.insert(s,(()=>{var n=t.memo(()=>U().length===0);return()=>n()?a.t("costs.loading"):a.t("costs.models.none")})()),o}})),e})(),t.createComponent(co,{}),t.createComponent(uo,{})]}})],mo=(e,o)=>{const n=[];for(const r of[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")])n.push(r.getBoundingClientRect());return n.some(r=>e>=r.left-12&&e<=r.right+12&&o>=r.top-12&&o<=r.bottom+12)},ct=e=>{if(!M){if(!G()&&!se()&&!I()){R();return}if(mo(e.clientX,e.clientY)){R();return}xe()||Bt()}};document.addEventListener("mousemove",ct),u.onCleanup(()=>{document.removeEventListener("mousemove",ct),R()});const dt=e=>(()=>{var o=Yo(),s=o.firstChild;return o.addEventListener("mouseenter",n=>{e.inline?Y("total",void 0,!0):Y("total",n.currentTarget)}),t.insert(o,t.createComponent(a.ui.Icon,{get name(){return a.icons.coins},size:"small"}),s),t.insert(s,()=>a.t("costs.title")),t.insert(o,t.createComponent(u.Show,{when:ge==="header",get children(){var n=St();return n.$$click=r=>{r.stopPropagation(),no(r.currentTarget)},t.insert(n,t.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),t.effect(r=>{var l=a.t("costs.chart.open"),i=a.t("costs.chart.open"),m=I();return l!==r.e&&t.setAttribute(n,"title",r.e=l),i!==r.t&&t.setAttribute(n,"aria-label",r.t=i),m!==r.a&&t.setAttribute(n,"data-active",r.a=m),r},{e:void 0,t:void 0,a:void 0}),n}}),null),t.insert(o,t.createComponent(u.Show,{get when(){return t.memo(()=>!!e.inline)()&&G()},get children(){return t.createComponent(Ae,{onMouseEnter:()=>qe(),get children(){return t.createComponent(lt,{})}})}}),null),t.effect(()=>t.className(o,"overall-costs-head"+(e.up?" overall-costs-head--up":"")+(e.side?" overall-costs-head--side":""))),o})(),po={total:a.icons.coins,today:a.icons.calendar,week:a.icons.calendar,month:a.icons.calendar,session:a.icons.session,agents:a.icons.bot},go={total:a.t("costs.total"),today:a.t("costs.today"),week:a.t("costs.week"),month:a.t("costs.month"),session:a.t("costs.session"),agents:a.t("costs.agents")},Te=e=>{if(e==="total")return Math.max(P().total,0);if(e==="today")return Math.max(P().today,0);if(e==="week")return Math.max(P().week,0);if(e==="month")return Math.max(P().month,0);if(e==="session"){const s=oe();return typeof s=="number"?s:0}const o=fe();return o&&o.cost>0?o.cost:0},vo=e=>{if(!A)return!0;if(e==="agents"){const o=fe();return o!==void 0&&o.count>0&&o.cost>0}return e==="session"?oe()!==void 0:Te(e)>0},fo=()=>N.filter(vo),ut=()=>fo().length>0||ee()!==void 0;function ht(e={}){const o=()=>fe(),s=()=>{if(!A)return N;const n=o();return N.filter(r=>r==="agents"?n!==void 0&&n.count>0&&n.cost>0:r==="session"?oe()!==void 0:Te(r)>0)};return[t.createComponent(u.For,{get each(){return s()},children:n=>{const r=n==="total"||n==="today"||n==="week"||n==="month"?{class:"overall-costs-row overall-costs-row--hoverable",onMouseEnter:i=>{e.inline?Y(n,void 0,!0):Y(n,i.currentTarget)}}:{class:"overall-costs-row"},l=n==="today"||n==="week"||n==="month";return(()=>{var i=Jo(),m=i.firstChild,h=m.nextSibling;return t.spread(i,r,!1,!0),t.insert(i,t.createComponent(a.ui.Icon,{get name(){return po[n]},size:"small"}),m),t.insert(m,()=>go[n],null),t.insert(m,(()=>{var p=t.memo(()=>n==="agents"&&(o()?.count??0)>1);return()=>p()?` (${o()?.count})`:""})(),null),t.insert(h,()=>O(Te(n))),t.insert(i,t.createComponent(u.Show,{when:Et&&l,get children(){var p=St();return p.$$click=g=>{g.stopPropagation(),oo(n,g.currentTarget)},t.insert(p,t.createComponent(a.ui.Icon,{get name(){return a.icons.chart},size:"small"})),t.effect(g=>{var D=a.t("costs.chart.open"),y=a.t("costs.chart.open"),E=I()&&F()===n;return D!==g.e&&t.setAttribute(p,"title",g.e=D),y!==g.t&&t.setAttribute(p,"aria-label",g.t=y),E!==g.a&&t.setAttribute(p,"data-active",g.a=E),g},{e:void 0,t:void 0,a:void 0}),p}}),null),i})()}}),t.createComponent(u.Show,{get when(){return t.memo(()=>!!e.showUpdate)()&&ee()},get children(){var n=Zo(),r=n.firstChild,l=r.nextSibling;return n.$$click=Pt,t.insert(l,ee),n}})]}const[bo,he]=u.createSignal(!1),mt=e=>{if(e.key==="Escape"){if(I()){H();return}he(!1)}};document.addEventListener("keydown",mt,!0);const pt=e=>{if(!I())return;const o=e.target;o&&typeof o.closest=="function"&&o.closest(".overall-costs-card, .overall-costs-models")||H()};document.addEventListener("mousedown",pt),u.onCleanup(()=>{document.removeEventListener("keydown",mt,!0),document.removeEventListener("mousedown",pt),H(),he(!1)}),a.add(z.Slot,()=>Ht()?{at:"window.bottom",order:20,render:()=>[t.createComponent(u.Show,{get when(){return P().total>=0},get fallback(){return(()=>{var e=Xo(),o=e.firstChild,s=o.firstChild;return t.className(e,Oe),t.insert(s,()=>a.t("costs.loading")),e})()},get children(){return t.createComponent(u.Show,{get when(){return ut()},get children(){var e=Ct();return t.className(e,Oe),t.insert(e,t.createComponent(dt,{up:!0}),null),t.insert(e,t.createComponent(ht,{showUpdate:!0}),null),e}})}}),t.createComponent(u.Show,{get when(){return se()},get children(){return t.createComponent(t.Portal,{get children(){return t.createComponent(Ae,{pos:()=>({left:se().left,bottom:se().bottom}),onMouseEnter:()=>{G()||x("panel: mouseenter NACH hide — Race erkannt"),qe()},get children(){return t.createComponent(lt,{})}})}})}}),t.createComponent(u.Show,{get when(){return t.memo(()=>!!I())()&&Z()},get children(){return t.createComponent(t.Portal,{get children(){return t.createComponent(Ae,{extra:"overall-costs-chart",width:()=>X(J(F())),pos:()=>({left:Z().left,top:Z().top,bottom:Z().bottom}),onElement:e=>{Q?.disconnect(),!Q&&typeof ResizeObserver<"u"&&(Q=new ResizeObserver(()=>_e())),Q?.observe(e),queueMicrotask(_e)},get children(){return t.createComponent(ho,{})}})}})}})]}:void 0),a.add(z.ComposerPill,()=>{if(Ue())return{id:"overall",order:60,show:e=>{const o=P();if(!(o.total<0)&&ut())return{icon:a.icons.coins,label:`${O(o.total)}`,title:a.t("costs.summary.title"),run:()=>he(s=>!s)}}}}),a.add(z.Slot,()=>Ue()?{at:"window.bottom",order:21,render:()=>t.createComponent(u.Show,{get when(){return bo()},get children(){return t.createComponent(t.Portal,{get children(){var e=Qo(),o=e.firstChild;return e.$$click=()=>{he(!1),H()},o.$$click=s=>s.stopPropagation(),t.insert(o,t.createComponent(dt,{side:!0,inline:!0}),null),t.insert(o,t.createComponent(ht,{inline:!0,showUpdate:!0}),null),e}})}})}:void 0),x("setup fertig (Karte/Pill/Auto-Regeln beigetragen)");const De=e=>{try{const o=[...document.querySelectorAll(".overall-costs-card, .overall-costs-models")],s=o.map((n,r)=>{const l=n.getBoundingClientRect(),i=getComputedStyle(n),m=n.firstElementChild;return`#${r} ${Math.round(l.width)}x${Math.round(l.height)}@(${Math.round(l.x)},${Math.round(l.y)}) justify=${i.justifyContent} firstX=${m?Math.round(m.getBoundingClientRect().x):"?"} text="${(n.textContent??"").slice(0,50)}"`}).join(" ; ");x(`DOM[${e}]: ${o.length} Karte(n): ${s||"-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${ve()} modus=${L}`)}catch(o){x(`DOM[${e}]: Messung fehlerhaft: ${o instanceof Error?o.message:String(o)}`)}};return k&&(window.setTimeout(()=>De("4s"),4e3),window.setTimeout(()=>De("12s"),12e3),M&&window.setTimeout(()=>{const e=document.querySelector(".overall-costs-head");e?Y(M,e):x("shot: kein Kopf-Element gefunden")},4e3)),u.onCleanup(()=>window.removeEventListener("resize",Be)),()=>clearInterval(Nt)},main(a){if(a.provide(_t,{open:M=>{try{const A=String(M??"");if(!/^https:\/\/github\.com\/M-BSquared\/OverAllCost/.test(A))return;import("node:child_process").then(x=>{const L=process.platform==="darwin"?"open":"xdg-open";x.spawn(L,[A],{detached:!0,stdio:"ignore"}).unref()})}catch{}}}),(a.options??{}).debug!==!0)return;const d="/tmp/opencode/overall-costs-eval.log",k="/tmp/opencode/overall-costs-window.log";try{import("node:fs").then(M=>{M.appendFileSync(d,`main eval ok ${new Date().toISOString()} pid=${process.pid}
`)})}catch{}try{import("node:fs").then(M=>{M.appendFileSync(k,`${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})
`)})}catch{}a.provide(Mt,{log:M=>{try{import("node:fs").then(A=>{A.appendFileSync(k,`${M}
`)})}catch{}}})}});t.delegateEvents(["click"]);exports.default=rn;
