/**
 * Portfolio interactivity:
 * - Mobile menu toggle & smooth scrolling
 * - IntersectionObserver active nav link
 * - Bootstrap data-bs-theme light/dark toggle
 * - Project category filter & direct project card rendering
 * - Dynamically generated skill badges next to each project card
 * - Interactive Live Demo modal
 */

const FEATURED_PROJECTS = [
  {
    id: "husbandry-f",
    title: "HusbandryF (1 ★)",
    category: ["html-css", "archive-2024"],
    image: "./assets/project1.svg",
    imageAlt: "Preview of the HusbandryF multi-page web project",
    description:
      "2024 multi-page animal & pet care website featuring home, pets showcase, services, about, and contact pages built with semantic HTML5 and custom CSS3.",
    githubUrl: "https://github.com/Piankeito/HusbandryF",
    liveUrl: "",
    languages: {
      HTML: 867,
      CSS: 433,
    },
  },
  {
    id: "cit206-final-project",
    title: "cit206finalproject (1 ★)",
    category: ["html-css", "archive-2024"],
    image: "./assets/project2.svg",
    imageAlt: "Preview of the cit206finalproject web portfolio",
    description:
      "2024 CIT 206 final web portfolio ('Keito's Portfolio') styled with Bootstrap CSS alongside custom home and navigation stylesheets.",
    githubUrl: "https://github.com/Piankeito/cit206finalproject",
    liveUrl: "",
    languages: {
      HTML: 190,
      CSS: 129,
    },
  },
  {
    id: "final-calc",
    title: "finalcalc (1 ★)",
    category: ["html-css", "javascript", "archive-2024"],
    image: "./assets/project3.svg",
    imageAlt: "Preview of the finalcalc JavaScript calculator project",
    description:
      "2024 interactive web calculator ('Functional Calculi') combining structured HTML markup with vanilla JavaScript expression handling in cal.js.",
    githubUrl: "https://github.com/Piankeito/finalcalc",
    liveUrl: "",
    languages: {
      HTML: 96,
      JavaScript: 10,
    },
  },
  {
    id: "final-activity",
    title: "Finalactivity (1 ★)",
    category: ["html-css", "archive-2024"],
    image: "./assets/project4.svg",
    imageAlt: "Preview of the Finalactivity Sign-In and Log-In form project",
    description:
      "2024 dual-panel Sign-In and Log-In form web interface built as a clean HTML5 layout and form validation activity.",
    githubUrl: "https://github.com/Piankeito/Finalactivity",
    liveUrl: "",
    languages: {
      HTML: 96,
    },
  },
  {
    id: "legarder-cit240-final",
    title: "LEGARDER_CIT240_FINAL-PROJECT (1 ★)",
    category: ["html-css", "javascript"],
    image: "./assets/project5.svg",
    imageAlt: "Preview of the CIT 240 final portfolio project",
    description:
      "CIT 240 Open Source Programming capstone portfolio built with Bootstrap 5, semantic HTML5, custom print and responsive CSS, and dynamic skill badges.",
    githubUrl: "https://github.com/Piankeito/LEGARDER_CIT240_FINAL-PROJECT",
    liveUrl: "https://piankeito.github.io/LEGARDER_CIT240_FINAL-PROJECT/",
    languages: {
      HTML: 1008,
      CSS: 752,
      JavaScript: 522,
      TypeScript: 58,
    },
  },
];

const LANGUAGE_COLORS = {
  HTML: "#0b6b6b",
  CSS: "#e0a526",
  JavaScript: "#2563eb",
  TypeScript: "#4fd1c5",
};

const SKILL_DOMAIN_MAP = {
  HTML: "Semantic Markup",
  CSS: "Responsive Styling",
  JavaScript: "Interactive DOM",
  TypeScript: "Typed Web Logic",
  PHP: "Server Logic",
  MySQL: "Relational Data",
  SQL: "Database Queries",
  Python: "Scripting & CLI",
  Shell: "Bash Automation",
  Dockerfile: "Containers",
  Markdown: "Documentation",
  Java: "OOP Systems",
};

