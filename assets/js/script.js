
/* =========================================
   NGDS NAVIGATION SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const header = document.getElementById("ngdsHeader");
  const menuToggle = document.getElementById("ngdsMenuToggle");
  const navMenu = document.getElementById("ngdsNavMenu");
  const overlay = document.getElementById("ngdsMobileOverlay");
  const progress = document.getElementById("ngdsScrollProgress");

  if (!header || !menuToggle || !navMenu || !overlay) return;

  const navLinks = [...document.querySelectorAll(
    '.ngds-nav-links a[href^="#"], .ngds-nav-links .ngds-nav-link[href^="#"]'
  )];

  const dropdowns = document.querySelectorAll(".ngds-dropdown");

  /* MOBILE MENU */

  function openMenu() {
    navMenu.classList.add("active");
    overlay.classList.add("active");
    menuToggle.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");

    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    navMenu.classList.remove("active");
    overlay.classList.remove("active");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    document.body.style.overflow = "";

    dropdowns.forEach(dropdown => {
      dropdown.classList.remove("open");

      const button = dropdown.querySelector(".ngds-dropdown-toggle");
      if (button) button.setAttribute("aria-expanded", "false");
    });
  }

  menuToggle.addEventListener("click", () => {
    navMenu.classList.contains("active")
      ? closeMenu()
      : openMenu();
  });

  overlay.addEventListener("click", closeMenu);

  /* DROPDOWNS */

  dropdowns.forEach(dropdown => {

    const button = dropdown.querySelector(".ngds-dropdown-toggle");

    if (!button) return;

    button.addEventListener("click", () => {

      const isOpen = dropdown.classList.contains("open");

      dropdowns.forEach(item => {
        item.classList.remove("open");

        const itemButton = item.querySelector(".ngds-dropdown-toggle");
        if (itemButton) itemButton.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        dropdown.classList.add("open");
        button.setAttribute("aria-expanded", "true");
      }

    });

  });

  /* CLOSE DROPDOWN ON OUTSIDE CLICK */

  document.addEventListener("click", event => {

    if (!event.target.closest(".ngds-dropdown")) {
      dropdowns.forEach(dropdown => {
        dropdown.classList.remove("open");

        const button = dropdown.querySelector(".ngds-dropdown-toggle");
        if (button) button.setAttribute("aria-expanded", "false");
      });
    }

  });

  /* ESCAPE KEY */

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeMenu();
    }

  });

  /* SMOOTH NAVIGATION */

  navLinks.forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      closeMenu();

      const headerHeight = header.offsetHeight;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerHeight -
        12;

      window.scrollTo({
        top: targetPosition,
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "instant" : "smooth"
      });

      history.pushState(null, "", targetId);

    });

  });

  /* ACTIVE SECTION - SCROLL SPY */

  const sections = [...document.querySelectorAll(
    "main section[id], section[id]"
  )];

  function setActiveSection(id) {

    navLinks.forEach(link => {

      const isActive = link.getAttribute("href") === `#${id}`;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

    });

  }

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(entries => {

      const visibleSections = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) =>
          b.intersectionRatio - a.intersectionRatio
        );

      if (visibleSections.length) {
        setActiveSection(visibleSections[0].target.id);
      }

    }, {
      root: null,
      rootMargin: "-100px 0px -55% 0px",
      threshold: [0, 0.1, 0.25, 0.5, 0.75]
    });

    sections.forEach(section => sectionObserver.observe(section));

  }

  /* HEADER SCROLL EFFECT + PROGRESS */

  let ticking = false;

  function updateScrollEffects() {

    const scrollTop = window.scrollY;
    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    header.classList.toggle("scrolled", scrollTop > 30);

    if (progress) {
      const percentage = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

      progress.style.width = `${Math.min(percentage, 100)}%`;
    }

    ticking = false;
  }

  window.addEventListener("scroll", () => {

    if (!ticking) {
      window.requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }

  }, { passive: true });

  updateScrollEffects();

  /* RESPONSIVE MENU RESET */

  window.addEventListener("resize", () => {

    if (window.innerWidth > 1100) {
      closeMenu();
    }

  });

});



