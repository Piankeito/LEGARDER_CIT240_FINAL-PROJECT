# Personal Web Portfolio

A responsive personal portfolio built for **CIT 240: Open Source Programming** (Option 1: Vanilla Web Stack). It showcases my skills, featured projects, and open source work using HTML5, custom CSS3 layered over **Bootstrap 5.3.3**, and vanilla JavaScript, deployed with GitHub Pages.

**Live site:** https://YOUR-USERNAME.github.io/

## Features

- **Semantic HTML5:** `header`, `nav`, `main`, `section`, `article`, and `footer`, plus a skip link and alt text for accessibility.
- **Bootstrap 5 + custom CSS:** Bootstrap's grid, navbar, cards, buttons, and badges provide the structure. `style.css` loads afterward and overrides Bootstrap's variables to apply my own palette, typography, and CSS Grid/Flexbox details. Media queries at 576px and 992px match Bootstrap's breakpoints.
- **Dark mode:** uses Bootstrap's `data-bs-theme` color modes.
- **Vanilla JavaScript (no Bootstrap JS):**
  - Mobile navigation menu toggle (keyboard accessible, closes on Esc)
  - Smooth scrolling that accounts for the sticky header
  - Light/dark theme toggle that remembers your choice
  - Project filter by category
- **Content:** bio, categorized skills, 3 featured project cards (screenshot, description, tech tags, source link, live demo), open source and capstone showcase, contact details.

## Project structure

```
portfolio/
├── index.html      # Main page and section anchors
├── style.css       # Custom design layer, Bootstrap overrides, media queries
├── script.js       # Navigation, scrolling, theme, filter
├── README.md       # Documentation
└── assets/
    ├── vendor/     # Bootstrap 5.3.3 CSS (MIT) bundled locally
    └── ...         # Profile photo and project screenshots
```

## Run locally

1. Clone the repo: `git clone https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git`
2. Open the folder: `cd YOUR-USERNAME.github.io`
3. Open `index.html` in a browser, or serve it: `python3 -m http.server 8000` and visit http://localhost:8000

## Customize

1. Replace `Your Name`, email, and `YOUR-USERNAME` links in `index.html`.
2. Swap the placeholder images in `assets/` for real screenshots (keep the file names or update the `src` attributes).
3. Update each project card with your real GitHub and live demo URLs.

## Deploy to GitHub Pages

1. `git init`, `git add .`, `git commit -m "feat: initial portfolio build"`
2. Create a public GitHub repo named `<username>.github.io` (or `portfolio`).
3. `git remote add origin <repo-url>`, `git branch -M main`, `git push -u origin main`
4. In **Settings → Pages**, set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
5. Wait 1–2 minutes, then visit `https://<username>.github.io/`.

## Commit message convention

Commits use [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `style:`, `docs:`, `fix:`.

## License

Released under the MIT License. Bootstrap is also MIT licensed (see `assets/vendor/BOOTSTRAP-LICENSE.txt`).