let activeFilter = "all";
let highlightedLanguage = null;

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".navbar-toggler");
  const nav = document.getElementById("primary-nav");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Mobile navigation menu ---- */
  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("show", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("show")) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* ---- Smooth scrolling for in-page links (offset by sticky header) ---- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#" || href.startsWith("#preview-")) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
      history.pushState(null, "", href);
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      setMenu(false);
    });
  });

  /* ---- Highlight the nav link of the section in view ---- */
  if ("IntersectionObserver" in window) {
    const links = document.querySelectorAll(".navbar-nav .nav-link");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
  }

  /* ---- Light / dark theme toggle (Bootstrap data-bs-theme) ---- */
  const themeBtn = document.querySelector(".theme-toggle");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
      themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    }
  }
  let saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch {
    /* storage unavailable */
  }
  const initialTheme =
    saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initialTheme);
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* ignore */
      }
    });
  }

  /* ---- Project category filter ---- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      renderProjects();
    });
  });

  /* ---- Footer year ---- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  initProjectModal();
  renderProjects();
});

/* ==========================================================================
   Project Cards & Dynamic Skill Badges
   ========================================================================== */

function getFilteredProjects() {
  if (activeFilter === "all") return FEATURED_PROJECTS;
  return FEATURED_PROJECTS.filter((project) => project.category.includes(activeFilter));
}

function getSkillDomain(language) {
  return SKILL_DOMAIN_MAP[language] || "Core Language";
}

function updateBadgeHighlights() {
  document.querySelectorAll(".repo-skill-badge").forEach((badge) => {
    const isMatch = Boolean(highlightedLanguage && badge.dataset.language === highlightedLanguage);
    badge.classList.toggle("is-highlighted", isMatch);
    badge.setAttribute("aria-pressed", String(isMatch));
  });
}

function renderProjects() {
  const projects = getFilteredProjects();
  const grid = document.getElementById("projects-grid");
  const emptyMsg = document.querySelector(".filter-empty");
  if (!grid) return;

  highlightedLanguage = null;
  grid.innerHTML = "";
  if (emptyMsg) {
    emptyMsg.hidden = projects.length !== 0;
  }

  projects.forEach((project) => {
    const rowItem = document.createElement("div");
    rowItem.className = "project-row-item";

    const article = document.createElement("article");
    article.className = "card project-card project-card-horizontal";
    article.dataset.category = project.category.join(" ");

    const languageEntries = Object.entries(project.languages || {})
      .map(([lang, loc]) => [lang, Number(loc) || 0])
      .filter(([, loc]) => loc > 0)
      .sort((a, b) => b[1] - a[1]);

    const projectLoc = languageEntries.reduce((sum, [, val]) => sum + val, 0);

    const imgBtn = document.createElement("button");
    imgBtn.type = "button";
    imgBtn.className = "project-img-btn";
    imgBtn.setAttribute("aria-label", `Preview ${project.title}`);
    imgBtn.addEventListener("click", () => openProjectModal(project, imgBtn));

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.imageAlt;
    img.loading = "lazy";
    img.width = 640;
    img.height = 400;
    imgBtn.appendChild(img);

    const contentWrap = document.createElement("div");
    contentWrap.className = "d-flex flex-column";

    const cardBody = document.createElement("div");
    cardBody.className = "card-body d-flex flex-column";

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.className = "card-text";
    desc.textContent = project.description;

    const tagList = document.createElement("ul");
    tagList.className = "list-unstyled d-flex flex-wrap gap-2 mt-auto mb-0";
    languageEntries.forEach(([lang]) => {
      const li = document.createElement("li");
      li.className = "badge tag";
      li.textContent = lang;
      tagList.appendChild(li);
    });

    cardBody.appendChild(title);
    cardBody.appendChild(desc);
    cardBody.appendChild(tagList);

    const footer = document.createElement("div");
    footer.className = "card-footer d-flex flex-wrap gap-2";

    const sourceLink = document.createElement("a");
    sourceLink.className = "btn btn-sm btn-outline-primary";
    sourceLink.href = project.githubUrl;
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener noreferrer";
    sourceLink.textContent = "Source code";

    const demoLink = document.createElement("a");
    demoLink.className = "btn btn-sm btn-primary";
    if (project.liveUrl) {
      demoLink.href = project.liveUrl;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.textContent = "Live demo";
    } else {
      demoLink.href = `#preview-${project.id}`;
      demoLink.textContent = "Live demo";
      demoLink.addEventListener("click", (event) => {
        event.preventDefault();
        openProjectModal(project, demoLink);
      });
    }

    footer.appendChild(sourceLink);
    footer.appendChild(demoLink);

    contentWrap.appendChild(cardBody);
    contentWrap.appendChild(footer);

    article.appendChild(imgBtn);
    article.appendChild(contentWrap);

    // Adjacent dynamically generated skill badges based on primary detected languages
    const aside = document.createElement("aside");
    aside.className = "project-skills-aside";
    aside.setAttribute("aria-label", `Detected skills for ${project.title}`);

    const asideHeader = document.createElement("div");
    asideHeader.className = "d-flex justify-content-between align-items-baseline pb-2 border-bottom";

    const asideTitle = document.createElement("h4");
    asideTitle.className = "h6 mb-0 fw-bold";
    asideTitle.textContent = "Detected skills";

    const asideCount = document.createElement("span");
    asideCount.className = "small font-monospace text-body-secondary";
    asideCount.textContent = `${languageEntries.length} ${
      languageEntries.length === 1 ? "lang" : "langs"
    }`;

    asideHeader.appendChild(asideTitle);
    asideHeader.appendChild(asideCount);

    const badgeList = document.createElement("div");
    badgeList.className = "repo-skill-list";

    languageEntries.slice(0, 4).forEach(([lang, loc]) => {
      const share = projectLoc > 0 ? (loc / projectLoc) * 100 : 0;
      const swatchColor = LANGUAGE_COLORS[lang] || "#0b6b6b";

      const badgeBtn = document.createElement("button");
      badgeBtn.type = "button";
      badgeBtn.className = "repo-skill-badge";
      badgeBtn.dataset.language = lang;
      badgeBtn.setAttribute("aria-pressed", "false");
      badgeBtn.setAttribute(
        "aria-label",
        `${lang} (${getSkillDomain(lang)}), ${share.toFixed(1)}% of ${project.title}. Click to highlight matching skills.`
      );

      const left = document.createElement("span");
      left.className = "d-inline-flex align-items-center gap-2";

      const swatch = document.createElement("span");
      swatch.className = "lang-swatch";
      swatch.style.backgroundColor = swatchColor;
      swatch.setAttribute("aria-hidden", "true");

      const textWrap = document.createElement("span");
      textWrap.className = "d-flex flex-column";

      const nameEl = document.createElement("span");
      nameEl.className = "repo-skill-name";
      nameEl.textContent = lang;

      const domainEl = document.createElement("span");
      domainEl.className = "repo-skill-domain";
      domainEl.textContent = getSkillDomain(lang);

      textWrap.appendChild(nameEl);
      textWrap.appendChild(domainEl);
      left.appendChild(swatch);
      left.appendChild(textWrap);

      const shareEl = document.createElement("span");
      shareEl.className = "repo-skill-share";
      shareEl.textContent = `${share.toFixed(1)}%`;

      badgeBtn.appendChild(left);
      badgeBtn.appendChild(shareEl);

      badgeBtn.addEventListener("click", () => {
        highlightedLanguage = highlightedLanguage === lang ? null : lang;
        updateBadgeHighlights();
      });

      badgeList.appendChild(badgeBtn);
    });

    const noteEl = document.createElement("p");
    noteEl.className = "small text-body-secondary mt-auto mb-0";
    noteEl.textContent =
      languageEntries.length > 0
        ? `Primary: ${languageEntries[0][0]} · ${projectLoc.toLocaleString()} LOC`
        : "Repository metadata";

    aside.appendChild(asideHeader);
    aside.appendChild(badgeList);
    aside.appendChild(noteEl);

    rowItem.appendChild(article);
    rowItem.appendChild(aside);
    grid.appendChild(rowItem);
  });
}

