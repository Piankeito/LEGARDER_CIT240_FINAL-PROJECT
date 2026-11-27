/**
 * CIT 240 Personal Portfolio — Vanilla JavaScript Interactivity
 * Handles mobile menu toggle, smooth scrolling, active section tracking,
 * Light/Dark theme persistence, project category filtering, interactive
 * live demo modal, email copy, and contact form validation.
 */

const PROJECT_DETAILS = {
  looma: {
    kicker: "Open Source · CLI & Tooling · 2026",
    title: "Looma CLI — Git Commit & Changelog Linter",
    image: "./assets/project1.svg",
    imageAlt: "Looma CLI terminal commit validation screenshot",
    description:
      "A Python CLI tool built to enforce Conventional Commits across collaborative student repositories. Automatically verifies commit subjects, flags missing scopes, and generates structured Markdown release notes.",
    stack: "Python · Click · Git · Pytest",
    githubUrl: "https://github.com/piankatelegarde/looma-cli",
    demoType: "commit-linter",
  },
  harbordb: {
    kicker: "Open Source · Web Systems · 2026",
    title: "HarborDB — Lightweight MySQL Schema Visualizer",
    image: "./assets/project2.svg",
    imageAlt: "HarborDB entity relationship diagrammer screenshot",
    description:
      "Client-side SQL DDL visualizer tailored for database courses. Parses CREATE TABLE statements into interactive entity relationship cards with primary and foreign key inspection.",
    stack: "JavaScript · HTML5 · PHP · MySQL",
    githubUrl: "https://github.com/piankatelegarde/harbordb",
    demoType: "schema-inspector",
  },
  transit: {
    kicker: "Web Systems · CIT 240 Capstone · 2026",
    title: "Iloilo Campus Transit & Schedule Board",
    image: "./assets/project3.svg",
    imageAlt: "Iloilo Campus Transit Board route schedule screenshot",
    description:
      "Mobile-first commuter timetable connecting WVSU Main Campus, La Paz, and Jaro routes. Designed with offline-friendly JSON route data, tabular schedules, and accessible keyboard navigation.",
    stack: "HTML5 · CSS3 Grid · Vanilla JS · JSON",
    githubUrl: "https://github.com/piankatelegarde/iloilo-campus-transit",
    demoType: "transit-board",
  },
  docuforge: {
    kicker: "Open Source · CLI & Tooling · 2025",
    title: "DocuForge — Markdown-to-Static-Site Builder",
    image: "./assets/project4.svg",
    imageAlt: "DocuForge Markdown static site generator screenshot",
    description:
      "Minimal static documentation builder converting local Markdown lab notes into semantic HTML5 websites with zero client runtime overhead and automated GitHub Pages output.",
    stack: "Node.js · Vanilla JS · Docker · GitHub Actions",
    githubUrl: "https://github.com/piankatelegarde/docuforge",
    demoType: "markdown-preview",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  initImageFallbacks();
  initThemeToggle();
  initMobileNavigation();
  initSmoothScrollAndActiveNav();
  initProjectFilters();
  initProjectModal();
  initEmailCopy();
  initContactForm();
});

/* 1. Resilient Image Fallbacks */
function initImageFallbacks() {
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    img.addEventListener("error", () => {
      const parent = img.closest(".portrait-frame, .project-media");
      if (parent) {
        parent.classList.add("is-broken");
      }
      img.style.display = "none";
    });
  });
}

/* 2. Light / Dark Theme Toggle */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const label = document.getElementById("theme-label");
  if (!toggleBtn || !label) return;

  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    root.classList.toggle("dark", isDark);
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
    label.textContent = isDark ? "Light Mode" : "Dark Mode";
  };

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  toggleBtn.addEventListener("click", () => {
    const nextTheme = root.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

/* 3. Responsive Mobile Navigation Menu */
function initMobileNavigation() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    drawer.hidden = !isOpen;
  };

  toggleBtn.addEventListener("click", () => {
    const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768 && !drawer.hidden) {
      setOpen(false);
    }
  });
}

