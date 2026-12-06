const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const filterButtons = [...document.querySelectorAll(".filter-button")];
const projectCards = [...document.querySelectorAll(".project-card")];
const projectDialog = document.querySelector(".project-dialog");
const projectDetails = {
  "sales-pipeline": {
    category: "Data engineering · 2026",
    title: "Sales ETL Data Pipeline",
    description: "An end-to-end sales data pipeline organized around the Bronze, Silver, and Gold medallion architecture. Schema-driven ingestion and reusable Spark DataFrame components bring sales, customer, product, and store data through validation and transformation into analytics-ready layers.",
    stack: ["Apache Spark", "Scala", "SQL", "Medallion architecture", "Data quality"]
  },
  "market-segmentation": {
    category: "AI & machine learning",
    title: "Advanced Market Segmentation",
    description: "A deep-clustering project exploring how unsupervised learning can reveal meaningful customer groups from shopping behavior and support more focused marketing insights.",
    stack: ["Python", "Deep clustering", "Unsupervised learning", "Customer analytics"]
  },
  journal: {
    category: "Full-stack · AI-assisted",
    title: "AI Journal Management",
    description: "A journal management experience for material-science research, with a Django backend, React interface, role-based access for distinct user groups, and an AI chatbot to help people navigate journal-related workflows.",
    stack: ["Python", "Django", "React", "SQLite", "RBAC", "AI chatbot"]
  },
  "issue-tracker": {
    category: "Backend engineering",
    title: "Issue Tracking & Test Management System",
    description: "A modular Python backend for creating, assigning, tracking, and reporting issues. Authentication, role-based permissions, unit testing, and structured defect workflows support a maintainable team tool.",
    stack: ["Python", "REST APIs", "Object-oriented design", "RBAC", "Unit testing"]
  },
  "gesture-game": {
    category: "Computer vision",
    title: "Gesture Showdown",
    description: "A webcam-controlled rock-paper-scissors game that recognizes hand gestures in real time with OpenCV, compares the player’s move with the computer, and returns immediate feedback.",
    stack: ["Python", "OpenCV", "Computer vision", "Real-time interaction"]
  }
};

function setMenuOpen(isOpen) {
  if (!menuToggle || !siteNav) return;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  siteNav.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
}

menuToggle?.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach((card) => {
      const categories = card.dataset.category?.split(/\s+/) ?? [];
      const visible = filter === "all" || categories.includes(filter);
      card.classList.toggle("is-hidden", !visible);
      if (visible) visibleCount += 1;
    });
    const status = document.querySelector(".filter-status");
    if (status) status.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}.`;
  });
});

projectCards.forEach((card) => {
  const button = card.querySelector(".project-open");
  button?.addEventListener("click", () => {
    const detail = projectDetails[card.dataset.project];
    if (!detail || !projectDialog) return;
    projectDialog.querySelector(".dialog-kicker").textContent = detail.category;
    projectDialog.querySelector("#dialog-title").textContent = detail.title;
    projectDialog.querySelector(".dialog-description").textContent = detail.description;
    const stack = projectDialog.querySelector(".dialog-stack");
    stack.replaceChildren(...detail.stack.map((item) => {
      const tag = document.createElement("span");
      tag.textContent = item;
      return tag;
    }));
    projectDialog.showModal();
  });
});

projectDialog?.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

const progressBar = document.querySelector("#scroll-progress");
const updateProgress = () => {
  if (!progressBar) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progressBar.style.width = `${progress}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const revealElements = document.querySelectorAll(
  ".section-kicker, .section-title, .principle-card, .timeline-item, .project-card, .toolkit-group, .education-degree, .education-small"
);
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
    revealObserver.observe(element);
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.hash === `#${entry.target.id}`;
        if (active) link.classList.add("is-current");
        else link.classList.remove("is-current");
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
}
