# Christy — Portfolio

A fast, dependency-free personal portfolio for a software engineer. Dark theme
by default with an optional light mode, a portrait slot, tech-stack showcase
with real logos, featured projects, education timeline, and a contact section.

Built with **semantic HTML5, modern CSS and vanilla JavaScript** — no build
step, no frameworks, no npm install.

---

## Project structure

```
christy_portfolio/
├── index.html          # HTML only — markup and content
├── css/
│   └── styles.css      # all styling + dark/light theme tokens
├── js/
│   └── main.js         # theme toggle, nav, reveals, filters, copy-to-clipboard
├── assets/
│   ├── image.jpg       # portrait photo shown in the hero
│   ├── profile.svg     # fallback if the photo fails to load
│   ├── projects/       # project cover illustrations (SVG)
│   └── Christy_Okoh_Full_Stack_Developer_Backend_CV.pdf  # downloadable CV
└── README.md
```

> `code.sh` in the repository root is an unrelated environment setup script and
> is not used by the portfolio.

---

## Preview locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## Add your photo

The hero portrait is loaded from `assets/image.jpg` (with `assets/profile.svg` as an automatic fallback).

1. Replace `assets/image.jpg` with your photo (a portrait crop works best — roughly **4:5**,
   e.g. 800 × 1000 px).
2. No markup changes needed — the existing `src` already points at it:

```html
<figure class="portrait">
  <img src="assets/image.jpg" alt="Portrait of Oyiwodu Christy Okoh" width="800" height="1000" />
  <figcaption class="portrait__tag">Available for work</figcaption>
</figure>
```

If the image fails to load it falls back to `assets/profile.svg` automatically.
To remove the "Available for work" pill, delete the `<figcaption>` line.

---

## Dark & light theme

- **Dark is the default.** The toggle in the header switches to light and back.
- The choice is saved in `localStorage` under `christy-theme` and restored on
  the next visit (the saved theme is applied before CSS loads, so there's no
  flash).
- All colors live as CSS variables at the top of `css/styles.css`:
  `:root` holds the dark palette, `[data-theme="light"]` overrides it.
- To make **light** the default instead, open `index.html` and change
  `var theme = "dark";` to `var theme = "light";` in the small script in the
  `<head>`.

---

## Customize checklist

Search for `TODO` in `index.html` to find the spots that need your real info.

| What | Where |
| --- | --- |
| Page title / social preview | `<title>`, `<meta property="og:*">` |
| Name / brand | `.brand` and `.hero__lead` |
| Photo | `assets/image.jpg` — overwrite it with your own portrait (recommended 4:5, e.g. 800×1000) |
| Email | Hero mail link, contact buttons (`data-email` **and** visible text) |
| Social links | `.hero__socials` and `.contact__socials` — GitHub (`oyokoh`) and LinkedIn are set; update X |
| Quick facts | `.facts` in the About section |
| Tech stack | `.tech-grid` — add/remove `<li class="tech" data-category="…">` |
| Projects | `.projects` — five GitHub repos are linked; cover art lives in `assets/projects/` |
| Education | `.timeline` — degrees, schools, dates, certifications |

### Editing the tech stack

Each technology is one list item:

```html
<li class="tech" data-category="languages">
  <span class="tech__icon">
    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
         alt="" width="32" height="32" loading="lazy" data-name="Python" />
  </span>
  <span class="tech__name">Python</span>
  <span class="tech__cat">Language</span>
</li>
```

- **Categories** (used by the filter buttons): `languages`, `frontend`,
  `backend`, `data`, `tools`.
- **Icons** come from the [Devicon CDN](https://devicon.dev/). Any Devicon SVG
  URL works. For black logos on the dark theme, add `class="is-invert"` to the
  `<img>` (it automatically reverts in light mode).
- **Offline safety:** if a logo fails to load, `js/main.js` replaces it with a
  labelled letter badge, so nothing appears broken.

---

## Accessibility & performance notes

- Semantic landmarks, skip link, visible focus states, and `aria-*` on the nav,
  theme toggle, filters and copy button.
- Fully responsive down to small phones.
- Respects `prefers-reduced-motion` (disables reveals, smooth scroll and theme
  cross-fade).
- Zero JavaScript dependencies; fonts and icons load from CDNs with system
  font fallbacks if offline.
