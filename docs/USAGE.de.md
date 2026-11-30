# OverAllCost — OpenCode-Plugin (Bar, Popup, TUI)

**Author: Maximilian Böck & Leonhard Kessler (original overall-costs)**
Plugin-ID: `M-BSquared.overall-cost` — Display-Name „OverAllCost“.
Zeigt die **Gesamtkosten aller Zeiten** und **die Kosten heute** an:

```
Σ $<Gesamt> · heute $<Heute>
```

- **Terminal (TUI):** unten in der Statuszeile von `opencode`.
- **Desktop (GUI):** als schlanke Leiste am unteren Rand des OpenCode-Desktop-Fensters.

Die Daten stammen aus OpenCodes eigener Statistik-API (`session.stats`, exakt dieselbe
Abrechnung wie die Session-Kosten). Keine eigene Aufzeichnung, keine API-Keys nötig;
die Preise kommen aus dem Modellkatalog (models.dev).

- Funktioniert mit **jedem Provider und Modell**.
- Aktualisiert sich alle 60 Sekunden plus nach jedem beendeten Modellaufruf
  (`session.execution.succeeded`).

## Installation (erledigt)

Das Plugin liegt als lokales Plugin-Paket im globalen Plugin-Verzeichnis:

```
~/.config/opencode/plugins/overallcost/
├── package.json                Lade-Definition (name + exports!)
├── index.ts                    Server-Teil (setzt die Plugin-ID)
├── tui.tsx                     TUI-Teil  → Fußzeile im Terminal
├── src/gui.tsx                 GUI-Quelltext (wird gebaut)
├── dist/gui-experimental.cjs   GUI-Bundle → lädt der OpenCode-Desktop
├── vite.config.ts              Build-Einstellungen (Vite-Preset von @opencode/plugin/gui)
└── README.md
```

- Server- und TUI-Teil werden automatisch geladen (globales Plugin-Verzeichnis).
- Der **Desktop** zieht die GUI über den eigenen Server (`sidecar`). Damit sie in
  jedem Fenster lädt, ist zusätzlich ein Eintrag in `~/.config/opencode/opencode.json`
  unter `plugins` nötig. Dieser Schlüssel ist der offizielle V2-Schlüssel; die Datei
  nutzte vorher das veraltete V1-Schlagwort `plugin`, deshalb wurde es beim Eintragen
  zu `plugins` umbenannt (Inhalt unverändert).

## Prüfen

```
opencode plugin list
→ "overallcost" (local) muss erscheinen
```

Desktop: **Einstellungen › Erweiterungen › Plugins** muss
`overallcost` mit geladener GUI zeigen. Unten im Fenster erscheint
dann `Σ $… · heute $…`.

TUI: Zeigt die Fußzeile den Wert nicht, einmal `opencode service restart`.

## Änderungen bauen

Nur wenn `src/gui.tsx` geändert wird (Desktop-Anzeige):

```bash
cd /tmp/opencode/overallcost-gui   # Build-Workspace (node_modules etc.)
cp ~/.config/opencode/plugins/overallcost/src/gui.tsx src/gui.tsx
npx vite build
cp dist/gui-experimental.cjs ~/.config/opencode/plugins/overallcost/dist/
```

Der Desktop lädt das neue Bundle danach automatisch neu (falls nicht: in den
Einstellungen unter „Plugins“ einmal die Plugin-Zeile neu laden).

Self-Test nach Änderungen (simuliert den Loader der Desktop-App):

```bash
cd /tmp/opencode/overallcost-gui && node eval_gui_bundle.mjs
```

**Stolperfalle:** `Plugin` aus `@opencode/plugin/gui` ist ein **Wert-Import** –
niemals `type Plugin` schreiben. Typ-Imports werden beim Bauen gelöscht, das
Bundle referenziert dann einen freien Bezeichner, und die App wirft
`Plugin.define is not a function`.

Die TUI-Anzeige (`tui.tsx`) und den Server-Teil (`index.ts`) bearbeitet man
direkt — kein Build nötig, OpenCode transpiliert selbst.

## Anpassungen

