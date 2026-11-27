# Personal Web Portfolio — Pian Kate Legarde

A responsive personal portfolio built for **CIT 240: Open Source Programming** (Option 1: Vanilla Web Stack). It showcases the skills, featured projects, and open source work of **Pian Kate Legarde** (BSIT Software Technology, West Visayas State University–Lambunao Campus) using HTML5, custom CSS3 layered over **Bootstrap 5.3.3**, vanilla JavaScript, and **D3.js**, ready for GitHub Pages.

## Profile Links

- **GitHub:** [https://github.com/Piankeito](https://github.com/Piankeito)
- **LinkedIn:** [https://www.linkedin.com/in/pian-kate-legarde-378329423](https://www.linkedin.com/in/pian-kate-legarde-378329423)
- **Email:** `piankate.legarde@wvsu.edu.ph`

## Features

- **Semantic HTML5:** `header`, `nav`, `main`, `section`, `article`, `aside`, and `footer`, plus a skip link and accessible alt text.
- **Bootstrap 5 + custom CSS:** Bootstrap's grid, navbar, cards, buttons, and badges paired with `style.css` design tokens, CSS Grid/Flexbox layouts, and light/dark `data-bs-theme` color modes.
- **Vanilla JavaScript:**
  - Mobile navigation menu toggle (keyboard accessible, closes on `Esc`)
  - Smooth scrolling offset by sticky header + active section indicator
  - Light/dark theme toggle persisted in `localStorage`
  - Project filter by category (`All`, `HTML & CSS`, `JavaScript`, `2024 Projects`)
  - Live GitHub API repository sync (`@Piankeito`, defaulting to starred repositories)
- **Data-Driven Analytics & Skill Badges:**
  - Interactive **D3.js** pie chart and language breakdown table calculating total lines of code (LOC) and language distribution from project metadata
  - Dynamically generated **Detected skills** badges next to each project card based on detected primary languages

## Project Structure

```text
portfolio/
├── index.html      # Main page and section anchors
├── style.css       # Custom design layer, Bootstrap overrides, media queries
├── script.js       # Navigation, scrolling, theme, filter, GitHub sync, D3 chart
├── README.md       # Documentation
└── assets/         # Project screenshots and uploaded portrait media
```

## Run Locally & Build

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Build for production: `npm run build`

## Deploy to GitHub Pages

1. `git init`, `git add .`, `git commit -m "feat: initial portfolio build"`
2. Create a public GitHub repo named `Piankeito.github.io` (or `LEGARDER_CIT240_FINAL-PROJECT`).
3. `git remote add origin https://github.com/Piankeito/Piankeito.github.io.git`, `git branch -M main`, `git push -u origin main`
4. In **Settings → Pages**, deploy from branch or GitHub Actions (`dist/`).
