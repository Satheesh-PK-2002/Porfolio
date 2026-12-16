# Satheesh PK - Portfolio

**Live site: https://satheesh-pk-2002.github.io/**

Personal portfolio: Senior Analyst, Finance - Power BI, data modelling and AI automation.

Static multi-page site, no build step:

| Page | Purpose |
|---|---|
| `index.html` | Home: hero, career stats, expertise, flagship projects, skills, contact |
| `experience.html` | Walmart, Dimiour (VDart) and MRF Limited, plus education |
| `projects.html` | Projects grouped by employer, plus labelled sample dashboards |
| `assets/` | `site.css`, `layout.js` (shared header/footer), `app.js`, images, logos, icons, `Satheesh-PK-Resume.pdf` (linked from the home page Résumé button) |

Built with HTML and Tailwind CSS (CDN). The sample dashboards are personal sample work, not employer work.

## Publishing
GitHub Pages serves the `main` branch from the repo root (Settings -> Pages -> Deploy from a branch -> `main` / `(root)`).
Every push to `main` redeploys the site automatically, usually within a minute or two.
If a change doesn't show up, hard-refresh the browser (Ctrl + F5).

This repo is named `satheesh-pk-2002.github.io`, which makes it the account's GitHub Pages *user site*: it is served at the
bare `https://satheesh-pk-2002.github.io/` address. Renaming the repo would change or break that address.

Previous addresses no longer work, because GitHub does not redirect Pages sites after a rename:
`https://satheesh-pk-2002.github.io/Porfolio/` and `https://satheesh-pk-2002.github.io/Portfolio/`.

The `og:image` (link-preview image) in `index.html` is an absolute URL on the live address. Update it if the repo is ever renamed again.
