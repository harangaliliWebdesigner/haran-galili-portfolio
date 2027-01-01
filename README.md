# harangalili — portfolio

Plain HTML/CSS/JS, no build step. Vercel deploys the repo as-is. Two sites live here:

- **English, at `/`**: `index.html` (home) and `project.html` (every project: `/project.html#<slug>`), with the shared `assets/`, `img/`, `video/`, `fonts/` and `documents/`.
- **Hebrew, at `/he/`**: everything in `he/`. `he/index.html` (home) and `he/work/index.html` (every project: `/he/work/#<slug>`). Same design, translated and mirrored right to left.

`vercel.json` keeps older links working (`/en/...` goes to `/...`, `/work/` goes to `/he/work/`) and adds the trailing slash. Do not add a real `en/` or `work/` folder at the root: the redirects would hide it. The Hebrew site uses root-absolute paths, so open it through a local server: `npx serve .`

## Hebrew site (`he/`)

- `he/index.html` and `he/work/index.html` mirror `index.html` and `project.html`. When the design of one changes, change its twin too.
- `he/data.js`: all projects, in Hebrew. When a project changes in `assets/data.js`, update it here as well.
- `he/he.css`: the Hebrew font (Heebo, used under the name Satoshi). Everything else, including images, videos, the carousel and `main.js`, is shared from the root.
- An earlier, playful design of the Hebrew site is kept on the branch `hebrew-playful`.

## English site (root)

- `assets/data.js` – ALL projects and case-study content (edit this to add work)
- `assets/style.css` – shared design tokens (colours, type, buttons)
- `assets/main.js` – shared interactions (nav, reveals, magnetic buttons, covers, video)
- `index.html` – home (services, timeline, toolkit and learning lists live in its script)
- `project.html` – one template for every case study: `project.html#<slug>`
- `assets/carousel.js`, `assets/carousel.css` – the projects carousel, used by both languages; only the middle project moves: its video plays, or, with no video, its picture drifts gently (`layers` in the data file splits a picture into parts that float separately)
- `brand/index.html` – `/brand/`, brand and graphic design work only; not linked from the home page and not indexed
- `img/` – optimised WebP images · `fonts/` – Satoshi Variable

## Add a project
1. Put images in `img/` (WebP, max ~2000px wide).
2. Copy a project block in `assets/data.js`, give it a new `slug`, fill in the fields and `blocks`. Every `imgs` block needs an `alt` list: one short description per picture.
3. Order in the list = order on the home page.
