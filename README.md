<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/language-English-6D4AFF?style=for-the-badge&labelColor=211F36" alt="English (current)"></a>
  <a href="README.ru.md"><img src="https://img.shields.io/badge/language-%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9-6B7280?style=for-the-badge&labelColor=211F36" alt="Русский"></a>
  <img src="https://img.shields.io/badge/version-1.0.0-F48C68?style=for-the-badge&labelColor=211F36" alt="Version 1.0.0">
  <img src="https://img.shields.io/badge/Lampa-3.x-4C8DFF?style=for-the-badge&labelColor=211F36" alt="Lampa 3.x">
  <img src="https://img.shields.io/badge/license-source--available-F59E0B?style=for-the-badge&labelColor=211F36" alt="Source-available license">
</p>

<p align="center">
  <a href="https://www.donationalerts.com/r/hanatos"><img src="https://files.donationalerts.com/uploads/qr/8814263/qr_dd68d9b9710c318188cf427215bebda4.png" alt="QR" width="150"></a>
  <br>
  <strong>Support the author</strong> — you can buy me a coffee: <a href="https://www.donationalerts.com/r/hanatos">donationalerts.com/r/hanatos</a><br>
  <sub>Support is voluntary: the plugin stays free and fully working without it.</sub>
</p>

<p align="center">
  <img src="assets/cover-en.svg" alt="Lampa Vision — a premium design system for Lampa" width="100%">
</p>

<h1 align="center">Lampa Vision</h1>

<p align="center">
  A premium design system for the <a href="https://github.com/yumata/lampa-source">Lampa</a> media player:
  <strong>horizontal navigation in the header</strong> instead of a sliding side menu, three themes,
  a cinematic hero banner and a full settings panel.<br>
  Russian and English UI, one self-contained file, ES5 — the Lampa sources are never touched.
</p>

<p align="center">
  <strong>Author: Hanatos</strong> · <strong>Version 1.0.0</strong> · <a href="CHANGELOG.md">Changelog</a> · <a href="INSTALL.md">Installation</a> · <a href="https://github.com/iHanatos/lampa-vision">GitHub</a>
</p>

## Screenshots

The whole interface of Lampa gets a new look: a translucent header with a navigation strip, wide
cinematic cards, soft glows and a consistent type scale. Everything is driven by the remote control —
the layout is tuned for a TV screen at 1920×1080.

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/dark-glass.png" alt="Lampa Vision — Dark Glass theme"><br>
      <sub>Dark Glass</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/light-glass.png" alt="Lampa Vision — Light Glass theme"><br>
      <sub>Light Glass</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/oled-black.png" alt="Lampa Vision — OLED Pure Black theme"><br>
      <sub>OLED Pure Black</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/more-sheet.png" alt="Lampa Vision — the «More» sheet with all sections"><br>
      <sub>The «More» sheet with every section</sub>
    </td>
  </tr>
</table>

![Lampa Vision settings panel](docs/screenshots/settings-panel.png)

*The plugin panel: theme, glass, navigation, typography, animations, OLED and support.*

## The main idea: navigation in the header

Stock Lampa opens its menu as a panel sliding in from the left edge. Lampa Vision moves the
navigation **into the header** — a horizontal strip of tabs, exactly like the home screen of
a modern TV interface:

* the tabs mirror the sections of Lampa's own menu — Home, Movies, Cartoons, TV Series, Catalog,
  Anime, Favorites, History and more;
* a **«More»** tab opens a sheet with **all** sections of Lampa — subscriptions, favorites, history,
  playlists, movies, series, films, personal movies, «Change the menu», console and everything else;
* the tab does **not** implement the transition itself: it finds the native menu item and triggers its
  own action, so the router, parental control, `Select` dialogs and the menu editor of Lampa keep
  working exactly as before;
* the side menu is hidden **with CSS only** — the Lampa DOM is not modified, so switching the plugin
  off restores the original menu completely.

Three navigation modes are available:

| Mode | What it does |
|---|---|
| **Top bar** (default) | Navigation lives in the header, the side menu is hidden |
| **Lampa side menu** | The plugin does not touch the navigation of Lampa at all |
| **Top bar and side menu** | Both are available at the same time |

## Features

- **Header navigation:** a horizontal strip of tabs in the header with auto-scrolling, plus a «More»
  sheet with every section of Lampa; remote-friendly focus and D-pad navigation.
- **Three themes:** Dark Glass, Light Glass and OLED Pure Black — each with its own background and
  accent colour, plus 7 ready-made accents in the palette and any custom HEX value.
- **Glass effect:** translucent panels with `backdrop-filter` blur, applied only to large surfaces so
  that TVs stay fast.
- **Hero banner:** a wide cinematic row with large cards on top of the home screen.
- **Own settings panel:** a complete design panel, plus a native section inside the Lampa settings.
- **Typography and layout:** poster width, text size and interface density (auto / compact / spacious)
  are adjustable; all lengths are in `em`, so the interface scales with the Lampa font size.
