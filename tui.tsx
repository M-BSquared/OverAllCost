import { Plugin } from "@opencode/plugin/tui"

const CURRENCIES = new Set(["USD", "EUR", "GBP", "JPY", "CNY"])

// Update-Hinweis: GitHub-Release prüfen. Bei jedem Release mit package.json synchron halten.
const VERSION = "1.5.0"
const LATEST_API = "https://api.github.com/repos/M-BSquared/OverAllCost/releases/latest"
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
// money ist symbol-vollständig (USD: „$474,65“, EUR: „474,65 €“) — die Fußzeile
// enthält KEIN zusätzliches „$“.
const moneyFor = (currency: string) => {
  if (currency === "USD") {
    return (n: number) =>
      "$" +
      new Intl.NumberFormat("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.max(n, 0))
  }
  return (n: number) =>
    new Intl.NumberFormat("de-DE", { style: "currency", currency }).format(Math.max(n, 0))
}

// Sprachlabels der TUI-Fußzeile: de/en/fr/es — "auto" liest LC_ALL/LANG.
const TUI_LABELS: Record<string, Record<string, string>> = {
  de: { total: "Total", today: "Heute", week: "Woche", month: "Monat", session: "Session" },
  en: { total: "Total", today: "Today", week: "Week", month: "Month", session: "Session" },
  fr: { total: "Total", today: "Aujourd'hui", week: "Semaine", month: "Mois", session: "Session" },
  es: { total: "Total", today: "Hoy", week: "Semana", month: "Mes", session: "Sesión" },
}
const LANG_CODES = new Set(["de", "en", "fr", "es"])
const chooseLanguage = (option?: string): string => {
  if (option && LANG_CODES.has(option.toLowerCase())) return option.toLowerCase()
  // auto: Terminal-Locale lesen (LC_ALL/LANG, z. B. de_DE.UTF-8 → de)
  const env = `${process.env.LC_ALL ?? ""} ${process.env.LANG ?? ""}`.toLowerCase()
  for (const code of ["de", "fr", "es", "en"]) {
    if (new RegExp(`(?:^|\\s)${code}_`).test(env)) return code
  }
  return "en"
}

// Gültige Fußzeilen-Reihen (Option "stats"): Reihenfolge = Anordnung.
const TUI_STATS_VALID = new Set(["total", "today", "week", "month", "session"])
const sanitizeTuiStats = (raw: unknown): Array<string> => {
  const tokens = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(/[,\s]+/) : []
  const out: Array<string> = []
  for (const t of tokens) {
    const key = String(t ?? "").trim().toLowerCase()
    if (TUI_STATS_VALID.has(key) && !out.includes(key)) out.push(key)
  }
  return out.length > 0 ? out : ["total", "today"]
}

// JSONC-toleranter Parser: Kommentare (// und /* */) außerhalb von Strings
// entfernen, überzählige Kommas glätten — opencode.json darf Kommentare enthalten.
const parseJsonc = (text: string): unknown => {
  let out = ""
  let inStr = false
  let esc = false
  let lineC = false
  let blockC = false
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]
    const nx = i + 1 < text.length ? text[i + 1] : ""
    if (lineC) {
      if (ch === "\n") {
        lineC = false
        out += ch
      }
      continue
    }
    if (blockC) {
      if (ch === "*" && nx === "/") {
        blockC = false
        i += 1
      }
      continue
    }
    if (inStr) {
      out += ch
      if (esc) esc = false
      else if (ch === "\\") esc = true
      else if (ch === '"') inStr = false
      continue
    }
    if (ch === '"') {
      inStr = true
      out += ch
      continue
    }
    if (ch === "/" && nx === "/") {
      lineC = true
      continue
    }
    if (ch === "/" && nx === "*") {
      blockC = true
      i += 1
      continue
    }
    out += ch
  }
  out = out.replace(/,(\s*[}\]])/g, "$1")
  try {
    return JSON.parse(out)
  } catch {
    return undefined
  }
}

type TuiOptions = {
  currency?: string
  language?: string
  session?: boolean
  stats?: string | string[]
  updateCheck?: boolean
}

