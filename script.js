/**
 * Portfolio interactivity:
 * - Mobile menu toggle & smooth scrolling
 * - IntersectionObserver active nav link
 * - Bootstrap data-bs-theme light/dark toggle
 * - Minimalist animated robot companion interactions
 * - Project category filter + live GitHub API sync (@Piankeito)
 * - Data-driven codebase statistics + interactive D3.js pie chart (via window.d3)
 * - Dynamically generated skill badges next to each project card
 */

const DEFAULT_GITHUB_HANDLE = "Piankeito";

const KNOWN_REPO_SUMMARIES = {
  HusbandryF:
    "2024 multi-page animal & pet care website featuring home, pets showcase, services, about, and contact pages built with semantic HTML5 and custom CSS3.",
  finalcalc:
    "2024 interactive web calculator ('Functional Calculi') combining structured HTML markup with vanilla JavaScript expression handling in cal.js.",
  Finalactivity:
    "2024 dual-panel Sign-In and Log-In form web interface built as a clean HTML5 layout and form validation activity.",
  cit206finalproject:
    "2024 CIT 206 final web portfolio ('Keito's Portfolio') styled with Bootstrap CSS alongside custom home and navigation stylesheets.",
  LEGARDER_CIT240_FINAL_PROJECT:
    "CIT 240 Open Source Programming capstone portfolio with live GitHub REST API sync, D3.js language distribution pie chart, and dynamic skill badges.",
};

const KNOWN_REPO_IMAGES = {
  HusbandryF: "./assets/project1.svg",
  cit206finalproject: "./assets/project2.svg",
  finalcalc: "./assets/project3.svg",
  Finalactivity: "./assets/project4.svg",
  "LEGARDER_CIT240_FINAL-PROJECT": "./assets/project5.svg",
};

const KNOWN_LIVE_URLS = {
  HusbandryF: "https://piankeito.github.io/HusbandryF/",
  cit206finalproject: "https://piankeito.github.io/cit206finalproject/",
  finalcalc: "https://piankeito.github.io/finalcalc/",
  Finalactivity: "https://piankeito.github.io/Finalactivity/",
  "LEGARDER_CIT240_FINAL-PROJECT": "https://piankeito.github.io/LEGARDER_CIT240_FINAL-PROJECT/",
};