let openProjectModal = () => {};

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const dismissBtn = document.getElementById("modal-dismiss");
  const kickerEl = document.getElementById("modal-kicker");
  const titleEl = document.getElementById("modal-title");
  const imageEl = document.getElementById("modal-image");
  const descEl = document.getElementById("modal-description");
  const demoBox = document.getElementById("modal-demo-box");
  const githubEl = document.getElementById("modal-github-link");
  if (!modal || !closeBtn || !dismissBtn) return;

  let lastTrigger = null;

  openProjectModal = (project, trigger) => {
    lastTrigger = trigger || null;
    kickerEl.textContent = project.category.join(" · ").toUpperCase();
    titleEl.textContent = project.title;
    imageEl.src = project.image;
    imageEl.alt = project.imageAlt;
    descEl.textContent = project.description;

    const entries = Object.entries(project.languages || {}).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((sum, [, val]) => sum + val, 0);
    demoBox.textContent =
      entries.length > 0
        ? entries
            .map(([lang, loc]) => {
              const pct = total > 0 ? ((loc / total) * 100).toFixed(1) : "0.0";
              return `${lang.padEnd(14, " ")} ${String(loc).padStart(5, " ")} LOC (${pct}%)`;
            })
            .join("\n")
        : "Repository metadata loaded.";

    githubEl.href = project.githubUrl;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus?.();
  };

  closeBtn.addEventListener("click", closeModal);
  dismissBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}