/* =========================================
   NGDS HERO - JSON + AJAX + SWIPER
========================================= */

document.addEventListener("DOMContentLoaded", async () => {
  const descriptionElement = document.getElementById("heroDescription");
  const slidesContainer = document.getElementById("heroServiceSlides");

  if (!descriptionElement || !slidesContainer) return;

  try {
    // Fetch API: JSON data load
    const response = await fetch("/assets/data/hero.json");

    if (!response.ok) {
      throw new Error("Hero content could not be loaded.");
    }

    const heroData = await response.json();

    // Dynamic description
    descriptionElement.textContent = heroData.description;

    // Dynamic service slides
    slidesContainer.innerHTML = heroData.services.map(service => `
      <div class="swiper-slide">
        <div class="hero-service-card">
          <div class="hero-service-card-icon">
            <i class="bi ${service.icon}"></i>
          </div>
          <h4>${service.title}</h4>
          <p>${service.description}</p>
        </div>
      </div>
    `).join("");

    // Initialize Swiper after JSON content loads
    if (typeof Swiper !== "undefined") {
      new Swiper(".hero-service-swiper", {
        slidesPerView: 1,
        spaceBetween: 14,
        loop: true,
        autoplay: {
          delay: 2800,
          disableOnInteraction: false
        },
        speed: 650,
        grabCursor: true
      });
    }

  } catch (error) {
    console.error("NGDS Hero Error:", error);

    descriptionElement.textContent =
      "We combine creativity, technology and strategy to build digital solutions that help businesses grow.";
  }

  // SweetAlert2: Discover our approach
  const exploreButton = document.querySelector(".hero-btn-secondary");

  if (exploreButton && typeof Swal !== "undefined") {
    exploreButton.addEventListener("contextmenu", (event) => {
      event.preventDefault();

      Swal.fire({
        title: "Our Digital Approach",
        text: "We understand your goals, plan the right strategy and build solutions focused on meaningful business growth.",
        icon: "info",
        confirmButtonText: "Let's Connect",
        confirmButtonColor: "#1769d2",
        background: "#ffffff",
        color: "#10213d"
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.hash = "contact";
        }
      });
    });
  }
});


if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 850,
    once: true,
    offset: 70
  });
}



/* =========================================
   NGDS ABOUT SECTION
   FETCH + JSON + SWIPER + SWEETALERT2
========================================= */

(() => {
  "use strict";

  const initNGDSAbout = async () => {

    const description = document.getElementById("aboutDescription");
    const valuesContainer = document.getElementById("ngdsCoreValues");
    const approachButton = document.getElementById("aboutApproachBtn");

    // Stop if About section is not available
    if (!description || !valuesContainer) return;

    let aboutData;

    try {
      // AJAX / Fetch API
      const response = await fetch("/assets/data/about.json");

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      aboutData = await response.json();

      // Load company introduction
      description.textContent = aboutData.description;

      // Generate Core Value cards
      valuesContainer.innerHTML = aboutData.values.map(value => `
        <div class="swiper-slide">
          <article class="ngds-value-card">

            <span class="ngds-value-number">
              ${value.number}
            </span>

            <div class="ngds-value-icon">
              <i class="bi ${value.icon}" aria-hidden="true"></i>
            </div>

            <h3>${value.title}</h3>

            <p>${value.description}</p>

          </article>
        </div>
      `).join("");

      // Initialize Core Values Swiper
      if (typeof Swiper !== "undefined") {

        new Swiper(".ngds-values-swiper", {
          slidesPerView: 1,
          spaceBetween: 16,
          speed: 650,
          grabCursor: true,
          watchOverflow: true,

          navigation: {
            nextEl: ".ngds-values-next",
            prevEl: ".ngds-values-prev"
          },

          pagination: {
            el: ".ngds-values-pagination",
            clickable: true
          },

          breakpoints: {
            576: {
              slidesPerView: 2,
              spaceBetween: 18
            },

            992: {
              slidesPerView: 3,
              spaceBetween: 20
            }
          }
        });

      } else {
        console.warn("NGDS About: Swiper library not found.");
      }

    } catch (error) {

      console.error("NGDS About loading error:", error);

      description.textContent =
        "NextGen Digital Solutions helps businesses build their digital presence through technology, creativity and strategic digital solutions.";

      valuesContainer.innerHTML = `
        <div class="swiper-slide">
          <article class="ngds-value-card">
            <div class="ngds-value-icon">
              <i class="bi bi-lightbulb"></i>
            </div>
            <h3>Innovation</h3>
            <p>We believe in creative thinking and meaningful digital experiences.</p>
          </article>
        </div>
      `;
    }

    // SweetAlert2 - Our Approach
    if (approachButton) {

      approachButton.addEventListener("click", () => {

        if (typeof Swal === "undefined") {
          alert("We understand your goals, plan the right strategy and build solutions focused on meaningful business growth.");
          return;
        }

        const approach = aboutData?.approach || {
          title: "Our Approach",
          text: "We understand your goals, plan the right strategy and build solutions focused on meaningful business growth."
        };

        Swal.fire({
          title: approach.title,
          text: approach.text,
          icon: "info",
          confirmButtonText: "Got It",
          confirmButtonColor: "#1769ff",
          background: "#ffffff",
          color: "#10213d",
          width: "480px",
          customClass: {
            popup: "ngds-about-popup",
            confirmButton: "ngds-about-popup-button"
          }
        });

      });

    }

  };

  // Initialize when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNGDSAbout);
  } else {
    initNGDSAbout();
  }

})();