const FEATURED_PROJECTS = [
  {
    id: "gh-876539835",
    title: "HusbandryF (1 ★)",
    category: ["html-css", "archive-2024"],
    image: "./assets/project1.svg",
    imageAlt: "Preview of the HusbandryF multi-page web project",
    description: KNOWN_REPO_SUMMARIES.HusbandryF,
    githubUrl: "https://github.com/Piankeito/HusbandryF",
    liveUrl: KNOWN_LIVE_URLS.HusbandryF,
    languages: {
      HTML: 867,
      CSS: 433,
    },
  },
  {
    id: "gh-903704568",
    title: "cit206finalproject (1 ★)",
    category: ["html-css", "archive-2024"],
    image: "./assets/project2.svg",
    imageAlt: "Preview of the cit206finalproject web portfolio",
    description: KNOWN_REPO_SUMMARIES.cit206finalproject,
    githubUrl: "https://github.com/Piankeito/cit206finalproject",
    liveUrl: KNOWN_LIVE_URLS.cit206finalproject,
    languages: {
      HTML: 190,
      CSS: 129,
    },
  },
  {
    id: "gh-897982029",
    title: "finalcalc (1 ★)",
    category: ["html-css", "javascript", "archive-2024"],
    image: "./assets/project3.svg",
    imageAlt: "Preview of the finalcalc JavaScript calculator project",
    description: KNOWN_REPO_SUMMARIES.finalcalc,
    githubUrl: "https://github.com/Piankeito/finalcalc",
    liveUrl: KNOWN_LIVE_URLS.finalcalc,
    languages: {
      HTML: 96,
      JavaScript: 10,
    },
  },
  {
    id: "gh-900276744",
    title: "Finalactivity (1 ★)",
    category: ["html-css", "archive-2024"],
    image: "./assets/project4.svg",
    imageAlt: "Preview of the Finalactivity Sign-In and Log-In form project",
    description: KNOWN_REPO_SUMMARIES.Finalactivity,
    githubUrl: "https://github.com/Piankeito/Finalactivity",
    liveUrl: KNOWN_LIVE_URLS.Finalactivity,
    languages: {
      HTML: 96,
    },
  },
  {
    id: "gh-1474243562",
    title: "LEGARDER_CIT240_FINAL-PROJECT (1 ★)",
    category: ["html-css", "javascript"],
    image: "./assets/project5.svg",
    imageAlt: "Preview of the CIT 240 final portfolio project",
    description: KNOWN_REPO_SUMMARIES.LEGARDER_CIT240_FINAL_PROJECT,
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

const LANGUAGE_PALETTE = [
  "#5941A9",
  "#BEB8EB",
  "#D49B35",
  "#8A75D6",
  "#3B2A78",
  "#9B8EE0",
  "#E2B96F",
  "#6B5CA5",
];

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

let activeProjects = [...FEATURED_PROJECTS];
let activeFilter = "all";
let activeSourceMode = "portfolio"; // "portfolio" | "github"
let currentGithubHandle = DEFAULT_GITHUB_HANDLE;
let pinnedLanguage = null;
let sliceHighlightHandler = null;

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
      renderProjectsAndStats();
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
      renderProjectsAndStats();
    });
  });

  /* ---- Footer year ---- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const resumePrintBtn = document.getElementById("resume-print-btn");
  if (resumePrintBtn) {
    resumePrintBtn.addEventListener("click", () => {
      window.print();
    });
  }

  initRobotCompanion(prefersReduced);
  initProjectModal();
  initGithubSyncControls();
  renderProjectsAndStats();
  syncGithubRepositories(DEFAULT_GITHUB_HANDLE, { initialLoad: true });
});

/* ==========================================================================
   Minimalist Animated Robot Companion
   ========================================================================== */

function initRobotCompanion(prefersReduced) {
  const botBtn = document.getElementById("hero-bot-btn");
  const botStatus = document.getElementById("hero-bot-status");
  const eyesGroup = document.querySelector(".bot-eyes-group");
  const heroSection = document.getElementById("about");
  if (!botBtn || !botStatus) return;

  const statuses = [
    "BOT.01 // ONLINE",
    "HOST // @Piankeito",
    "CIT 240 // READY",
    "SYS // OPEN SOURCE",
  ];
  let idx = 0;

  botBtn.addEventListener("click", () => {
    idx = (idx + 1) % statuses.length;
    botStatus.textContent = statuses[idx];
    botBtn.classList.remove("is-pinging");
    void botBtn.offsetWidth;
    botBtn.classList.add("is-pinging");
  });

  if (!prefersReduced && heroSection && eyesGroup) {
    heroSection.addEventListener("pointermove", (event) => {
      const rect = botBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1.6, Math.min(1.6, (event.clientX - cx) / 140));
      const dy = Math.max(-1.2, Math.min(1.2, (event.clientY - cy) / 140));
      eyesGroup.setAttribute("transform", `translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`);
    });
    heroSection.addEventListener("pointerleave", () => {
      eyesGroup.setAttribute("transform", "translate(0, 0)");
    });
  }
}

/* ==========================================================================
   GitHub API Sync (@Piankeito)
   ========================================================================== */

