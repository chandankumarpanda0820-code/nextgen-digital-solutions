/* =========================================
   NGDS FOUNDER PAGE
   Dynamic Content + Animation System
========================================= */

document.addEventListener("DOMContentLoaded", loadFounderData);


/* =========================================
   LOAD JSON
========================================= */

async function loadFounderData() {
  try {
    const response = await fetch("/assets/data/founder.json");

    if (!response.ok) {
      throw new Error(`Founder JSON error: ${response.status}`);
    }

    const data = await response.json();

    renderFounderIntro(data);
    renderFounderCredentials(data);
    renderFounderSocials(data);
    renderFounderAbout(data);
    renderFounderTechStack(data);
    renderFounderVision(data);
    renderFounderPhilosophy(data);
    renderFounderOrganisation(data);
    renderFounderContact(data);

    requestAnimationFrame(() => {
      initFounderAnimations();
      initFounderCounters();
      document.querySelector(".founder-hero")?.classList.add("is-loaded");
    });

  } catch (error) {
    console.error("NGDS Founder Page:", error);
  }
}


/* =========================================
   HELPERS
========================================= */

function founderEscape(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function founderSafeUrl(value = "") {
  try {
    const url = new URL(value, window.location.origin);

    if (!["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) {
      return "#";
    }

    return founderEscape(url.href);
  } catch {
    return "#";
  }
}


/* =========================================
   HERO INTRO
========================================= */

function renderFounderIntro(data) {
  const element = document.getElementById("founderIntro");

  if (element && data.intro) {
    element.textContent = data.intro;
  }
}


/* =========================================
   CREDENTIALS
========================================= */

function renderFounderCredentials(data) {
  const container = document.getElementById("founderCredentials");

  if (!container || !Array.isArray(data.credentials)) return;

  container.innerHTML = data.credentials.map(item => `
    <div class="founder-credential">
      <i class="bi ${founderEscape(item.icon)}"></i>
      <span>${founderEscape(item.title)}</span>
    </div>
  `).join("");
}


/* =========================================
   SOCIAL LINKS
========================================= */

function renderFounderSocials(data) {
  const container = document.getElementById("founderSocials");

  if (!container || !Array.isArray(data.socialLinks)) return;

  container.innerHTML = data.socialLinks.map(item => `
    <a
      href="${founderSafeUrl(item.url)}"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="${founderEscape(item.title)}">

      <i class="bi ${founderEscape(item.icon)}"></i>
      <span>${founderEscape(item.title)}</span>
      <i class="bi bi-arrow-up-right"></i>

    </a>
  `).join("");
}


/* =========================================
   ABOUT
========================================= */

function renderFounderAbout(data) {
  const heading = document.getElementById("aboutHeading");
  const paragraph = document.getElementById("aboutText");
  const description = document.getElementById("aboutDescription");

  if (heading && data.about?.heading) {
    heading.textContent = data.about.heading;
  }

  if (paragraph && data.about?.paragraph) {
    paragraph.textContent = data.about.paragraph;
  }

  if (description && data.about?.description) {
    description.textContent = data.about.description;
  }
}


/* =========================================
   TECH STACK
========================================= */

function renderFounderTechStack(data) {
  const container = document.getElementById("founderTechStack");

  if (!container || !Array.isArray(data.techStack)) return;

  container.innerHTML = data.techStack.map(technology => `
    <span>${founderEscape(technology)}</span>
  `).join("");
}


/* =========================================
   VISION
========================================= */

function renderFounderVision(data) {
  const heading = document.getElementById("visionHeading");
  const description = document.getElementById("visionText");

  if (heading && data.vision?.heading) {
    heading.textContent = data.vision.heading;
  }

  if (description && data.vision?.description) {
    description.textContent = data.vision.description;
  }
}


/* =========================================
   PHILOSOPHY
========================================= */

function renderFounderPhilosophy(data) {
  const container = document.getElementById("founderPhilosophy");

  if (!container || !Array.isArray(data.philosophy)) return;

  container.innerHTML = data.philosophy.map(item => `
    <article class="founder-philosophy-card">

      <span class="founder-card-number">
        ${founderEscape(item.number)}
      </span>

      <h3>${founderEscape(item.title)}</h3>

      <p>${founderEscape(item.description)}</p>

      <span class="founder-card-arrow">
        <i class="bi bi-arrow-up-right"></i>
      </span>

    </article>
  `).join("");
}


/* =========================================
   ORGANISATION
========================================= */

function renderFounderOrganisation(data) {
  const description = document.getElementById("organisationDescription");
  const container = document.getElementById("founderStats");

  if (description && data.organisation?.description) {
    description.textContent = data.organisation.description;
  }

  if (!container || !Array.isArray(data.organisation?.stats)) return;

  container.innerHTML = data.organisation.stats.map(item => `
    <div class="founder-stat">
      <strong data-count="${founderEscape(item.number)}">
        ${founderEscape(item.number)}
      </strong>
      <span>${founderEscape(item.label)}</span>
    </div>
  `).join("");
}


/* =========================================
   CONTACT
========================================= */

function renderFounderContact(data) {
  const container = document.getElementById("founderContactList");

  if (!container || !Array.isArray(data.contact)) return;

  container.innerHTML = data.contact.map(item => `
    <a
      class="founder-contact-item"
      href="${founderSafeUrl(item.url)}"
      ${/^https?:/i.test(item.url) ? 'target="_blank" rel="noopener noreferrer"' : ""}>

      <i class="bi ${founderEscape(item.icon)}"></i>

      <span>
        <small>${founderEscape(item.label)}</small>
        <strong>${founderEscape(item.value)}</strong>
      </span>

      <i class="bi bi-arrow-up-right"></i>

    </a>
  `).join("");
}


/* =========================================
   SCROLL REVEAL
========================================= */

function initFounderAnimations() {
  const elements = document.querySelectorAll(`
    .founder-section,
    .founder-developer,
    .founder-vision,
    .founder-organisation,
    .founder-final-cta,
    .founder-philosophy-card,
    .founder-stat,
    .founder-contact-item
  `);

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  elements.forEach((element, index) => {
    element.classList.add("founder-reveal");

    if (
      element.classList.contains("founder-philosophy-card") ||
      element.classList.contains("founder-stat") ||
      element.classList.contains("founder-contact-item")
    ) {
      element.style.setProperty(
        "--reveal-delay",
        `${(index % 4) * 100}ms`
      );
    }

    observer.observe(element);
  });
}


/* =========================================
   NUMBER COUNTERS
========================================= */

function initFounderCounters() {
  const counters = document.querySelectorAll("[data-count]");

  if (!counters.length) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number(element.dataset.count);

      if (!Number.isFinite(target)) return;

      const duration = 1300;
      const startTime = performance.now();
      const digits = element.dataset.count.length;

      function updateCounter(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(target * eased);

        element.textContent = String(current).padStart(digits, "0");

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          element.textContent = element.dataset.count;
        }
      }

      requestAnimationFrame(updateCounter);
      currentObserver.unobserve(element);
    });
  }, {
    threshold: 0.5
  });

  counters.forEach(counter => observer.observe(counter));
}