- **Animations:** smooth transitions with adjustable speed and intensity; the plugin respects
  `prefers-reduced-motion` and can be switched off completely.
- **OLED mode:** pure black background, dimmed static elements and a configurable brightness of the
  light accents — measures that reduce the risk of burn-in on OLED panels (they do not eliminate it).
- **Support the author:** a coffee button in the header and a «Support the author» item in the
  settings, both with a QR code and a link to the support page.
- **Does not touch Lampa:** only its own `lv-*` classes, `--lv-*` variables and `lv-theme--*` modifiers
  are used; the classes and parameters of Lampa (`light_version`, `glass_style`, `black_style`,
  `cub_theme`, `interface_size`) stay untouched.
- **One file, ES5:** no `const` / `let` / arrow functions / template literals / spread — the plugin
  runs in the old webviews of TV boxes. The CSS is embedded in the JS, there are no dependencies.

## Installation

The plugin is a single file — `lampa-vision.js` with the CSS inside. Nothing has to be built.

### The permanent link

```
https://github.com/iHanatos/lampa-vision/releases/latest/download/lampa-vision.js
```

This address never changes and always serves the **newest release** straight from GitHub, so a new
version reaches your device after you restart Lampa — no CDN cache delay.

### Installing in Lampa

1. Open Lampa → **Settings → Extensions** (in some builds — «Plugins»).
2. Press **«Add plugin»** and paste the permanent link above.
3. Lampa downloads the file and shows the «Plugin installed» notification.
4. Restart Lampa — the plugin applies the theme automatically.

The same link works in **CUB**: open **My plugins → Add a new plugin**, set the URL to the permanent
link above and the profile to `Common` (all profiles) or to your Lampa profile.