/**
 * Options aus den Config-Dateien lesen. OpenCode v2.4.x übergibt an TUI-Plugins
 * kein `context.options` (Upstream-Lücke) — deshalb liest die TUI die Optionen
 * selbst: `opencode.json` zuerst, `cli.json` überschreibt (TUI-spezifische
 * Optionen wie `stats`/`session`/`language` haben dort Vorrang).
 */
const readOptions = async (): Promise<TuiOptions> => {
  const { readFileSync } = await import("node:fs")
  const { homedir } = await import("node:os")
  // OpenCode nutzt $XDG_CONFIG_HOME direkt als Konfig-Ordner (kein /opencode-Anhängsel),
  // sonst ~/.config/opencode.
  const base = (process.env.XDG_CONFIG_HOME ?? `${homedir()}/.config/opencode`).replace(/\/+$/, "")
  const files = [`${base}/opencode.json`, `${base}/cli.json`, `${base}/opencode.jsonc`, `${base}/cli.jsonc`]
  const merged: Record<string, unknown> = {}
  for (const file of files) {
    try {
      const parsed = parseJsonc(readFileSync(file, "utf8")) as
        | { plugins?: Array<{ package?: unknown; options?: Record<string, unknown> } | string> }
        | undefined
      for (const entry of parsed?.plugins ?? []) {
        if (!entry || typeof entry !== "object") continue
        const pkg = String((entry as { package?: unknown }).package ?? "")
        if (!/overall[-_]?cost/i.test(pkg)) continue
        Object.assign(merged, (entry as { options?: Record<string, unknown> }).options ?? {})
      }
    } catch {
      /* Datei existiert nicht oder parst nicht — weiter */
    }
  }
  return merged as TuiOptions
}

// Doppel-Registrierung verhindern: OpenCode lädt die TUI-Datei zweimal
// (einmal über die Config-Liste, einmal über die Verzeichnis-Entdeckung),
// was die Fußzeile doppelt zeichnet. Slots also nur einmal je Prozess.
const GLOBAL_KEY = "__overallCostCliSlotsInstalled"
type SlotStore = { unregisters: Array<() => void> }

type SessionLike = {
  id: string
  parentID?: string
  cost?: number
  time?: { created?: number; updated?: number }
}

