import { Schema } from "effect"
import { ComposerPill, createKeyed, Ipc, Plugin, Slot, Style } from "@opencode/plugin/gui"
import { For, Show, createSignal, onCleanup } from "solid-js"
import { Portal } from "solid-js/web"
import coinsIcon from "./icons/coins.svg?raw"
import calendarIcon from "./icons/calendar-days.svg?raw"
import sessionIcon from "./icons/message-square-text.svg?raw"
import botIcon from "./icons/bot.svg?raw"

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

type ModelTabSource = "total" | "today" | "week" | "month"

// Version + Repo — bei jedem Release mit package.json synchron halten.
const VERSION = "1.5.0"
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

async function fetchStats(client: unknown, from?: number) {
  const c = client as {
    session?: { stats?: (i?: unknown) => Promise<unknown> }
    experimental?: { session?: { stats?: (i?: unknown) => Promise<unknown> } }
  }
  const call = c.session?.stats ?? c.experimental?.session?.stats
  if (typeof call !== "function") throw new Error("session stats API not available")
  return call.call(c, from === undefined ? undefined : { from })
}

const css = `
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
`

export default Plugin.define({
  icons: { coins: coinsIcon, calendar: calendarIcon, session: sessionIcon, bot: botIcon },
  i18n: {
    en: {
      "costs.title": "Costs",
      "costs.total": "Total",
      "costs.today": "Today",
      "costs.week": "Week",
      "costs.month": "Month",
      "costs.session": "Session",
      "costs.agents": "Agents",
      "costs.models.more": "more models",
      "costs.models.none": "no usage recorded",
      "costs.summary.title": "Costs — global, today and current session",
      "costs.loading": "loading…",
    },
    de: {
      "costs.title": "Kosten",
      "costs.total": "Gesamt",
      "costs.today": "Heute",
      "costs.week": "Woche",
      "costs.month": "Monat",
      "costs.session": "Session",
      "costs.agents": "Agenten",
      "costs.models.more": "weitere Modelle",
      "costs.models.none": "noch keine Nutzung",
      "costs.summary.title": "Kosten — gesamt, heute und aktuelle Session",
      "costs.loading": "lädt…",
    },
    fr: {
      "costs.title": "Coûts",
      "costs.total": "Total",
      "costs.today": "Aujourd'hui",
      "costs.week": "Semaine",
      "costs.month": "Mois",
      "costs.session": "Session",
      "costs.agents": "Agents",
      "costs.models.more": "plus de modèles",
      "costs.models.none": "aucune utilisation enregistrée",
      "costs.summary.title": "Coûts — globaux, aujourd'hui et session courante",
      "costs.loading": "chargement…",
    },
    es: {
      "costs.title": "Costes",
      "costs.total": "Total",
      "costs.today": "Hoy",
      "costs.week": "Semana",
      "costs.month": "Mes",
      "costs.session": "Sesión",
      "costs.agents": "Agentes",
      "costs.models.more": "más modelos",
      "costs.models.none": "sin uso registrado",
      "costs.summary.title": "Costes — global, hoy y sesión actual",
      "costs.loading": "cargando…",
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

    // Agenten-Rubrik: Subagent-Sessions der aktiven Session zählen und ihre Kosten summieren.
    type SessionRow = { id: string; parentID?: string; projectID?: string; agent?: string; cost?: number }
    const agentStats = (): { count: number; cost: number; agents: string[] } | undefined => {
      const session = (ctx.sessions as { current?: () => { id: string; projectID?: string; server?: { data?: unknown } } | undefined })
        .current?.()
      if (!session?.id) return undefined
      const data = (session.server as { data?: { session?: { list?: () => Array<SessionRow | undefined> } } } | undefined)
        ?.data
      if (typeof data?.session?.list !== "function") return undefined
      const list = data.session.list() ?? []
      let count = 0
      let cost = 0
      const agents: string[] = []
      for (const row of list) {
        if (!row || row.parentID !== session.id) continue
        if (session.projectID && row.projectID && row.projectID !== session.projectID) continue
        count += 1
        if (typeof row.cost === "number") cost += row.cost
        if (row.agent && count <= 3) agents.push(row.agent)
      }
      return { count, cost, agents }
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
    }, 60_000)

    createKeyed(
      () => ctx.servers.get("sidecar")?.data,
      (data) =>
        data
          ? onCleanup(
              data.on("session.execution.succeeded", () => {
                void load()
              }),
            )
          : undefined,
    )

    ctx.add(Style, css)

    // "Costs"-Kopf mit Model-Hover: global aggregiert (Modellname + Kosten),
    // im Kartendesign als Mini-Panel, über der Leiste aufklappend, über dem Popup unterlegend.
    const [modelsOpen, setModelsOpen] = createSignal(false)
    const [modelsRect, setModelsRect] = createSignal<{ left: number; bottom: number } | undefined>(undefined)
    const [modelsTab, setModelsTab] = createSignal<ModelTabSource>("total")
    let modelsCloseTimer: number | undefined
    const showModels = () => {
      window.clearTimeout(modelsCloseTimer)
      setModelsOpen(true)
    }
    const showModelPanel = (tab: ModelTabSource, el?: HTMLElement, inline?: boolean) => {
      window.clearTimeout(modelsCloseTimer)
      setModelsTab(tab)
      if (inline) {
        if (!modelsOpen()) say(`panel: öffnen (inline, tab=${tab})`)
        setModelsRect(undefined)
        setModelsOpen(true)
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
      if (!modelsOpen()) say(`panel: öffnen (portal @r.top=${Math.round(r.top)}, left=${Math.round(r.left)}, tab=${tab})`)
      window.setTimeout(() => measure("open"), 250)
      setModelsOpen(true)
    }
    const hideModelsSoon = () => {
      if (SHOT) return
      window.clearTimeout(modelsCloseTimer)
      modelsCloseTimer = window.setTimeout(() => {
        say("panel: verstecken (Nachlauf abgelaufen, Maus außerhalb)")
        setModelsOpen(false)
        setModelsRect(undefined)
      }, 600)
    }
    onCleanup(() => {
      window.clearTimeout(modelsCloseTimer)
      setModelsRect(undefined)
    })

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

    const ModelPanelTabs = () => (
      <div class="overall-costs-models-tabs">
        <button
          type="button"
          data-active={modelsTab() === "total"}
          onClick={() => setModelsTab("total")}
        >
          {ctx.t("costs.total")}
        </button>
        <button
          type="button"
          data-active={modelsTab() === "month"}
          onClick={() => setModelsTab("month")}
        >
          {ctx.t("costs.month")}
        </button>
        <button
          type="button"
          data-active={modelsTab() === "week"}
          onClick={() => setModelsTab("week")}
        >
          {ctx.t("costs.week")}
        </button>
        <button
          type="button"
          data-active={modelsTab() === "today"}
          onClick={() => setModelsTab("today")}
        >
          {ctx.t("costs.today")}
        </button>
      </div>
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

    const ModelPanelBody = () => (
      <>
        <ModelPanelTabs />
        <ModelPanelList />
      </>
    )

    // inline=true: Panel als Kind im Popup. sonst: Panel per Portal über dem Element.

    // Deterministisches Geometrie-Tracking: die Maus bleibt in der Union ALLER
    // Karten- und Panel-Rechtecke (um 12px geweitet); nur draußen startet die Nachlauf.
    let hideArmed = false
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
      if (!modelsOpen() && !modelsRect()) {
        if (hideArmed) {
          window.clearTimeout(modelsCloseTimer)
          hideArmed = false
        }
        return
      }
      if (pointerInCostsDomain(event.clientX, event.clientY)) {
        if (hideArmed) {
          window.clearTimeout(modelsCloseTimer)
          hideArmed = false
        }
        return
      }
      if (!hideArmed) hideModelsSoon()
    }
    document.addEventListener("mousemove", trackMouse)
    onCleanup(() => {
      document.removeEventListener("mousemove", trackMouse)
      hideArmed = false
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
        <Show when={props.inline && modelsOpen()}>
          <div
            class="overall-costs-models"
            onMouseEnter={() => showModels()}
          >
            <ModelPanelBody />
          </div>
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
            const hoverProps =
              stat === "total" || stat === "today" || stat === "week" || stat === "month"
                ? {
                    class: "overall-costs-row overall-costs-row--hoverable",
                    onMouseEnter: (event: MouseEvent) => {
                      if (props.inline) showModelPanel(stat, undefined, true)
                      else showModelPanel(stat, event.currentTarget as HTMLElement)
                    },
                  }
                : { class: "overall-costs-row" }
            return (
              <div {...hoverProps}>
                <ctx.ui.Icon name={ICON_FOR[stat]} size="small" />
                <span class="overall-costs-lbl">
                  {LABEL_FOR[stat]}
                  {stat === "agents" && (agMemo()?.count ?? 0) > 1 ? ` (${agMemo()?.count})` : ""}
                </span>
                <span class="overall-costs-val">{money(rowValue(stat))}</span>
              </div>
            )
            }}
          </For>
          <Show when={props.showUpdate && updateAvail()}>
            <div
              class="overall-costs-row overall-costs-row--up"
              title={UPDATE_HINT}
              onClick={openReleases}
            >
              <span class="overall-costs-lbl overall-costs-up-lbl">⬆ Update</span>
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
      if (event.key === "Escape") setPopupOpen(false)
    }
    document.addEventListener("keydown", onPopupKey, true)
    onCleanup(() => {
      document.removeEventListener("keydown", onPopupKey, true)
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
              <div
                class="overall-costs-models"
                style={{
                  position: "fixed",
                  left: `${modelsRect()!.left}px`,
                  bottom: `${modelsRect()!.bottom}px`,
                  top: "auto",
                  right: "auto",
                }}
                onMouseEnter={() => {
                  if (!modelsOpen()) say("panel: mouseenter NACH hide — Race erkannt")
                  showModels()
                }}
              >
                <ModelPanelBody />
              </div>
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
                    onClick={() => setPopupOpen(false)}
                  >
                    <div
                      class="overall-costs-card overall-costs-card--popup"
                      onClick={(event: MouseEvent) => event.stopPropagation()}
                    >
                      <HeadRow side inline />
                      <CardRows inline showUpdate />
                    </div>
                  </div>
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
        }, 4_000)
      }
    }

    onCleanup(() => window.removeEventListener("resize", onResize))
    return () => clearInterval(timer)
  },
  main(ctx) {
    // Update-Öffner: immer registriert (der Update-Chip in der Leiste nutzt ihn),
    // URL fest auf das eigene Repo beschränkt.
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
