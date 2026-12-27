# Shrutika Dubey — Developer Portfolio

A responsive personal portfolio showcasing Shrutika's web, software, and product projects. Built with plain HTML, CSS, and JavaScript.

## Features

- Responsive layout for mobile, tablet, and desktop
- Light and dark themes, with the selection saved in the browser
- Project filters and interactive case-study dialogs
- Scroll-based reveals, progress indicator, and custom cursor effects
- Accessible navigation, keyboard focus styles, and reduced-motion support
- Custom SVG initials favicon

## Run locally

No install or build step is required. Open `index.html` in a browser, or serve the folder locally:

```powershell
py -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy with GitHub Pages

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.

GitHub Pages will publish the static site from the repository root.

## Project files

```text
index.html   Page content and metadata
styles.css   Themes, layout, responsive styles, and animations
script.js    Theme, project filters/dialogs, and interaction effects
favicon.svg  SD monogram
```

The page uses Google Fonts when an internet connection is available, with local system-font fallbacks.
