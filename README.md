# harangalili — portfolio

Plain HTML/CSS/JS, no build step. Vercel deploys the repo as-is. Two sites live here:

- **Hebrew, at `/`**: `index.html` (home), `work/index.html` (every project: `/work/#<slug>`), and its files in `he/`.
- **English, at `/en/`**: everything in `en/`.

`vercel.json` sends old root addresses (for example `/project.html`) to `/en/`, and adds the trailing slash that the relative links need. The Hebrew site uses root-absolute paths, so open it through a local server: `npx serve .`

## Hebrew site (`he/`)

- `data.js`: all projects, in Hebrew. Images and videos are shared with `en/img` and `en/video`.
- `home.js` / `home.css`: home page, including the three offers, their demos and the WhatsApp message builder.
- `work.js` / `work.css`: project page. `style.css`: shared colours, type, nav and footer.
- `toys.js`: the 3D balloon world (layout of the letters is in `home.js`: `HERO`, `PIT`). `balloons.json` holds the inflated shapes and `three-kit.js` is a trimmed three.js 0.180 bundle.
- When a project changes in `en/assets/data.js`, update `he/data.js` too.

## English site (`en/`)

Paths below are inside `en/`.

- `assets/data.js` – ALL projects and case-study content (edit this to add work)
- `assets/style.css` – shared design tokens (colours, type, buttons)
- `assets/main.js` – shared interactions (nav, reveals, magnetic buttons, covers, video)
- `index.html` – home (services, timeline, toolkit and learning lists live in its script)
- `project.html` – one template for every case study: `project.html#<slug>`
- `assets/carousel.js`, `assets/carousel.css` – the projects carousel, used by both languages; only the middle video plays
- `img/` – optimised WebP images · `fonts/` – Satoshi Variable

## Add a project
1. Put images in `img/` (WebP, max ~2000px wide).
2. Copy a project block in `assets/data.js`, give it a new `slug`, fill in the fields and `blocks`.
3. Order in the list = order on the home page.
