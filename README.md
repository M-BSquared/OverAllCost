# OverAllCost

<div align="center">

![OverAllCost — hero](docs/banner.png)

**Total, Today, Session and Agent costs — right in your [OpenCode](https://opencode.ai) Desktop UI and terminal TUI footer.**

*Content shown: real session data from a working setup (USD).*

</div>

Plugin ID: `M-BSquared.overall-cost` · Works with any provider/model · Prices come from OpenCode's own stats API (models.dev catalog) — no API keys, no local accounting.

| Surface | What you get |
|---|---|
| **[OpenCode Desktop](https://opencode.ai/desktop)** | A cost bar under the chat (or a stacked card), a popup card from a pill, and a model breakdown with **Total / Today tabs**, per-model **tokens**, and an **Agents** row |
| **[Terminal TUI](https://opencode.ai/docs/cli/)** | A footer strip: `Total $… · Today $… · Session $…` — localized |

## Preview

All screenshots are real captures from a running setup (USD).

<div align="center">

<!-- **A fresh OpenCode Desktop view (no pending-update button, cost bar bottom-right):** -->

<!-- ![Desktop home view](docs/screenshot-desktop.png) -->

**The cost bar — Total · Today · Session · Agents, always under the chat:**

![The cost bar in OpenCode Desktop](docs/screenshot-bar.png)

**Hover «Costs» → the model breakdown with token lines (Total tab):**

![Model breakdown panel](docs/screenshot-models.png)

**The terminal — a live session with the footer strip next to OpenCode's own context & stats widgets:**

![TUI with session](docs/screenshot-tui.png)

</div>

<details>
<summary>More: pill popup, tab view and the TUI strip</summary>

- **Narrow window** → `display: "auto"` collapses to a compact pill (`$718,48`); clicking it opens the same stacked table card as a popup above the composer (see `cardStyle: "table"` below).
- **The model panel's Today tab** shows which models burned today's budget (`in`/`out` tokens included when `"tokens": true`).
- **TUI footer strip in context**: `Total $722,81 · Today $66,97` right beside OpenCode's own `shift+tab agents · ctrl+p commands` hints.

![The model panel tab strip design](docs/tui-strip.png)

</details>

## Features

- **Total / Today / Session / Agents** rows — global stats from [OpenCode's own stats API](https://opencode.ai/docs/api/) — identical accounting to the native session cost, refreshed every 60 s and after every model call (`session.execution.succeeded`).
- **Session row** *(Desktop card only)* — the cost of the newest main session (subagents excluded), reactive via server data. In the terminal footer it is off by default because OpenCode shows the current session cost natively; enable it with the TUI option `"session": true`.
- **Agents row** — counts and sums the subagent sessions of the current session (found via `parentID`), shown only when agents actually ran.
- **Model breakdown** — hovering **Costs** opens the panel (Total tab = all-time models); hovering **Today** opens it on the **Today** tab; both with tab buttons that toggle by click, separator lines, right-aligned amounts.
- **Token lines** (optional) — `in 1.4bn · out 44.2m` per model, compact notation, aggregated over all steps.
- **Top-N limit** — default 6 models, plus a muted `+ n more models` footer row.
- **Currencies** — `USD` (default), `EUR`, `GBP`, `JPY`, `CNY`, formatted natively via ICU (JPY/CNY with zero decimals); unknown codes fall back to USD.
- **Languages** — de / en / fr / es labels. Desktop follows the app language; the TUI reads the terminal locale (`auto`) or an explicit option.
- **Display modes** — `auto` (bar on wide windows, pill popup on narrow ones), `card` (stacked table), `pill` (compact pill; clicking it opens the table card popup).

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
        "models": 6, "tokens": true, "currency": "USD", "language": "auto"
      }
    }
  ]
}
```

…and the TUI surface in `~/.config/opencode/cli.json` ([CLI plugin docs](https://opencode.ai/docs/cli/plugins/)):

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

Relative option values: set `"currency": "EUR"` for euro amounts, `"language": "de"` for
German labels — see the full option reference below. The **Week/Month rows and the
model-breakdown panel tabs are Desktop features**; the terminal footer shows your
configured rows (`Total`, `Today`, optional `Session`).

### 4. Verify

- **Terminal:** `opencode plugin list` → `M-BSquared.overall-cost (local)`; then open
  `opencode` in any project — the footer shows `Total $751,16 · Today $95,32` (your rows, localized).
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

## Options (both surfaces)

| Option | Values | Default | Meaning |
|---|---|---|---|
| `display` | `auto` \| `card` \| `pill` | `auto` | Bar on wide windows, pill popup on narrow; force either with `card`/`pill` |
| `cardStyle` | `bar` \| `table` | `bar` | Horizontal strip under the chat vs stacked card |
| `align` | `right` \| `left` | `right` | Alignment of the bar groups (bar only) |
| `models` | integer ≥ 1 | `6` | Max models in the breakdown (top-N by cost), plus a muted `+ n more models` row |
| `tokens` | `true` \| `false` | `false` | Show compact `in`/`out` token lines per model |
| `currency` | `USD` \| `EUR` \| `GBP` \| `JPY` \| `CNY` | `USD` | Symbols/placement via native ICU formatting; unknown → USD |
| `language` | `auto` \| `de` \| `en` \| `fr` \| `es` | `auto` | Labels: TUI reads the terminal locale; Desktop follows the app language |
| `session` | `true` \| `false` | `false` | **TUI only:** also show a labeled `Session $…` in the footer. Off by default — OpenCode itself shows the current session cost next to the context-window / `ctrl+p` widgets |
| `barStats` | CSV or array of `total`, `today`, `week`, `month`, `session`, `agents` | `total, week, today, session, agents` | **Desktop bar only:** which cost rows appear in the bar **and in which order**. Every tab dataset (all-time, calendar week Mon start, calendar month) is available as a row |
| `barStat` | `overall` \| `weekly` \| `monthly` | `overall` | **Desktop bar (legacy):** the featured first row — gets mapped onto `barStats` (`overall` → `total, week, today, session, agents`; `weekly` → `week` first; `monthly` → `month` first). `barStats` wins if both are set |

Option changes reload the plugin live — no restart needed ([how plugin options work](https://opencode.ai/docs/plugins/)).

## Development

The server part (`index.ts`), the TUI part (`tui.tsx`) and the GUI source (`src/gui.tsx`) are plain TypeScript — OpenCode transpiles them; only the GUI bundle is prebuilt:

```sh
npm install          # dev dependencies (vite, vite-plugin-solid, solid-js)
npm run build:gui    # emits dist/gui-experimental.cjs
```

[OpenCode Desktop](https://opencode.ai/desktop) watches the plugin directory and hot-reloads the bundle. During development, `npm run build:gui -- --watch` re-renders on every save. Build details: [GUI plugin bundling](https://opencode.ai/docs/build/plugins/gui/).

The desktop diagnostics channel (`M-BSquared.overall-cost.devlog`) writes panel lifecycle lines to a temp log — remove `main(ctx)` and `Devlog` in `src/gui.tsx` for a minimal publication.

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