function initGithubSyncControls() {
  const input = document.getElementById("github-username-input");
  const scopeSelect = document.getElementById("github-scope-select");
  const syncBtn = document.getElementById("github-sync-btn");
  const resetBtn = document.getElementById("github-reset-btn");
  if (!input || !syncBtn || !resetBtn) return;

  const triggerSync = () => {
    const handle = input.value.trim() || DEFAULT_GITHUB_HANDLE;
    syncGithubRepositories(handle, { initialLoad: false });
  };

  syncBtn.addEventListener("click", triggerSync);
  if (scopeSelect) {
    scopeSelect.addEventListener("change", triggerSync);
  }

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      triggerSync();
    }
  });

  resetBtn.addEventListener("click", () => {
    activeSourceMode = "portfolio";
    activeProjects = [...FEATURED_PROJECTS];
    activeFilter = "all";
    resetFilterButtons();
    resetBtn.hidden = true;
    input.value = DEFAULT_GITHUB_HANDLE;

    const statusEl = document.getElementById("github-sync-status");
    if (statusEl) {
      statusEl.classList.remove("text-danger");
      statusEl.textContent =
        "Showing starred 2024–2026 projects from @Piankeito. Click Sync GitHub anytime to refresh live data.";
    }
    renderProjectsAndStats();
  });
}