/* =========================================
   NGDS SERVICES SECTION
   FETCH API + JSON + DYNAMIC CARDS
========================================= */

(() => {
  "use strict";

  const initNGDSServices = async () => {

    const servicesGrid = document.getElementById("ngdsServicesGrid");

    if (!servicesGrid) return;

    // Prevent HTML injection from dynamic text
    const escapeHTML = (value) => {
      return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]);
    };

    try {

      // Fetch services JSON
      const response = await fetch("/assets/data/services.json");

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data.services) || data.services.length === 0) {
        throw new Error("No services found.");
      }

      // Generate service cards
      servicesGrid.innerHTML = data.services.map((service) => {

        const number = escapeHTML(service.number);
        const title = escapeHTML(service.title);
        const description = escapeHTML(service.description);
        const icon = escapeHTML(service.icon);

        // Allow only local service-page links
        const link = typeof service.link === "string" &&
          /^\/services\/[a-z0-9-]+\.html$/i.test(service.link)
          ? service.link
          : "/services/";

        return `
          <div class="col-md-6 col-lg-3">
            <article class="ngds-service-card">

              <div class="ngds-service-card-top">
                <div class="ngds-service-icon">
                  <i class="bi ${icon}" aria-hidden="true"></i>
                </div>

                <span class="ngds-service-number">
                  ${number}
                </span>
              </div>

              <h3>${title}</h3>

              <p>${description}</p>

              <a href="${link}" class="ngds-service-link">
                Explore Service
                <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
              </a>

            </article>
          </div>
        `;

      }).join("");

      // Refresh AOS after dynamically adding cards
      if (typeof AOS !== "undefined") {
        AOS.refreshHard();
      }

    } catch (error) {

      console.error("NGDS Services Error:", error);

      servicesGrid.innerHTML = `
        <div class="col-12">
          <div class="ngds-services-error" role="alert">
            <i class="bi bi-exclamation-circle me-2"></i>
            Our services are temporarily unavailable.
            Please refresh the page and try again.
          </div>
        </div>
      `;

    }

  };

  // Initialize after DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNGDSServices);
  } else {
    initNGDSServices();
  }

})();




/* =========================================
   NGDS WHY CHOOSE US
   FETCH API + JSON + SWEETALERT2
========================================= */

