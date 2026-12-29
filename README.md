# harangalili — portfolio

Plain HTML/CSS/JS, no build step. The whole site lives in `en/` and is served at `/en/`. Open `en/index.html` locally; Vercel deploys the repo as-is.

`vercel.json` sends `/` and the old root addresses to `/en/` with temporary redirects, and adds the trailing slash to `/en` that the relative links need. To put a new site at the root, add it there and remove the matching redirects.

Paths below are inside `en/`.

- `assets/data.js` – ALL projects and case-study content (edit this to add work)
- `assets/style.css` – shared design tokens (colours, type, buttons)
- `assets/main.js` – shared interactions (nav, reveals, magnetic buttons, covers, video)
- `index.html` – home (services, timeline, toolkit and learning lists live in its script)
- `project.html` – one template for every case study: `project.html#<slug>`
- `img/` – optimised WebP images · `fonts/` – Satoshi Variable

## Add a project
1. Put images in `img/` (WebP, max ~2000px wide).
2. Copy a project block in `assets/data.js`, give it a new `slug`, fill in the fields and `blocks`.
3. Order in the list = order on the home page; the first three show as large cards.
