# CIT 240 Personal Portfolio

A responsive personal portfolio built with **HTML5, CSS3, and vanilla JavaScript**, following the CIT 240: Open Source Programming — Student Portfolio Assignment Guide.

## Features

- Semantic HTML5 structure (`header`, `nav`, `main`, `section`, `article`, and `footer`)
- Mobile-first responsive layout using CSS Grid, Flexbox, and media queries
- JavaScript mobile navigation toggle
- Smooth in-page navigation
- Interactive project category filter
- Three featured project cards
- Open Source and Capstone showcase section
- GitHub Pages-ready file structure

## Project structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── project1.svg
    ├── project2.svg
    └── project3.svg
```

## Before publishing

Update the following in `index.html`:

1. Replace **Your Name**, `YOUR NAME`, and the `YN` initials with your preferred display name and initials.
2. Replace the sample GitHub, LinkedIn, and email links with your real profiles and contact details.
3. Replace the three sample project titles, descriptions, technology tags, screenshots, GitHub repository links, and live demo links with your actual work.
4. Complete the Capstone section with your real project information.
5. Review the skills list and remove technologies or tools you have not used.

The supplied SVG project images are placeholders. Replace them with screenshots of your actual projects, keeping the filenames or updating the image paths in `index.html`.

## Run locally

No build tools are required. Bootstrap 5.3 and Bootstrap Icons are loaded from their public CDNs, so an internet connection is needed for those framework styles and icons.

- Download or clone this repository.
- Open `index.html` in a web browser.

For a local development server, you may use the VS Code Live Server extension.

## Git and GitHub setup

Create a public repository on GitHub. The assignment guide recommends either:

- `username.github.io` for a user site, or
- `portfolio` for a project site.

From the portfolio folder, run:

```bash
git init
git add .
git commit -m "feat: initial portfolio build"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

Replace the remote URL with your actual repository URL.

## Deploy with GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose branch **main** and folder **/(root)**.
5. Click **Save**.
6. Wait for deployment, then open the published URL shown in the Pages settings.

## Suggested commit history

Use clear, focused commits as you develop the portfolio, for example:

```bash
git commit -m "feat: add semantic portfolio sections"
git commit -m "style: build responsive portfolio layout"
git commit -m "feat: add mobile navigation and project filters"
git commit -m "docs: add setup and deployment instructions"
```

## Technologies

- HTML5
- CSS3
- Bootstrap 5.3 (CDN) for responsive grid and UI utilities
- Custom CSS theme and responsive overrides
- Bootstrap Icons
- Vanilla JavaScript
- Git and GitHub
- GitHub Pages