A page with the link, a copy button and the screenshots lives at
**[ihanatos.github.io/lampa-vision](https://ihanatos.github.io/lampa-vision/)**.

### Fixed version

For a pinned address of a specific release use the jsDelivr alias:

```
https://cdn.jsdelivr.net/gh/iHanatos/lampa-vision@v1.0.0/lampa-vision.js
```

More ways to install (file into the plugins folder, local development) are described in
[INSTALL.md](INSTALL.md).

## Using it

1. After the restart the header shows the navigation strip; the active tab is highlighted.
2. **Left / Right** moves between the tabs, the strip scrolls itself to keep the focused tab visible.
3. **OK** opens the section — the transition is the native one, the router of Lampa takes care of it.
4. **Left** from the first tab opens the «More» sheet with all sections; **Escape** closes it.
5. **Up** from the content returns the focus to the navigation strip.
6. The eye icon in the header opens the **Lampa Vision panel** — theme, glass, navigation, typography,
   animations, OLED options, support and reset.
7. The coffee icon next to it opens the support window with the QR code.

Everything also works with a mouse, but the plugin is designed for a remote control.

## Themes

| Theme | Description |
|---|---|
| **Dark Glass** | The default dark theme: translucent panels, cold blue highlights |
| **Light Glass** | A light base, «paper» panels, soft shadows |
| **OLED Pure Black** | Pure black, no glows, dimmed static elements |

Each theme has its own background and accent colour — 7 ready-made accents (blue, violet, turquoise,
green, amber, pink and silver) are available in the palette, or you can enter any custom HEX value.

## Settings

Open the panel from the eye icon in the header, or **Settings → Lampa Vision** in Lampa itself.

| Group | Options |
|---|---|
| **Appearance** | Theme, glass effect on/off, panel transparency, blur, shadow intensity, corner radius, accent colour |
| **Interface** | Top bar style (glass / solid / minimal), navigation mode, poster width, text size, interface density, density mode (as in Lampa / compact / spacious), decorative elements, hero banner |
| **Animations** | Animations on/off, transition smoothness, effect intensity |
| **OLED** | Pure black background, dim static elements, brightness of light accents |
| **Other** | Plugin enabled, support the author, reset settings, open the standard Lampa settings |

The settings are stored in the local storage of Lampa under the `lampa_vision_` prefix and survive
plugin updates.

## Performance and resource usage

- **Plugin file:** `lampa-vision.js` is about 120 KB with the CSS embedded — it loads with the app
  and does not slow down the start.
- **No network activity:** the plugin does not request anything from the network. The only external
  request is the QR code of the support page, and only when the support window is opened.
- **No constant animation loops:** the effects are CSS transitions that run only on a state change;
  there is no `requestAnimationFrame` loop and no JS work per card.
- **`backdrop-filter` only on large panels:** the blur is not applied to every card, which is what
  usually slows down a TV webview.
- **Memory:** only the settings and the navigation strip; the plugin does not cache any content.

## Compatibility

- Verified on **Lampa 3.5.3** (`app_digital = 353`).
- **ES5** — the plugin runs in the old webviews of Android TV boxes and older TVs.
- Any Lampa platform works: Android TV / Google TV, LG webOS, Samsung Tizen, Apple TV, desktop
  browsers — the plugin is pure CSS and JavaScript, without native code.
- The plugin is loaded as a normal Lampa plugin and works the same way on every platform.

## Your data and privacy

Lampa Vision ships **no personal data and no analytics**:

- **Nothing is sent anywhere.** The plugin does not collect statistics, does not phone home and does
  not use an account or a token.
- **Your settings stay on your device** — in the local storage of Lampa under the `lampa_vision_`
  prefix. Updating the plugin does not touch them.
- **No requests to any service.** The only external address in the code is the QR code of the support
  page, which is loaded from `donationalerts.com` only when you open the support window yourself.

The plugin file is the same for everybody: your personal channel is the link above plus your own
settings inside Lampa.

## License and disclaimer

Lampa Vision is free: install it, run it and use it as you like — personal use and sharing the
ready-made file without changes are both allowed. The copyright in the plugin code belongs to the
author, Hanatos.

You may not copy the source code, modify it, or make forks, modifications and new versions (including
ones based on the plugin code) and distribute them without the author's written permission. If you want
to improve the plugin or use its code in your own project, ask the author first — write to the
[issues](https://github.com/iHanatos/lampa-vision/issues).

Disclaimer: Lampa Vision is an unofficial plugin for Lampa. The author is not affiliated with Lampa,
has no relation to that project and receives no income from it. The names «Lampa», «Lampa Vision» and
other names are used only to describe compatibility. Rights to trademarks and design belong to their
respective owners. The full agreement is in the [LICENSE](LICENSE) file.

## Support the author

Support is voluntary: the plugin is free, and without it nothing changes and nothing is switched off.

Two ways to support the author — scan the QR code with your phone camera or open the support page:

<p align="center">
  <a href="https://www.donationalerts.com/r/hanatos"><img src="https://files.donationalerts.com/uploads/qr/8814263/qr_dd68d9b9710c318188cf427215bebda4.png" alt="QR code for supporting the author" width="180"></a>
  <br>
  <a href="https://www.donationalerts.com/r/hanatos">https://www.donationalerts.com/r/hanatos</a>
</p>

The **coffee button** is right in the header of Lampa — it opens a window with a QR code and a link to
the support page. There is a second **«Support the author»** item in the settings panel — with the same
QR code and link.

No mandatory payments, subscriptions or conditions: support changes nothing in the license and in the
features of the plugin.

## Version history

| Version | Date | Summary |
| --- | --- | --- |
| **1.0.0** | 2026-12-21 | First public release: header navigation instead of the side menu, a «More» sheet with all sections, three themes (Dark Glass, Light Glass, OLED Pure Black), a hero banner, a settings panel with glass, typography, animation and OLED options, a support button with a QR code, and a bilingual Russian/English interface. |

Full details: [CHANGELOG.md](CHANGELOG.md).

## Files

- [`lampa-vision.js`](lampa-vision.js) — the plugin itself (one file with the CSS embedded).
- [`LICENSE`](LICENSE) — license agreement and disclaimer (Russian and English).
- [`assets/cover.svg`](assets/cover.svg) · [`assets/cover-en.svg`](assets/cover-en.svg) — repository banner (Russian / English).
- [`assets/icon.svg`](assets/icon.svg) · [`assets/icon-white.svg`](assets/icon-white.svg) — colored and white plugin icons.
- [`docs/screenshots/`](docs/screenshots/) — screenshots of the themes, the «More» sheet and the settings panel.
- [`INSTALL.md`](INSTALL.md) · [`INSTALL.ru.md`](INSTALL.ru.md) — installation guide (English / Russian).
- [`CHANGELOG.md`](CHANGELOG.md) · [`CHANGELOG.ru.md`](CHANGELOG.ru.md) — version history (English / Russian).
- [`README.md`](README.md) · [`README.ru.md`](README.ru.md) — documentation (English / Russian).

---

<p align="center">
  Created by <a href="https://github.com/iHanatos">Hanatos</a> · <a href="https://github.com/iHanatos/lampa-vision">github.com/iHanatos/lampa-vision</a><br>
  Support the author: <a href="https://www.donationalerts.com/r/hanatos">donationalerts.com/r/hanatos</a> (voluntary)<br>
  <sub>Lampa Vision is free to use, but the plugin code is copyrighted by its author — modifying it or releasing your own builds requires the author's permission (<a href="LICENSE">LICENSE</a>). The code is provided as is, without warranty: the plugin may contain inaccuracies and bugs. Lampa is a trademark of its respective owner. Lampa Vision is not affiliated with Lampa.</sub>
</p>