async function syncGithubRepositories(username, { initialLoad }) {
  const statusEl = document.getElementById("github-sync-status");
  const resetBtn = document.getElementById("github-reset-btn");
  const statGithubRepos = document.getElementById("stat-github-repos");
  const scopeSelect = document.getElementById("github-scope-select");
  const botStatus = document.getElementById("hero-bot-status");
  const scope = scopeSelect ? scopeSelect.value : "starred";

  if (botStatus) {
    botStatus.textContent = "SYNC // SCANNING";
  }

  if (statusEl) {
    statusEl.classList.remove("text-danger");
    statusEl.textContent =
      scope === "starred"
        ? `Checking starred repositories for @${username}…`
        : `Checking public repositories for @${username}…`;
  }

  try {
    const headers = { Accept: "application/vnd.github+json" };
    const [userRes, starredRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/starred?per_page=100`,
        { headers }
      ),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
        { headers }
      ),
    ]);

    if (!userRes.ok) {
      throw new Error(
        userRes.status === 404
          ? `GitHub user "@${username}" was not found.`
          : `GitHub API returned status ${userRes.status}.`
      );
    }

    const userData = await userRes.json();
    currentGithubHandle = userData.login || username;

    const starredList = starredRes.ok ? await starredRes.json() : [];
    const ownedList = reposRes.ok ? await reposRes.json() : [];

    const starredById = new Map();
    if (Array.isArray(ownedList)) {
      ownedList
        .filter((repo) => (repo.stargazers_count || 0) > 0)
        .forEach((repo) => starredById.set(repo.id, { ...repo, isOwnedStarred: true }));
    }
    if (Array.isArray(starredList)) {
      starredList.forEach((repo) => {
        const isOwned = repo.owner?.login?.toLowerCase() === currentGithubHandle.toLowerCase();
        if (!starredById.has(repo.id)) {
          starredById.set(repo.id, { ...repo, isOwnedStarred: isOwned });
        }
      });
    }

    const mergedStarred = Array.from(starredById.values()).sort(
      (a, b) => Number(b.isOwnedStarred) - Number(a.isOwnedStarred)
    );

    const statGithubReposLabel = document.getElementById("stat-github-repos-label");
    if (statGithubReposLabel) {
      statGithubReposLabel.textContent =
        scope === "starred" ? "Starred GitHub repos" : "Public GitHub repos";
    }
    if (statGithubRepos) {
      statGithubRepos.textContent =
        scope === "starred"
          ? `${mergedStarred.length} ★`
          : String(userData.public_repos ?? 0);
    }

    const selectedRepos =
      scope === "starred"
        ? mergedStarred.slice(0, 8)
        : Array.isArray(ownedList)
        ? ownedList.slice(0, 8)
        : [];

    if (selectedRepos.length === 0) {
      activeSourceMode = "portfolio";
      activeProjects = [...FEATURED_PROJECTS];
      if (resetBtn) resetBtn.hidden = true;
      if (botStatus) botStatus.textContent = "BOT.01 // ONLINE";
      if (statusEl) {
        statusEl.textContent =
          scope === "starred"
            ? `Connected to @${currentGithubHandle} — 0 public starred repositories found. Showing featured projects below.`
            : `Connected to @${currentGithubHandle} (${userData.public_repos ?? 0} public repositories). Showing featured projects below.`;
      }
      renderProjectsAndStats();
      return;
    }

    const enrichedProjects = await Promise.all(
      selectedRepos.map(async (repo, index) => {
        const langStats = {};
        try {
          const langRes = await fetch(repo.languages_url, { headers });
          if (langRes.ok) {
            const bytesByLang = await langRes.json();
            Object.entries(bytesByLang).forEach(([lang, bytes]) => {
              langStats[lang] = Math.max(10, Math.round(Number(bytes) / 35));
            });
          }
        } catch {
          /* fallback below */
        }

        if (Object.keys(langStats).length === 0 && repo.language) {
          langStats[repo.language] = Math.max(80, Math.round((repo.size || 20) * 18));
        }

        const fallbackAssets = [
          "./assets/project1.svg",
          "./assets/project2.svg",
          "./assets/project3.svg",
          "./assets/project4.svg",
          "./assets/project5.svg",
        ];

        const starLabel = repo.stargazers_count ? ` (${repo.stargazers_count} ★)` : "";
        const yearPrefix = repo.created_at ? repo.created_at.slice(0, 4) : "";
        const summaryKey =
          repo.name === "LEGARDER_CIT240_FINAL-PROJECT" ? "LEGARDER_CIT240_FINAL_PROJECT" : repo.name;
        const fallbackSummary =
          KNOWN_REPO_SUMMARIES[summaryKey] ||
          `GitHub repository${yearPrefix ? ` (${yearPrefix})` : ""} by @${
            repo.owner?.login || currentGithubHandle
          } (${repo.stargazers_count || 0} stars · ${repo.forks_count || 0} forks).`;

        const ownerLogin = (repo.owner?.login || currentGithubHandle).toLowerCase();
        const pagesUrl = repo.has_pages
          ? repo.name.toLowerCase() === `${ownerLogin}.github.io`
            ? `https://${ownerLogin}.github.io/`
            : `https://${ownerLogin}.github.io/${repo.name}/`
          : "";
        const liveUrl = repo.homepage || pagesUrl || KNOWN_LIVE_URLS[repo.name] || "";

        return {
          id: `gh-${repo.id}`,
          title: `${repo.name}${starLabel}`,
          category: classifyGithubRepo(repo, Object.keys(langStats)),
          image: KNOWN_REPO_IMAGES[repo.name] || fallbackAssets[index % fallbackAssets.length],
          imageAlt: `Preview of GitHub repository ${repo.name}`,
          description: repo.description || fallbackSummary,
          githubUrl: repo.html_url,
          liveUrl,
          languages: langStats,
        };
      })
    );

    activeSourceMode = "github";
    activeProjects = enrichedProjects;
    activeFilter = "all";
    resetFilterButtons();
    if (resetBtn) resetBtn.hidden = false;

    if (botStatus) {
      botStatus.textContent = `SYNCED // ${enrichedProjects.length} REPOS`;
    }

    if (statusEl) {
      const noun = enrichedProjects.length === 1 ? "repository" : "repositories";
      statusEl.textContent =
        scope === "starred"
          ? `Synced ${enrichedProjects.length} starred ${noun} from GitHub @${currentGithubHandle}. Analytics and skill badges reflect live repository data.`
          : `Synced ${enrichedProjects.length} public ${noun} from GitHub @${currentGithubHandle}. Analytics and skill badges reflect live repository data.`;
    }
    renderProjectsAndStats();
  } catch (error) {
    if (statGithubRepos && statGithubRepos.textContent === "—") {
      statGithubRepos.textContent = String(FEATURED_PROJECTS.length);
    }
    if (botStatus) botStatus.textContent = "BOT.01 // ONLINE";
    if (statusEl) {
      statusEl.classList.add("text-danger");
      statusEl.textContent = initialLoad
        ? "Could not reach GitHub API right now. Showing starred @Piankeito portfolio projects."
        : error instanceof Error
        ? error.message
        : "GitHub sync failed.";
    }
  }
}

