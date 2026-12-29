# zelo-website

Website for **Zelo: Pet Care & Reminders**, served by GitHub Pages at <https://zelo.emedeiros.me>.

Plain HTML and one stylesheet, with no build step. The palette (oat and lavender) and the rounded system font follow the app's `Design.swift`. The page follows the system's light or dark appearance until the visitor picks one with the button in the header (`theme.js`, saved in `localStorage`).

Six languages: English, Brazilian Portuguese, Spanish, French, German and Dutch, the same as the app. The page text is English; `locales.js` holds every language, keyed by the `data-i18n` (inner HTML), `data-i18n-alt` and `data-i18n-aria` attributes, and `i18n.js` applies it. Without `?lang=`, the site uses the first supported system language and falls back to English. The menu in the header changes the language and keeps it in links between pages, with no cookies or storage. Change every language together; app words (Today, History, Care Team…) follow the app's `Localizable.xcstrings`.

| Page | Path |
| --- | --- |
| Home | `index.html` |
| About | `about/` |
| Support | `support/` |
| Privacy Policy | `privacy/` |
| License | `license/` |

Preview locally with `python3 -m http.server` and open <http://localhost:8000>.

Every page links `style.css?v=N`. Raise N on all pages when a change to the stylesheet must arrive together with the HTML: GitHub Pages lets browsers keep the stylesheet for 10 minutes.

`assets/logo-light.svg` and `assets/logo-dark.svg` are the horizontal logo from the brand kit, for light and dark pages; the header shows the one that fits the theme. `assets/zelo.svg` is the kit's app icon, and `assets/apple-touch-icon.png` is the app's 180 px logo.

`assets/screens/` holds Simulator screenshots of the app, in light and dark, taken with `-ZeloDemo` sample data translated to English and launched with `SIMCTL_CHILD_TZ` set so the clock reads mid-morning. They are JPEG, at most 1000 px tall.

`publicar.sh` creates the repository if needed, pushes `main` and turns on GitHub Pages with the custom domain. The DNS needs a `CNAME` record from `zelo` to `eduardolmedeiros.github.io`.

Copyright © 2026 Eduardo Luis de Medeiros. All rights reserved.