export default Plugin.define({
  id: "M-BSquared.overall-cost.cli",
  async setup(context) {
    const contextOpts = (context.options ?? {}) as TuiOptions
    const fileOpts = await readOptions()
    const OPT: TuiOptions = { ...fileOpts, ...contextOpts }

    const CURRENCY =
      typeof OPT.currency === "string" && CURRENCIES.has(OPT.currency.toUpperCase())
        ? OPT.currency.toUpperCase()
        : "USD"
    const money = moneyFor(CURRENCY)
    // Sprache der Fußzeile: "auto" (Terminal-Locale, Standard), "de", "en", "fr", "es".
    const LANG_OPT = OPT.language
    const LANG = chooseLanguage(LANG_OPT === "auto" || !LANG_OPT ? undefined : LANG_OPT)
    const labels = TUI_LABELS[LANG] ?? TUI_LABELS.en
    // Fußzeilen-Reihen (Option "stats", CSV oder Array). Standard: Total · Today.
    const STATS = sanitizeTuiStats(OPT.stats)
    const ROWS = STATS.includes("session") || OPT.session !== true ? STATS : [...STATS, "session"]
    const NEED_WEEK = ROWS.includes("week")
    const NEED_MONTH = ROWS.includes("month")
    // Update-Check deaktivieren: "updateCheck": false
    const UPDATE_OPT = OPT.updateCheck !== false

    const [state, updateState] = context.storage.memory("overall-costs", {
      initial: { total: -1, today: -1, week: -1, month: -1, session: -1, update: "" },
    })

    // Neueste NICHT-Subagent-Session (Haupt-Session) der Server-Daten - deren Kosten
    // zählt als "Session". Subagents (parentID gesetzt) fließen hier NICHT ein.
    const latestMainSession = (): { id: string; cost?: number } | undefined => {
      const data = (context.data as { session?: { list?: () => Array<SessionLike | undefined> } } | undefined)?.session
      if (typeof data?.list !== "function") return undefined
      const list = data.list() ?? []
      let best: SessionLike | undefined
      for (const s of list) {
        if (!s || s.parentID) continue
        if (!best || (s.time?.updated ?? 0) > (best.time?.updated ?? 0)) best = s
      }
      return best
    }

    const refresh = async () => {
      try {
        const startOfDay = new Date()
        startOfDay.setHours(0, 0, 0, 0)
        // Kalenderwoche: Montag 00:00 lokal — Kalendermonat: 1. 00:00
        const startOfWeek = new Date(startOfDay)
        startOfWeek.setDate(startOfDay.getDate() - ((startOfDay.getDay() + 6) % 7))
        const startOfMonth = new Date(startOfDay.getFullYear(), startOfDay.getMonth(), 1)
        const jobs: Array<Promise<unknown>> = [
          context.client.session.stats(),
          context.client.session.stats({ from: startOfDay.getTime() }),
        ]
        if (NEED_WEEK) jobs.push(context.client.session.stats({ from: startOfWeek.getTime() }))
        if (NEED_MONTH) jobs.push(context.client.session.stats({ from: startOfMonth.getTime() }))
        const results = await Promise.all(jobs)
        const costOf = (r: unknown) => Number((r as { cost?: number } | undefined)?.cost ?? 0)
        let sessionCost = -1
        const latest = latestMainSession()
        if (latest) {
          const data = (context.data as { session?: { cost?: (id: string) => unknown } } | undefined)?.session
          const value = typeof data?.cost === "function" ? data.cost(latest.id) : latest.cost
          sessionCost = typeof value === "number" ? value : -1
        }
        updateState((draft: { total: number; today: number; week: number; month: number; session: number }) => {
          draft.total = costOf(results[0])
          draft.today = costOf(results[1])
          if (NEED_WEEK) draft.week = costOf(results[2])
          if (NEED_MONTH) draft.month = costOf(NEED_WEEK ? results[3] : results[2])
          draft.session = sessionCost
        })
      } catch {
        // ignore - der nächste Refresh versucht es erneut
      }
    }

    // Don't await: the first stats call takes >5s on large DBs and stalled plugin
    // setup in v2.4.x (feedback from @leo130-uni). Fire-and-forget: the footer
    // renders immediately with $0.00 and fills in as soon as stats arrive.
    void refresh()
    const timer = setInterval(refresh, 60_000)

    // Update-Hinweis: neueste Freigabe einmalig prüfen (fehlerstill, fire-and-forget).
    if (UPDATE_OPT) {
      void (async () => {
        try {
          const res = await fetch(LATEST_API, { headers: { Accept: "application/vnd.github+json" } })
          if (!res.ok) return
          const data = (await res.json()) as { tag_name?: string }
          const tag = data?.tag_name ?? ""
          if (tag && isNewer(tag, VERSION)) {
            updateState((draft: { total: number; today: number; week: number; month: number; session: number; update: string }) => {
              draft.update = tag
            })
          }
        } catch {
          /* offline — egal */
        }
      })()
    }
    const stopEvents = context.data.on("session.execution.succeeded", async () => {
      await refresh()
    })

    const render = () => {
      const vals = state as unknown as Record<string, number>
      // Session-Reihe erst zeigen, wenn die Session-Kosten berechnet sind
      const parts = ROWS.filter((id) => id !== "session" || (vals[id] ?? -1) >= 0).map((id) =>
        `${labels[id] ?? id} ${money(Math.max(vals[id] ?? 0, 0))}`,
      )
      if (vals.update && String(vals.update)) parts.push(`⬆ ${String(vals.update)}`)
      return <text fg={context.theme.text.muted}>{parts.join(" · ")}</text>
    }

    const installKey = GLOBAL_KEY
    const previous = (globalThis as Record<string, SlotStore | undefined>)[installKey]
    if (previous) {
      // Doppel-Instanz: diese zweite lädt nur still (kein doppelter Footer).
      return () => {
        clearInterval(timer)
        stopEvents()
      }
    }

    const slots = [
      context.ui.slot({ append: "prompt.footer.status", render }),
      context.ui.slot({ append: "home.footer.status", render }),
    ]
    const store: SlotStore = {
      unregisters: slots.map((unregister) => () => unregister()),
    }
    ;(globalThis as Record<string, SlotStore | undefined>)[installKey] = store

    return () => {
      clearInterval(timer)
      stopEvents()
      ;(globalThis as Record<string, SlotStore | undefined>)[installKey] = undefined
      for (const off of store.unregisters) off()
    }
  },
})