- **Anzeige wählen (Desktop): nur **eine** der beiden Anzeigen ist aktiv.** In
  `~/.config/opencode/opencode.json` beim Eintrag:

  ```jsonc
  "plugins": [
    {
      "package": "/home/maximilian/.config/opencode/plugins/overallcost",
      "options": { "display": "auto" }   // "auto" (Standard), "card" oder "pill"
    }
  ]

  ```

  - `"auto"` (Standard) – Karte unten rechts bei breitem Fenster; sobald das
    Fenster schmaler als ~1000 px ist, weicht es automatisch auf die Pill aus
    (der Chat bleibt frei). Ändert sich die Fensterbreite, schaltet die Anzeige
    ohne Neustart selbst um.
  - `"card"` – immer die Karte; `"pill"` – immer die Pill.
  - `"cardStyle": "bar"` (Standard) – **horizontale Leiste** unter dem Chat
    (im Layoutfluss, überdeckt nichts mehr — der Chat verschiebt sich).
    `"table"` – Zeilen untereinander (Kasten).
  - `"align": "right"` (Standard) – die Leisten-Gruppen rücken an den rechten
    Rand; `"left"` macht sie linksbündig. Gilt nur für die Leiste.
  - `"models": 6` (Standard) – wie viele Modelle das Hover-Panel über
    „Costs" maximal zeigt (Top-N nach Kosten). Danach erscheint eine gedämpfte
    Zeile `+ n weitere Modelle`. Der Wert ist frei (z. B. `"models": 12`).
  - `"tokens": true` (Standard) – zeigt in der Modellliste unter dem Namen die
    Tokens: `in 1,4Mrd. · out 44,2M` (kompakt, de-De-Dezimalkomma).
    `"tokens": false` macht jede Panel-Zeile einzeilig.
  - `"barStats"` – **welche Zeilen in der Leiste stehen und in welcher Reihenfolge**
    (Standard `total,week,today,session,agents`). CSV oder Array; gültige Tokens:
    `total`, `today`, `week`, `month`, `session`, `agents`. Beispiele:
    `"total,month,week,today,session,agents"` (Monat dauerhaft),
    `"total,today"` (Mini-Leiste). Ungültige Wörter fallen still weg.
  - `"hideZero": true` (Standard) – **Zeilen mit $0,00 verschwinden**: keine
    Session-Ausgaben, leere Woche, ohne Agenten-Einsatz — die Reihen (auch
    **Agenten**) werden automatisch ausgeblendet; die Leiste ganz ohne Reihen
    zeigt sich gar nicht erst. `"hideZero": false` zeigt alles konfigurierte
    inklusive Nullwerte.
  - `"numberLocale"` – Zahlenformat aller Beträge: `auto` (Standard) hält die
    bewährte de-DE-Gruppierung (`$1.234,56`); `"en-US"` macht daraus
    `$1,234.56` (deine Währung bleibt `currency`).
  - `"narrowWidth": 1000` – unter dieser Fensterbreite weicht `display:auto`
    auf die Pille aus (freie Wahl, z. B. 1400).
  - `"updateCheck": true` (Standard) – **Update-Hinweis**: die Leiste prüft
    einmal pro Sitzung (6 h Cache) die neueste GitHub-Freigabe und hängt bei
    einer neueren Version eine bernsteinfarbene `⬆ Update`-Reihe ans Ende
    (Klick öffnet die Release-Seite); die TUI-Fußzeile zeigt `⬆ vX.Y.Z`.
    `"updateCheck": false` schaltet es aus — nie wird automatisch geupdatet.
  - `"debug": true` – schaltet die Plugin-Diagnose (Lebenszyklus, Statistik,
    Panel-Geometrie) in `/tmp/opencode/overall-costs-window.log` wieder ein;
    Standard ist AUS (veröffentlichte Setups bleiben still).
  - `"currency"` – **Währung der Kosten** (Standard `"USD"`): `"USD"` zeigt
    `$474,65` (wie bisher), andere Währungen werden nativ Intl-Formatiert mit
    de-DE: `"EUR"` → `474,65 €`, `"GBP"` → `£123,45`, `"JPY"`/`"CNY"` →
    `¥12.345` (null Dezimalstellen). Unterstützt: `USD`, `EUR`, `GBP`, `JPY`,
    `CNY`; unbekannte Codes fallen auf USD zurück.
    - Desktop: Option in `opencode.json` (im Eintrag des Plugins).
    - Terminal (TUI): Option in der `cli.json` — dort ist OverAllCost jetzt
      eingetragen:

      ```json
      "plugins": [
        {
          "package": "/home/maximilian/.config/opencode/plugins/overallcost",
          "options": { "currency": "EUR" }
        }
      ]
      ```
  - `"language"` – **Beschriftungssprache** (de/en/fr/es), wirksam in der TUI
    **und** der Desktop-GUI:
    - **TUI:** Option in `cli.json` (`display`: `auto` nutzt die Terminal-Locale
      `LC_ALL`/`LANG`, z. B. `de_DE.UTF-8` → Deutsch).
    - **Desktop:** folgt automatisch der Sprache der App (de/en/fr/es stehen
      bereit; übrige App-Sprachen fallen auf Englisch zurück).
    - Labels je Sprache: **Total** (de `Total`, en `Total`, fr `Total`,
      es `Total`) · **Today** (de `Heute`, en `Today`, fr `Aujourd'hui`,
      es `Hoy`) · Session/Agents analog.
    - In der TUI-Fußzeile steht statt des Σ-Zeichens jetzt das Wort **Total**:
      `Total $659,75 · Today $… ` (bzw. `· Aujourd'hui $…`/`· Hoy $…`).
  - Pill-Klappmenü (`"pill"` oder schmales Fenster unter `auto`): Klick auf die
    Pill öffnet immer die **Tabellen-Card** als Popup unten rechts über der
    Pill (Klick daneben oder Escape schließt sie).
  - Das Speichern der Datei lädt das Plugin sofort neu – kein Neustart nötig.
