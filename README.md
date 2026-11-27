# Piankate Legarde — Personal Web Portfolio (CIT 240)

A responsive, accessible personal web portfolio built with semantic **HTML5**, custom **CSS3** (Flexbox, Grid, CSS custom properties, and mobile-first media queries), and **Vanilla JavaScript** for **CIT 240: Open Source Programming** at West Visayas State University.

## Project Structure

```text
portfolio/
├── index.html          # Semantic HTML5 landing page and section anchors
├── style.css           # Custom CSS3 variables, Flexbox/Grid, and @media queries
├── script.js           # Mobile nav, smooth scroll, theme toggle, filters, and modal
├── README.md           # Project documentation and GitHub Pages deployment guide
└── assets/             # Crisp vector illustrations and project preview screenshots
    ├── profile.svg
    ├── project1.svg
    ├── project2.svg
    ├── project3.svg
    └── project4.svg
```

## Implemented Features

1. **Semantic HTML5 Architecture**: Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` landmarks with a skip-to-content link and accessible ARIA attributes.
2. **Responsive CSS3 Layout**: Mobile-first design using CSS Grid and Flexbox with breakpoints at `640px`, `768px`, and `1024px`.
3. **Vanilla JavaScript Interactivity**:
   - Responsive mobile navigation drawer with Escape-key and resize handling.
   - Smooth scrolling and active section highlighting via `IntersectionObserver`.
   - Light and Dark theme toggle persisted in `localStorage`.
   - Interactive project category filter (`All Projects`, `Open Source`, `Web Systems`, `CLI & Tooling`).
   - Interactive project lightbox modal with live mini-demos for each featured build.
   - One-click email copy and client-side contact form validation.
4. **Required Content Sections**:
   - Header & Navigation (`#about`, `#skills`, `#projects`, `#showcase`, `#contact`)
   - About / Hero Section with bio, career goals, GitHub, and LinkedIn links
   - Technical Skills Matrix categorized by Languages, Web & Architecture, Developer Tools, and Databases & Testing
   - Featured Projects (4 detailed project cards with screenshots, tech stack, GitHub source, and interactive live demos)
   - Open Source & Capstone Showcase
   - Contact Section & Footer

## Local Setup

Because the portfolio is built on the Vanilla Web Stack, no build step is required to preview it:

1. Clone or download this repository.
2. Serve the root folder with any static HTTP server (for example, `npx serve .` or VS Code Live Server) or run `npm run dev` in this workspace.
3. Open `http://localhost:3000` in your browser.

## Deploying to GitHub Pages

Follow the CIT 240 deployment workflow:

1. **Initialize Git & Commit**:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio build"
   ```
2. **Create a Public GitHub Repository**:
   Name the repository `<username>.github.io` (User Site) or `portfolio` (Project Site).
3. **Push to `main`**:
   ```bash
   git remote add origin https://github.com/<username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
4. **Enable GitHub Pages**:
   In GitHub **Settings -> Pages**, set **Source** to **Deploy from a branch**, select branch `main` and folder `/ (root)`, then click **Save**.
5. **Verify Live URL**:
   Wait 1–2 minutes for GitHub Pages to publish and visit `https://<username>.github.io/`.

## Customization Notes

- Update the GitHub and LinkedIn profile URLs in `index.html` and `script.js` to match your exact handles.
- Replace `./assets/profile.svg` or project screenshots in `assets/` with personal photography or live app captures while keeping matching filenames or updating `src` paths.