/* 4. Smooth Scrolling & Active Section Indicator */
function initSmoothScrollAndActiveNav() {
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = ["about", "skills", "projects", "showcase", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    if (anchor.hasAttribute("data-open-project")) return;
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const matches = link.getAttribute("href") === `#${activeId}`;
              link.classList.toggle("is-active", matches);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* 5. Interactive Project Category Filter */
function initProjectFilters() {
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const statusEl = document.getElementById("filter-status");
  if (filterButtons.length === 0 || cards.length === 0) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      let visibleCount = 0;
      cards.forEach((card) => {
        const categories = (card.dataset.categories || "").split(" ");
        const shouldShow = selected === "all" || categories.includes(selected);
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      if (statusEl) {
        statusEl.textContent = `Showing ${visibleCount} of ${cards.length} projects`;
      }
    });
  });
}

/* 6. Interactive Project Lightbox & Live Demo Modal */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const dismissBtn = document.getElementById("modal-dismiss");
  const kickerEl = document.getElementById("modal-kicker");
  const titleEl = document.getElementById("modal-title");
  const imageEl = document.getElementById("modal-image");
  const descEl = document.getElementById("modal-description");
  const stackEl = document.getElementById("modal-stack");
  const githubEl = document.getElementById("modal-github-link");
  const demoBox = document.getElementById("interactive-demo-box");

  if (!modal || !closeBtn || !dismissBtn || !demoBox) return;

  let lastTrigger = null;

  const renderInteractiveDemo = (demoType) => {
    demoBox.innerHTML = "";

    if (demoType === "commit-linter") {
      demoBox.innerHTML = `
        <span class="demo-box-label">Interactive Demo: Test a Conventional Commit Message</span>
        <div class="demo-controls">
          <input type="text" class="demo-input" id="demo-commit-input" value="feat(nav): add responsive mobile drawer" aria-label="Commit message to lint" />
          <button type="button" class="btn btn--primary" id="demo-commit-run">Lint Commit</button>
        </div>
        <div class="demo-output" id="demo-commit-output">PASS · Valid type "feat" with scope "(nav)"</div>
      `;
      const input = document.getElementById("demo-commit-input");
      const runBtn = document.getElementById("demo-commit-run");
      const output = document.getElementById("demo-commit-output");
      const checkCommit = () => {
        const value = (input.value || "").trim();
        const pattern = /^(feat|fix|docs|style|refactor|test|chore)(\([a-z0-9-]+\))?:\s.{4,}$/;
        if (pattern.test(value)) {
          output.textContent = `PASS · Conventional commit verified: "${value}"`;
        } else {
          output.textContent =
            'WARN · Expected format "type(scope): short summary" (e.g., feat(ui): add dark mode)';
        }
      };
      runBtn.addEventListener("click", checkCommit);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          checkCommit();
        }
      });
      return;
    }

    if (demoType === "schema-inspector") {
      demoBox.innerHTML = `
        <span class="demo-box-label">Interactive Demo: Inspect Relational Table DDL</span>
        <div class="demo-controls">
          <button type="button" class="btn btn--secondary" data-table="contributors">contributors</button>
          <button type="button" class="btn btn--secondary" data-table="repositories">repositories</button>
          <button type="button" class="btn btn--secondary" data-table="pull_requests">pull_requests</button>
        </div>
        <div class="demo-output" id="demo-schema-output">CREATE TABLE repositories (\n  repo_id INT PRIMARY KEY,\n  owner_id INT REFERENCES contributors(id),\n  license ENUM('MIT','GPL')\n);</div>
      `;
      const schemas = {
        contributors:
          "CREATE TABLE contributors (\n  id INT PRIMARY KEY,\n  github_handle VARCHAR(64) NOT NULL,\n  email VARCHAR(120) UNIQUE\n);",
        repositories:
          "CREATE TABLE repositories (\n  repo_id INT PRIMARY KEY,\n  owner_id INT REFERENCES contributors(id),\n  license ENUM('MIT','GPL')\n);",
        pull_requests:
          "CREATE TABLE pull_requests (\n  pr_id INT PRIMARY KEY,\n  author_id INT REFERENCES contributors(id),\n  branch_name VARCHAR(80)\n);",
      };
      const out = document.getElementById("demo-schema-output");
      demoBox.querySelectorAll("[data-table]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const table = btn.getAttribute("data-table");
          out.textContent = schemas[table] || "";
        });
      });
      return;
    }

    if (demoType === "transit-board") {
      demoBox.innerHTML = `
        <span class="demo-box-label">Interactive Demo: Filter WVSU Campus Routes</span>
        <div class="demo-controls">
          <button type="button" class="btn btn--secondary" data-route="all">All Routes</button>
          <button type="button" class="btn btn--secondary" data-route="lapaz">La Paz Loop</button>
          <button type="button" class="btn btn--secondary" data-route="jaro">Jaro Liko</button>
        </div>
        <div class="demo-output" id="demo-transit-output">R-04 La Paz — City Proper (Every 8 min · PHP 13.00)\nR-10 Jaro Liko — WVSU Gate 1 (Every 10 min · PHP 13.00)</div>
      `;
      const out = document.getElementById("demo-transit-output");
      const routes = {
        all: "R-04 La Paz — City Proper (Every 8 min · PHP 13.00)\nR-10 Jaro Liko — WVSU Gate 1 (Every 10 min · PHP 13.00)",
        lapaz: "R-04 La Paz — City Proper · Next departure from WVSU Gate 1: 07:15 AM · Fare: PHP 13.00",
        jaro: "R-10 Jaro Liko — WVSU Gate 1 · Next departure from Jaro Plaza: 07:22 AM · Fare: PHP 13.00",
      };
      demoBox.querySelectorAll("[data-route]").forEach((btn) => {
        btn.addEventListener("click", () => {
          out.textContent = routes[btn.getAttribute("data-route")] || "";
        });
      });
      return;
    }

    demoBox.innerHTML = `
      <span class="demo-box-label">Interactive Demo: Compile Markdown Heading to Semantic HTML5</span>
      <div class="demo-controls">
        <input type="text" class="demo-input" id="demo-md-input" value="## CIT 240 Deployment Guide" aria-label="Markdown heading input" />
        <button type="button" class="btn btn--primary" id="demo-md-run">Compile HTML</button>
      </div>
      <div class="demo-output" id="demo-md-output">&lt;h2 id="cit-240-deployment-guide"&gt;CIT 240 Deployment Guide&lt;/h2&gt;</div>
    `;
    const mdInput = document.getElementById("demo-md-input");
    const mdRun = document.getElementById("demo-md-run");
    const mdOut = document.getElementById("demo-md-output");
    const compileMd = () => {
      const raw = (mdInput.value || "").trim();
      const text = raw.replace(/^#+\s*/, "") || "Untitled Section";
      const level = Math.min(Math.max((raw.match(/^#+/) || ["##"])[0].length, 1), 3);
      const slug = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      mdOut.textContent = `<h${level} id="${slug}">${text}</h${level}>`;
    };
    mdRun.addEventListener("click", compileMd);
  };

  const openModal = (projectId, trigger) => {
    const project = PROJECT_DETAILS[projectId];
    if (!project) return;
    lastTrigger = trigger || null;

    kickerEl.textContent = project.kicker;
    titleEl.textContent = project.title;
    imageEl.src = project.image;
    imageEl.alt = project.imageAlt;
    descEl.textContent = project.description;
    stackEl.textContent = project.stack;
    githubEl.href = project.githubUrl;

    renderInteractiveDemo(project.demoType);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll("[data-open-project]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const projectId = trigger.getAttribute("data-open-project");
      openModal(projectId, trigger);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  dismissBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

/* 7. One-Click Email Copy */
function initEmailCopy() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-email") || "";
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      }
      copyBtn.textContent = "Email Copied";
      window.setTimeout(() => {
        copyBtn.textContent = "Copy Email";
      }, 2000);
    } catch {
      copyBtn.textContent = email;
    }
  });
}

/* 8. Client-Side Contact Form Validation */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("sender-name");
    const emailInput = document.getElementById("sender-email");
    const messageInput = document.getElementById("sender-message");

    const name = (nameInput?.value || "").trim();
    const email = (emailInput?.value || "").trim();
    const message = (messageInput?.value || "").trim();

    feedback.classList.remove("is-success", "is-error");

    if (!name || !email || !message) {
      feedback.classList.add("is-error");
      feedback.textContent = "Please complete your name, email address, and message.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.classList.add("is-error");
      feedback.textContent = "Please enter a valid email address.";
      emailInput?.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    const mailtoHref = `mailto:piankate.legarde@wvsu.edu.ph?subject=${subject}&body=${body}`;

    feedback.classList.add("is-success");
    feedback.textContent = `Message ready for ${name}. `;
    const mailtoLink = document.createElement("a");
    mailtoLink.href = mailtoHref;
    mailtoLink.className = "contact-link";
    mailtoLink.textContent = "Open in email client";
    feedback.appendChild(mailtoLink);
    feedback.appendChild(document.createTextNode("."));
    form.reset();
  });
}
