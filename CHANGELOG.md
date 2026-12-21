# Changelog

All notable changes to **Lampa Vision** are documented in this file. Russian version: [CHANGELOG.ru.md](CHANGELOG.ru.md) · Repository: [iHanatos/lampa-vision](https://github.com/iHanatos/lampa-vision)

## [1.0.0] — 2026-12-21

### Added

- **One self-contained file** — `lampa-vision.js` (about 120 KB) with the CSS built in and no external dependencies. The code is written in ES5 (no `const`/`let`, arrow functions, template literals or spread), so it runs on the old webviews found on TV boxes.
- **A horizontal navigation bar in the screen header** — the section tabs live in `.head__body`, so the sliding-out side menu is not needed any more. The bar scrolls horizontally and the focused tab is always scrolled into frame; from the content **up** moves focus to the header, **left/right** switch between tabs, **down** returns to the content.
- **A "More" sheet with all Lampa menu items** — subscriptions, favourites, watch history, playlists, movies, series and the rest. Items that other plugins add to the Lampa menu land in the sheet automatically.
- **Three themes** — Dark Glass, Light Glass and OLED Pure Black, each with its own accent colour; 7 ready-made accents and any custom HEX value are available.
- **A hero banner on the home screen** — the first wide row with large cards, a 1280 px background frame, a caption, a description and a meta line (`Movie · 2026 · ★ 6.7`). It is built on the native Lampa `ContentRows` mechanism with the `wide` card style, so cards open, the context menu and seeking work as usual and the remote does not lose focus.
- **The plugin's own settings panel** — a centred "glass" sheet with thin controls: glass transparency and blur, shadows, corner radius, accent, poster size, text scale, density, animation speed and intensity, OLED parameters and a settings reset. Lampa has no slider control, so the slider component is written from scratch: **left/right** change the value, **up/down** switch the row.
- **A native section in Lampa's own settings** — "Lampa Vision" with on/off, theme, glass, animations, hero banner and a button that opens the plugin panel.
- **Navigation modes** — top bar only (the default), Lampa side menu only, or both at once.
- **Top bar styles** — glass, solid and minimal.
- **An animations switch** — `prefers-reduced-motion` is taken into account automatically, plus a separate switch with animation speed and intensity.
- **An OLED mode** — a pure black theme with dimmed static elements and adjustable accent brightness that reduce the risk of burn-in. It is not a full burn-in protection: static bright elements still should not be left on screen for hours.
- **Interface density** — compact and spacious, next to Lampa's own "as in Lampa" mode.
- **A "Support the author" button in the header and an item in the settings** — a QR code and a link to https://www.donationalerts.com/r/hanatos. Support is voluntary: the plugin stays free and fully working without it.

### Changed

- **Lampa's appearance is now a premium look** — glass panels, typography, cards and meta lines are restyled by the plugin's own design system.
- **The side menu is hidden with CSS only** — the Lampa DOM is not modified. The plugin adds its own `lv-*` classes, its own `--lv-*` variables and `lv-theme--*` theme modifiers, and never overrides Lampa's own classes.
- **The tabs call native Lampa actions** — a tab finds the matching Lampa menu item and calls its native action, so the router, parental control, the menu editor and every other native Lampa behaviour keep working.

### Fixed

- **The tabs no longer "eat" the D-pad** — focus and navigation work like they do in the native menu: from the content up goes to the header, left/right switch tabs, down returns to the content.
- **The section sheet scrolls correctly** — right/left, down and up move between the items, and Escape closes the sheet.
- **Disabling the plugin restores Lampa completely** — the native side menu and the Lampa theme come back with no leftovers.
- **Verified on Lampa 3.5.3** (build `app_digital = 353`): remote-control navigation (D-pad), all three themes, the section sheet and the settings panel.

## Links

- **Releases:** https://github.com/iHanatos/lampa-vision/releases
- **Permanent install link:** https://github.com/iHanatos/lampa-vision/releases/latest/download/lampa-vision.js
- **Page:** https://ihanatos.github.io/lampa-vision/
- **Issues:** https://github.com/iHanatos/lampa-vision/issues