(() => {
  "use strict";

  const initNGDSWhy = async () => {

    const description = document.getElementById("ngdsWhyDescription");
    const cardsContainer = document.getElementById("ngdsWhyCards");
    const principlesContainer = document.getElementById("ngdsWhyPrinciples");
    const approachButton = document.getElementById("ngdsWhyApproachBtn");

    if (!description || !cardsContainer || !principlesContainer) return;

    let whyData = null;

    // Escape dynamic content before inserting into HTML
    const escapeHTML = (value) => {
      return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]);
    };

    try {

      // Fetch JSON data
      const response = await fetch("/assets/data/why-choose-us.json");

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      whyData = await response.json();

      // Load introduction
      description.textContent = whyData.description;

      // Generate advantage cards
      cardsContainer.innerHTML = whyData.advantages.map(item => `
        <article class="ngds-why-card">

          <div class="ngds-why-card-top">

            <div class="ngds-why-card-icon">
              <i class="bi ${escapeHTML(item.icon)}" aria-hidden="true"></i>
            </div>

            <span class="ngds-why-card-number">
              ${escapeHTML(item.number)}
            </span>

          </div>

          <h3>${escapeHTML(item.title)}</h3>

          <p>${escapeHTML(item.description)}</p>

        </article>
      `).join("");

      // Generate working principles
      principlesContainer.innerHTML = whyData.principles.map(item => `
        <div class="col-6 col-lg-3">

          <article class="ngds-why-principle-card">

            <div class="ngds-why-principle-top">

              <div class="ngds-why-principle-icon">
                <i class="bi ${escapeHTML(item.icon)}" aria-hidden="true"></i>
              </div>

              <span class="ngds-why-principle-number">
                ${escapeHTML(item.number)}
              </span>

            </div>

            <h3>${escapeHTML(item.title)}</h3>

            <p>${escapeHTML(item.description)}</p>

          </article>

        </div>
      `).join("");

      // Refresh AOS for dynamically loaded content
      if (typeof AOS !== "undefined") {
        AOS.refreshHard();
      }

    } catch (error) {

      console.error("NGDS Why Choose Us Error:", error);

      description.textContent =
        "We combine technology, creativity and business-focused thinking to build practical digital solutions.";

      cardsContainer.innerHTML = `
        <div class="ngds-why-loading">
          Unable to load advantages. Please refresh the page.
        </div>
      `;

      principlesContainer.innerHTML = `
        <div class="col-12">
          <p class="text-muted small">
            Working principles are temporarily unavailable.
          </p>
        </div>
      `;

    }

    // SweetAlert2 interaction
    if (approachButton) {

      approachButton.addEventListener("click", () => {

        const approach = whyData?.approach || {
          title: "The NGDS Difference",
          text: "We understand your business, plan a suitable solution and focus on quality execution."
        };

        if (typeof Swal === "undefined") {
          alert(`${approach.title}\n\n${approach.text}`);
          return;
        }

        Swal.fire({
          title: approach.title,
          text: approach.text,
          icon: "info",
          confirmButtonText: "Let's Connect",
          confirmButtonColor: "#1769ff",
          background: "#ffffff",
          color: "#10213d",
          width: "480px"
        }).then(result => {
          if (result.isConfirmed) {
            window.location.hash = "contact";
          }
        });

      });

    }

  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNGDSWhy);
  } else {
    initNGDSWhy();
  }

})();




/* =========================================
   NGDS FOUNDER MODULE
========================================== */

(() => {
  const initNGDSFounder = async () => {
    const section = document.getElementById("founder");

    if (!section) return;

    const fields = {
      name: document.getElementById("founderName"),
      designation: document.getElementById("founderDesignation"),
      intro: document.getElementById("founderIntro"),
      quote: document.getElementById("founderQuote"),
      signature: document.getElementById("founderSignature")
    };

    const escapeHTML = (value) => {
      return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[char]);
    };

    try {
      const response = await fetch("/assets/data/founder.json");

      if (!response.ok) {
        throw new Error("Founder data could not be loaded.");
      }

      const data = await response.json();

      if (fields.name) {
        fields.name.textContent = data.name || "";
      }

      if (fields.designation) {
        fields.designation.textContent = data.designation || "";
      }

      if (fields.intro) {
        fields.intro.textContent = data.intro || "";
      }

      if (fields.quote) {
        fields.quote.textContent = data.quote || "";
      }

      if (fields.signature) {
        fields.signature.textContent = data.signature || "";
      }

      if (typeof AOS !== "undefined") {
        AOS.refreshHard();
      }

    } catch (error) {
      console.error("NGDS Founder Module:", error);

      if (fields.intro) {
        fields.intro.textContent =
          "We believe in building meaningful digital solutions through technology, creativity and commitment.";
      }

      if (fields.quote) {
        fields.quote.textContent =
          "Every great digital journey begins with an idea.";
      }
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNGDSFounder);
  } else {
    initNGDSFounder();
  }
})();



