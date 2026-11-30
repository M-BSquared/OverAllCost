import { Plugin } from "@opencode/plugin/tui"

const CURRENCIES = new Set(["USD", "EUR", "GBP", "JPY", "CNY"])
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
const TUI_LABELS: Record<string, { total: string; today: string; session: string }> = {
  de: { total: "Total", today: "Heute", session: "Session" },
  en: { total: "Total", today: "Today", session: "Session" },
  fr: { total: "Total", today: "Aujourd'hui", session: "Session" },
  es: { total: "Total", today: "Hoy", session: "Sesión" },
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

export default Plugin.define({
  id: "M-BSquared.overall-cost.cli",
  async setup(context) {
    const CURRENCY_OPT = ((context.options ?? {}) as { currency?: string }).currency
    const CURRENCY =
      typeof CURRENCY_OPT === "string" && CURRENCIES.has(CURRENCY_OPT.toUpperCase())
        ? CURRENCY_OPT.toUpperCase()
        : "USD"
    const money = moneyFor(CURRENCY)
    // Sprache der Fußzeile: "auto" (Terminal-Locale, Standard), "de", "en", "fr", "es".
    const LANG_OPT = ((context.options ?? {}) as { language?: string }).language
    const LANG = chooseLanguage(LANG_OPT === "auto" || !LANG_OPT ? undefined : LANG_OPT)
    const labels = TUI_LABELS[LANG] ?? TUI_LABELS.en
    // Session-Kosten in der TUI-Fußzeile? Standard AUS - OpenCode zeigt die
    // Session-Kosten nativ neben Context-Window/ctrl+p already an.
    const SHOW_TUI_SESSION = ((context.options ?? {}) as { session?: boolean }).session === true

    const [state, updateState] = context.storage.memory("overall-costs", {
      initial: { total: -1, today: -1, session: -1 },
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
    type SessionLike = {
      id: string
      parentID?: string
      cost?: number
      time?: { created?: number; updated?: number }
    }

    const refresh = async () => {
      try {
        const startOfDay = new Date()
        startOfDay.setHours(0, 0, 0, 0)
        const [all, today] = await Promise.all([
          context.client.session.stats(),
          context.client.session.stats({ from: startOfDay.getTime() }),
        ])
        let sessionCost = -1
        const latest = latestMainSession()
        if (latest) {
          const data = (context.data as { session?: { cost?: (id: string) => unknown } } | undefined)?.session
          const value = typeof data?.cost === "function" ? data.cost(latest.id) : latest.cost
          sessionCost = typeof value === "number" ? value : -1
        }
        updateState((draft) => {
          draft.total = all.cost ?? 0
          draft.today = today.cost ?? 0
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
    const stopEvents = context.data.on("session.execution.succeeded", refresh)

    const render = () => (
      <text fg={context.theme.text.muted}>
        {labels.total} {money(Math.max(state.total, 0))} · {labels.today} {money(Math.max(state.today, 0))}
        {SHOW_TUI_SESSION && state.session >= 0 ? ` · ${labels.session} ${money(Math.max(state.session, 0))}` : ""}
      </text>
    )

    const slots = [
      context.ui.slot({ append: "prompt.footer.status", render }),
      context.ui.slot({ append: "home.footer.status", render }),
    ]

    return () => {
      clearInterval(timer)
      stopEvents()
      for (const unregister of slots) unregister()
    }
  },
})
