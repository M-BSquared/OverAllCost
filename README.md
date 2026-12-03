# OverAllCost

<div align="center">

![OverAllCost — hero](docs/banner.png)

**Total, Today, Session and Agent costs — right in your [OpenCode](https://opencode.ai) Desktop UI and terminal TUI footer.**

*Content shown: real session data from a working setup (USD).*

</div>

Plugin ID: `M-BSquared.overall-cost` · Works with any provider/model · Prices come from OpenCode's own stats API (models.dev catalog) — no API keys, no local accounting.

| Surface | What you get |
|---|---|
| **[OpenCode Desktop](https://opencode.ai/desktop)** | The cost bar under the chat (bar or stacked card, pill popup on narrow windows) with **Total · Week · Today · Session · Agents**, plus a model-breakdown panel with **Total / Month / Week / Today** tabs and a history chart (hourly/daily bars + activity line) for **Today / Week / Month** |
| **[Terminal TUI](https://opencode.ai/docs/cli/)** | A footer strip with your rows: `Total $… · Today $…` — Week/Month/Session optional, localized |

## Preview

All screenshots are real captures from a running setup (USD, right-aligned bar).

<div align="center">

**The cost bar under the chat:**

![The cost bar in OpenCode Desktop](docs/screenshot-bar.png)

**In context — the bar sits right under the composer's controls:**

![Desktop in context](docs/screenshot-desktop.png)

**Hover the «Stats» row → the history chart opens beside the panel:**

![History chart beside the model panel](docs/screenshot-chart.png)

**Hover «Costs», «Total», «Week», «Month» or «Today» → the model breakdown on that tab:**

![Model breakdown panel](docs/screenshot-models.png)

**The terminal — the greeting home view with the footer strip next to OpenCode's own hints:**

![TUI with session](docs/screenshot-tui.png)

</div>

<details>
<summary>More: narrow-window pill, the Week tab and the TUI strip</summary>

- **Narrow window** → `display: "auto"` collapses to a compact pill (`$728,48`); clicking it opens the
  same stacked table card as a popup above the composer (`cardStyle: "table"` shows the stacked card
  under the chat instead).
- **Week row hover** — hovering the bar's Week row opens the panel directly on the **Week** tab
  (calendar week, Monday-start); the same works for Total, Month and Today:

![Week tab of the model panel](docs/screenshot-week-hover.png)

- **TUI footer with rows** — `stats` picks and orders the footer rows (de/en/fr/es labels, any currency):

![TUI footer strip](docs/tui-strip.png)

</details>

## Features

- **Total / Week / Today / Session / Agents** — global stats from [OpenCode's own stats API](https://opencode.ai/docs/api/),
  identical accounting to the native session cost, refreshed every 60 s and after every model call (`session.execution.succeeded`).
- **Week & Month rows** — calendar week (Monday-start) and calendar-month totals in the bar and as panel tabs;
  the Week/Month rows are Desktop bar features, both tabs work everywhere in the panel.
- **Session row** — the cost of the newest main session (subagents excluded), reactive via server data.
  In the terminal footer it stays off by default because OpenCode shows the current session cost natively - enable it with `"session": true` (TUI) or the `stats` option.
- **Agents row** — counts and sums the subagent sessions of the current session (found via `parentID`),
  shown only when agents actually ran.
- **Model breakdown panel** — hovering **Costs**, **Total**, **Week**, **Month** or **Today** opens the panel on
  that tab; the tab buttons (Total / Month / Week / Today) can also be clicked; separator lines, right-aligned
  amounts. The panel shows the top-N models by cost plus a muted `+ n more models` row. With
  **`"sessionPanel": true`**, hovering the **Session** row additionally opens a **Sessions panel** — the top
  conversations by cost (title, `in/out` token line, amount) from the reactive session list, no extra queries.
- **Agents card** — hover the **Agents** row (peek) or click it (toggle): a slim card opens right above the
  Agents group of the bar (beside an open panel/chart it shifts left) listing **each agent of the current
  session with its cost and tokens** — agent name, `in/out` tokens and session count as sub-line, amount on
  the right, a header row with totals. It draws from the same data source as the Agents row itself (row and
  card cannot disagree) and joins the panel/chart ensemble: grace period, soft fade, Escape/outside-click
  close. On by default; `"agentsPanel": false` disables it.

  **Hover or click the «Agents» row → the slim Agents card opens above the bar** (header with sessions and
  total, per-agent rows sorted by cost):

  ![Agents card above the Costs bar — header «Agents (9) · $269.93», rows for plugins ($101.30, in 71.7M ·
  out 53k), mavlink ($99.33), gui ($25.82, ran 2×), doc ($17.40) and review ($11.35) with `in/out` token
  lines and right-aligned amounts; the strip below shows the bar's Session and Agents
  groups](docs/screenshot-agents-card.png)
- **History chart** — no button in the bar at all. Hover **Today**, **Week** or **Month** (the model panel opens
  as usual) and use the **Stats** row below the model list (chart icon + label, a plain panel row with separator):
  **hover** it and the chart card peeks open **to the left of the model panel**, **click** to toggle it. Both
  cards (plus the bar) form one ensemble: they stay open for as long as the mouse is over any of them, and
  ~450 ms after it leaves they fade out softly (~180 ms) — drifting back in during the grace lifts the fade.
  Escape or clicking outside closes immediately. The card aligns with the panel's top edge, or moves up to its
  bottom edge when the panel is too short — it is never cut off by the window edge. Bars show the **cost per hour over
  the last 12 hours** (Today, rolling, may reach into yesterday) or **per day** (Week/Month), a dashed line with
  dots the **activity** (assistant steps). Bars are **stacked per model**: each bar splits bottom-up into
  model-coloured segments (amber, blue, violet, green, coral, cyan — beyond that a muted gray "more models"),
  so you can see how much of which model was spent; a **rounded amount label** sits above every bar (integer,
  locale-formatted; rotated on the narrow month view — the exact value is on hover), a fixed **single-line
  legend** below the chart names the top
  models with their **share in %** (long names ellipsize, a `+n` chip reveals the rest via tooltip) — it never
  wraps or shifts the card layout. Hovering a bar adds its top model with its share to the footer line. Tabs switch
  periods, hovering a bar shows its exact cost and step count in the footer line. The chart and the model panel are
  **tab-synced, both ways**: switching the panel's tab — by click or by hovering another row — moves an open chart
  to the same period, and clicking a chart tab switches the panel's tab along, so both cards always show the same
  period; **Total**/**Sessions** have no chart equivalent and leave the chart on its current period. Data is fetched on open —
  one tiny local stats call per bucket (`tools: "none"`), completed buckets stay cached for the session and
  Week/Month share their day buckets; older servers without windowed stats fall back to cumulative differences
  automatically. While the card is open it stays **just-in-time current**: refreshed right after every finished
  model call (throttled) and on the same 60 s cycle as the bar — past buckets come from cache, so a refresh
  costs a single call.
  `"chart": "buttons"` adds always-visible buttons to the rows instead, `"chart": "header"` a single button next
  to the **Costs** title, `"chart": false` removes it all.
- **Token lines (default on)** — compact `in 1.4bn · out 44.2m` per model; `"tokens": false` trims each row to name + cost.
- **Currencies** — `USD` (default), `EUR`, `GBP`, `JPY`, `CNY`, formatted natively via ICU (JPY/CNY zero decimals);
  unknown codes fall back to USD. `numberLocale` restyles decimals/grouping (`"en-US"` → `$1,234.56`).
- **Languages** — de / en / fr / es labels. Desktop follows the app language; the TUI reads the terminal
  locale (`auto`) or an explicit `language` option - the TUI reads its options from `opencode.json` **and**
  `cli.json` (cli wins), which also works where OpenCode currently passes no options into TUI plugins.
- **Display modes** — `auto` (bar on wide windows, pill popup below a threshold), `card` (stacked table), `pill`.
- **Zero rows hide themselves** — a fresh session with no agents, a week without usage or a session at `$0.00`
  shows no row at all (whole bar hides when nothing remains); `"hideZero": false` keeps everything.
- **Update hint** — the plugin checks GitHub for a newer release (one API call per session, cached six hours)
  and adds an amber `⬆ Update v newer` row to the bar and the TUI footer; clicking it opens the releases page.
  `"updateCheck": false` turns it off. Never auto-updates — it only tells you.
- **Diagnostics off by default** — `"debug": true` re-enables the devlog (lifecycle, statistics, panel geometry),
  so published setups stay quiet.

## Installation

### 1. Install OpenCode (if you haven't)

OverAllCost is a plugin for [OpenCode](https://opencode.ai) — you need **OpenCode v2** on your machine
(any provider/model works; prices come from OpenCode's own stats API).

**Terminal CLI** ([CLI docs](https://opencode.ai/docs/cli/)):

```sh
curl -fsSL https://opencode.ai/v2/install | bash
```

**Desktop app** ([Desktop](https://opencode.ai/desktop)) — grab the installer for your platform from
[github.com/anomalyco/opencode/releases](https://github.com/anomalyco/opencode/releases).

Check it works:

```sh
opencode --version        # v2.x
opencode plugin list      # lists your plugins
```

### 2. Install OverAllCost

**From git (recommended):** clone straight into OpenCode's global plugin directory —
OpenCode auto-discovers plugin package directories there ([plugins docs](https://opencode.ai/docs/plugins/)):

```sh
git clone https://github.com/M-BSquared/OverAllCost.git ~/.config/opencode/plugins/overallcost
```

No build step needed for users — `dist/gui-experimental.cjs` ships prebuilt; the server part
(`index.ts`) and TUI part (`tui.tsx`) are transpiled by the clients themselves.

**Without git:** download the repo as a ZIP from the Releases/<>Code button and copy the
contents into `~/.config/opencode/plugins/overallcost/`.

### 3. Register & configure the plugin

The plugin has two loadable surfaces: the **GUI part** for OpenCode Desktop and the
**TUI part** for the terminal footer. Register the Desktop surface in
`~/.config/opencode/opencode.json` ([config docs](https://opencode.ai/docs/config/)):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": [
    {
      "package": "/home/<you>/.config/opencode/plugins/overallcost",
      "options": {
        "display": "auto", "cardStyle": "bar", "align": "right",
        "barStats": "total,week,today,session,agents",
        "models": 6, "currency": "USD"
      }
    }
  ]
}
```

…and optionally the TUI surface in `~/.config/opencode/cli.json` ([CLI plugin docs](https://opencode.ai/docs/cli/plugins/)):

```json
{
  "$schema": "https://opencode.ai/v2/cli.json",
  "plugins": [
    {
      "package": "/home/<you>/.config/opencode/plugins/overallcost",
      "options": { "currency": "USD", "language": "auto", "session": false }
    }
  ]
}
```

Both files are read by the TUI part (`cli.json` wins), so the shared `currency` lives in
`opencode.json` and the terminal-only knobs (`stats`, `session`, `language`) can live in `cli.json`.
The **Desktop bar and panel options** come from `opencode.json`. Full reference below;
option changes reload the plugin live.

### 4. Verify

- **Terminal:** `opencode plugin list` → `M-BSquared.overall-cost (local)`; then open
  `opencode` in any project — the footer strip shows your configured rows, e.g.
  `Total $918,61 · Today $262,77` (localized labels).
- **Desktop:** open a session — the cost bar sits under the chat; check
  **Settings → Extensions → Plugins** to see `M-BSquared.overall-cost` active
  ([desktop plugin settings](https://opencode.ai/docs/plugins/#desktop)).

### 5. Update & uninstall

```sh
# update (pull the latest from this repo)
git -C ~/.config/opencode/plugins/overallcost pull

# uninstall: remove the directory + the two config entries
rm -rf ~/.config/opencode/plugins/overallcost
```

## Make it yours

Every option reloads the plugin live — change, save, done. `opencode.json` allows JSONC comments.

### Euro, German labels — both surfaces

```jsonc
// opencode.json → plugins[].options
{ "currency": "EUR", "language": "de" }
```

### Permanent Month row (and any other mix)

```jsonc
{ "barStats": "total,month,week,today,session,agents" }   // volle Leiste
{ "barStats": "total,today" }                             // Minimal-Leiste
```

Any combination and order of `total, today, week, month, session, agents` is valid.

### Stacked card, left alignment, force the pill

```jsonc
{ "cardStyle": "table" }    // Zeilen untereinander
{ "align": "left" }         // Gruppen an der linken Kante (nur Leiste)
{ "display": "pill" }       // Kompakt-Pille + Popup auch bei breitem Fenster
```

### More models, fewer lines

```jsonc
{ "models": 10, "tokens": false }
```

### US-style decimals

```jsonc
{ "numberLocale": "en-US" }   // "$1,234.56" statt "$1.234,56"
```

### TUI: Woche & Session in der Fußzeile

```jsonc
// cli.json (wins for the TUI) — opencode.json works too
{ "stats": "total,week,today,session" }
```

`week`/`month` cost one extra stats query per refresh and are only fetched when configured.

### Collapse earlier / later to the pill

```jsonc
{ "narrowWidth": 1400 }   // unter 1400 px wird die Leiste zur Kompakt-Pille
```

### Zero rows keep the bar tidy

```jsonc
{ "hideZero": false }   // Reihen mit $0,00 anzeigen (Standard: ausblenden)
```

A tiny new install shows nothing at all — from the first paid token the bar appears on its own.

### Diagnostics

```jsonc
{ "debug": true }   // Lifecycle + Panel-Log → /tmp/opencode/overall-costs-window.log
```

Include the log tail in a GitHub issue when something behaves unexpectedly.

## Options (both surfaces)

Desktop options go into `opencode.json` → `plugins[].options`; the TUI part reads `opencode.json`
plus `~/.config/opencode/cli.json` (cli wins). Default display of the bar:
**COSTS · Total · Week · Today · Session · Agents**, right-aligned.

| Option | Values | Default | Meaning |
|---|---|---|---|
| `display` | `auto` \| `card` \| `pill` | `auto` | Bar on wide windows, pill popup on narrow; force either with `card`/`pill` |
| `cardStyle` | `bar` \| `table` | `bar` | Horizontal strip under the chat vs stacked card |
| `align` | `right` \| `left` | `right` | Alignment of the bar groups (bar only) |
| `barStats` | CSV or array of `total`, `today`, `week`, `month`, `session`, `agents` | `total, week, today, session, agents` | **Desktop bar:** which rows appear **and in which order**; invalid tokens are filtered silently |
| `barStat` | `overall` \| `weekly` \| `monthly` | `overall` | **Desktop bar (legacy):** maps to `barStats` (`weekly` → Week first, `monthly` → Month first). `barStats` wins if both are set |
| `models` | integer ≥ 1 | `6` | Max models in the breakdown (top-N by cost) |
| `tokens` | `true` \| `false` | `true` | Compact `in`/`out` token line per model in the panel |
| `currency` | `USD` \| `EUR` \| `GBP` \| `JPY` \| `CNY` | `USD` | Symbols/placement via native ICU; unknown → USD |
| `numberLocale` | `auto` \| BCP-47 tag (e.g. `en-US`) | `auto` | Decimal/grouping of all amounts; `auto` keeps the classic `1.234,56` grouping, matching the Deutschland-EUR-Look |
| `language` | `auto` \| `de` \| `en` \| `fr` \| `es` | `auto` | Labels: TUI reads the terminal locale; Desktop follows the app language |
| `stats` | CSV or array of `total`, `today`, `week`, `month`, `session` | `total, today` | **TUI only:** rows and order of the footer strip. Week/Month need one extra stats call each and only get fetched when configured; `session` can also be toggled with `session` |
| `session` | `true` \| `false` | `false` | **TUI only:** show the current session cost in the footer (OpenCode also shows it natively) |
| `narrowWidth` | integer px | `1000` | Below this width `display: auto` collapses to the pill |
| `hideZero` | `true` \| `false` | `true` | Rows with `$0.00` stay out of the bar (empty week, session without cost, unused **Agents**). Set `false` to always show every configured row, including zero values |
| `chart` | `true` \| `"buttons"` \| `"header"` \| `false` | `true` | History chart for Today/Week/Month — hourly bars over the **last 12 hours** (Today, rolling) or daily bars (Week/Month), dashed steps line, period tabs, **model-coloured stacked bars** with a % legend. `true` = **no bar buttons**; the model panel (row hover) carries a **Stats** row **below the model list** — hover peeks the chart card to its left, click pins it. `"buttons"` = always-visible row buttons; `"header"` = one button next to the **Costs** title; `false` = off |
| `updateCheck` | `true` \| `false` | `true` | Check GitHub once per session (cached 6 h) for a newer release → adds a `⬆ Update` row at the end of the bar / popup / TUI footer; clicking it opens the releases page. disable with `false` |
| `sessionPanel` | `true` \| `false` | `false` | Off by default — enable to make hovering the **Session** row open a **Sessions panel**: the most expensive conversations (title, `in/out` tokens, amount) from the reactive session list, newest 500 sessions scanned. No panel entry in the tab row; it only appears on that hover |
| `agentsPanel` | `true` \| `false` | `true` | Hover (peek) or click (toggle) on the **Agents** row opens a slim **agents card** right above the Agents group of the bar: per-agent cost and `in/out` tokens of the current session's subagents, header totals, `+ n more agents` overflow row — same ensemble behaviour as model panel and chart |
| `debug` | `true` \| `false` | `false` | **Dev:** enables the `M-BSquared.overall-cost.devlog` diagnostics channel |
| `debugShot` | `total` \| `week` \| `month` \| `today` | — | **Dev:** opens the model panel automatically 4 s after startup (anchored to the head, stays open) — handy to capture screenshots without a mouse |

Option changes reload the plugin live — no restart needed ([how plugin options work](https://opencode.ai/docs/plugins/)).

## Development

The server part (`index.ts`), the TUI part (`tui.tsx`) and the GUI source (`src/gui.tsx`) are plain TypeScript — OpenCode transpiles them; only the GUI bundle is prebuilt:

```sh
npm install          # dev dependencies (vite, vite-plugin-solid, solid-js)
npm run build:gui    # emits dist/gui-experimental.cjs
```

[OpenCode Desktop](https://opencode.ai/desktop) watches the plugin directory and hot-reloads the bundle. During development, `npm run build:gui -- --watch` re-renders on every save. Build details: [GUI plugin bundling](https://opencode.ai/docs/build/plugins/gui/).

### Reused panel building blocks

Panels share one design system — a new card is a renderer plus an anchor, not
new chrome:

- **`FloatCard`** (`src/gui.tsx`) renders the floating card every panel uses —
  dark chrome, soft fade during the ensemble grace period, optional fixed
  width, fixed position via `pos()` (omit `pos` and the card anchors through
  CSS, like the inline panel). Wrap it in `<Portal>` for overlay panels.
- **`PanelTabs`** renders the tab row (active state, click handling) both the
  model panel and the chart use.
- **Rows** reuse the `.overall-costs-row` / `.overall-costs-lbl` /
  `.overall-costs-val` classes; colours come from the `--oc-*` design tokens
  at the top of the `css` block — change a token once and every panel follows.

The desktop diagnostics channel (`M-BSquared.overall-cost.devlog`) stays silent unless the
option `"debug": true` is set (temporary log at `/tmp/opencode/overall-costs-window.log`);
`"debugShot"` opens the model panel automatically to capture screenshots. For a slimmer
publication you can additionally drop the `main(ctx)` block and `Devlog` in `src/gui.tsx`.

## Documentation

- Full option reference: the table below · [OpenCode plugin docs](https://opencode.ai/docs/plugins/)
- German walkthrough: [`docs/USAGE.de.md`](docs/USAGE.de.md)

## Useful OpenCode links

| | |
|---|---|
| [opencode.ai](https://opencode.ai) | Project home |
| [OpenCode docs](https://opencode.ai/docs/) | Full documentation (config, CLI, desktop) |
| [Install](https://opencode.ai/docs/) / [Desktop app](https://opencode.ai/desktop) | Get OpenCode itself |
| [Plugin docs](https://opencode.ai/docs/plugins/) | Installing & configuring plugins |
| [Build plugins (server/TUI/GUI)](https://opencode.ai/docs/build/plugins/) · [TUI part](https://opencode.ai/docs/build/plugins/cli/) · [GUI part](https://opencode.ai/docs/build/plugins/gui/) | How plugins like this one are built |
| [Configuration reference](https://opencode.ai/docs/config/) | `opencode.json` / `cli.json` explained |
| [models.dev](https://models.dev) | The model catalog OpenCode prices its stats with |
| [anomalyco/opencode](https://github.com/anomalyco/opencode) | OpenCode source on GitHub |

## Credits

- **Leonhard Kessler** ([\@leo130-uni](https://github.com/leo130-uni)) — original [overall-costs](https://github.com/leo130-uni) plugin: the Total/Today footer idea and the OpenCode stats integration.
- **Maximilian Böck** ([@M-BSquared](https://github.com/M-BSquared)) — desktop bar/card/pill UI, model panel with tabs & tokens, agents row, currencies, i18n (de/en/fr/es), display modes.

## License

[MIT](LICENSE) © Maximilian Böck & Leonhard Kessler
