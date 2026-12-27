const projects = {
  ayurvedic: {
    category: "01 / SEARCH EXPERIENCE",
    title: "Ayurvedic Search Engine",
    description: "A responsive web app for finding predefined Ayurvedic remedies by symptom or disease.",
    problem: "People should be able to find relevant remedies by entering a symptom or condition instead of browsing a long static list.",
    build: "Added type-ahead suggestions and dynamically filtered a predefined remedies dataset as the search input changes.",
    learning: "Practiced responsive interface design, client-side search, autocomplete behavior, and filtering over a predefined dataset.",
    tools: ["HTML", "CSS", "JavaScript"],
    repository: "https://github.com/Shrutikadubey/ayurvedic_search_engine"
  },
  jobs: {
    category: "02 / HACKATHON PROJECT",
    title: "Job Search Engine",
    description: "A multi-page frontend job-search experience built as a hackathon project.",
    problem: "Create a clear path through job discovery and the surrounding account and login flows in one website.",
    build: "Built Home, Find Jobs, About, Account, Login, and Trial pages, with JavaScript functionality and navigation between pages.",
    learning: "Practiced semantic page structure, CSS layouts, and stitching several frontend screens into one consistent experience.",
    tools: ["HTML", "CSS", "JavaScript"],
    repository: "https://github.com/Shrutikadubey/job_search_engine"
  },
  chatbot: {
    category: "03 / CONVERSATIONAL APP",
    title: "Food Delivery Chatbot",
    description: "A chatbot-based ordering app that connects conversational requests to order processing and storage.",
    problem: "Let people build and track a food order through a conversational flow while keeping order information available to the backend.",
    build: "Connected Dialogflow intents to a FastAPI webhook, Python order logic, and MySQL. The documented flows cover adding or removing items, checkout, order IDs, totals, and status lookup.",
    learning: "Practiced connecting a conversational interface with API routes, backend logic, and relational data.",
    tools: ["Python", "FastAPI", "Dialogflow", "MySQL"],
    repository: "https://github.com/Shrutikadubey/food_delivery_chatbot"
  },
  wellbeing: {
    category: "04 / SUPPORT PLATFORM",
    title: "Wellbeing & Mood Tracker",
    description: "A support-platform project bringing mood journaling and routes to support into one experience.",
    problem: "Make common support tools easier to find in one place, from journaling and resources to counselor access.",
    build: "The repository describes anonymous profiles, counselor matching, appointment booking, a mood journal with trend charts, resource articles, and session history.",
    learning: "Considered how to organize several sensitive, personal workflows in a single product without making clinical claims.",
    tools: ["Product flows", "Mood journaling", "Counselor matching"],
    repository: "https://github.com/Shrutikadubey/Online-Mental-Health-Support-and-Mood-Tracking-Platform-"
  }
};

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const projectDialog = document.querySelector(".project-dialog");
const projectRepository = document.querySelector("#dialog-repository");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector("span");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

const readSavedTheme = () => {
  try {
    return window.localStorage.getItem("portfolio-theme");
  } catch (error) {
    console.warn("Could not read the saved theme preference.", error);
    return null;
  }
};

const applyTheme = (theme, save = false) => {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeColorMeta.setAttribute("content", isDark ? "#171916" : "#f3f2ed");

  if (save) {
    try {
      window.localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    } catch (error) {
      console.warn("Could not save the theme preference.", error);
    }
  }
};

const savedTheme = readSavedTheme();
const initialTheme = savedTheme === "dark" || savedTheme === "light"
  ? savedTheme
  : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(initialTheme);
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme, true);
});