/* =========================================
   NGDS PROJECTS MODULE
========================================== */

(() => {
  const initNGDSProjects = async () => {
    const section = document.getElementById("projects");
    const grid = document.getElementById("ngdsProjectsGrid");
    const filters = document.getElementById("ngdsProjectFilters");

    if (!section || !grid || !filters) return;

    const allowedProjects = {
      luxora: "https://chandankumarpanda0820-code.github.io/luxora-estates/",
      lifedrop: "https://chandankumarpanda0820-code.github.io/LifeDrop/",
      portfolio: "https://chandankumarpanda0820-code.github.io/Portfolio-chandan/",
      nexora: "https://chandankumarpanda0820-code.github.io/nexora-institute/"
    };

    const escapeHTML = (value) => {
      return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[char]);
    };

    let projectList = [];

    const renderProjects = (filter = "all") => {
      const filteredProjects = projectList.filter((project) => {
        return filter === "all" || project.filter === filter;
      });

      if (!filteredProjects.length) {
        grid.innerHTML = `
          <div class="col-12">
            <div class="ngds-projects-empty">
              No projects found in this category.
            </div>
          </div>
        `;
        return;
      }

      grid.innerHTML = filteredProjects.map((project) => {
        const safeURL = allowedProjects[project.id];

        if (!safeURL || project.url !== safeURL) {
          return "";
        }

        const tags = Array.isArray(project.tags)
          ? project.tags.map((tag) =>
            `<span class="ngds-project-tag">${escapeHTML(tag)}</span>`
          ).join("")
          : "";

        return `
          <div class="col-md-6 col-xl-3"
               data-aos="fade-up">

            <article class="ngds-project-card">

              <div class="ngds-project-preview theme-${escapeHTML(project.theme)}">

                <div class="ngds-project-browser">

                  <div class="ngds-project-browser-top">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div class="ngds-project-browser-body">
                    <div class="ngds-project-preview-mark">
                      <i class="bi ${escapeHTML(project.icon)}"></i>
                    </div>

                    <span class="ngds-project-preview-kicker">
                      ${escapeHTML(project.previewKicker)}
                    </span>

                    <div class="ngds-project-preview-title">
                      ${escapeHTML(project.previewTitle)}
                    </div>

                    <p class="ngds-project-preview-subtitle">
                      ${escapeHTML(project.previewSubtitle)}
                    </p>
                  </div>

                </div>
              </div>

              <div class="ngds-project-content">

                <div class="ngds-project-meta">
                  <span class="ngds-project-category">
                    ${escapeHTML(project.category)}
                  </span>

                  <span class="ngds-project-number">
                    ${escapeHTML(project.number)}
                  </span>
                </div>

                <h3 class="ngds-project-title">
                  ${escapeHTML(project.name)}
                </h3>

                <p class="ngds-project-description">
                  ${escapeHTML(project.description)}
                </p>

                <div class="ngds-project-tags">
                  ${tags}
                </div>

                <div class="ngds-project-card-footer">
                  <span class="ngds-project-type">
                    ${escapeHTML(project.type)}
                  </span>

                  <a
                    href="${safeURL}"
                    class="ngds-project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View ${escapeHTML(project.name)} live website"
                  >
                    Live Preview
                    <i class="bi bi-arrow-up-right"></i>
                  </a>
                </div>

              </div>
            </article>
          </div>
        `;
      }).join("");

      if (typeof AOS !== "undefined") {
        AOS.refreshHard();
      }
    };

    try {
      const response = await fetch("/assets/data/projects.json");

      if (!response.ok) {
        throw new Error("Projects data could not be loaded.");
      }

      const data = await response.json();

      projectList = Array.isArray(data.projects)
        ? data.projects
        : [];

      renderProjects();

      filters.addEventListener("click", (event) => {
        const button = event.target.closest("[data-filter]");

        if (!button || !filters.contains(button)) return;

        filters.querySelectorAll("[data-filter]").forEach((item) => {
          item.classList.toggle("active", item === button);
        });

        renderProjects(button.dataset.filter);
      });

    } catch (error) {
      console.error("NGDS Projects Module:", error);

      grid.innerHTML = `
        <div class="col-12">
          <div class="ngds-projects-empty">
            Projects could not be loaded. Please refresh the page.
          </div>
        </div>
      `;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNGDSProjects);
  } else {
    initNGDSProjects();
  }
})();



