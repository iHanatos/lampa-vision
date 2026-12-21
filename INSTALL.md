# Installing Lampa Vision

The plugin is a single file — `lampa-vision.js` with the CSS embedded. There is nothing to build or
compile: Lampa downloads the file by the link and runs it at start.

---

## Method 1. The permanent link (recommended)

The file is already published, and this address never changes:

```
https://github.com/iHanatos/lampa-vision/releases/latest/download/lampa-vision.js
```

1. Open Lampa → **Settings → Extensions** (in some builds — «Plugins»).
2. Press **«Add plugin»** and paste the link above.
3. Lampa downloads the file and shows the «Plugin installed» notification.
4. Restart the application — the plugin is picked up at the next start.

The same link works in **CUB**: open **My plugins → Add a new plugin**, set the URL to the permanent
link above and the profile to `Common` (all profiles) or to the Lampa profile you use. On Android TV,
sign in to the same CUB account (**Settings → Sync**), then open **Settings → Extensions → Installed
from CUB**, enable **Lampa Vision** and restart Lampa.

> The link must point **exactly to the JS file**, not to a page with a «Download» button: the browser
> has to receive the file with the correct `Content-Type: application/javascript`.
> The maximum link length in Lampa is 300 characters.

A landing page with the link, a copy button and screenshots is at
**[ihanatos.github.io/lampa-vision](https://ihanatos.github.io/lampa-vision/)**.

### A pinned version

For a fixed address of a specific release use the jsDelivr alias:

```
https://cdn.jsdelivr.net/gh/iHanatos/lampa-vision@v1.0.0/lampa-vision.js
```

---

## Method 2. A file in the plugins folder

For a local installation (for example, on a TV box with a file system):

1. Copy `lampa-vision.js` into the Lampa plugins directory:

   ```
   <Lampa folder>/plugins/lampa-vision/lampa-vision.js
   ```

2. Restart Lampa.

Lampa picks up every `.js` from `plugins/*/` at start. You can check it the same way — a record with
the file address appears in the «Extensions» section.

> On Android TV / Orsay the plugins directory may only be available in the internal memory of the
> device and not on an SD card — that is a limitation of Lampa, not of the plugin.

---

## Method 3. For development (fast reload)

To avoid restarting Lampa after every change, load the script manually from the browser console
(F12 → Console):

```js
Lampa.Utils.putScriptAsync(['http://127.0.0.1:8787/lampa-vision.js'], () => {}, () => {});
```

In this mode the CSS is requested separately, so `lampa-vision.css` (the same file from `dist/`) must
lie next to the JS file.

---

## Checking that everything works

1. The navigation strip appears in the header of Lampa, and the **«More»** tab opens the sheet with
   all sections.
2. In **Settings → Lampa Vision** there are the switches «Plugin enabled», «Theme», «Glass effect»,
   «Animations», «Hero banner» and the «Open the Lampa Vision panel» button.
3. The interface has changed: translucent panels, a new navigation strip in the header, larger cards.

Debug information is available in the browser console:

```js
LampaVision.version      // plugin version
LampaVision.settings     // access to the settings
LampaVision.theme.apply  // re-apply the theme
LampaVision.openPanel()  // open the settings panel
LampaVision.topnav       // the header navigation module
```

---

## Updating

* **By link:** the permanent link always serves the newest release — just restart Lampa.
* **By file:** replace `lampa-vision.js` in the plugins folder and restart Lampa.

The settings of the plugin survive an update (they live in `localStorage` under the `lampa_vision_`
prefix).

---

## Removing

* **By link:** Settings → Extensions → delete the record with the file address.
* **By file:** delete the `plugins/lampa-vision/` folder and restart Lampa.

After removing, the interface returns to the stock Lampa look. To reset the settings as well, delete
the `lampa_vision_*` keys in `localStorage` (or press «Reset settings» in the plugin panel).

---

## If something does not work

**The tabs did not appear and the menu is gone.**
Check the navigation mode: Settings → Lampa Vision → panel → «Navigation mode» → «Lampa side menu».
In this mode the plugin does not touch the navigation of Lampa at all.

**The plugin did not load.**
Open the browser console (F12) and look at the Console tab. Typical reasons:

* the host returns an error page instead of the JS file;
* the file is served with a wrong `Content-Type` (it must be `application/javascript`);
* there is no HTTPS access (some webviews block mixed content).

**The «Lampa API is not available» error.**
The plugin loaded before Lampa came up. Reload the page — the plugin is picked up automatically at
the start of the application.

**The old look is still there.**
Clear the cache of the browser/TV or reload the application completely (not just «minimize» the
window).

**An empty home screen.**
Switch the plugin off (Settings → Lampa Vision → «Plugin enabled» → off) and report it — it is the
only way to tell a plugin bug from a problem with the TMDB/CUB source.

---

## Hosting requirements

| | |
|---|---|
| Protocol | HTTPS (Lampa allows `file://` and local addresses, but not every TV does) |
| File type | `application/javascript` (or `text/plain`, which the browser accepts as a script) |
| Size | ~120 KB — loaded with Lampa without delays |
| Caching | may be enabled, but after updating the file the client needs a restart of Lampa |
