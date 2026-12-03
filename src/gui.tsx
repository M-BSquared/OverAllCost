import { VERSION } from "./version"
import { Schema } from "effect"

import { ComposerPill, createKeyed, Ipc, Plugin, Slot, Style } from "@opencode/plugin/gui"

import { For, Show, createSignal, onCleanup, type JSX } from "solid-js"

import { Portal } from "solid-js/web"

import coinsIcon from "./icons/coins.svg?raw"

import calendarIcon from "./icons/calendar-days.svg?raw"

import sessionIcon from "./icons/message-square-text.svg?raw"

import botIcon from "./icons/bot.svg?raw"

import chartIcon from "./icons/chart-column.svg?raw"

const CURRENCIES = new Set(["USD", "EUR", "GBP", "JPY", "CNY"])

// money ist symbol-vollständig (USD: „$474,65“, EUR: „474,65 €“) - JSX enthält KEIN zusätzliches „$"!

// Betragsformat: "auto" (Standard) behält die bewährte de-DE-Gruppierung

// („1.234,56 $“/„$1.234,56“); eine explizite BCP-47-Kennung wie "en-US" ändern

// Dezimal- und Gruppentrennzeichen („$1,234.56“).

const moneyFor = (currency: string, locale?: string) => {

  if (currency === "USD") {

    return (n: number) =>

      "$" +

      new Intl.NumberFormat(locale ?? "de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.max(n, 0))

  }

  return (n: number) =>

    new Intl.NumberFormat(locale ?? "de-DE", { style: "currency", currency }).format(Math.max(n, 0))

}

type ModelTabSource = "total" | "today" | "week" | "month" | "sessions"

// Version + Repo — bei jedem Release mit package.json synchron halten.



const RELEASE_URL = "https://github.com/M-BSquared/OverAllCost/releases/latest"

const LATEST_API = "https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest"

const CACHE_KEY = "M-BSquared.overall-cost.update-check"

const UPDATE_HINT = "New release available on GitHub — click to open the releases page"

// Diagnose-Kanal: Window schickt Log-Zeilen an den Main-Prozess; dort landen sie in einer Datei.

const Devlog = Ipc.define({

  id: "M-BSquared.overall-cost.devlog",

  methods: { log: { input: Schema.String } },

})

// Update-Klick: der Main-Prozess öffnet die Freigabe-Seite im Standardbrowser.

const OpenExternal = Ipc.define({

  id: "M-BSquared.overall-cost.open-external",

  methods: { open: { input: Schema.String } },

})

// Plugin-Selbstupdate: der Main-Prozess ermittelt über das Server-Inventar
// das lokale Installationsverzeichnis («source.type "local"») und führt dort
// einen sicheren Git-Pull aus (--ff-only — divergierte lokale Änderungen
// führen NICHT zum Update; der Aufrufer weicht dann auf die Release-Seite aus).
const UpdateSelf = Ipc.define({
  id: "M-BSquared.overall-cost.update-self",
  methods: {
    update: {
      input: Schema.Struct({ current: Schema.String }),
      output: Schema.Struct({ ok: Schema.Boolean, version: Schema.String, message: Schema.String }),
    },
  },
})

async function fetchStats(client: unknown, from?: number, to?: number, tools?: "none") {

  const c = client as {

    session?: { stats?: (i?: unknown) => Promise<unknown> }

    experimental?: { session?: { stats?: (i?: unknown) => Promise<unknown> } }

  }

  const call = c.session?.stats ?? c.experimental?.session?.stats

  if (typeof call !== "function") throw new Error("session stats API not available")

  // Nur belegte Felder senden — niemals undefined als Query-Parameter.

  const input: Record<string, unknown> = {}

  if (from !== undefined) input.from = from

  if (to !== undefined) input.to = to

  if (tools !== undefined) input.tools = tools

  return call.call(c, Object.keys(input).length > 0 ? input : undefined)

}

const css = `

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

`

export default Plugin.define({

  icons: { coins: coinsIcon, calendar: calendarIcon, session: sessionIcon, bot: botIcon, chart: chartIcon },

  i18n: {

    en: {

      "costs.title": "Costs",

      "costs.total": "Total",

      "costs.today": "Today",

      "costs.week": "Week",

      "costs.month": "Month",

      "costs.session": "Session",

      "costs.agents": "Agents",

      "costs.agents.more": "more agents",

      "costs.sessions.more": "more sessions",

      "costs.sessions.unnamed": "(untitled)",

      "costs.models.more": "more models",

      "costs.models.none": "no usage recorded",

      "costs.summary.title": "Costs — global, today and current session",

      "costs.loading": "loading…",

      "costs.chart.open": "Show history",

      "costs.chart.toggle": "Stats",

      "costs.chart.sum": "Sum",

      "costs.chart.steps": "Steps",

      "costs.chart.unavailable": "History not available",

    },

    de: {

      "costs.title": "Kosten",

      "costs.total": "Gesamt",

      "costs.today": "Heute",

      "costs.week": "Woche",

      "costs.month": "Monat",

      "costs.session": "Session",

      "costs.agents": "Agenten",

      "costs.agents.more": "weitere Agenten",

      "costs.sessions.more": "weitere Sessions",

      "costs.sessions.unnamed": "(unbenannt)",

      "costs.models.more": "weitere Modelle",

      "costs.models.none": "noch keine Nutzung",

      "costs.summary.title": "Kosten — gesamt, heute und aktuelle Session",

      "costs.loading": "lädt…",

      "costs.chart.open": "Verlauf anzeigen",

      "costs.chart.toggle": "Statistik",

      "costs.chart.sum": "Summe",

      "costs.chart.steps": "Schritte",

      "costs.chart.unavailable": "Verlauf nicht verfügbar",

    },

    fr: {

      "costs.title": "Coûts",

      "costs.total": "Total",

      "costs.today": "Aujourd'hui",

      "costs.week": "Semaine",

      "costs.month": "Mois",

      "costs.session": "Session",

      "costs.agents": "Agents",

      "costs.agents.more": "plus d'agents",

      "costs.sessions.more": "plus de sessions",

      "costs.sessions.unnamed": "(sans titre)",

      "costs.models.more": "plus de modèles",

      "costs.models.none": "aucune utilisation enregistrée",

      "costs.summary.title": "Coûts — globaux, aujourd'hui et session courante",

      "costs.loading": "chargement…",

      "costs.chart.open": "Voir l'historique",

      "costs.chart.toggle": "Stats",

      "costs.chart.sum": "Somme",

      "costs.chart.steps": "Étapes",

      "costs.chart.unavailable": "Historique indisponible",

    },

    es: {

      "costs.title": "Costes",

      "costs.total": "Total",

      "costs.today": "Hoy",

      "costs.week": "Semana",

      "costs.month": "Mes",

      "costs.session": "Sesión",

      "costs.agents": "Agentes",

      "costs.agents.more": "más agentes",

      "costs.sessions.more": "más sesiones",

      "costs.sessions.unnamed": "(sin título)",

      "costs.models.more": "más modelos",

      "costs.models.none": "sin uso registrado",

      "costs.summary.title": "Costes — global, hoy y sesión actual",

      "costs.loading": "cargando…",

      "costs.chart.open": "Ver historial",

      "costs.chart.toggle": "Estadísticas",

      "costs.chart.sum": "Suma",

      "costs.chart.steps": "Pasos",

      "costs.chart.unavailable": "Historial no disponible",

    },

  },

  setup(ctx) {

    // Alle Optionen an einem Ort (opencode.json → plugins[].options):

    const OPT = (ctx.options ?? {}) as {

      display?: string

      cardStyle?: string

      align?: string

      models?: number

      tokens?: boolean

      currency?: string

      barStats?: string | string[]

      barStat?: string

      numberLocale?: string

      narrowWidth?: number

      hideZero?: boolean

      updateCheck?: boolean

      sessionPanel?: boolean

      agentsPanel?: boolean

      chart?: boolean | string

      debug?: boolean

      debugShot?: string

    }

    // "debug": true schreibt Plugin-Diagnose (Lifecycle/Statistik/Panel-Geometrie)

    // in den Devlog-Kanal. Standard AUS — die Diagnose schreibt sonst laufend

    // temp-Log-Zeilen, die eine Veröffentlichung sauber hält.

    const DEBUG = OPT.debug === true

    // dev-Screenshot-Hilfe: "debugShot": "total"|"week"|"month"|"today" öffnet das

    // Modell-Panel 4 s nach Start automatisch an der Kopfzeile und hält es offen

    // (Verstecken unterdrückt), damit Aufnahmen ohne Maus-Hover gelingen.

    const SHOT =

      OPT.debugShot === "total" || OPT.debugShot === "today" || OPT.debugShot === "week" || OPT.debugShot === "month"

        ? OPT.debugShot

        : undefined

    // Zeilen mit $0,00 (startende Woche, leere Session, Agenten ohne Einsatz)

    // stehen standardmäßig weg. "hideZero": false zeigt sie trotzdem an.

    const HIDE_ZERO = OPT.hideZero !== false

    const say = (message: string) => {

      if (!DEBUG) return

      try {

        // RPC kann als Promise rejecten (Hot-Reload: "plugin went away") — nicht unhandled ins Netz lassen.

        const call = ctx.main(Devlog).log(`${new Date().toISOString()} ${message}`)

        if (call && typeof (call as { catch?: unknown }).catch === "function") {

          (call as Promise<unknown>).catch(() => undefined)

        }

      } catch {

        /* Devlog nicht verfügbar — egal, Diagnose ist optional */

      }

    }

    // Anzeigewahl: "card" (immer Karte), "pill" (immer Pill) oder "auto"

    // (Karte bei breitem Fenster, Pill wenn zu schmal für den Chat). Standard: "auto".

    const DISPLAY_MODE = OPT.display === "card" ? "card" : OPT.display === "pill" ? "pill" : "auto"

    // Darstellung der Karte: "bar" (eine horizontale Leiste unter dem Chat, Standard)

    // oder "table" (Zeilen untereinander).

    const CARD_STYLE = OPT.cardStyle === "table" ? "table" : "bar"

    // Ausrichtung der Leiste: "right" (Standard, Gruppen an der rechten Kante) oder "left".

    const ALIGN = OPT.align === "left" ? "left" : "right"

    // Maximale Anzahl der Modelle im Hover-Panel (Standard 6).

    const MODEL_LIMIT = typeof OPT.models === "number" && OPT.models >= 1 ? Math.floor(OPT.models) : 6

    // Tokens in der Modellliste anzeigen (input/output je Modell): Standard AN,

    // passend zur directaes-Modellpanel — Option "tokens": false macht die Einzeiler.

    const SHOW_MODEL_TOKENS = OPT.tokens !== false

    // Fenster zu schmal (Standard 1000 px)? Bei "auto" weicht die Karte dann auf die Pill aus.

    const NARROW_LIMIT = typeof OPT.narrowWidth === "number" && OPT.narrowWidth >= 320 ? Math.floor(OPT.narrowWidth) : 1000

    // Verlaufs-Graph: "panel" (Standard) = KEIN Button in der Bar — beim

    // Hover über Heute/Woche/Monat öffnet das Modelle-Panel, und DORT sitzt

    // rechts in der Tab-Leiste der Statistik-Button (Icon + Schrift). Hover

    // darauf zeigt die Graph-Card als Peek LINKS neben dem Modelle-Panel,

    // Klick pinnt sie; Escape/Klick außerhalb/erneuter Klick schließen.

    // "buttons" = dauerhafte Chart-Buttons in den Zeilen; "header" = EIN

    // Button am Kosten-Kopf; false = aus.

    const CHART_MODE: "panel" | "buttons" | "header" | "off" =

      OPT.chart === false ? "off" : OPT.chart === "buttons" ? "buttons" : OPT.chart === "header" ? "header" : "panel"

    const CHART_ROW_BUTTONS = CHART_MODE === "buttons"

    // Sessions-Panel: bewusst STANDARDMÄSSIG AUS — erst mit "sessionPanel":

    // true macht Hover über die Session-Zeile das Panel mit den teuersten

    // Konversationen auf (kein eigener Tab in der Tab-Zeile).

    const SESSION_PANEL = OPT.sessionPanel === true

    // Agents-Card: schmale Floating-Card mit Kosten und Tokens JE Agent der

    // aktiven Session. Hover über die Agents-Zeile zeigt sie (Peek), Klick

    // schaltet auf/zu — dasselbe Ensemble-Verhalten wie der Verlaufs-Graph.

    // Standard AN ("agentsPanel": false stellt sie ab) — im Unterschied zum

    // Sessions-Panel, das bewusst opt-in ist.

    const AGENTS_PANEL = OPT.agentsPanel !== false

    const fmtTokCompact = (n: number): string => {

      if (n >= 1e9) return (n / 1e9).toFixed(2).replace(".", ",") + "Mrd."

      if (n >= 1e6) return (n / 1e6).toFixed(1).replace(".", ",") + "M"

      if (n >= 1e3) return (n / 1e3).toFixed(n < 10000 ? 1 : 0).replace(".", ",") + "k"

      return String(Math.round(n))

    }

    const cardClass = `overall-costs-card${CARD_STYLE === "bar" ? ` overall-costs-card--bar${ALIGN === "right" ? " overall-costs-align-right" : ""}` : ""}`

    // Währung: "USD" (Standard) | EUR | GBP | JPY | CNY — unbekannt → USD.

    const CURRENCY =

      typeof OPT.currency === "string" && CURRENCIES.has(OPT.currency.toUpperCase())

        ? OPT.currency.toUpperCase()

        : "USD"

    const LOCALE =

      typeof OPT.numberLocale === "string" && OPT.numberLocale.trim() ? OPT.numberLocale.trim() : undefined

    const money = moneyFor(CURRENCY, LOCALE)

    // ─── Update-Check (GitHub-Release, 6 h Cache,halbwegs aufgeräumt) ───

    const semver = (text: string): [number, number, number] | undefined => {

      const m = /^v?(\d+)\.(\d+)\.(\d+)/.exec(String(text ?? "").trim())

      return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : undefined

    }

    const isNewer = (a: string, b: string): boolean => {

      const x = semver(a)

      const y = semver(b)

      if (!x || !y) return false

      return x[0] !== y[0] ? x[0] > y[0] : x[1] !== y[1] ? x[1] > y[1] : x[2] > y[2]

    }

    const [updateAvail, setUpdateAvail] = createSignal<string | undefined>(undefined)

    const UPDATE_OPT = OPT.updateCheck !== false

    const checkUpdate = async (): Promise<void> => {

      try {

        let tag: string | undefined

        let ts = 0

        try {

          const cached = JSON.parse(window.localStorage.getItem(CACHE_KEY) ?? "null") as

            | { ts?: number; tag?: string }

            | null

          if (typeof cached?.ts === "number" && typeof cached.tag === "string" && Date.now() - cached.ts < 6 * 3600_000) {

            ts = cached.ts

            tag = cached.tag

          }

        } catch {

          /* kein localStorage — direkt frisch holen */

        }

        if (!tag || !ts) {

          const res = await fetch(LATEST_API, { headers: { Accept: "application/vnd.github+json" } })

          if (!res.ok) return

          const data = (await res.json()) as { tag_name?: string }

          tag = typeof data?.tag_name === "string" ? data.tag_name : undefined

          ts = Date.now()

          try {

            window.localStorage.setItem(CACHE_KEY, JSON.stringify({ ts, tag: tag ?? "" }))

          } catch { /* egal */ }

        }

        if (tag && isNewer(tag, VERSION)) setUpdateAvail(tag)

        say(`update-check: lokal=${VERSION} remote=${tag ?? "?"} → ${updateAvail() ?? "aktuell"}`)

      } catch {

        /* offline/Netz-Fehler — still */

      }

    }

    if (UPDATE_OPT) void checkUpdate()

        // Selbst-Update-Zustand der ⬆-Zeile: Klick startet den Git-Pull im
    // Main-Prozess (UpdateSelf-Ipc) — läuft: „⏳", Erfolg: „✓" (der Desktop
    // ersetzt die Karte beim Hot-Reload), fehlgeschlagen: Release-Seite als
    // manuelle Ausrede. Ein zweiter Klick während des Laufs tut nichts.
    const [selfUpdate, setSelfUpdate] = createSignal<"idle" | "running" | "done">("idle")
    const runSelfUpdate = () => {
      setSelfUpdate((state) => (state === "running" ? state : "running"))
      const finish = (state: "done" | "idle") => setSelfUpdate(state)
      try {
        Promise.resolve(ctx.main(UpdateSelf).update({ current: VERSION }))
          .then((result) => {
            if (result?.ok === true) {
              finish("done")
              say(`self-update: ok ${result.version} ${result.message}`)
            } else {
              finish("idle")
              say(`self-update: fehl — ${result?.message ?? "kein Ergebnis"}`)
              openReleases()
            }
          })
          .catch((error) => {
            finish("idle")
            say(`self-update: abgebrochen — ${error instanceof Error ? error.message : String(error)}`)
            openReleases()
          })
      } catch {
        finish("idle")
        openReleases()
      }
      // Watchdog: sollte der Main-Aufruf still bleiben (Netz/Inventory),
      // löst sich die Zeile nach 45 s frei und bietet die Release-Seite.
      window.setTimeout(() => {
        if (selfUpdate() === "running") {
          setSelfUpdate("idle")
          openReleases()
        }
      }, 45_000)
    }

const openReleases = () => {

      try {

        ctx.main(OpenExternal).open(RELEASE_URL)

      } catch { /* Main nicht erreichbar — egal */ }

    }

    say(`setup startet (id=${ctx.id}, display=${DISPLAY_MODE}, cardStyle=${CARD_STYLE}, currency=${CURRENCY})`)

    // Option "barStats": welche Stats in der LEISTE erscheinen und in welcher Reihenfolge.

    // Gültige Tokens: total, today, week, month, session, agents — CSV-String oder Array.

    // Tab-Rückwärtskompatibilität mit der älteren Option "barStat" (overall/weekly/monthly).

    const BAR_STATS_VALID = new Set(["total", "today", "week", "month", "session", "agents"])

    type BarStatId = "total" | "today" | "week" | "month" | "session" | "agents"

    const DEFAULT_BAR_STATS: Array<BarStatId> = ["total", "week", "today", "session", "agents"]

    const sanitizeBarStats = (raw: Array<BarStatId | string | undefined>): Array<BarStatId> => {

      const out: Array<BarStatId> = []

      for (const t of raw) {

        if (typeof t !== "string") continue

        const key = t.trim().toLowerCase()

        if (BAR_STATS_VALID.has(key) && !out.includes(key as BarStatId)) out.push(key as BarStatId)

      }

      return out.length > 0 ? out : DEFAULT_BAR_STATS

    }

    let BAR_STATS_CFG: Array<BarStatId>

    if (Array.isArray(OPT.barStats)) {

      BAR_STATS_CFG = sanitizeBarStats(OPT.barStats)

    } else if (typeof OPT.barStats === "string" && OPT.barStats.length > 0) {

      BAR_STATS_CFG = sanitizeBarStats(OPT.barStats.split(/[,\s]+/))

    } else if (OPT.barStat === "weekly") {

      BAR_STATS_CFG = ["week", ...DEFAULT_BAR_STATS.slice(2)]

    } else if (OPT.barStat === "monthly") {

      BAR_STATS_CFG = ["month", ...DEFAULT_BAR_STATS.slice(2)]

    } else {

      // Standard (und legacy "overall"): Gesamt · Woche · Heute · Session · Agenten

      BAR_STATS_CFG = DEFAULT_BAR_STATS

    }

    const [state, setState] = createSignal<{

      total: number

      today: number

      week: number

      month: number

      models: Array<{ model?: { id?: string }; cost?: number; tokens?: { input?: number; output?: number } }>

      todayModels: Array<{ model?: { id?: string }; cost?: number; tokens?: { input?: number; output?: number } }>

      weekModels: Array<{ model?: { id?: string }; cost?: number; tokens?: { input?: number; output?: number } }>

      monthModels: Array<{ model?: { id?: string }; cost?: number; tokens?: { input?: number; output?: number } }>

    }>({ total: -1, today: -1, week: -1, month: -1, models: [], todayModels: [], weekModels: [], monthModels: [] })

    let firstOkLogged = false

    // Fenster zu schmal? Bei "auto" weicht die Karte dann auf die Pill aus.

    const [narrow, setNarrow] = createSignal(window.innerWidth < NARROW_LIMIT)

    const onResize = () => {

      setNarrow(window.innerWidth < NARROW_LIMIT)

      setModelsRect(undefined)

      hideChart()

      hideAgents()

    }

    window.addEventListener("resize", onResize)

    const useCard = () => DISPLAY_MODE === "card" || (DISPLAY_MODE === "auto" && !narrow())

    const usePill = () => DISPLAY_MODE === "pill" || (DISPLAY_MODE === "auto" && narrow())

    // Kosten der aktuell gerouteten Session (USD, inkl. Subagents) - reaktiv aus den Server-Daten.

    const sessionCost = (): number | undefined => {

      const session = (ctx.sessions as { current?: () => { id: string; server?: { data?: unknown } } | undefined })

        .current?.()

      if (!session?.id) return undefined

      const data = (session.server as { data?: { session?: { cost?: (id: string) => unknown } } } | undefined)?.data

      const value = data?.session?.cost?.(session.id)

      return typeof value === "number" ? value : undefined

    }

    // Agenten-Rubrik: Subagent-Sessions der aktiven Session zählen, Kosten

    // summieren und JE Agent gruppieren (Kosten + Tokens + Session-Zähler) —

    // EINE Datenquelle für den Zeilenwert (rowValue/rowVisible) UND die

    // Agents-Card; deren Summen können so nicht auseinanderlaufen.

    type SessionRow = {

      id: string

      parentID?: string

      projectID?: string

      agent?: string

      cost?: number

      title?: string

      tokens?: { input?: number; output?: number }

    }

    type AgentRow = { id: string; cost: number; input: number; output: number; count: number }

    const agentRows = (): { rows: Array<AgentRow>; count: number; cost: number } | undefined => {

      const session = (ctx.sessions as { current?: () => { id: string; projectID?: string; server?: { data?: unknown } } | undefined })

        .current?.()

      if (!session?.id) return undefined

      const data = (session.server as { data?: { session?: { list?: (input?: unknown) => Array<SessionRow | undefined> } } } | undefined)

        ?.data

      if (typeof data?.session?.list !== "function") return undefined

      // TIEFE Seite (limit 500) wie beim Sessions-Panel: der no-args-Default

      // der App wäre «neueste 50» — Sessions mit vielen Subagents hätten in

      // Zeile UND Card dann grob unterschlagene Kosten (Top-Agenten verzerrt).

      // Kein with-args-Support → Fallback ohne Argumente (ältere Laufzeiten).

      let raw: Array<SessionRow | undefined> | undefined

      try {

        raw = data.session.list({ limit: SESSIONS_LIMIT, order: "desc" }) as

          Array<SessionRow | undefined> | undefined

      } catch {

        raw = undefined

      }

      if (raw === undefined || raw === null) raw = data.session.list()

      const list = raw ?? []

      const map = new Map<string, AgentRow>()

      let count = 0

      let cost = 0

      for (const row of list) {

        if (!row || row.parentID !== session.id) continue

        if (session.projectID && row.projectID && row.projectID !== session.projectID) continue

        count += 1

        const rowCost = typeof row.cost === "number" ? row.cost : 0

        cost += rowCost

        const id = typeof row.agent === "string" && row.agent ? row.agent : "?"

        const entry = map.get(id) ?? { id, cost: 0, input: 0, output: 0, count: 0 }

        entry.count += 1

        entry.cost += rowCost

        entry.input += typeof row.tokens?.input === "number" ? row.tokens.input : 0

        entry.output += typeof row.tokens?.output === "number" ? row.tokens.output : 0

        map.set(id, entry)

      }

      return { rows: [...map.values()].sort((a, b) => b.cost - a.cost), count, cost }

    }

    const agentStats = (): { count: number; cost: number; agents: string[] } | undefined => {

      const agg = agentRows()

      return agg ? { count: agg.count, cost: agg.cost, agents: agg.rows.slice(0, 3).map((row) => row.id) } : undefined

    }

    // Sessions-Panel (Tab „Sessions"): Main-Sessions (parentID null) mit

    // echten Kosten, absteigend nach Kosten — die Liste kommt reaktiv vom

    // Server (null Extra-Abfragen). WICHTIG: das Default-Limit der App wäre

    // «neueste 50» — für ein «Top nach Kosten» reichen 50 nicht (alte

    // Kostenschwerpunkte wären unsichtbar), deshalb limit 500 mit

    // desc-Ordnung; ohne-Args-Fallback für ältere Daten-Laufzeiten.

    const SESSIONS_LIMIT = 500

    const sessionRows = (): Array<{

      id: string

      title: string

      cost: number

      tokens?: { input?: number; output?: number }

    }> => {

      const session = (ctx.sessions as { current?: () => { id: string; projectID?: string; server?: { data?: unknown } } | undefined })

        .current?.()

      if (!session?.id) return []

      const data = (session.server as { data?: { session?: { list?: (input?: unknown) => Array<SessionRow | undefined> } } } | undefined)

        ?.data

      if (typeof data?.session?.list !== "function") return []

      let raw: Array<SessionRow | undefined> | undefined

      try {

        raw = data.session.list({ limit: SESSIONS_LIMIT, order: "desc" })

      } catch {

        raw = undefined

      }

      if (raw === undefined || raw === null) raw = data.session.list()

      const out: Array<{ id: string; title: string; cost: number; tokens?: { input?: number; output?: number } }> = []

      for (const row of raw ?? []) {

        if (!row || row.parentID !== null) continue

        const cost = typeof row.cost === "number" ? row.cost : 0

        if (cost <= 0) continue

        const title = typeof row.title === "string" && row.title.trim() ? row.title : ctx.t("costs.sessions.unnamed")

        const tokensIn = typeof row.tokens?.input === "number" ? row.tokens.input : 0

        const tokensOut = typeof row.tokens?.output === "number" ? row.tokens.output : 0

        out.push({

          id: row.id,

          title,

          cost,

          tokens: tokensIn + tokensOut > 0 ? { input: tokensIn, output: tokensOut } : undefined,

        })

      }

      return out.sort((a, b) => b.cost - a.cost)

    }

    const load = async (): Promise<boolean> => {

      try {

        const startOfDay = new Date()

        startOfDay.setHours(0, 0, 0, 0)

        // Kalenderwoche: Montag 00:00 lokale Zeit

        const startOfWeek = new Date(startOfDay)

        startOfWeek.setDate(startOfDay.getDate() - ((startOfDay.getDay() + 6) % 7))

        // Kalendermonat: 1. des Monats 00:00

        const startOfMonth = new Date(startOfDay.getFullYear(), startOfDay.getMonth(), 1)

        const [all, today, week, month] = await Promise.all([

          fetchStats(ctx.client),

          fetchStats(ctx.client, startOfDay.getTime()),

          fetchStats(ctx.client, startOfWeek.getTime()),

          fetchStats(ctx.client, startOfMonth.getTime()),

        ])

        const modelsOf = (resp: unknown) =>

          (resp as { models?: Array<{ model?: { id?: string }; cost?: number; tokens?: { input?: number; output?: number } } | undefined> })?.models ?? []

        setState({

          total: Number((all as { cost?: number })?.cost ?? 0),

          today: Number((today as { cost?: number })?.cost ?? 0),

          week: Number((week as { cost?: number })?.cost ?? 0),

          month: Number((month as { cost?: number })?.cost ?? 0),

          models: modelsOf(all),

          todayModels: modelsOf(today),

          weekModels: modelsOf(week),

          monthModels: modelsOf(month),

        })

        if (!firstOkLogged) {

          firstOkLogged = true

          const s = state()

          const sc = sessionCost()

          say(

            `stats ok: gesamt=${s.total.toFixed(2)} heute=${s.today.toFixed(2)} session=${sc?.toFixed(2) ?? "?"} modelle=${(s.models ?? []).length}`,

          )

        }

        return true

      } catch (error) {

        say(`stats FEHLER: ${error instanceof Error ? error.message : String(error)}`)

        return false

      }

    }

    void (async () => {

      for (let attempt = 0; attempt < 12; attempt += 1) {

        if (await load()) return

        await new Promise((resolve) => setTimeout(resolve, 5_000))

      }

    })()

    const timer = setInterval(() => {

      void load()

      refreshChartNow()

    }, 60_000)

    // Verlauf-Tempo: der OFFENE Graph folgt live — der laufende Bucket (z. B.

    // «Heute» im Wochenverlauf, die laufende Stunde im Heute-Verlauf) kommt alle

    // 15 s frisch statt erst nach 60 s: genau 1 Abfrage pro Takt, abgeschlossene

    // Buckets aendern sich nie und kommen aus dem Session-Cache. Bei geschlossener

    // Card ist refreshChartNow ein No-op, der Takt kostet dann nichts.

    const chartTimer = setInterval(() => {

      refreshChartNow()

    }, 15_000)

    createKeyed(

      () => ctx.servers.get("sidecar")?.data,

      (data) =>

        data

          ? onCleanup(

              data.on("session.execution.succeeded", () => {

                void load()

                refreshChartNow()

              }),

            )

          : undefined,

    )

    ctx.add(Style, css)

    // Ensemble-Körnung: 450 ms Gnadenfrist, während der Frist blendet der

    // Fade bereits aus (~180 ms) — zurück in der Fläche kehrt er ein.

    const PANEL_GRACE_MS = 450

    // "Costs"-Kopf mit Model-Hover: global aggregiert (Modellname + Kosten),

    // im Kartendesign als Mini-Panel, über der Leiste aufklappend, über dem Popup unterlegend.

    const [modelsOpen, setModelsOpen] = createSignal(false)

    const [modelsRect, setModelsRect] = createSignal<{ left: number; bottom: number } | undefined>(undefined)

    const [modelsTab, setModelsTab] = createSignal<ModelTabSource>("total")

    // Verlassen-Körnung für das GANZE Ensemble (Leiste + Panels): sobald die

    // Maus die Fläche verlässt, zählt eine Gnadenfrist — während der Frist

    // starten die Cards weich auszublenden; zurück in der Fläche blending

    // sie wieder ein und die Frist entfällt.

    let modelsCloseTimer: number | undefined

    const [hideArmed, setHideArmed] = createSignal(false)

    const disarmHide = () => {

      window.clearTimeout(modelsCloseTimer)

      if (hideArmed()) setHideArmed(false)

    }

    const showModels = () => {

      disarmHide()

      setModelsOpen(true)

    }

    // Nach einem Panel-Öffnen/-Umzug: ragt das Panel in eine offene

    // Agents-Card, rückt diese links daneben — verweigert der Anker

    // (Fensterrand), gewinnt das Panel und die Card schließt (wie

    // placeChartLeft). Messung per queueMicrotask, nach dem Mounten.

    const reconcileAgents = () => {

      queueMicrotask(() => {

        if (!agentsOpen()) return

        const panelRect = modelsPanelEl()?.getBoundingClientRect()

        const agentRect = document.querySelector(".overall-costs-agents")?.getBoundingClientRect()

        if (!panelRect || !agentRect) return

        const ox = Math.min(agentRect.right, panelRect.right) - Math.max(agentRect.left, panelRect.left)

        const oy = Math.min(agentRect.bottom, panelRect.bottom) - Math.max(agentRect.top, panelRect.top)

        if (ox > 1 && oy > 1 && !agentsAnchor()) hideAgents()

      })

    }

    const showModelPanel = (tab: ModelTabSource, el?: HTMLElement, inline?: boolean) => {

      disarmHide()

      // switchModelsTab synchronisiert einen OFFENEN Graphen mit auf den Tab

      // (Tab-Klick wie Zeilen-Hover) — siehe switchChartPeriod/syncChartToTab.

      switchModelsTab(tab)

      if (inline) {

        if (!modelsOpen()) say(`panel: öffnen (inline, tab=${tab})`)

        setModelsRect(undefined)

        setModelsOpen(true)

        reconcileAgents()

        return

      }

      const r = (el ?? undefined)?.getBoundingClientRect()

      if (!r) {

        say("panel: öffnen ohne Anker — verweigert")

        return

      }

      // links an der Elementkante ausrichten, aber nie über den rechten Fensterrand hinaus

      const left = Math.max(8, Math.min(r.left, window.innerWidth - 8 - 420))

      setModelsRect({ left, bottom: Math.max(8, window.innerHeight - r.top + 12) })

      // Leisten-Kollision (~nur bei echter Überlappung — ohne Teleport):

      reconcileAgents()

      // Bar-geankerter Chart (left:10, anchorLeft undefined) rückt in die

      // Kette, sonst ragt dieses Panel in ihn.

      const chartState = chartOpen() ? chartRect() : undefined

      if (chartState && chartState.anchorLeft === undefined) {

        queueMicrotask(() => {

          const fresh = chartOpen() ? chartRect() : undefined

          if (fresh && fresh.anchorLeft === undefined) chartAnchor(chartPeriod())

          reconcileAgents()

        })

      }

      if (!modelsOpen()) say(`panel: öffnen (portal @r.top=${Math.round(r.top)}, left=${Math.round(r.left)}, tab=${tab})`)

      window.setTimeout(() => measure("open"), 250)

      scheduleOverlapCheck("panel")

      setModelsOpen(true)

    }

    const armHideSoon = () => {

      if (SHOT) return

      disarmHide()

      setHideArmed(true)

      modelsCloseTimer = window.setTimeout(() => {

        say("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)")

        disarmHide()

        setModelsOpen(false)

        setModelsRect(undefined)

        if (chartOpen()) hideChart()

        if (agentsOpen()) hideAgents()

      }, PANEL_GRACE_MS)

    }

    onCleanup(() => {

      disarmHide()

      window.clearTimeout(modelsCloseTimer)

      setModelsRect(undefined)

    })

    // ─── Verlaufs-Graph (Heute · Woche · Monat) ───

    // Klick auf den Chart-Button in der Zeile öffnet ein Panel im Stil des

    // Modelle-Panels: Balken = Kosten pro Bucket, gestrichelte Linie = Aktivität

    // (Steps = Assistant-Antworten). Daten werden NUR beim Öffnen geholt —

    // ein stats-Call pro Bucket mit from/to-Fenster (tools:"none", spart die

    // Tool-Abfragen). Abgeschlossene Buckets bleiben für die Session gecacht,

    // der laufende 60 s; Woche und Monat teilen ihre Tages-Buckets.

    type ChartPeriod = "today" | "week" | "month"

    type ChartBucketDef = { from: number; to: number; label: string; info: string; future: boolean }

    type ChartModelPart = { name: string; cost: number }

    type ChartRow = { label: string; info: string; cost: number; steps: number; parts: Array<ChartModelPart> }

    type ChartLegendItem = { name: string; color: string; cost: number; share: string }

    type ChartLegend = { items: Array<ChartLegendItem>; other?: { cost: number; share: string } }

    const [chartOpen, setChartOpen] = createSignal(false)

    const [chartPeriod, setChartPeriod] = createSignal<ChartPeriod>("today")

    // flushBottom/anchorLeft: Y-Kante der Anker-Unterkante und X-Kante der

    // Anker-Vorderseite (Modelle-Panel/Card). Der ResizeObserver nutzt sie,

    // um nach dem Rendern mit der ECHTEN Card-Größe pixelgenau zu

    // positionieren (vertikal bündig, horizontal mit CHART_GAP Abstand).

    const [chartRect, setChartRect] = createSignal<

      { left: number; top: number | null; bottom: number | null; flushBottom?: number; anchorLeft?: number } | undefined

    >(undefined)

    // Der Graph folgt demselben Ensemble-Verhalten wie das Modelle-Panel:

    // offen, solange die Maus über einer der Cards ist; 450 ms nach dem

    // Verlassen schließt er gemeinsam mit dem Panel (kein Pinning mehr).

    const [chartLoading, setChartLoading] = createSignal(false)

    const [chartFailed, setChartFailed] = createSignal(false)

    const [chartRows, setChartRows] = createSignal<Array<ChartRow>>([])

    const [chartHover, setChartHover] = createSignal(-1)

    // Modell-Farbkarte: gestapelte Balken färben die Kosten je Modell.

    // Palette passend zum dunklen Design (Bernstein = Plugin-Akzent an 1),

    // alles jenseits der Liste fällt in „weitere"-Grau.

    const CHART_COLORS = [

      "var(--oc-accent)",

      "rgb(130, 170, 255)",

      "rgb(183, 148, 244)",

      "rgb(110, 197, 141)",

      "rgb(240, 133, 120)",

      "rgb(96, 200, 220)",

    ]

    const CHART_COLOR_OTHER = "rgba(240, 240, 244, 0.28)"

    const CHART_OTHER_NAME = "__other__"

    const [chartLegend, setChartLegend] = createSignal<ChartLegend>({ items: [] })

    const chartSum = () => chartRows().reduce((sum, row) => sum + row.cost, 0)

    const chartStepsSum = () => chartRows().reduce((sum, row) => sum + row.steps, 0)

        // Gerundete Balken-Beträge: Ganzzahl („$236"/„236 €", Locale-bündig) —

    // der Hover liefert die exakten Werte, der Balken ziert die runde Zahl.

    const chartAmountFmt = new Intl.NumberFormat(LOCALE ?? "de-DE", { maximumFractionDigits: 0 })

    const chartMoneyRound = (n: number): string =>

      CURRENCY === "USD"

        ? "$" + chartAmountFmt.format(Math.max(Math.round(n), 0))

        : new Intl.NumberFormat(LOCALE ?? "de-DE", { style: "currency", currency: CURRENCY, maximumFractionDigits: 0 }).format(

            Math.max(Math.round(n), 0),

          )

    // Anteil in Prozent — einmalig mit der numberLocale-Formatierung

    // (Standard de-DE: „99,3 %", en-US: „99.3 %") — für Legende und Hover.

    const chartShareFmt = new Intl.NumberFormat(LOCALE ?? "de-DE", { maximumFractionDigits: 1 })

    const chartSharePct = (cost: number, total: number): string =>

      total <= 0 ? "0 %" : `${chartShareFmt.format((cost / total) * 100)} %`

    const truncName = (text: string, max: number): string => (text.length > max ? `${text.slice(0, max - 1)}…` : text)

    // Segment-Farbe zur Legende auflösen — WIRD IN DER JSX-Füllexpression

    // aufgerufen (tracked), damit ein im Live-Refresh NEU auftretendes Modell

    // sofort seine Farbe bekommt (keine grauen Segmente bis zum nächsten

    // Refresh). „weitere"-Grau bleibt grau.

    const chartColorOf = (name: string): string => {

      if (name === CHART_OTHER_NAME) return CHART_COLOR_OTHER

      const item = chartLegend().items.find((it) => it.name === name)

      return item?.color ?? CHART_COLOR_OTHER

    }

    // Bucket-Grenzen in LOKALER Zeit (DST-sicher über Date-Konstruktion):

    // Heute = die letzten 12 Stunden (rollierend, Stunde für Stunde — kann

    // über Mitternacht zurückreichen), Woche = Mo–So, Monat = 1.–letzter Tag.

    const chartBucketDefs = (period: ChartPeriod): Array<ChartBucketDef> => {

      const now = Date.now()

      const start = new Date()

      start.setHours(0, 0, 0, 0)

      const y = start.getFullYear()

      const m = start.getMonth()

      const d = start.getDate()

      if (period === "today") {

        const nowD = new Date()

        const fmtTime = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" })

        const fmtDayTime = new Intl.DateTimeFormat(undefined, { weekday: "short", hour: "2-digit", minute: "2-digit" })

        return Array.from({ length: 12 }, (_, k) => {

          const hs = new Date(nowD.getFullYear(), nowD.getMonth(), nowD.getDate(), nowD.getHours() - 11 + k)

          const from = hs.getTime()

          const to = new Date(nowD.getFullYear(), nowD.getMonth(), nowD.getDate(), nowD.getHours() - 11 + k + 1).getTime()

          // Buckets von gestern bekommen den Wochentag vor die Uhrzeit.

          const info =

            hs.toDateString() === nowD.toDateString()

              ? `${fmtTime.format(from)}–${fmtTime.format(to)}`

              : `${fmtDayTime.format(from)}–${fmtTime.format(to)}`

          return { from, to, label: String(hs.getHours()), info, future: from >= now }

        })

      }

      if (period === "week") {

        const monday = new Date(y, m, d - ((start.getDay() + 6) % 7))

        const my = monday.getFullYear()

        const mm = monday.getMonth()

        const md = monday.getDate()

        const fmtLabel = new Intl.DateTimeFormat(undefined, { weekday: "short" })

        const fmtInfo = new Intl.DateTimeFormat(undefined, { weekday: "short", day: "numeric", month: "short" })

        return Array.from({ length: 7 }, (_, i) => {

          const from = new Date(my, mm, md + i).getTime()

          const to = new Date(my, mm, md + i + 1).getTime()

          return { from, to, label: fmtLabel.format(from), info: fmtInfo.format(from), future: from >= now }

        })

      }

      const last = new Date(y, m + 1, 0).getDate()

      const fmtInfo = new Intl.DateTimeFormat(undefined, { weekday: "short", day: "numeric", month: "short" })

      return Array.from({ length: last }, (_, i) => {

        const from = new Date(y, m, 1 + i).getTime()

        const to = new Date(y, m, 2 + i).getTime()

        return { from, to, label: String(1 + i), info: fmtInfo.format(from), future: from >= now }

      })

    }

    // Fenster-Modus: ein stats-Call pro Bucket (from+to). Vergangene Buckets

    // ändern sich nie → Session-Cache (Infinity); der laufende Bucket läuft

    // nach 60 s ab bzw. wird bei force (Öffnen/Live-Refresh) sofort neu geholt.

    // Jede Antwort liefert zudem die Modell-Kosten DES Fensters — für die

    // farbige Stapelung wird sie hier je Modell aggregiert.

    const aggregateModels = (raw: unknown): Array<ChartModelPart> => {

      const out = new Map<string, number>()

      for (const m of (Array.isArray(raw) ? raw : []) as Array<{ model?: { id?: string } | undefined; cost?: number | undefined } | undefined>) {

        const name = m?.model?.id

        if (!name || typeof m?.cost !== "number") continue

        out.set(name, (out.get(name) ?? 0) + Math.max(m.cost, 0))

      }

      return [...out].map(([name, cost]) => ({ name, cost })).sort((a, b) => b.cost - a.cost)

    }

    const bucketCache = new Map<number, { cost: number; steps: number; models: Array<ChartModelPart>; expires: number }>()

    const loadBucket = async (from: number, to: number, useTools: boolean, force = false) => {

      const hit = bucketCache.get(from)

      // force umgeht nur endliche (laufende) Einträge — abgeschlossene Buckets

      // bleiben immer im Cache, ein Live-Refresh kostet also genau 1 Abfrage.

      if (hit && hit.expires > Date.now() && !(force && hit.expires !== Number.POSITIVE_INFINITY)) return hit

      try {

        const res = (await fetchStats(ctx.client, from, to, useTools ? "none" : undefined)) as {

          cost?: number

          steps?: number

          models?: unknown

        }

        const out = {

          cost: Number(res?.cost ?? 0),

          steps: Number(res?.steps ?? 0),

          models: aggregateModels(res?.models),

          expires: to <= Date.now() ? Number.POSITIVE_INFINITY : Date.now() + 60_000,

        }

        bucketCache.set(from, out)

        return out

      } catch {

        return undefined

      }

    }

    // Fallback für Server OHNE to-Fenster: kumulative Abfragen (nur from,

    // wie der normale Refresh), Buckets als Differenz benachbarter Werte.

    const cumCache = new Map<number, { cost: number; steps: number; models: Array<ChartModelPart>; expires: number }>()

    const loadCum = async (from: number, force = false) => {

      const hit = cumCache.get(from)

      if (hit && hit.expires > Date.now() && !force) return hit

      try {

        const res = (await fetchStats(ctx.client, from)) as { cost?: number; steps?: number; models?: unknown }

        const out = {

          cost: Number(res?.cost ?? 0),

          steps: Number(res?.steps ?? 0),

          models: aggregateModels(res?.models),

          expires: Date.now() + 60_000,

        }

        cumCache.set(from, out)

        return out

      } catch {

        return undefined

      }

    }

    // Fähigkeiten-Probe (einmal pro Session): honoriert der Server from/to-Fenster?

    // range.from/range.to kommen als Epoch-Millis zurück — nur bei exakter

    // Übereinstimmung wurde das Fenster gezogen, sonst kumulativer Fallback.

    let chartWindowMode: "window" | "window-notools" | "cum" | undefined

    const probeWindowSupport = async (): Promise<"window" | "window-notools" | "cum"> => {

      if (chartWindowMode) return chartWindowMode

      const to = Date.now() - 1

      const from = to - 1

      for (const useTools of [true, false]) {

        try {

          const res = (await fetchStats(ctx.client, from, to, useTools ? "none" : undefined)) as {

            range?: { from?: number; to?: number }

          }

          if (Number(res?.range?.from) === from && Number(res?.range?.to) === to) {

            chartWindowMode = useTools ? "window" : "window-notools"

            say(`chart: Fenster-Modus aktiv (${chartWindowMode})`)

            return chartWindowMode

          }

        } catch {

          /* nächste Stufe probieren */

        }

      }

      chartWindowMode = "cum"

      say("chart: to-Fenster nicht unterstützt — kumulativer Fallback")

      return chartWindowMode

    }

    // Kleiner ThreadPool, damit 31 Monats-Abfragen den Server nicht fluten.

    const mapPool = async <T, R>(items: Array<T>, limit: number, fn: (item: T) => Promise<R>): Promise<Array<R>> => {

      const out = new Array<R>(items.length)

      let next = 0

      const worker = async () => {

        for (;;) {

          const i = next

          if (i >= items.length) return

          next += 1

          out[i] = await fn(items[i])

        }

      }

      await Promise.all(Array.from({ length: Math.min(Math.max(limit, 1), items.length) }, worker))

      return out

    }

    let chartReq = 0

    let lastChartRefresh = 0

    const loadPeriod = async (period: ChartPeriod, force = false): Promise<void> => {

      const req = ++chartReq

      lastChartRefresh = Date.now()

      setChartLoading(true)

      setChartFailed(false)

      try {

        const defs = chartBucketDefs(period)

        // Zeitgeordnete Buckets: die aktiven (nicht-zukünftigen) sind ein Präfix.

        const active = defs.filter((def) => !def.future)

        if (active.length === 0) {

          if (req === chartReq) {

            setChartRows(defs.map((def) => ({ label: def.label, info: def.info, cost: 0, steps: 0, parts: [] })))

            setChartLegend({ items: [] })

          }

          return

        }

        const mode = await probeWindowSupport()

        const results = await mapPool(

          active,

          6,

          (def) => (mode === "cum" ? loadCum(def.from, force) : loadBucket(def.from, def.to, mode === "window", force)),

        )

        if (req !== chartReq) return

        if (results.every((r) => r === undefined)) {

          setChartFailed(true)

          setChartLegend({ items: [] })

          say(`chart(${period}): stats nicht abrufbar`)

          return

        }

        // Diagnose: einzeln fehlgeschlagene Buckets benennen — nur im

        // debug-Kanal, sonst still.

        for (let bi = 0; bi < active.length; bi++) {

          if (results[bi] === undefined) {

            say(`chart(${period})[${active[bi]?.label ?? bi}] ${mode} from=${new Date(active[bi]!.from).toISOString()} to=${new Date(active[bi]!.to).toISOString()} — Einzel-Bucket fehlgeschlagen`)

          }

        }

        // Snapshot der Rohwerte je Bucket (Debug) — zeigt in einem Blick,

        // welcher Bucket welche Kosten bekam.

        say(`chart(${period}) raw: [${results.map((r) => (r ? "$" + r.cost.toFixed(2) : "??")).join(" · ")}] mode=${mode}`)

        // Rohe Reihen mit Modell-Verteilung je Bucket (cum → Differenz).

        type Draft = { label: string; info: string; cost: number; steps: number; models: Array<ChartModelPart> }

        const diffModels = (cur?: Array<ChartModelPart>, next?: Array<ChartModelPart>): Array<ChartModelPart> => {

          const out = new Map<string, number>()

          for (const m of cur ?? []) out.set(m.name, m.cost)

          for (const m of next ?? []) out.set(m.name, (out.get(m.name) ?? 0) - m.cost)

          return [...out].map(([name, cost]) => ({ name, cost: Math.max(cost, 0) })).sort((a, b) => b.cost - a.cost)

        }

        const drafts: Array<Draft> = defs.map((def, i) => {

          if (i >= active.length) return { label: def.label, info: def.info, cost: 0, steps: 0, models: [] }

          const cur = results[i]

          if (mode === "cum") {

            // bucket_i = cum_i − cum_{i+1}; der letzte aktive Bucket endet

            // "jetzt", sein cum-Wert IST der Bucket.

            const next = i + 1 < active.length ? results[i + 1] : undefined

            return {

              label: def.label,

              info: def.info,

              cost: Math.max((cur?.cost ?? 0) - (next?.cost ?? 0), 0),

              steps: Math.max((cur?.steps ?? 0) - (next?.steps ?? 0), 0),

              models: diffModels(cur?.models, next?.models),

            }

          }

          return {

            label: def.label,

            info: def.info,

            cost: cur?.cost ?? 0,

            steps: cur?.steps ?? 0,

            models: cur?.models ?? [],

          }

        })

        if (req !== chartReq) return

        // Legende: Kosten je Modell über ALLE Buckets aggregieren, Top-N

        // farbig, der Rest als „weitere". Anteile in % der Periodensumme.

        const totals = new Map<string, number>()

        let totalCost = 0

        for (const draft of drafts) {

          for (const m of draft.models) totals.set(m.name, (totals.get(m.name) ?? 0) + m.cost)

          totalCost += draft.cost

        }

        const ranked = [...totals].filter(([, c]) => c > 0).sort((a, b) => b[1] - a[1])

        const items: Array<ChartLegendItem> = ranked

          .slice(0, CHART_COLORS.length)

          .map(([name, c], idx) => ({ name, color: CHART_COLORS[idx], cost: c, share: chartSharePct(c, totalCost) }))

        const otherCost = ranked.slice(CHART_COLORS.length).reduce((sum, [, c]) => sum + c, 0)

        const legend: ChartLegend = {

          items,

          other: otherCost > 0 ? { cost: otherCost, share: chartSharePct(otherCost, totalCost) } : undefined,

        }

        // Balken-Segmente in Legenden-Reihenfolge stapeln, Rest als „weitere"-

        // Grausegment ans obere Ende (nur Segmente mit echten Kosten).

        const inLegend = new Set(items.map((it) => it.name))

        const rows: Array<ChartRow> = drafts.map((draft) => {

          const by = new Map(draft.models.map((m) => [m.name, m.cost]))

          const parts: Array<ChartModelPart> = items

            .map((it) => ({ name: it.name, cost: Math.max(by.get(it.name) ?? 0, 0) }))

            .filter((p) => p.cost > 1e-9)

          const rest = draft.models.reduce((sum, m) => sum + (inLegend.has(m.name) ? 0 : m.cost), 0)

          if (rest > 1e-9) parts.push({ name: CHART_OTHER_NAME, cost: rest })

          return { label: draft.label, info: draft.info, cost: draft.cost, steps: draft.steps, parts }

        })

        if (req !== chartReq) return

        setChartLegend(legend)

        setChartRows(rows)

        say(

          `chart(${period}): ${active.length}/${defs.length} Buckets (${mode}), Summe=${rows.reduce((s, r) => s + r.cost, 0).toFixed(2)}, Modelle=${items.length}${legend.other ? "+weitere" : ""}`,

        )

      } catch (error) {

        if (req === chartReq) {

          setChartFailed(true)

          setChartLegend({ items: [] })

        }

        say(`chart(${period}) FEHLER: ${error instanceof Error ? error.message : String(error)}`)

      } finally {

        if (req === chartReq) setChartLoading(false)

      }

    }

    // Just-in-time: ein OFFENER Graph bleibt aktuell — nach jedem beendeten

    // Modellaufruf (gedrosselt auf 3 s, fängt Subagent-Bursts) und im selben

    // 60-s-Takt wie die Karte selbst. force frischt nur den laufenden Bucket

    // auf, abgeschlossene kommen aus dem Cache → 1 Abfrage pro Refresh.

    const refreshChartNow = () => {

      if (!chartOpen()) return

      if (Date.now() - lastChartRefresh < 3_000) return

      void loadPeriod(chartPeriod(), true)

    }

    // Panel-Steuerung. Der Graph ist die «zweite Card LINKS neben der schon

    // offenen»: Anker der Wahl ist das offene Modelle-Panel — Hover auf die

    // Statistik-Zeile öffnet ihn (Peek), Klick schaltet auf/zu. Beide Cards

    // folgen demselben Ensemble-Regel: offen, solange die Maus über einer

    // der Cards ist, 450 ms nach dem Verlassen gemeinsam weg.

    // Exakte Card-Breite je Periode: SVG-Breite (slot × Balkenanzahl) plus

    // 24 Padding + 2 Rahmen — box:border-box, damit die Angabe inklusive

    // allem stimmt und der Textinhalt die Card NIE verformt. Heute = 12

    // Stunden, Woche = 7 Tage, Monat = Kalendertage des Monats.

    const chartNominalCount = (period: ChartPeriod): number => {

      if (period === "week") return 7

      if (period === "today") return 12

      const start = new Date()

      start.setHours(0, 0, 0, 0)

      return new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate()

    }

    const chartSlot = (n: number): number => (n <= 7 ? 44 : n <= 12 ? 28 : 12)

    const chartCardWidth = (n: number): number => chartSlot(n) * n + 26

    // Gewünschter Spalt zwischen Graph-Card und Anker (Modelle-Panel/Card) —

    // die Erst-Position rechnet mit der Schätzbreite, fixChartAnchor stellt

    // hinterher mit der real gemessenen Breite exakt auf diesen Spalt.

    const CHART_GAP = 4

    // Bauhöhe der Graph-Card (Tabs + Graph + Legende + Info-Zeile) als

    // Faustregel für die Erst-Positionierung; die Pixel-exakte Bündigkeit

    // korrigiert der ResizeObserver nach dem Rendern mit der echten Höhe

    // (fixChartAnchor).

    const CHART_HEIGHT_EST = 214  // Monat: +14 px für die gedrehten Betrags-Labels

    const modelsPanelEl = (): HTMLElement | null =>

      document.querySelector(".overall-costs-models:not(.overall-costs-chart):not(.overall-costs-agents)") as HTMLElement | null

    // Keine Card überdeckt eine andere: reicht der Platz links nicht mehr

    // (schmale Fenster), weicht die Agents-Card — der frisch angeforderte

    // Graph gewinnt, statt in sie hinein zu ragen. Ohne offene Agents-Card

    // greift der Fensterkanten-Clamp (8 px).

    const placeChartLeft = (base: number): number => {

      let left = base - agentsShift()

      if (left < 8 && agentsOpen()) {

        say("chart: kein Platz links neben der Agents-Card — sie schließt")

        hideAgents()

        left = base

      }

      return Math.max(8, left)

    }

    const chartAnchor = (period: ChartPeriod, el?: HTMLElement): boolean => {

      // 1) Anker der Wahl: das offene Modelle-Panel — Graph LINKS daneben,

      //    bündig mit der Panel-Oberkante (reicht die Höhe) bzw. mit der

      //    Panel-Unterkante (kurzes Panel → gemeinsame Basislinie).

      const pr = modelsPanelEl()?.getBoundingClientRect()

      if (pr) {

        const left = placeChartLeft(pr.left - chartCardWidth(chartNominalCount(period)) - CHART_GAP)

        if (pr.bottom - pr.top >= CHART_HEIGHT_EST) {

          setChartRect({ left, top: pr.top, bottom: null, flushBottom: pr.bottom, anchorLeft: pr.left })

        } else {

          setChartRect({ left, top: null, bottom: window.innerHeight - pr.bottom, flushBottom: pr.bottom, anchorLeft: pr.left })

        }

        return true

      }

      // 2) Ohne offenes Panel: an der Card — Leiste unten links knapp darüber

      //    (volle Breite), sonst links neben der Karte.

      const card = el?.closest?.(".overall-costs-card") as HTMLElement | null

      const cr = (card ?? el)?.getBoundingClientRect()

      if (!cr) return false

      if (card?.classList.contains("overall-costs-card--bar")) {

        setChartRect({ left: 10, top: null, bottom: Math.max(8, window.innerHeight - cr.top + 8) })

      } else if (cr.bottom - cr.top >= CHART_HEIGHT_EST) {

        setChartRect({ left: placeChartLeft(cr.left - chartCardWidth(chartNominalCount(period)) - CHART_GAP), top: cr.top, bottom: null, flushBottom: cr.bottom, anchorLeft: cr.left })

      } else {

        setChartRect({ left: placeChartLeft(cr.left - chartCardWidth(chartNominalCount(period)) - CHART_GAP), top: null, bottom: window.innerHeight - cr.bottom, flushBottom: cr.bottom, anchorLeft: cr.left })

      }

      return true

    }

    // Pixel-Feinschliff: die Card-Breite ist pro Periode FIX (chartCardWidth,

    // border-box exakt) — der horizontale Spalt wird nur nachjustiert

    // (z. B. nach Perioden-Wechsel des offenen Graphen). Der Observer misst

    // weiterhin die echte HÖHE und kippt bei Höhen-Überlauf der Anker-

    // Unterkante auf UNTEN bündig — ohne Schätztoleranz.

    let chartObserver: ResizeObserver | undefined

    const fixChartAnchor = () => {

      const rect = chartRect()

      if (!rect) return

      let { left, top, bottom } = rect

      if (rect.anchorLeft !== undefined) {

        left = placeChartLeft(rect.anchorLeft - chartCardWidth(chartNominalCount(chartPeriod())) - CHART_GAP)

      }

      if (top !== null && rect.flushBottom !== undefined) {

        const card = document.querySelector(".overall-costs-chart") as HTMLElement | null

        if (card) {

          const h = card.getBoundingClientRect().height

          if (top + h > rect.flushBottom + 1) {

            top = null

            bottom = window.innerHeight - rect.flushBottom

          }

        }

      }

      if (left !== rect.left || top !== rect.top || bottom !== rect.bottom) {

        setChartRect({ ...rect, left, top, bottom })

        scheduleOverlapCheck("graph-fix")

      }

    }

    const openChart = (period: ChartPeriod, el?: HTMLElement) => {

      setChartPeriod(period)

      if (!chartAnchor(period, el)) {

        say("chart: öffnen ohne Anker — verweigert")

        return

      }

      disarmHide()

      setChartHover(-1)

      setChartOpen(true)

      say(`chart: öffnen (${period})`)

      void loadPeriod(period, true)

      // Re-Ankerung während die Card offen ist: Observer feuert nur bei

      // Größenänderung — hier sofort mit der echten Größe nachjustieren.

      queueMicrotask(fixChartAnchor)

      scheduleOverlapCheck("graph")

    }

    const hideChart = () => {

      setChartOpen(false)

      setChartRect(undefined)

      setChartHover(-1)

      chartObserver?.disconnect()

      // An der Graph-Kante verankerte Agents-Card neu verankern (Panel/Karte),

      // damit keine Lücke zurückbleibt.

      if (agentsOpen()) agentsAnchor()

    }

    // ─── Agents-Card (schmal): Kosten + Tokens je Agent ───

    // Hover ueber die Agents-Zeile zeigt sie als Peek LINKS der offenen Cards

    // (Graph → Modelle-Panel → Karte), Klick schaltet auf/zu. Sie teilt das

    // Ensemble-Verhalten (450 ms Gnadenfrist, Fade) und die Bausteine

    // (FloatCard, Zeilen-Klassen) mit Panel und Graph.

    const AGENTS_WIDTH = 240

    const [agentsOpen, setAgentsOpen] = createSignal(false)

    const [agentsRect, setAgentsRect] = createSignal<

      { left: number; top: number | null; bottom: number | null } | undefined

    >(undefined)

    // Platzbedarf der Agents-Card: der Graph rückt beim eigenen Öffnen um

    // diese Breite weiter nach links, damit beide nebeneinander Platz haben.

    const agentsShift = (): number => (agentsOpen() ? AGENTS_WIDTH + CHART_GAP : 0)

    const agentsAnchor = (el?: HTMLElement): boolean => {

      // 0) BAR-Leiste: fensterbreit (CSS width:100%) — eine «linke

      //    Karten-Kante» gibt es dort nicht. Die Card öffnet ÜBER der

      //    Agents-Zeile, wie das Modell-Panel über seinen Gruppen

      //    (12 px Luft über der Zeilen-Oberkante, an der Zeile links

      //    ausgerichtet, am Fensterrand eingedämmt).

      const barCard = el?.closest?.(".overall-costs-card") as HTMLElement | null

      if (barCard?.classList.contains("overall-costs-card--bar") && el) {

        const r = el.getBoundingClientRect()

        let left = Math.max(8, Math.min(r.left, window.innerWidth - 8 - AGENTS_WIDTH))

        // Kollision mit offenen Panels/Charts: die Card rückt links neben

        // den Nachbarn statt in ihn zu ragend (der Überdeckungs-Wächter

        // meldete exakt Panel ↔ Agents im Leisten-Kontext). Hält der

        // Fensterrand dagegen, wandert sie RECHTS hinter den Blocker; geht

        // auch das nicht, öffnet sie gar nicht erst.

        const blockers: Array<DOMRect> = []

        for (const sel of [".overall-costs-models:not(.overall-costs-chart):not(.overall-costs-agents)", ".overall-costs-chart"]) {

          const rc = document.querySelector(sel)?.getBoundingClientRect()

          if (rc && rc.width > 0 && rc.height > 0) blockers.push(rc)

        }

        const free = (probe: number): boolean =>

          blockers.every((rc) => probe >= rc.right + CHART_GAP || rc.left >= probe + AGENTS_WIDTH + CHART_GAP)

        if (!free(left)) {

          left = -1

          for (const cand of [left, ...blockers.map((rc) => rc.right + CHART_GAP)].sort((a, b) => a - b)) {

            if (cand >= 8 && cand <= window.innerWidth - 8 - AGENTS_WIDTH && free(cand)) {

              left = cand

              break

            }

          }

          if (left < 8) {

            say("agents: kein kollisionsfreier Platz im Leisten-Kontext — verweigert")

            return false

          }

        }

        setAgentsRect({ left, top: null, bottom: Math.max(8, window.innerHeight - r.top + 12) })

        return true

      }

      // 1) Graph offen: links der Graph-Card — deren top/bottom übernehmen.

      if (chartOpen() && chartRect()) {

        const cr = chartRect()!

        const raw = cr.left - AGENTS_WIDTH - CHART_GAP

        if (raw < 8) {

          say("agents: kein Platz links neben dem Graph — verweigert")

          return false

        }

        setAgentsRect(cr.top !== null ? { left: raw, top: cr.top, bottom: null } : { left: raw, top: null, bottom: cr.bottom })

        return true

      }

      // 2) Modelle-Panel offen: links davon, Unterkanten bündig (wächst nach oben).

      const pr = modelsPanelEl()?.getBoundingClientRect()

      if (pr) {

        const raw = pr.left - AGENTS_WIDTH - CHART_GAP

        if (raw < 8) {

          say("agents: kein Platz links neben dem Panel — verweigert")

          return false

        }

        setAgentsRect({ left: raw, top: null, bottom: Math.max(8, window.innerHeight - pr.bottom) })

        return true

      }

      // 3) Popup/Table-Card: links der Karten-Kante, Unterkanten bündig.

      const card = el?.closest?.(".overall-costs-card") as HTMLElement | null

      const target = card ?? el ?? (document.querySelector(".overall-costs-card") as HTMLElement | null)

      const cr = target?.getBoundingClientRect()

      if (!cr) return false

      const raw = cr.left - AGENTS_WIDTH - CHART_GAP

      if (raw < 8) {

        say("agents: kein Platz links neben der Karte — verweigert")

        return false

      }

      setAgentsRect({ left: raw, top: null, bottom: Math.max(8, window.innerHeight - cr.bottom) })

      return true

    }

    const openAgents = (el?: HTMLElement) => {

      disarmHide()

      if (!agentsAnchor(el)) {

        say("agents: öffnen ohne Anker — verweigert")

        return

      }

      setAgentsOpen(true)

      say("agents: öffnen")

      scheduleOverlapCheck("agents")

    }

    const hideAgents = () => {

      setAgentsOpen(false)

      setAgentsRect(undefined)

      // Der Graph hat beim Oeffnen Platz für diese Card gelassen — zurückgeben.

      if (chartOpen()) queueMicrotask(fixChartAnchor)

    }

    const peekAgents = (el?: HTMLElement) => {

      if (agentsOpen()) return

      openAgents(el)

    }

    // ─── Überdeckungs-Wächter ───

    // Invariante: keine offene Card überdeckt eine andere (Karte, Panel,

    // Graph, Agents-Card). Nach jedem Öffnen/Neu-Verankern werden alle

    // sichtbaren Cards aus dem echten Layout gemessen und paarweise

    // geschnitten; Befunde landen bei "debug": true im Devlog — sonst

    // stumm (der Check selbst ist billig).

    const checkCardOverlaps = (label: string) => {

      const boxes: Array<{ name: string; r: DOMRect }> = []

      const gather = (selector: string, name: string) => {

        const el = document.querySelector(selector) as HTMLElement | null

        if (!el) return

        const r = el.getBoundingClientRect()

        if (r.width > 0 && r.height > 0) boxes.push({ name, r })

      }

      gather(".overall-costs-card", "Karte")

      gather(".overall-costs-models:not(.overall-costs-chart):not(.overall-costs-agents)", "Panel")

      gather(".overall-costs-chart", "Graph")

      gather(".overall-costs-agents", "Agents")

      for (let i = 0; i < boxes.length; i++) {

        for (let j = i + 1; j < boxes.length; j++) {

          const a = boxes[i].r

          const b = boxes[j].r

          const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left)

          const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)

          if (ox > 1 && oy > 1) {

            say(

              `Überdeckung[${label}]: ${boxes[i].name} ↔ ${boxes[j].name} (${Math.round(ox)}×${Math.round(oy)} px)` +

                " | Karten: " + boxes.map((box) => `${box.name}@${Math.round(box.r.left)},${Math.round(box.r.top)}`).join(" "),

            )

          }

        }

      }

    }

    const scheduleOverlapCheck = (label: string) => {

      // Cards mounten einige Frames nach dem Signal — erst danach messen.

      window.setTimeout(() => checkCardOverlaps(label), 90)

    }

    // Statistik-Zeile im Modelle-Panel: Periode = dessen aktiver Tab

    // (Total fällt auf die zuletzt gewählte Graph-Periode zurück).

    // Klick = auf/zu-Schalter (kein Pinning — das Ensemble schließt bei

    // Maus-out); Hover öffnet, das Öffnen hebt die Körnung auf.

    const periodFromModelsTab = (): ChartPeriod => {

      const tab = modelsTab()

      return tab === "week" || tab === "month" || tab === "today" ? tab : chartPeriod()

    }

    const peekChart = () => {

      if (chartOpen()) return

      openChart(periodFromModelsTab())

    }

    const toggleStatsChart = () => {

      if (chartOpen()) hideChart()

      else openChart(periodFromModelsTab())

    }

    // Zeilen-/Kopf-Varianten ("buttons"/"header"): Klick als auf/zu-Schalter.

    const toggleChart = (period: ChartPeriod, el?: HTMLElement) => {

      if (chartOpen() && chartPeriod() === period) hideChart()

      else openChart(period, el)

    }

    const toggleHeadChart = (el: HTMLElement) => {

      if (chartOpen()) hideChart()

      else openChart(chartPeriod(), el)

    }

    const switchChartPeriod = (period: ChartPeriod) => {

      if (period === chartPeriod()) return

      setChartPeriod(period)

      void loadPeriod(period, true)

      // Bidirektionale Synchronisation: ein Tab-Klick IM Graph zieht das

      // Modell-Panel auf dieselbe Periode mit — das Modell-Listing darunter

      // folgt sofort. Chart-Tabs sind immer Perioden, Total/Sessions koennen

      // hier nicht auftreten.

      setModelsTab(period)

    }

    // Panel-Tab → Graph: ein OFFENER Graph folgt dem aktiven Tab des Modell-

    // Panels — bei Tab-Klick UND beim Zeilen-Hover (Heute/Woche/Monat über

    // die Karten-Zeilen). Total und Sessions haben kein Graph-Äquivalent:

    // der Graph behält dann seine zuletzt gewählte Periode.

    const syncChartToTab = (tab: ModelTabSource) => {

      if (!chartOpen()) return

      if (tab !== "today" && tab !== "week" && tab !== "month") return

      if (chartPeriod() === tab) return

      switchChartPeriod(tab)

    }

    const switchModelsTab = (tab: ModelTabSource) => {

      setModelsTab(tab)

      syncChartToTab(tab)

    }

    const modelRows = (source: ModelTabSource): Array<{ id: string; cost: number; input: number; output: number }> => {

      const data =

        source === "today" ? state().todayModels : source === "week" ? state().weekModels : source === "month" ? state().monthModels : state().models

      const rows = new Map<

        string,

        { id: string; cost: number; input: number; output: number }

      >()

      for (const m of data ?? []) {

        const id = String(m?.model?.id ?? "?")

        const entry = rows.get(id) ?? { id, cost: 0, input: 0, output: 0 }

        if (typeof m?.cost === "number") entry.cost += m.cost

        const tokens = (m as { tokens?: { input?: number; output?: number } } | undefined)?.tokens

        if (typeof tokens?.input === "number") entry.input += tokens.input

        if (typeof tokens?.output === "number") entry.output += tokens.output

        rows.set(id, entry)

      }

      return [...rows.values()].sort((a, b) => b.cost - a.cost)

    }

    // ─── Wiederverwendbare Design-Bausteine ─────────────────────────────────

    // Neue Panels/Cards nutzen diese Bausteine, ohne Chrome oder Verhalten

    // neu zu bauen:

    //   FloatCard …  die dunkle Floating-Card (Chrome, Platz-Verhalten, Fade

    //                während der Ensemble-Gnadenfrist). pos() setzt die

    //                Fix-Position (px oder null = auto); ohne pos() folgt die

    //                Card dem CSS-Anker (z. B. inline an der Popup-Card).

    //   PanelTabs …  Tab-Zeile mit Aktiv-Zustand, gleiche Optik wie oben.

    //   Zeilen …     .overall-costs-row / .overall-costs-lbl / -val Klassen;

    //                Farben über die --oc-* Design-Tokens im css-Block.

    const FloatCard = (props: {

      extra?: string                                    // Modifikator, z. B. "overall-costs-chart"

      width?: () => number                              // feste Breite (px, border-box) — sonst CSS

      pos?: () => {

        left?: number

        right?: number

        top?: number | null

        bottom?: number | null

      }

      onElement?: (el: HTMLElement) => void             // z. B. ResizeObserver-Anmeldung

      onMouseEnter?: (event: MouseEvent) => void

      children?: JSX.Element

    }) => {

      const pos = () => props.pos?.() ?? {}

      const width = () => (props.width ? props.width() : undefined)

      // floating = fixe Position gewünscht? Dann alle vier Kanten ausweisen

      // ("auto" für die Gegenseite — die Klassen-Anker dürfen nicht durchschlagen).

      // Ohne pos(): keine Inline-Position → Css-Positionierung wie bisher.

      const floating =

        pos().left !== undefined || pos().right !== undefined || pos().top !== undefined || pos().bottom !== undefined

      const pxOrAuto = (v: number | null | undefined): string | undefined =>

        v === undefined || v === null ? "auto" : `${v}px`

      return (

        <div

          class={props.extra ? `overall-costs-models ${props.extra}` : "overall-costs-models"}

          data-fading={hideArmed() ? "true" : undefined}

          style={

            floating

              ? {

                  position: "fixed",

                  left: pxOrAuto(pos().left),

                  right: pxOrAuto(pos().right),

                  top: pxOrAuto(pos().top),

                  bottom: pxOrAuto(pos().bottom),

                  width: width() === undefined ? undefined : `${width()}px`,

                }

              : {}

          }

          onMouseEnter={(event: MouseEvent) => props.onMouseEnter?.(event)}

          ref={(el: HTMLElement) => props.onElement?.(el)}

        >

          {props.children}

        </div>

      )

    }

    const PanelTabs = (props: {

      tabs: Array<{ id: string; label: string }>

      active: () => string

      onSelect?: (id: string) => void

    }) => (

      <div class="overall-costs-models-tabs">

        <For each={props.tabs}>

          {(tab) => (

            <button

              type="button"

              data-active={props.active() === tab.id}

              onClick={() => props.onSelect?.(tab.id)}

            >

              {tab.label}

            </button>

          )}

        </For>

      </div>

    )

    const ModelPanelTabs = () => (

      <PanelTabs

        tabs={[

          { id: "total", label: ctx.t("costs.total") },

          { id: "month", label: ctx.t("costs.month") },

          { id: "week", label: ctx.t("costs.week") },

          { id: "today", label: ctx.t("costs.today") },

        ]}

        active={() => modelsTab()}

        onSelect={(id) => switchModelsTab(id as ModelTabSource)}

      />

    )

    const ModelPanelList = () => (

      <Show

        when={modelRows(modelsTab()).length > 0}

        fallback={

          <div class="overall-costs-row overall-costs-models-none">

            <span class="overall-costs-lbl">{ctx.t("costs.models.none")}</span>

          </div>

        }

      >

        <For each={modelRows(modelsTab()).slice(0, MODEL_LIMIT)}>

          {(row) => (

            <div class="overall-costs-row">

              <span class="overall-costs-lbl overall-costs-model-label">

                <span class="overall-costs-model-name">{row.id}</span>

                <Show when={SHOW_MODEL_TOKENS && row.input + row.output > 0}>

                  <span class="overall-costs-model-sub">

                    in {fmtTokCompact(row.input)} · out {fmtTokCompact(row.output)}

                  </span>

                </Show>

              </span>

              <span class="overall-costs-val">{money(row.cost)}</span>

            </div>

          )}

        </For>

        <Show when={modelRows(modelsTab()).length > MODEL_LIMIT}>

          <div class="overall-costs-row overall-costs-more">

            <span class="overall-costs-lbl">

              + {modelRows(modelsTab()).length - MODEL_LIMIT} {ctx.t("costs.models.more")}

            </span>

          </div>

        </Show>

      </Show>

    )

    // Sessions-Liste (Tab „Sessions"): Main-Sessions, Titel + Tokenzeile

    // (wie die Modelle-Reihen) + Kosten rechts — Top-N via models-Option,

    // danach eine gedämpfte «+ n weitere Sessions»-Zeile.

    const SessionsPanelList = () => (

      <Show

        when={sessionRows().length > 0}

        fallback={

          <div class="overall-costs-row overall-costs-models-none">

            <span class="overall-costs-lbl">{ctx.t("costs.models.none")}</span>

          </div>

        }

      >

        <For each={sessionRows().slice(0, MODEL_LIMIT)}>

          {(row) => {

            const tokensIn = row.tokens?.input ?? 0

            const tokensOut = row.tokens?.output ?? 0

            return (

              <div class="overall-costs-row">

                <span class="overall-costs-lbl overall-costs-model-label">

                  <span class="overall-costs-model-name">{row.title}</span>

                  <Show when={SHOW_MODEL_TOKENS && tokensIn + tokensOut > 0}>

                    <span class="overall-costs-model-sub">

                      in {fmtTokCompact(tokensIn)} · out {fmtTokCompact(tokensOut)}

                    </span>

                  </Show>

                </span>

                <span class="overall-costs-val">{money(row.cost)}</span>

              </div>

            )

          }}

        </For>

        <Show when={sessionRows().length > MODEL_LIMIT}>

          <div class="overall-costs-row overall-costs-more">

            <span class="overall-costs-lbl">

              + {sessionRows().length - MODEL_LIMIT} {ctx.t("costs.sessions.more")}

            </span>

          </div>

        </Show>

      </Show>

    )

    // Agents-Card-Inhalt: Kopfzeile (Agenten + Session-Zähler + Gesamt-Kosten)

    // und je Agent eine Zeile wie im Modell-Panel — Name, Token-Untertitel,

    // Kosten rechts. Reaktiv über aggMemo() IN den JSX-Ausdrücken (Solid-

    // Komponenten laufen nur einmal), Top-N via models-Option, danach eine

    // gedämpfte "+ n weitere Agenten"-Zeile.

    const AgentsPanelBody = () => {

      const aggMemo = () => agentRows()

      const usedRows = () =>

        (aggMemo()?.rows ?? []).filter((row) => row.cost > 0 || row.input + row.output > 0)

      return (

        <Show

          when={usedRows().length > 0}

          fallback={

            <div class="overall-costs-row overall-costs-models-none">

              <span class="overall-costs-lbl">{ctx.t("costs.models.none")}</span>

            </div>

          }

        >

          <div class="overall-costs-row overall-costs-agents-head">

            <ctx.ui.Icon name={ctx.icons.bot} size="small" />

            <span class="overall-costs-lbl">

              {ctx.t("costs.agents")}

              {(aggMemo()?.count ?? 0) > 1 ? ` (${aggMemo()?.count})` : ""}

            </span>

            <span class="overall-costs-val">{money(aggMemo()?.cost ?? 0)}</span>

          </div>

          <For each={usedRows().slice(0, MODEL_LIMIT)}>

            {(row) => (

              <div class="overall-costs-row">

                <span class="overall-costs-lbl overall-costs-model-label">

                  <span class="overall-costs-model-name">{row.id}</span>

                  <Show

                    when={

                      (SHOW_MODEL_TOKENS && row.input + row.output > 0) || row.count > 1

                    }

                  >

                    <span class="overall-costs-model-sub">

                      {[

                        SHOW_MODEL_TOKENS && row.input + row.output > 0

                          ? `in ${fmtTokCompact(row.input)} · out ${fmtTokCompact(row.output)}`

                          : "",

                        row.count > 1 ? `${row.count}×` : "",

                      ]

                        .filter(Boolean)

                        .join(" · ")}

                    </span>

                  </Show>

                </span>

                <span class="overall-costs-val">{money(row.cost)}</span>

              </div>

            )}

          </For>

          <Show when={usedRows().length > MODEL_LIMIT}>

            <div class="overall-costs-row overall-costs-more">

              <span class="overall-costs-lbl">

                + {usedRows().length - MODEL_LIMIT} {ctx.t("costs.agents.more")}

              </span>

            </div>

          </Show>

        </Show>

      )

    }

    const ModelPanelBody = () => (

      <>

        <ModelPanelTabs />

        <Show when={modelsTab() !== "sessions"} fallback={<SessionsPanelList />}>

          <ModelPanelList />

        </Show>

        {/* Statistik-Zeile UNTER der Modell-Liste (Standard-Modus): öffnet

            die Analytics-Card links neben diesem Panel — Hover zeigt (peek),

            Klick hält (pin). Liegt am Panel-Ende wie eine gewöhnliche Zeile. */}

        <Show when={CHART_MODE === "panel"}>

          <button

            type="button"

            class="overall-costs-row overall-costs-stats"


            aria-label={ctx.t("costs.chart.open")}

            data-active={chartOpen()}

            onMouseEnter={() => peekChart()}

            onClick={() => toggleStatsChart()}

          >

            <ctx.ui.Icon name={ctx.icons.chart} size="small" />

            <span class="overall-costs-lbl">{ctx.t("costs.chart.toggle")}</span>

          </button>

        </Show>

      </>

    )

    // ─── Verlaufs-Graph: Panel-Inhalt (Tabs · SVG · Info-Zeile) ───

    const ChartTabs = () => (

      <PanelTabs

        tabs={[

          { id: "today", label: ctx.t("costs.today") },

          { id: "week", label: ctx.t("costs.week") },

          { id: "month", label: ctx.t("costs.month") },

        ]}

        active={() => chartPeriod()}

        onSelect={(id) => switchChartPeriod(id as ChartPeriod)}

      />

    )

    // Der Graph selbst: pures SVG im Panel-Design — Balken = Kosten pro

    // Bucket, gestrichelte Linie mit Punkten = Aktivität (Steps). Die rows

    // kommen als Prop über ein keyed Show (frische Geometrie pro Datensatz),

    // chartHover() wird INLINE in den JSX-Ausdrücken gelesen (Solid-Komponenten

    // laufen nur einmal — Captures wären sonst einfrierend). Der hovered

    // Bucket erscheint unten in der Info-Zeile.

    const ChartSvg = (props: { rows: Array<ChartRow> }) => {

      const rows = props.rows

      const n = rows.length

      if (n === 0) return <></>

      // Woche (7) und 12h-Fenster (12) bekommen breite Balken mit voller

      // Stundenbeschriftung; der Monat bleibt kompakt (Tag pro Balken).

      const slot = chartSlot(n)

      const barW = Math.max(4, slot - (n <= 7 ? 10 : n <= 12 ? 6 : 5))

      // Monat (eng): die Betrags-Labels laufen GEDREHT nach oben — mehr Kopfplatz.

      const TOP = n > 12 ? 26 : 12

      const CH = 82

      const BASE = TOP + CH

      const W = slot * n

      const H = BASE + 16

      const maxCost = Math.max(...rows.map((row) => row.cost), 0)

      const maxSteps = Math.max(...rows.map((row) => row.steps), 0)

      // Gerundetes Betragslabel je Balken (Kosten 0 → kein Label); breite

      // Slots horizontal, Monats-Slots als gedrehtes Label über der Spitze.

      // Gezeichnet NACH der Schritte-Linie — das Label liegt über ihr.

      const amountLabels: Array<{ i: number; x: number; y: number; text: string }> = []

      for (let k = 0; k < rows.length; k++) {

        const row = rows[k]

        if (Math.round(row.cost) <= 0) continue

        const barH = maxCost > 0 && row.cost > 0 ? Math.max((row.cost / maxCost) * CH, 2) : 0

        amountLabels.push({

          i: k,

          x: k * slot + slot / 2,

          y: BASE - barH - (n > 12 ? 2 : 3),

          text: chartMoneyRound(row.cost),

        })

      }

      return (

        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>

          <line x1="0" x2={W} y1={BASE + 0.5} y2={BASE + 0.5} stroke="rgba(255,255,255,0.14)" />

          <For each={rows}>

            {(row, i) => {

              const barH = maxCost > 0 && row.cost > 0 ? Math.max((row.cost / maxCost) * CH, 2) : 0

              // Segmente in Legenden-Reihenfolge von UNTEN stapeln (größtes

              // Modell unten); fehlen Teile, fällt der Balken auf Grau zurück.

              // Das oberste Segment bekommt die Rundung, die restlichen sind

              // kantig — gestapelte Flächen bleiben nahtlos.

              const partsList = row.parts.length > 0 ? row.parts : [{ name: CHART_OTHER_NAME, cost: row.cost }]

              const total = row.cost > 0 ? row.cost : 1

              const segs: Array<{ name: string; y: number; h: number }> = []

              {

                let acc = 0

                for (let k = 0; k < partsList.length; k++) {

                  const hSeg = k === partsList.length - 1 ? Math.max(barH - acc, 0) : (partsList[k].cost / total) * barH

                  segs.push({ name: partsList[k].name, y: BASE - acc - hSeg, h: hSeg })

                  acc += hSeg

                }

              }

              return (

                <>

                  <For each={segs}>

                    {(seg, k) => (

                      <rect

                        x={i() * slot + (slot - barW) / 2}

                        y={seg.y}

                        width={barW}

                        height={Math.max(seg.h, 1)}

                        rx={k() === segs.length - 1 ? (n <= 12 ? 2.5 : 1) : 0}

                        // Farbe über chartColorOf — im TRACED Füllexpression, so

                        // folgt sie der Legende live (neue Modelle sofort farbig)

                        fill={chartColorOf(seg.name)}

                        opacity={chartHover() === i() ? 1 : 0.85}

                      />

                    )}

                  </For>

                  <text

                    x={i() * slot + slot / 2}

                    y={BASE + 12}

                    text-anchor="middle"

                    font-size={n <= 12 ? "9.5" : "8.5"}

                    fill={chartHover() === i() ? "rgba(240,240,244,0.95)" : "rgba(240,240,244,0.5)"}

                  >

                    {row.label}

                  </text>

                </>

              )

            }}

          </For>

          <Show when={maxSteps > 0}>

            <polyline

              fill="none"

              stroke="rgba(240,240,244,0.5)"

              stroke-width="1.5"

              stroke-dasharray="3 3"

              points={rows

                .map((row, i) => `${i * slot + slot / 2},${BASE - 3 - (row.steps / maxSteps) * (CH - 8)}`)

                .join(" ")}

            />

            <For each={rows}>

              {(row, i) => (

                <circle

                  cx={i() * slot + slot / 2}

                  cy={BASE - 3 - (row.steps / maxSteps) * (CH - 8)}

                  r="1.7"

                  fill="rgba(240,240,244,0.6)"

                />

              )}

            </For>

          </Show>

          <For each={amountLabels}>

            {(label) => (

              <text

                x={label.x}

                y={label.y}

                text-anchor={n > 12 ? "start" : "middle"}

                font-size={n <= 7 ? "9.5" : n <= 12 ? "9" : "8.5"}

                fill={chartHover() === label.i ? "rgba(240,240,244,0.95)" : "rgba(240,240,244,0.6)"}

                transform={n > 12 ? `rotate(-90 ${label.x} ${label.y})` : undefined}

              >

                {label.text}

              </text>

            )}

          </For>

          <For each={rows}>

            {(_, i) => (

              <rect

                x={i() * slot}

                y="0"

                width={slot}

                height={H}

                fill="transparent"

                onMouseEnter={() => setChartHover(i())}

                onMouseLeave={() => setChartHover(-1)}

              />

            )}

          </For>

        </svg>

      )

    }

    // Legende: EINE feste Zeile (niemals Umbrechen), max. 3 benannte Modelle

    // mit gedämpften Namen (Ellipsis, Vollname im Tooltip) — ausgeblendete

    // erscheinen als «+n»-Chip mit Tooltip über alle Farben und Kosten. Die

    // Zeile ist dauerhaft reserviert: die Card-Höhe ändert sich dadurch nie.

    const CHART_LEGEND_MAX = 3

    const ChartLegend = () => {

      const omitted = () => chartLegend().items.slice(CHART_LEGEND_MAX)

      const omittedTitle = () =>

        omitted()

          .map((it) => `${it.name} · ${money(it.cost)} · ${it.share}`)

          .join("\n")

      return (

        <div class="overall-costs-chart-models">

          <For each={chartLegend().items.slice(0, CHART_LEGEND_MAX)}>

            {(item) => (

              <span class="overall-costs-chart-model" title={`${item.name} · ${money(item.cost)} · ${item.share}`}>

                <span class="overall-costs-chart-dot" style={{ background: item.color }} />

                <span class="overall-costs-chart-name">{item.name}</span>

                <span class="overall-costs-chart-share">{item.share}</span>

              </span>

            )}

          </For>

          <Show when={chartLegend().other} keyed>

            {(other) => (

              <span class="overall-costs-chart-model" title={`${ctx.t("costs.models.more")} · ${money(other.cost)} · ${other.share}`}>

                <span class="overall-costs-chart-dot" style={{ background: CHART_COLOR_OTHER }} />

                <span class="overall-costs-chart-name">{ctx.t("costs.models.more")}</span>

                <span class="overall-costs-chart-share">{other.share}</span>

              </span>

            )}

          </Show>

          <Show when={omitted().length > 0}>

            <span class="overall-costs-chart-more" title={omittedTitle()}>

              +{omitted().length}

            </span>

          </Show>

        </div>

      )

    }

    const ChartInfo = () => {

      // Signale INNERHALB der reaktiven Ausdrücke lesen (kein Einfrieren).

      const detail = () => {

        // „lädt…" nur beim ERSTEN Laden — Live-Refreshs im Hintergrund

        // aktualisieren still, ohne die Info-Zeile flackern zu lassen.

        if (chartLoading() && chartRows().length === 0) return ctx.t("costs.loading")

        const hoverIdx = chartHover()

        const row = hoverIdx >= 0 ? chartRows()[hoverIdx] : undefined

        if (row) {

          // meistgenutztes Modell des Buckets hinten anreihen (Platz bleibt

          // via text-overflow; „weitere“-Grau wird nicht als Modell genannt).

          const top = [...row.parts].sort((a, b) => b.cost - a.cost)[0]

          const name = top && top.name !== CHART_OTHER_NAME ? `${truncName(top.name, 22)} ${chartSharePct(top.cost, row.cost)}` : ""

          const note = name ? ` · ${name}` : ""

          return `${row.info} · ${money(row.cost)} · ${row.steps} ${ctx.t("costs.chart.steps")}${note}`

        }

        const stepsNote = chartStepsSum() > 0 ? ` · ${chartStepsSum()} ${ctx.t("costs.chart.steps")}` : ""

        return `${ctx.t("costs.chart.sum")} ${money(chartSum())}${stepsNote}`

      }

      return <div class="overall-costs-chart-info">{detail()}</div>

    }

    const ChartBody = () => (

      <>

        <ChartTabs />

        <Show

          when={!chartFailed()}

          fallback={

            <div class="overall-costs-row overall-costs-models-none">

              <span class="overall-costs-lbl">{ctx.t("costs.chart.unavailable")}</span>

            </div>

          }

        >

          {/* Fester Rahmen aus Plot + Legende + Info-Zeile in ALLEN Zuständen

              (lädt…/leer/Daten) — die Card-Höhe springt beim Nachladen der

              Daten nicht mehr, die Legende ist dauerhaft eine Zeile. */}

          <div class="overall-costs-chart-plot">

            <Show

              when={chartRows().length === 0 || (chartSum() === 0 && chartStepsSum() === 0)}

              fallback={

                <Show when={chartRows()} keyed>

                  {(rows) => <ChartSvg rows={rows} />}

                </Show>

              }

            >

              <div class="overall-costs-row overall-costs-models-none">

                <span class="overall-costs-lbl">

                  {chartRows().length === 0 ? ctx.t("costs.loading") : ctx.t("costs.models.none")}

                </span>

              </div>

            </Show>

          </div>

          <ChartLegend />

          <ChartInfo />

        </Show>

      </>

    )

    // inline=true: Panel als Kind im Popup. sonst: Panel per Portal über dem Element.

    // Deterministisches Geometrie-Tracking: die Maus bleibt in der Union ALLER

    // Karten- und Panel-Rechtecke (um 12px geweitet); nur draußen zählt die

    // Gnadenfrist — während der Frist blenden die Cards weich aus (Fade), die

    // Rückkehr in die Fläche hebt sie wieder auf.

    const pointerInCostsDomain = (x: number, y: number): boolean => {

      const M = 12

      const rects: DOMRect[] = []

      for (const el of [...document.querySelectorAll(".overall-costs-card, .overall-costs-models")]) {

        rects.push(el.getBoundingClientRect())

      }

      return rects.some(

        (r) => x >= r.left - M && x <= r.right + M && y >= r.top - M && y <= r.bottom + M,

      )

    }

    const trackMouse = (event: MouseEvent) => {

      if (SHOT) return

      if (!modelsOpen() && !modelsRect() && !chartOpen() && !agentsOpen()) {

        disarmHide()

        return

      }

      if (pointerInCostsDomain(event.clientX, event.clientY)) {

        disarmHide()

        return

      }

      if (!hideArmed()) armHideSoon()

    }

    document.addEventListener("mousemove", trackMouse)

    onCleanup(() => {

      document.removeEventListener("mousemove", trackMouse)

      disarmHide()

    })

    const HeadRow = (props: { up?: boolean; side?: boolean; inline?: boolean }) => (

      <div

        class={

          "overall-costs-head" +

          (props.up ? " overall-costs-head--up" : "") +

          (props.side ? " overall-costs-head--side" : "")

        }

        onMouseEnter={(event) => {

          if (props.inline) showModelPanel("total", undefined, true)

          else showModelPanel("total", event.currentTarget as HTMLElement)

        }}

      >

        <ctx.ui.Icon name={ctx.icons.coins} size="small" />

        <span>{ctx.t("costs.title")}</span>

        <Show when={CHART_MODE === "header"}>

          <button

            type="button"

            class="overall-costs-chartbtn"


            aria-label={ctx.t("costs.chart.open")}

            data-active={chartOpen()}

            onClick={(event: MouseEvent) => {

              event.stopPropagation()

              toggleHeadChart(event.currentTarget as HTMLElement)

            }}

          >

            <ctx.ui.Icon name={ctx.icons.chart} size="small" />

          </button>

        </Show>

        <Show when={props.inline && modelsOpen()}>

          <FloatCard

            onMouseEnter={() => showModels()}

          >

            <ModelPanelBody />

          </FloatCard>

        </Show>

      </div>

    )

    // Der Karteninhalt; von der festen Karte und vom Pill-Popup „benutzta".

    // inline=true (Popup): Hover über Today öffnet das CSS-verankerte Panel.

    // stats: welche Zeilen in welcher Reihenfolge — die LEISTE nutzt die Option barStats,

    // das Popup zeigt standardmäßig Total/Today/Session/Agents.

    const ICON_FOR: Record<BarStatId, string> = {

      total: ctx.icons.coins,

      today: ctx.icons.calendar,

      week: ctx.icons.calendar,

      month: ctx.icons.calendar,

      session: ctx.icons.session,

      agents: ctx.icons.bot,

    }

    const LABEL_FOR: Record<BarStatId, string> = {

      total: ctx.t("costs.total"),

      today: ctx.t("costs.today"),

      week: ctx.t("costs.week"),

      month: ctx.t("costs.month"),

      session: ctx.t("costs.session"),

      agents: ctx.t("costs.agents"),

    }

    // Reichweite auf setup-Ebene: Leiste, Pille und Popup teilen sich dieselbe Logik.

    const rowValue = (id: BarStatId): number => {

      if (id === "total") return Math.max(state().total, 0)

      if (id === "today") return Math.max(state().today, 0)

      if (id === "week") return Math.max(state().week, 0)

      if (id === "month") return Math.max(state().month, 0)

      if (id === "session") {

        const sc = sessionCost()

        return typeof sc === "number" ? sc : 0

      }

      const ag = agentStats()

      return ag && ag.cost > 0 ? ag.cost : 0

    }

    // "hideZero": Reihen mit $0,00 (leere Woche, Session ohne Kosten, Agenten

    // ohne Einsatz) verschwinden. Standard AUSgeschaltet mitsamt der Agenten-Zeile.

    const rowVisible = (id: BarStatId): boolean => {

      if (!HIDE_ZERO) return true

      if (id === "agents") {

        const ag = agentStats()

        return ag !== undefined && ag.count > 0 && ag.cost > 0

      }

      if (id === "session") return sessionCost() !== undefined

      return rowValue(id) > 0

    }

    const visibleStats = (): Array<BarStatId> => BAR_STATS_CFG.filter(rowVisible)

    const hasVisibleStats = (): boolean => visibleStats().length > 0 || updateAvail() !== undefined

    // Hover-Anker: die Periodenzeilen öffnen das Modell-Panel auf dem

    // passenden Tab; die Session-Zeile öffnet das Sessions-Panel — nur mit

    // "sessionPanel": true (bewusst default aus).

    const HOVER_TABS: Partial<Record<BarStatId, ModelTabSource>> = {

      total: "total",

      today: "today",

      week: "week",

      month: "month",

      ...(SESSION_PANEL ? { session: "sessions" as ModelTabSource } : {}),

    }

    function CardRows(props: { inline?: boolean; showUpdate?: boolean } = {}) {

      const agMemo = () => agentStats()

      // Reactive: der Filter oben in rowVisible liest die Signale selbst aus —

      // deshalb jedes Mal aus BAR_STATS_CFG filtrieren (nicht ein vorsortiertes

      // Array übergeben, das beim Aktualisieren der reactiven state nicht neu nachrechnet).

      const rows = () => {

        if (!HIDE_ZERO) return BAR_STATS_CFG

        const ag = agMemo()

        return BAR_STATS_CFG.filter((id) => {

          if (id === "agents") return ag !== undefined && ag.count > 0 && ag.cost > 0

          if (id === "session") return sessionCost() !== undefined

          return rowValue(id) > 0

        })

      }

      return (

        <>

          <For each={rows()}>

            {(stat: BarStatId) => {

            // Week/Month/Total-Zeilen öffnen das Modell-Panel genau wie Today —

            // jeweils auf dem passenden Tab (Week-Trend → Woche, usw.).

            // Hover-Anker: die Periodenzeilen öffnen das Modell-Panel auf dem

            // passenden Tab; die Session-Zeile öffnet den Sessions-Tab; die

            // Agents-Zeile öffnet die schmale Agents-Card (Hover = Peek,

            // Klick = auf/zu) — nur mit "agentsPanel" (Standard an).

            const hoverTab = HOVER_TABS[stat]

            const agentsRow = stat === "agents" && AGENTS_PANEL

            const hoverProps =

              hoverTab !== undefined

                ? {

                    class: "overall-costs-row overall-costs-row--hoverable",

                    onMouseEnter: (event: MouseEvent) => {

                      if (props.inline) showModelPanel(hoverTab, undefined, true)

                      else showModelPanel(hoverTab, event.currentTarget as HTMLElement)

                    },

                  }

                : agentsRow

                  ? {

                      class: "overall-costs-row overall-costs-row--hoverable",

                      onMouseEnter: (event: MouseEvent) => peekAgents(event.currentTarget as HTMLElement),

                      onClick: (event: MouseEvent) => peekAgents(event.currentTarget as HTMLElement),

                    }

                  : { class: "overall-costs-row" }

            const chartable = stat === "today" || stat === "week" || stat === "month"

            return (

              <div {...hoverProps}>

                <ctx.ui.Icon name={ICON_FOR[stat]} size="small" />

                <span class="overall-costs-lbl">

                  {LABEL_FOR[stat]}

                  {stat === "agents" && (agMemo()?.count ?? 0) > 1 ? ` (${agMemo()?.count})` : ""}

                </span>

                <span class="overall-costs-val">{money(rowValue(stat))}</span>

                <Show when={CHART_ROW_BUTTONS && chartable}>

                  <button

                    type="button"

                    class="overall-costs-chartbtn"


                    aria-label={ctx.t("costs.chart.open")}

                    data-active={chartOpen() && chartPeriod() === stat}

                    onClick={(event: MouseEvent) => {

                      event.stopPropagation()

                      toggleChart(stat as ChartPeriod, event.currentTarget as HTMLElement)

                    }}

                  >

                    <ctx.ui.Icon name={ctx.icons.chart} size="small" />

                  </button>

                </Show>

              </div>

            )

            }}

          </For>

          <Show when={props.showUpdate && updateAvail()}>

            <div

              class="overall-costs-row overall-costs-row--up"

              title={selfUpdate() === "done" ? "Update installiert - Plugin wird neu geladen" : "Klicken installiert " + (updateAvail() ?? "") + " (git pull)"}

              onClick={selfUpdate() === "running" ? undefined : runSelfUpdate}

            >

              <span class="overall-costs-lbl overall-costs-up-lbl">{selfUpdate() === "running" ? "⏳ Update…" : selfUpdate() === "done" ? "✓ Update" : "⬆ Update"}</span>

              <span class="overall-costs-val">{updateAvail()}</span>

            </div>

          </Show>

        </>

      )

    }

    // Pill-Klick: dieselbe Table-Card als Popup — über ein Solid-Portal direkt in

    // document.body gerendert, damit "fixed" wirklich unten rechts gilt (kein Dialog-

    // Frame, der zentriert). Klick neben die Karte oder Escape schließt sie.

    const [popupOpen, setPopupOpen] = createSignal(false)

    const onPopupKey = (event: KeyboardEvent) => {

      if (event.key !== "Escape") return

      // Erst Verlaufs-Graph, dann Agents-Card, dann erst das Popup.

      if (chartOpen()) {

        hideChart()

        return

      }

      if (agentsOpen()) {

        hideAgents()

        return

      }

      setPopupOpen(false)

    }

    document.addEventListener("keydown", onPopupKey, true)

    // Klick außerhalb von Karte/Panels schließt die klick-gesteuerten Cards

    // (Verlaufs-Graph, Agents-Card).

    const onDocMouseDown = (event: MouseEvent) => {

      if (!chartOpen() && !agentsOpen()) return

      const target = event.target as Element | null

      if (target && typeof target.closest === "function" && target.closest(".overall-costs-card, .overall-costs-models")) return

      if (chartOpen()) hideChart()

      if (agentsOpen()) hideAgents()

    }

    document.addEventListener("mousedown", onDocMouseDown)

    onCleanup(() => {

      document.removeEventListener("keydown", onPopupKey, true)

      document.removeEventListener("mousedown", onDocMouseDown)

      hideChart()

      hideAgents()

      setPopupOpen(false)

    })

    // Feste Karte unten rechts - nur im "card"-Modus oder bei breitem Fenster ("auto").

    ctx.add(Slot, () =>

      useCard()

        ? {

            at: "window.bottom",

            order: 20,

            render: () => {

              return (

                <>

                  <Show

                    when={state().total >= 0}

                    fallback={

                      <div class={cardClass}>

                        <div class="overall-costs-row">

                          <span class="overall-costs-lbl">{ctx.t("costs.loading")}</span>

                        </div>

                      </div>

                    }

                  >

                    <Show when={hasVisibleStats()}>

                      <div class={cardClass}>

                        <HeadRow up />

                        <CardRows showUpdate />

                      </div>

                    </Show>

                  </Show>

          <Show when={modelsRect()}>

            <Portal>

              <FloatCard

                pos={() => ({ left: modelsRect()!.left, bottom: modelsRect()!.bottom })}

                onMouseEnter={() => {

                  if (!modelsOpen()) say("panel: mouseenter NACH hide — Race erkannt")

                  showModels()

                }}

              >

                <ModelPanelBody />

              </FloatCard>

            </Portal>

          </Show>

          <Show when={chartOpen() && chartRect()}>

            <Portal>

              <FloatCard

                extra="overall-costs-chart"

                width={() => chartCardWidth(chartNominalCount(chartPeriod()))}

                pos={() => ({

                  left: chartRect()!.left,

                  top: chartRect()!.top,

                  bottom: chartRect()!.bottom,

                })}

                onElement={(el) => {

                  // Höhen-Übergänge („lädt…" → fertiger Graph) beobachten und

                  // die Kanten-Bündigkeit mit der echten Höhe nachziehen.

                  chartObserver?.disconnect()

                  if (!chartObserver && typeof ResizeObserver !== "undefined") {

                    chartObserver = new ResizeObserver(() => fixChartAnchor())

                  }

                  chartObserver?.observe(el)

                  queueMicrotask(fixChartAnchor)

                }}

              >

                <ChartBody />

              </FloatCard>

            </Portal>

          </Show>

          <Show when={agentsOpen() && agentsRect()}>

            <Portal>

              <FloatCard

                extra="overall-costs-agents"

                width={() => AGENTS_WIDTH}

                pos={() => ({

                  left: agentsRect()!.left,

                  top: agentsRect()!.top,

                  bottom: agentsRect()!.bottom,

                })}

                onMouseEnter={() => disarmHide()}

              >

                <AgentsPanelBody />

              </FloatCard>

            </Portal>

          </Show>

                </>

              )

            },

          }

        : undefined,

    )

    // Pill über dem Composer - im "pill"-Modus oder wenn das Fenster zu schmal ist ("auto").

    ctx.add(ComposerPill, () => {

      if (!usePill()) return undefined

      return {

        id: "overall",

        order: 60,

        show: (input) => {

          void input

          const s = state()

          if (s.total < 0) return undefined

          if (!hasVisibleStats()) return undefined

          return {

            icon: ctx.icons.coins,

            label: `${money(s.total)}`,

            title: ctx.t("costs.summary.title"),

            run: () => setPopupOpen((v) => !v),

          }

        },

      }

    })

    // Popup-Renderplatz im Pill-Modus (schmales Fenster): der window.bottom-Slot

    // bleibt dabei bestehen und rendert das Portal, solange das Popup offen ist.

    ctx.add(Slot, () =>

      usePill()

        ? {

            at: "window.bottom",

            order: 21,

            render: () => (

              <Show when={popupOpen()}>

                <Portal>

                  <div

                    class="overall-costs-backdrop"

                    onClick={() => {

                      setPopupOpen(false)

                      hideChart()

                      hideAgents()

                    }}

                  >

                    <div

                      class="overall-costs-card overall-costs-card--popup"

                      onClick={(event: MouseEvent) => event.stopPropagation()}

                    >

                      <HeadRow side inline />

                      <CardRows inline showUpdate />

                    </div>

                  </div>

                  <Show when={agentsOpen() && agentsRect()}>

                    <FloatCard

                      extra="overall-costs-agents"

                      width={() => AGENTS_WIDTH}

                      pos={() => ({

                        left: agentsRect()!.left,

                        top: agentsRect()!.top,

                        bottom: agentsRect()!.bottom,

                      })}

                      onMouseEnter={() => disarmHide()}

                    >

                      <AgentsPanelBody />

                    </FloatCard>

                  </Show>

                </Portal>

              </Show>

            ),

          }

        : undefined,

    )

    say("setup fertig (Karte/Pill/Auto-Regeln beigetragen)")

    // DOM-Messung: welche Karte liegt wo?

    const measure = (label: string) => {

      try {

        const all = [...document.querySelectorAll(".overall-costs-card, .overall-costs-models")] as HTMLElement[]

        const detail = all

          .map((el, i) => {

            const r = el.getBoundingClientRect()

            const cs = getComputedStyle(el)

            const first = el.firstElementChild as HTMLElement | null

            return `#${i} ${Math.round(r.width)}x${Math.round(r.height)}@(${Math.round(r.x)},${Math.round(r.y)}) ` +

              `justify=${cs.justifyContent} firstX=${first ? Math.round(first.getBoundingClientRect().x) : "?"} ` +

              `text="${(el.textContent ?? "").slice(0, 50)}"`

          })

          .join(" ; ")

        say(

          `DOM[${label}]: ${all.length} Karte(n): ${detail || "-"} | fenster=${window.innerWidth}x${window.innerHeight} schmal=${narrow()} modus=${DISPLAY_MODE}`,

        )

      } catch (error) {

        say(`DOM[${label}]: Messung fehlerhaft: ${error instanceof Error ? error.message : String(error)}`)

      }

    }

    if (DEBUG) {

      window.setTimeout(() => measure("4s"), 4_000)

      window.setTimeout(() => measure("12s"), 12_000)

      if (SHOT) {

        window.setTimeout(() => {

          const head = document.querySelector(".overall-costs-head")

          if (head) showModelPanel(SHOT, head as HTMLElement)

          else say("shot: kein Kopf-Element gefunden")

          if (SHOT === "today" || SHOT === "week" || SHOT === "month") openChart(SHOT)  // Debug: Chart gleich mit

        }, 4_000)

      }

    }

    onCleanup(() => window.removeEventListener("resize", onResize))

    return () => {

      clearInterval(timer)

      clearInterval(chartTimer)

    }

  },

  main(ctx) {
    // Plugin-Selbstupdate: Verzeichnis aus dem Server-Inventar (authoritativ),
    // dann git pull --ff-only im Installationsordner. Zwei Fehl-Lagen sind
    // bewusst scheitern-und-melden: kein lokales Repository (npm-Install) und
    // divergierte lokale Änderungen — der Aufrufer öffnet in beiden Fällen
    // die Release-Seite als manuellen Weg.

    ctx.provide(UpdateSelf, {
      update: (input: { current?: string }) =>
        (async () => {
          const urlm = await import("node:url")
          const pathm = await import("node:path")
          const current = String(input?.current ?? "")
          try {
            // 1) Installationsverzeichnis über das Server-Inventar ermitteln
            const client = ctx.client as { plugin?: { list?: (q?: unknown) => Promise<unknown> } }
            const list = (await client.plugin?.list?.()) as unknown
            const entries = (Array.isArray(list) ? list : []) as Array<{
              id?: string
              source?: { type?: string; path?: string; target?: string }
            }>
            const base = (p: string): string => p.replace(/[\\/]+$/, "").split(/[\\/]/).pop()?.toLowerCase() ?? ""
            const pick = entries.find(
              (item) =>
                item?.id === ctx.id ||
                (item?.source?.type === "local" && item.source.path && base(item.source.path) === base("overallcost")),
            )
            const dir =
              pick?.source && pick.source.type === "local"
                ? String(pick.source.path)
                : pick?.source?.type === "package" && pick.source.target
                  ? String(pick.source.target)
                  : undefined
            if (typeof dir !== "string" || !dir) {
              return { ok: false, version: current, message: "kein lokales Installationsverzeichnis im Inventar" }
            }

            // 2) git ausführen: pull --ff-only (nutzt das installierte Git)
            const cp = await import("node:child_process")
            const pull = await new Promise<{ stdout: string; stderr: string; ok: boolean }>((resolve) => {
              cp.execFile(
                "git",
                ["-C", dir, "pull", "--ff-only"],
                { timeout: 20_000, maxBuffer: 1024 * 1024 },
                (error: unknown, stdout: unknown, stderr: unknown) => {
                  const so = String(stdout ?? "")
                  const se = String(stderr ?? "")
                  resolve({ stdout: so, stderr: se, ok: !error })
                },
              )
            })
            if (!pull.ok) {
              return {
                ok: false,
                version: current,
                message: `git pull fehlgeschlagen: ${[pull.stderr, pull.stdout].map((t) => t.trim()).filter(Boolean).join(" · ").slice(0, 200)}`,
              }
            }

            // 3) neue Version aus dem gepullten package.json lesen
            const fs = await import("node:fs")
            let version = current
            try {
              const pkg = JSON.parse(fs.readFileSync(pathm.join(dir, "package.json"), "utf8")) as { version?: string }
              if (typeof pkg?.version === "string") version = pkg.version
            } catch {
              /* Version bleibt der alte Stand — der Pull selbst zählt als Ergebnis */
            }
            return { ok: true, version, message: (pull.stdout || pull.stderr).trim().slice(0, 200) }
          } catch (error) {
            return {
              ok: false,
              version: current,
              message: error instanceof Error ? error.message : String(error),
            }
          }
        })(),
    })


    ctx.provide(OpenExternal, {

      open: (raw: string) => {

        try {

          const url = String(raw ?? "")

          if (!/^https:\/\/github\.com\/M-BSquared\/OverAllCost/.test(url)) return

          import("node:child_process").then((cp) => {

            const opener = process.platform === "darwin" ? "open" : "xdg-open"

            cp.spawn(opener, [url], { detached: true, stdio: "ignore" }).unref()

          })

        } catch {

          /* ignoriert */

        }

      },

    })

    // Ohne "debug": true keine Diagnose-Schreibvorgänge.

    if (((ctx.options ?? {}) as { debug?: boolean }).debug !== true) return

    const EVAL_LOG = "/tmp/opencode/overall-costs-eval.log"

    const WINDOW_LOG = "/tmp/opencode/overall-costs-window.log"

    try {

      import("node:fs").then((fs) => {

        fs.appendFileSync(EVAL_LOG, `main eval ok ${new Date().toISOString()} pid=${process.pid}\n`)

      })

    } catch {

      /* ignore */

    }

    try {

      import("node:fs").then((fs) => {

        fs.appendFileSync(WINDOW_LOG, `${new Date().toISOString()} main: IPC-Kanal bereit (pid=${process.pid})\n`)

      })

    } catch {

      /* ignore */

    }

    ctx.provide(Devlog, {

      log: (message: string) => {

        try {

          import("node:fs").then((fs) => {

            fs.appendFileSync(WINDOW_LOG, `${message}\n`)

          })

        } catch {

          /* ignore */

        }

      },

    })

  },

})