/* =========================================
   NGDS INTERACTIVE PROCESS ENGINE
========================================== */

(() => {
  const initNGDSProcess = async () => {
    const section = document.getElementById("our-process");

    if (!section) return;

    const elements = {
      steps: document.getElementById("ngdsProcessSteps"),
      phase: document.getElementById("ngdsProcessPhase"),
      title: document.getElementById("ngdsProcessTitle"),
      description: document.getElementById("ngdsProcessDescription"),
      output: document.getElementById("ngdsProcessOutput"),
      icon: document.getElementById("ngdsProcessVisualIcon"),
      status: document.getElementById("ngdsProcessVisualStatus"),
      counter: document.getElementById("ngdsProcessCounter"),
      progress: section.querySelector(".ngds-process-progress-fill"),
      previous: document.getElementById("ngdsProcessPrevious"),
      next: document.getElementById("ngdsProcessNext")
    };

    if (Object.values(elements).some((element) => !element)) {
      console.error("NGDS Process: Required elements are missing.");
      return;
    }

    const escapeHTML = (value) => {
      return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[char]);
    };

    let processData = [];
    let activeIndex = 0;

    const updateProcess = (index) => {
      if (index < 0 || index >= processData.length) return;

      activeIndex = index;

      const item = processData[index];

      elements.phase.textContent = item.phase;
      elements.title.textContent = item.title;
      elements.description.textContent = item.description;
      elements.output.textContent = item.output;
      elements.status.textContent = item.status;

      elements.icon.innerHTML = `
        <i class="bi ${escapeHTML(item.icon)}"></i>
      `;

      elements.counter.textContent =
        `${String(index + 1).padStart(2, "0")} / ${String(processData.length).padStart(2, "0")}`;

      elements.progress.style.width =
        `${(index / (processData.length - 1)) * 100}%`;

      elements.steps.querySelectorAll("[data-step]").forEach((button, i) => {
        const active = i === index;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      elements.previous.disabled = index === 0;
      elements.next.disabled = index === processData.length - 1;
    };

    try {
      const response = await fetch("/assets/data/process.json");

      if (!response.ok) {
        throw new Error("Process data could not be loaded.");
      }

      const data = await response.json();

      if (!Array.isArray(data.process) || data.process.length < 2) {
        throw new Error("Invalid process data.");
      }

      processData = data.process;

      // Build step buttons from JSON.
      elements.steps.innerHTML = processData.map((item, index) => `
        <button
          class="ngds-process-step ${index === 0 ? "active" : ""}"
          type="button"
          data-step="${index}"
          aria-pressed="${index === 0 ? "true" : "false"}"
        >
          <span class="ngds-process-step-number">
            ${escapeHTML(item.number)}
          </span>

          <span class="ngds-process-step-icon">
            <i class="bi ${escapeHTML(item.icon)}"></i>
          </span>

          <span class="ngds-process-step-name">
            ${escapeHTML(item.name)}
          </span>
        </button>
      `).join("");

      elements.steps.addEventListener("click", (event) => {
        const button = event.target.closest("[data-step]");

        if (!button || !elements.steps.contains(button)) return;

        updateProcess(Number(button.dataset.step));
      });

      elements.previous.addEventListener("click", () => {
        updateProcess(activeIndex - 1);
      });

      elements.next.addEventListener("click", () => {
        updateProcess(activeIndex + 1);
      });

      updateProcess(0);

      if (typeof AOS !== "undefined") {
        AOS.refreshHard();
      }

    } catch (error) {
      console.error("NGDS Process Module:", error);

      elements.title.textContent = "Our Approach, Your Growth.";
      elements.description.textContent =
        "We understand your requirements, plan carefully, develop your solution and support your digital journey.";
      elements.output.textContent = "A solution built around your goals";
      elements.phase.textContent = "THE NGDS APPROACH";
      elements.status.textContent = "PROCESS INFORMATION";
      elements.steps.innerHTML = "";
      elements.previous.disabled = true;
      elements.next.disabled = true;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNGDSProcess);
  } else {
    initNGDSProcess();
  }
})();



/* =========================================
   NGDS FAQ KNOWLEDGE HUB
========================================== */

(() => {
  const initNGDSFAQ = async () => {
    const section = document.getElementById("faq");

    if (!section) return;

    const list = document.getElementById("ngdsFaqList");
    const search = document.getElementById("ngdsFaqSearch");
    const categories = document.getElementById("ngdsFaqCategories");
    const count = document.getElementById("ngdsFaqCount");
    const empty = document.getElementById("ngdsFaqNoResults");

    if (!list || !search || !categories || !count || !empty) return;

    let faqData = [];
    let activeCategory = "all";
    let activeQuestion = null;
    let searchTerm = "";

    const escapeHTML = (value) => {
      return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[char]);
    };

    const renderFAQ = () => {
      const filteredFAQs = faqData.filter((faq) => {
        const matchesCategory =
          activeCategory === "all" ||
          faq.category === activeCategory;

        const searchableText =
          `${faq.question} ${faq.answer}`.toLowerCase();

        const matchesSearch =
          searchableText.includes(searchTerm);

        return matchesCategory && matchesSearch;
      });

      count.textContent =
        `${String(filteredFAQs.length).padStart(2, "0")} QUESTIONS`;

      empty.hidden = filteredFAQs.length !== 0;

      list.innerHTML = filteredFAQs.map((faq, index) => {
        const isOpen = faq.id === activeQuestion;

        return `
          <article class="ngds-faq-item ${isOpen ? "open" : ""}">

            <button
              type="button"
              class="ngds-faq-question"
              id="ngdsFaqQuestion${index}"
              aria-expanded="${isOpen}"
              aria-controls="ngdsFaqAnswer${index}"
              data-faq-id="${escapeHTML(faq.id)}"
            >

              <span class="ngds-faq-question-number">
                ${String(index + 1).padStart(2, "0")}
              </span>

              <span class="ngds-faq-question-text">
                ${escapeHTML(faq.question)}
              </span>

              <span class="ngds-faq-question-icon">
                <i class="bi bi-plus-lg"></i>
              </span>

            </button>

            <div
              class="ngds-faq-answer"
              id="ngdsFaqAnswer${index}"
              role="region"
              aria-labelledby="ngdsFaqQuestion${index}"
              ${isOpen ? "" : "inert"}
            >

              <div class="ngds-faq-answer-inner">
                <div class="ngds-faq-answer-content">
                  <p>${escapeHTML(faq.answer)}</p>
                </div>
              </div>

            </div>

          </article>
        `;
      }).join("");

      if (typeof AOS !== "undefined") {
        AOS.refreshHard();
      }
    };

    // Accordion click
    list.addEventListener("click", (event) => {
      const button = event.target.closest("[data-faq-id]");

      if (!button || !list.contains(button)) return;

      const selectedId = button.dataset.faqId;

      activeQuestion =
        activeQuestion === selectedId ? null : selectedId;

      renderFAQ();
    });

    // Category filter
    categories.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");

      if (!button || !categories.contains(button)) return;

      activeCategory = button.dataset.category;
      activeQuestion = null;

      categories.querySelectorAll("[data-category]").forEach((item) => {
        const isActive = item === button;

        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      renderFAQ();
    });

    // Search
    search.addEventListener("input", () => {
      searchTerm = search.value.trim().toLowerCase();
      activeQuestion = null;
      renderFAQ();
    });

    try {
      const response = await fetch("/assets/data/faq.json");

      if (!response.ok) {
        throw new Error("FAQ data could not be loaded.");
      }

      const data = await response.json();

      faqData = Array.isArray(data.faqs)
        ? data.faqs.map((faq, index) => ({
          ...faq,
          id: `faq-${index + 1}`
        }))
        : [];

      renderFAQ();

    } catch (error) {
      console.error("NGDS FAQ Module:", error);

      list.innerHTML = `
        <div class="ngds-faq-loading">
          FAQ information could not be loaded.
          Please refresh the page.
        </div>
      `;

      count.textContent = "UNAVAILABLE";
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNGDSFAQ);
  } else {
    initNGDSFAQ();
  }
})();