function classifyGithubRepo(repo, languages) {
  const cats = [];
  const langsLower = languages.map((l) => l.toLowerCase());
  const createdYear = (repo.created_at || "").slice(0, 4);

  if (langsLower.some((l) => ["html", "css"].includes(l))) {
    cats.push("html-css");
  }
  if (langsLower.some((l) => ["javascript", "typescript"].includes(l))) {
    cats.push("javascript");
  }
  if (createdYear === "2024") {
    cats.push("archive-2024");
  }
  if (cats.length === 0) cats.push("html-css");
  return cats;
}

function resetFilterButtons() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const isAll = btn.getAttribute("data-filter") === "all";
    btn.classList.toggle("active", isAll);
    btn.setAttribute("aria-pressed", String(isAll));
  });
}

/* ==========================================================================
   Project Cards, Dynamic Skill Badges & D3 Pie Chart Analytics
   ========================================================================== */

function getFilteredProjects() {
  if (activeFilter === "all") return activeProjects;
  return activeProjects.filter((project) => project.category.includes(activeFilter));
}

function renderProjectsAndStats() {
  const visibleProjects = getFilteredProjects();
  pinnedLanguage = null;

  const stats = computeLanguageStatistics(visibleProjects);
  const languageColorMap = new Map(stats.breakdown.map((item) => [item.language, item.color]));

  renderProjectCards(visibleProjects, languageColorMap);
  renderStatisticsSummary(stats, visibleProjects.length);
  renderD3PieChart(stats);
  renderLanguageTable(stats);
}

function getSkillDomain(language) {
  return SKILL_DOMAIN_MAP[language] || "Core Language";
}