document.querySelector("#year").textContent = new Date().getFullYear();

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    projectCards.forEach((card) => {
      const isVisible = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !isVisible);
    });
  });
});

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.closest(".project-card").dataset.project];
    if (!project) return;
    document.querySelector("#dialog-kicker").textContent = project.category;
    document.querySelector("#dialog-title").textContent = project.title;
    document.querySelector("#dialog-description").textContent = project.description;
    document.querySelector("#dialog-problem").textContent = project.problem;
    document.querySelector("#dialog-build").textContent = project.build;
    document.querySelector("#dialog-learning").textContent = project.learning;
    projectRepository.href = project.repository;
    const tools = document.querySelector("#dialog-tools");
    tools.replaceChildren(...project.tools.map((tool) => {
      const tag = document.createElement("span");
      tag.textContent = tool;
      return tag;
    }));
    projectDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  siteNav.classList.toggle("is-open", !isOpen);
});
siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  });
});

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

const navLinks = new Map(
  [...siteNav.querySelectorAll('a[href^="#"]')].map((link) => [link.hash.slice(1), link])
);
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link, id) => {
        const isCurrent = id === entry.target.id;
        link.classList.toggle("is-current", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-34% 0px -55% 0px" });
  document.querySelectorAll("main > section[id]").forEach((section) => sectionObserver.observe(section));
}

let scrollTicking = false;
const updateScrollEffects = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  document.documentElement.style.setProperty("--page-progress", String(progress));
  const heroArt = document.querySelector(".hero-art");
  if (heroArt && !prefersReducedMotion) {
    heroArt.style.setProperty("--scroll-shift", `${Math.min(window.scrollY * 0.045, 26)}px`);
  }
  scrollTicking = false;
};
window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(updateScrollEffects);
}, { passive: true });
updateScrollEffects();

if (finePointer && !prefersReducedMotion) {
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");
  let pointerX = -100;
  let pointerY = -100;
  let ringX = pointerX;
  let ringY = pointerY;
  let cursorFrame;

  document.body.classList.add("has-custom-cursor");
  const moveCursor = () => {
    ringX += (pointerX - ringX) * 0.18;
    ringY += (pointerY - ringY) * 0.18;
    cursorDot.style.transform = `translate3d(${pointerX - 4.5}px, ${pointerY - 4.5}px, 0)`;
    cursorRing.style.transform = `translate3d(${ringX - 19}px, ${ringY - 19}px, 0)`;
    if (Math.abs(pointerX - ringX) > 0.1 || Math.abs(pointerY - ringY) > 0.1) {
      cursorFrame = window.requestAnimationFrame(moveCursor);
    } else {
      cursorFrame = undefined;
    }
  };
  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (cursorFrame === undefined) cursorFrame = window.requestAnimationFrame(moveCursor);
  }, { passive: true });
  document.addEventListener("pointerover", (event) => {
    const target = event.target.closest("a, button");
    if (!target) return;
    cursorRing.classList.add("is-hovering");
    cursorRing.dataset.label = target.matches(".project-open") ? "VIEW" : "";
  });
  document.addEventListener("pointerout", (event) => {
    if (!event.target.closest("a, button")) return;
    const nextTarget = event.relatedTarget instanceof Element ? event.relatedTarget.closest("a, button") : null;
    if (nextTarget) return;
    cursorRing.classList.remove("is-hovering");
    cursorRing.removeAttribute("data-label");
  });
  document.addEventListener("pointerdown", () => cursorRing.classList.add("is-clicking"));
  document.addEventListener("pointerup", () => cursorRing.classList.remove("is-clicking"));

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--card-tilt-x", `${x * 5}deg`);
      card.style.setProperty("--card-tilt-y", `${y * -5}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--card-tilt-x");
      card.style.removeProperty("--card-tilt-y");
    });
  });

  const heroArt = document.querySelector(".hero-art");
  heroArt.addEventListener("pointermove", (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroArt.style.setProperty("--art-tilt-x", `${x * 5}deg`);
    heroArt.style.setProperty("--art-tilt-y", `${y * -5}deg`);
  });
  heroArt.addEventListener("pointerleave", () => {
    heroArt.style.removeProperty("--art-tilt-x");
    heroArt.style.removeProperty("--art-tilt-y");
  });
}