/* =========================================
   NGDS CONTACT FORM - WHATSAPP INTEGRATION
========================================== */

(() => {
  const initNGDSContact = () => {

    const form = document.getElementById("ngdsContactForm");

    if (!form || form.dataset.initialized === "true") return;

    form.dataset.initialized = "true";

    const fields = {
      name: document.getElementById("ngdsContactName"),
      email: document.getElementById("ngdsContactEmail"),
      phone: document.getElementById("ngdsContactPhone"),
      service: document.getElementById("ngdsContactService"),
      budget: document.getElementById("ngdsContactBudget"),
      message: document.getElementById("ngdsContactMessage"),
      consent: document.getElementById("ngdsContactConsent")
    };

    const errors = {
      name: document.getElementById("ngdsContactNameError"),
      email: document.getElementById("ngdsContactEmailError"),
      service: document.getElementById("ngdsContactServiceError"),
      message: document.getElementById("ngdsContactMessageError")
    };

    // NGDS WhatsApp number with country code.
    const whatsappNumber = "918984240820";

    const showError = (field, message) => {
      errors[field].textContent = message;
    };

    const clearErrors = () => {
      Object.values(errors).forEach((element) => {
        element.textContent = "";
      });
    };

    const isValidEmail = (email) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    form.addEventListener("submit", (event) => {

      event.preventDefault();
      clearErrors();

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const phone = fields.phone.value.trim();
      const service = fields.service.value;
      const budget = fields.budget.value || "Not specified";
      const message = fields.message.value.trim();

      let valid = true;

      if (name.length < 2) {
        showError("name", "Please enter your name.");
        valid = false;
      }

      if (!isValidEmail(email)) {
        showError("email", "Please enter a valid email address.");
        valid = false;
      }

      if (!service) {
        showError("service", "Please select a service.");
        valid = false;
      }

      if (message.length < 10) {
        showError("message", "Please enter at least 10 characters.");
        valid = false;
      }

      if (!fields.consent.checked) {
        valid = false;

        if (typeof Swal !== "undefined") {
          Swal.fire({
            icon: "warning",
            title: "Consent Required",
            text: "Please agree to be contacted regarding your enquiry."
          });
        } else {
          alert("Please agree to be contacted regarding your enquiry.");
        }
      }

      if (!valid) {
        const firstError = Object.values(errors).find(
          element => element.textContent
        );

        if (firstError) {
          firstError.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        }

        return;
      }

      // Prepare WhatsApp message.
      const whatsappMessage = [
        "*NEW PROJECT ENQUIRY - NGDS*",
        "━━━━━━━━━━━━━━━━━━",
        "",
        `*Name:* ${name}`,
        `*Email:* ${email}`,
        `*Phone:* ${phone || "Not provided"}`,
        `*Required Service:* ${service}`,
        `*Estimated Budget:* ${budget}`,
        "",
        "*PROJECT DETAILS*",
        message,
        "",
        "━━━━━━━━━━━━━━━━━━",
        "Enquiry submitted through NGDS Website."
      ].join("\n");

      const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

      // Open WhatsApp from the user's submit action.
      window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

    });

    // Clear errors while typing.
    fields.name.addEventListener("input", () => {
      errors.name.textContent = "";
    });

    fields.email.addEventListener("input", () => {
      errors.email.textContent = "";
    });

    fields.service.addEventListener("change", () => {
      errors.service.textContent = "";
    });

    fields.message.addEventListener("input", () => {
      errors.message.textContent = "";
    });

  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNGDSContact);
  } else {
    initNGDSContact();
  }

})();




/* =========================================
   NGDS FOOTER
========================================== */

(() => {

  const yearElement = document.getElementById("ngdsFooterYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

})();