function renderProjectCards(projects, languageColorMap) {
  const grid = document.getElementById("projects-grid");
  const emptyMsg = document.querySelector(".filter-empty");
  if (!grid) return;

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

    if (languageEntries.length === 0) {
      const none = document.createElement("p");
      none.className = "small text-body-secondary mb-0";
      none.textContent = "No primary language bytes detected.";
      badgeList.appendChild(none);
    } else {
      languageEntries.slice(0, 4).forEach(([lang, loc]) => {
        const share = projectLoc > 0 ? (loc / projectLoc) * 100 : 0;
        const swatchColor = languageColorMap.get(lang) || LANGUAGE_PALETTE[0];

        const badgeBtn = document.createElement("button");
        badgeBtn.type = "button";
        badgeBtn.className = "repo-skill-badge";
        badgeBtn.dataset.language = lang;
        badgeBtn.setAttribute("aria-pressed", "false");
        badgeBtn.setAttribute(
          "aria-label",
          `${lang} (${getSkillDomain(lang)}), ${share.toFixed(1)}% of ${project.title}. Click to highlight in chart.`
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

        badgeBtn.addEventListener("mouseenter", () => {
          if (!pinnedLanguage) sliceHighlightHandler?.(lang);
        });
        badgeBtn.addEventListener("mouseleave", () => {
          if (!pinnedLanguage) sliceHighlightHandler?.(null);
        });
        badgeBtn.addEventListener("click", () => {
          pinnedLanguage = pinnedLanguage === lang ? null : lang;
          sliceHighlightHandler?.(pinnedLanguage);
        });

        badgeList.appendChild(badgeBtn);
      });
    }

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

function computeLanguageStatistics(projects) {
  const totalsByLang = new Map();

  projects.forEach((project) => {
    Object.entries(project.languages || {}).forEach(([language, loc]) => {
      const val = Number(loc) || 0;
      if (val > 0) {
        totalsByLang.set(language, (totalsByLang.get(language) || 0) + val);
      }
    });
  });

  const totalLoc = Array.from(totalsByLang.values()).reduce((sum, val) => sum + val, 0);

  const breakdown = Array.from(totalsByLang.entries())
    .map(([language, lines]) => ({
      language,
      lines,
      percentage: totalLoc > 0 ? (lines / totalLoc) * 100 : 0,
    }))
    .sort((a, b) => b.lines - a.lines)
    .map((item, idx) => ({
      ...item,
      color: LANGUAGE_PALETTE[idx % LANGUAGE_PALETTE.length],
    }));

  return { totalLoc, breakdown };
}

function renderStatisticsSummary(stats, projectCount) {
  const totalLocEl = document.getElementById("stat-total-loc");
  const projectCountEl = document.getElementById("stat-project-count");
  const topLangEl = document.getElementById("stat-top-language");
  const subtitleEl = document.getElementById("analytics-subtitle");
  const unitEl = document.getElementById("analytics-unit");

  if (totalLocEl) totalLocEl.textContent = stats.totalLoc.toLocaleString();
  if (projectCountEl) projectCountEl.textContent = String(projectCount);

  const top = stats.breakdown[0];
  if (topLangEl) {
    topLangEl.textContent = top ? `${top.language} (${top.percentage.toFixed(1)}%)` : "—";
  }

  if (subtitleEl) {
    const sourceText =
      activeSourceMode === "github"
        ? `GitHub @${currentGithubHandle} repositories`
        : "visible project metadata";
    subtitleEl.textContent = `Calculated dynamically across ${projectCount} ${
      projectCount === 1 ? "project" : "projects"
    } from ${sourceText}.`;
  }

  if (unitEl) {
    unitEl.textContent =
      activeSourceMode === "github"
        ? "Unit: Estimated LOC (from GitHub bytes)"
        : "Unit: Lines of Code (LOC)";
  }
}

function renderD3PieChart(stats) {
  const container = document.getElementById("language-pie-chart");
  const readoutEl = document.getElementById("chart-hover-readout");
  const d3 = window.d3;
  if (!container) return;

  if (!d3) {
    container.textContent = "Chart library loading unavailable.";
    return;
  }

  d3.select(container).selectAll("*").remove();

  if (stats.breakdown.length === 0 || stats.totalLoc === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "small text-body-secondary";
    emptyMsg.textContent = "No language metadata available for this filter.";
    container.appendChild(emptyMsg);
    return;
  }

  const size = 260;
  const radius = size / 2 - 14;
  const innerRadius = radius * 0.56;

  const svg = d3
    .select(container)
    .append("svg")
    .attr("viewBox", `0 0 ${size} ${size}`)
    .append("g")
    .attr("transform", `translate(${size / 2}, ${size / 2})`);

  const pie = d3
    .pie()
    .value((d) => d.lines)
    .sort(null);

  const arcDefault = d3.arc().innerRadius(innerRadius).outerRadius(radius);
  const arcExpanded = d3.arc().innerRadius(innerRadius).outerRadius(radius + 8);
  const arcsData = pie(stats.breakdown);

  const centerValue = svg
    .append("text")
    .attr("class", "pie-center-value")
    .attr("text-anchor", "middle")
    .attr("dy", "-0.1em")
    .text(stats.totalLoc.toLocaleString());

  const centerLabel = svg
    .append("text")
    .attr("class", "pie-center-label")
    .attr("text-anchor", "middle")
    .attr("dy", "1.4em")
    .text("Total LOC");

  const slices = svg
    .selectAll("path.pie-slice")
    .data(arcsData)
    .enter()
    .append("path")
    .attr("class", "pie-slice")
    .attr("d", arcDefault)
    .attr("fill", (d) => d.data.color)
    .attr("stroke", "var(--surface)")
    .attr("stroke-width", 2.5)
    .attr("tabindex", 0)
    .attr(
      "aria-label",
      (d) =>
        `${d.data.language}: ${d.data.lines.toLocaleString()} lines of code (${d.data.percentage.toFixed(1)}%)`
    );

  const setActiveLanguage = (languageName) => {
    const match = stats.breakdown.find((item) => item.language === languageName);

    slices
      .attr("d", (d) => (d.data.language === languageName ? arcExpanded(d) : arcDefault(d)))
      .style("opacity", (d) => (!languageName || d.data.language === languageName ? 1 : 0.45));

    document.querySelectorAll("#language-table-body tr").forEach((row) => {
      row.classList.toggle("is-highlighted", row.dataset.language === languageName);
    });

    document.querySelectorAll(".repo-skill-badge").forEach((badge) => {
      const isMatch = badge.dataset.language === languageName;
      badge.classList.toggle("is-highlighted", isMatch);
      badge.setAttribute("aria-pressed", String(Boolean(pinnedLanguage && isMatch)));
    });

    if (match) {
      centerValue.text(match.lines.toLocaleString());
      centerLabel.text(`${match.language} · ${match.percentage.toFixed(1)}%`);
      if (readoutEl) {
        readoutEl.textContent = `${match.language}: ${match.lines.toLocaleString()} LOC (${match.percentage.toFixed(1)}%)`;
      }
    } else {
      centerValue.text(stats.totalLoc.toLocaleString());
      centerLabel.text("Total LOC");
      if (readoutEl) {
        readoutEl.textContent =
          "Hover or click a slice, table row, or skill badge to inspect exact LOC.";
      }
    }
  };

  sliceHighlightHandler = setActiveLanguage;

  slices
    .on("mouseenter focus", (_event, d) => {
      if (!pinnedLanguage) setActiveLanguage(d.data.language);
    })
    .on("mouseleave blur", () => {
      if (!pinnedLanguage) setActiveLanguage(null);
    })
    .on("click", (_event, d) => {
      pinnedLanguage = pinnedLanguage === d.data.language ? null : d.data.language;
      setActiveLanguage(pinnedLanguage);
    });
}

function renderLanguageTable(stats) {
  const tbody = document.getElementById("language-table-body");
  if (!tbody) return;

  tbody.innerHTML = "";

  if (stats.breakdown.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 3;
    td.textContent = "No language statistics available.";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  stats.breakdown.forEach((item) => {
    const tr = document.createElement("tr");
    tr.dataset.language = item.language;
    tr.tabIndex = 0;

    const langTd = document.createElement("td");
    const wrap = document.createElement("span");
    wrap.className = "d-inline-flex align-items-center gap-2 fw-semibold";

    const swatch = document.createElement("span");
    swatch.className = "lang-swatch";
    swatch.style.backgroundColor = item.color;
    swatch.setAttribute("aria-hidden", "true");

    const name = document.createElement("span");
    name.textContent = item.language;

    wrap.appendChild(swatch);
    wrap.appendChild(name);
    langTd.appendChild(wrap);

    const linesTd = document.createElement("td");
    linesTd.className = "text-end num-col";
    linesTd.textContent = item.lines.toLocaleString();

    const shareTd = document.createElement("td");
    shareTd.className = "text-end num-col";
    shareTd.textContent = `${item.percentage.toFixed(1)}%`;

    tr.appendChild(langTd);
    tr.appendChild(linesTd);
    tr.appendChild(shareTd);

    tr.addEventListener("mouseenter", () => {
      if (!pinnedLanguage) sliceHighlightHandler?.(item.language);
    });
    tr.addEventListener("focus", () => {
      if (!pinnedLanguage) sliceHighlightHandler?.(item.language);
    });
    tr.addEventListener("mouseleave", () => {
      if (!pinnedLanguage) sliceHighlightHandler?.(null);
    });
    tr.addEventListener("blur", () => {
      if (!pinnedLanguage) sliceHighlightHandler?.(null);
    });
    tr.addEventListener("click", () => {
      pinnedLanguage = pinnedLanguage === item.language ? null : item.language;
      sliceHighlightHandler?.(pinnedLanguage);
    });

    tbody.appendChild(tr);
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
  const liveEl = document.getElementById("modal-live-link");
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
    if (liveEl) {
      if (project.liveUrl) {
        liveEl.href = project.liveUrl;
        liveEl.hidden = false;
      } else {
        liveEl.href = "#";
        liveEl.hidden = true;
      }
    }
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
