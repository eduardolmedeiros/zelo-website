# zelo-website

Website for **Zelo: Pet Care & Reminders**, served by GitHub Pages at <https://zelo.emedeiros.me>.

Plain HTML and one stylesheet, with no build step. The palette (oat and lavender) and the rounded system font follow the app's `Design.swift`, and the page follows the visitor's light or dark appearance.

| Page | Path |
| --- | --- |
| Home | `index.html` |
| About | `about/` |
| Support | `support/` |
| Privacy Policy | `privacy/` |
| License | `license/` |

Preview locally with `python3 -m http.server` and open <http://localhost:8000>.

`assets/zelo.svg` redraws the app icon from `tools/make-icon.swift` in the app's repository; `assets/apple-touch-icon.png` is the app's 180 px logo.

`publicar.sh` creates the repository if needed, pushes `main` and turns on GitHub Pages with the custom domain. The DNS needs a `CNAME` record from `zelo` to `eduardolmedeiros.github.io`.

Copyright © 2026 Eduardo Luis de Medeiros. All rights reserved.