- **Agenten-Rubrik** (Automatisch): zeigt an, wie viele Agenten in der aktuellen
  Session liefen und was sie kosteten (🤖 Agenten (2)  $1,20). Sie erscheint nur,
  wenn in der Session tatsächlich Agenten liefen; Subagent-Sessions werden über
  `parentID` gefunden, die Summe reaktiv aus den Serverdaten gebildet.
- **Modell-Panel mit Tabs (Total · Month · Week · Today)**: Hover über „Costs",
  „Total", „Month", „Week" **oder** „Today" öffnet das Panel direkt auf dem
  passenden Tab; die Tab-Buttons lassen sich zusätzlich anklicken. Im Panel:
  Rechtsbündig-Spalte, Trennlinien, Top-N via `models`-Option und
  „+ n weitere"-Zeile; ohne Nutzung: „noch keine Nutzung".

- **TUI-Optionen** (`stats`/`session`/`language`/`currency`) kannste in
  `cli.json` **oder** `opencode.json` setzen — gelesen werden beide,
  `cli.json` gewinnt. OpenCode übergibt selbst (Stand v2.4.x) keine Optionen
  an TUI-Plugins; OverAllCost liest deshalb die Dateien selbst — genau darauf
  ist der Code ausgelegt.
- **Sprache/Zahlenformat:** `de-DE` → `en-US` und Text `heute`/`today` anpassen
  (in `tui.tsx` bzw. im i18n-Block `de`/`en` von `src/gui.tsx`) oder besser:
  `"language"`/`"numberLocale"`-Option nutzen, ohne Code anzufassen.
- **Farbe (TUI):** `context.theme.text.muted` durch ein anderes Theme-Token ersetzen.
- **Update-Intervall:** `60_000` (ms) in beiden Teilen.

## Deinstallation

- Gesamtes Plugin: Verzeichnis löschen, oder in `opencode.json` unter `plugins`
  den Eintrag `"M-BSquared.overall-cost"` mit `-` davor ausschalten:
  `"-M-BSquared.overall-cost"`.
- Nur die Desktop-UI: In **Einstellungen › Erweiterungen › Plugins** den
  Schalter der Zeile `overallcost` umlegen.

## Dateien

| Datei | Funktion |
|---|---|
| `index.ts` | Server-Teil: registriert das Plugin und setzt die Plugin-ID |
| `tui.tsx` | TUI-Teil: rendert die Fußzeilen-Anzeige im Terminal |
| `src/gui.tsx` | GUI-Quelltext: Leiste am unteren Rand des Desktop-Fensters |
| `dist/gui-experimental.cjs` | Das gebaute GUI-Bundle (CommonJS, eine Datei) |
| `package.json` | Plugin-Metadaten (V2-Plugin-Layout: `exports` für alle Teile) |
| `vite.config.ts` | Vite-Preset-Konfiguration für den GUI-Build |

Kein npm zur Laufzeit, kein Build selbst — OpenCode transpiliert `index.ts` und
`tui.tsx` selbst; nur das GUI-Bundle ist fertig gebaut, wie der Desktop es braucht.


## Credits

- **Author:** Maximilian Böck
- **Basierend auf:** dem *overall-costs* Plugin von Leonhard Kessler
  (TUI-Fußzeilen-Anzeige mit Gesamtkosten) — hier erweitert um Desktop-GUI,
  Agenten-Rubrik, Modell-Panel mit Tabs und Tokenanzeige.
- Auftreten nach außen: Plugin-ID `M-BSquared.overall-cost`,
  Verzeichnis `overallcost`, Paketname `overallcost` (in `package.json`:
  `author` + `description` mit BasedOn-Hinweis).
