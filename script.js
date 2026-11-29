
/* =====================================================
   NEXTGEN DIGITAL SOLUTIONS
   NEW GENERATION NAVBAR SYSTEM
   FIXED ACTIVE LINK + SCROLL ALIGNMENT
===================================================== */

/* ==================== NAVBAR JS START ==================== */

document.addEventListener("DOMContentLoaded", function () {

  const header = document.getElementById("siteHeader");
  const navbar = document.getElementById("mainNavbar");
  const toggler = document.querySelector(".ng-menu-toggle");

  const navLinks = document.querySelectorAll(
    ".ng-nav .nav-link"
  );

  if (!header || !navbar || !toggler) return;

  /* BOOTSTRAP COLLAPSE */

  if (typeof bootstrap === "undefined") {
    console.error("Bootstrap JavaScript is missing.");
    return;
  }

  const mobileMenu =
    bootstrap.Collapse.getOrCreateInstance(navbar, {
      toggle: false
    });

  /* BREAKPOINT */

  const mobileQuery = window.matchMedia(
    "(max-width: 1199px)"
  );

  const isMobile = () => mobileQuery.matches;

  /* COLLECT SECTIONS */

  const sections = Array.from(navLinks)
    .map(link => {

      const target = link.getAttribute("href");

      if (!target || !target.startsWith("#")) {
        return null;
      }

      return document.querySelector(target);

    })
    .filter(Boolean);

  if (!sections.length) return;

  /* ACTIVE NAVIGATION */

  function setActiveLink(id) {

    navLinks.forEach(link => {

      const active =
        link.getAttribute("href") === "#" + id;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

    });

  }

  /* HEADER HEIGHT */

  function getHeaderHeight() {
    return header.getBoundingClientRect().height;
  }

  /* HEADER SHADOW */

  function updateHeader() {

    header.classList.toggle(
      "scrolled",
      window.scrollY > 25
    );

  }

  /* CURRENT SECTION DETECTION */

  function updateActiveSection() {

    const activationPoint =
      getHeaderHeight() + 45;

    let currentSection = sections[0];

    sections.forEach(section => {

      const sectionTop =
        section.getBoundingClientRect().top;

      if (sectionTop <= activationPoint) {
        currentSection = section;
      }

    });

    if (currentSection) {
      setActiveLink(currentSection.id);
    }

  }

  /* PRECISE SECTION SCROLL */

  function scrollToSection(section) {

    const headerHeight = getHeaderHeight();

    const targetPosition =
      section.getBoundingClientRect().top +
      window.scrollY -
      headerHeight -
      12;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: "smooth"
    });

  }

  /* OPTIMIZED SCROLL */

  let scrollFrame = false;

  window.addEventListener("scroll", function () {

    if (scrollFrame) return;

    scrollFrame = true;

    window.requestAnimationFrame(() => {

      updateHeader();
      updateActiveSection();

      scrollFrame = false;

    });

  }, { passive: true });

  /* CLOSE MOBILE MENU */

  function closeMenu() {

    if (
      isMobile() &&
      navbar.classList.contains("show")
    ) {
      mobileMenu.hide();
      return true;
    }

    return false;

  }

  /* NAVIGATION CLICK */

  navLinks.forEach(link => {

    link.addEventListener("click", function (event) {

      const target = this.getAttribute("href");

      if (!target || !target.startsWith("#")) return;

      const section = document.querySelector(target);

      if (!section) {
        event.preventDefault();
        return;
      }

      event.preventDefault();

      setActiveLink(section.id);

      /* Close mobile menu before scrolling */

      const menuWasOpen = closeMenu();

      if (menuWasOpen) {

        navbar.addEventListener(
          "hidden.bs.collapse",
          function handleMenuClosed() {

            navbar.removeEventListener(
              "hidden.bs.collapse",
              handleMenuClosed
            );

            scrollToSection(section);

          }
        );

      } else {

        scrollToSection(section);

      }

      /* Update URL hash */

      history.replaceState(
        null,
        "",
        "#" + section.id
      );

    });

  });

  /* OUTSIDE CLICK */

  document.addEventListener("click", function (event) {

    if (!isMobile()) return;

    if (!navbar.classList.contains("show")) return;

    const clickedInsideHeader =
      header.contains(event.target);

    if (!clickedInsideHeader) {
      closeMenu();
    }

  });

  /* ESCAPE KEY */

  document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
      closeMenu();
    }

  });

  /* OPEN EVENT */

  navbar.addEventListener(
    "shown.bs.collapse",
    function () {

      toggler.setAttribute("aria-expanded", "true");

      toggler.setAttribute(
        "aria-label",
        "Close navigation menu"
      );

    }
  );

  /* CLOSE EVENT */

  navbar.addEventListener(
    "hidden.bs.collapse",
    function () {

      toggler.setAttribute("aria-expanded", "false");

      toggler.setAttribute(
        "aria-label",
        "Open navigation menu"
      );

    }
  );

  /* RESPONSIVE RESIZE */

  function handleResize() {

    if (!isMobile() && navbar.classList.contains("show")) {
      mobileMenu.hide();
    }

    updateActiveSection();

  }

  window.addEventListener("resize", handleResize, {
    passive: true
  });

  /* INITIAL STATE */

  updateHeader();

  /* PAGE LOAD */

  window.addEventListener("load", function () {

    if (window.location.hash) {

      const target = document.querySelector(
        window.location.hash
      );

      if (target && sections.includes(target)) {
        scrollToSection(target);
      }

    }

    updateHeader();
    updateActiveSection();

  });

});

/* ==================== NAVBAR JS END ==================== */



/* =====================================================
   NEXTGEN DIGITAL SOLUTIONS
   PRELOADER - MINIMUM 2 SECONDS
===================================================== */

/* ==================== PRELOADER JS START ==================== */

document.addEventListener("DOMContentLoaded", function () {

  const preloader = document.getElementById("ngPreloader");
  const progressFill = document.getElementById("ngProgressFill");
  const progressText = document.getElementById("ngLoadingPercent");
  const loadingText = document.getElementById("ngLoadingText");

  if (!preloader) return;

  const startTime = Date.now();
  const MIN_DISPLAY_TIME = 2000;

  let progress = 0;
  let pageLoaded = document.readyState === "complete";
  let finished = false;

  const messages = [
    { limit: 25, text: "INITIALIZING..." },
    { limit: 50, text: "LOADING RESOURCES..." },
    { limit: 75, text: "PREPARING EXPERIENCE..." },
    { limit: 99, text: "ALMOST READY..." }
  ];

  // PROGRESS ANIMATION

  const progressTimer = setInterval(function () {

    if (finished) {
      clearInterval(progressTimer);
      return;
    }

    if (progress < 90) {
      progress += Math.max(
        1,
        Math.ceil((90 - progress) * 0.06)
      );

      progress = Math.min(progress, 90);
    }

    updateProgress(progress);

  }, 45);

  // UPDATE PROGRESS

  function updateProgress(value) {

    if (progressFill) {
      progressFill.style.width = value + "%";
    }

    if (progressText) {
      progressText.textContent = value + "%";
    }

    if (loadingText) {

      const current = messages.find(
        item => value <= item.limit
      );

      loadingText.textContent =
        current ? current.text : "ALMOST READY...";

    }

  }

  // FINISH WHEN BOTH CONDITIONS ARE MET

  function checkCompletion() {

    if (finished || !pageLoaded) return;

    const elapsed = Date.now() - startTime;
    const remaining = Math.max(
      0,
      MIN_DISPLAY_TIME - elapsed
    );

    setTimeout(function () {

      if (finished || !pageLoaded) return;

      finished = true;

      clearInterval(progressTimer);

      updateProgress(100);

      if (loadingText) {
        loadingText.textContent = "WELCOME TO NEXTGEN";
      }

      setTimeout(function () {

        preloader.classList.add("loaded");

        setTimeout(function () {
          preloader.remove();
        }, 700);

      }, 250);

    }, remaining);

  }

  // PAGE LOAD COMPLETE

  if (!pageLoaded) {

    window.addEventListener("load", function () {

      pageLoaded = true;
      checkCompletion();

    }, { once: true });

  } else {

    checkCompletion();

  }

  // SAFETY FALLBACK: 10 SECONDS

  setTimeout(function () {

    if (!pageLoaded) {
      pageLoaded = true;
      checkCompletion();
    }

  }, 10000);

});

/* ==================== PRELOADER JS END ==================== */

/* =====================================================
   START: NEXTGEN HOME SECTION ANIMATIONS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const homeSection = document.querySelector("#home");

  if (!homeSection) return;

  const revealElements = [
    homeSection.querySelector(".ng-home-image"),
    homeSection.querySelector(".ng-home-tag"),
    homeSection.querySelector("h1"),
    homeSection.querySelector("p"),
    homeSection.querySelector(".ng-home-actions"),
    homeSection.querySelector(".ng-home-note")
  ].filter(Boolean);

  // Initial animation state
  revealElements.forEach((element, index) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(22px)";
    element.style.transition =
      "opacity 0.75s ease, transform 0.75s ease";
    element.style.transitionDelay = `${index * 120}ms`;
  });

  // Reveal after page load
  const revealHome = () => {
    requestAnimationFrame(() => {
      revealElements.forEach((element) => {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      });
    });
  };

  if (document.readyState === "complete") {
    revealHome();
  } else {
    window.addEventListener("load", revealHome, { once: true });
  }
});

/* =====================================================
   END: NEXTGEN HOME SECTION ANIMATIONS
===================================================== */

/* =====================================================
   START: NEXTGEN EXPERIMENTAL ABOUT ANIMATIONS
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

  const aboutSection = document.querySelector(
    ".ng-universe-about"
  );

  if (!aboutSection) return;

  const revealElements = aboutSection.querySelectorAll(
    ".ngu-topbar, " +
    ".ngu-hero-small, " +
    ".ngu-giant-title, " +
    ".ngu-hero-bottom, " +
    ".ngu-artwork-label, " +
    ".ngu-artwork-image, " +
    ".ngu-artwork-caption, " +
    ".ngu-story-index, " +
    ".ngu-story-content, " +
    ".ngu-purpose-header, " +
    ".ngu-purpose-item, " +
    ".ngu-ending"
  );

  // Respect reduced-motion preferences
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (
    reduceMotion ||
    !("IntersectionObserver" in window)
  ) {
    return;
  }

  // Add animation styles only when observer is available
  aboutSection.classList.add("ngu-js");

  revealElements.forEach((element, index) => {

    element.classList.add("ngu-reveal");

    element.style.transitionDelay =
      `${(index % 3) * 90}ms`;

  });

  // Reveal elements when visible
  const aboutObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        entry.target.classList.add("ngu-visible");

        observer.unobserve(entry.target);

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach(element => {
    aboutObserver.observe(element);
  });

});

/* =====================================================
   END: NEXTGEN EXPERIMENTAL ABOUT ANIMATIONS
===================================================== */

/* =====================================================
   START: NEXTGEN SIGNATURE FOUNDER ANIMATION
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

  const founder = document.querySelector("#founder");

  if (!founder) return;

  const elements = [
    founder.querySelector(".ng-sf-topbar"),
    founder.querySelector(".ng-sf-heading"),
    founder.querySelector(".ng-sf-portrait"),
    founder.querySelector(".ng-sf-information"),
    founder.querySelector(".ng-sf-footer")
  ].filter(Boolean);

  const showAll = () => {
    elements.forEach(element => {
      element.classList.add("ng-sf-visible");
    });
  };

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    showAll();
    return;
  }

  elements.forEach((element, index) => {
    element.classList.add("ng-sf-reveal");
    element.style.transitionDelay = `${Math.min(index * 80, 240)}ms`;
  });

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        entry.target.classList.add("ng-sf-visible");

        observerInstance.unobserve(entry.target);

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -25px 0px"
    }
  );

  elements.forEach(element => {
    observer.observe(element);
  });

});

/* =====================================================
   END: NEXTGEN SIGNATURE FOUNDER ANIMATION
===================================================== */

/* =====================================================
   START: NEXTGEN SERVICES REVEAL
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

  const section = document.querySelector("#services");

  if (!section) return;

  const elements = section.querySelectorAll(
    ".ng-services-header, " +
    ".ng-service-card, " +
    ".ng-services-bottom"
  );

  const revealAll = () => {
    elements.forEach(element => {
      element.classList.add("ng-service-visible");
    });
  };

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    revealAll();
    return;
  }

  elements.forEach(element => {
    element.classList.add("ng-service-reveal");
  });

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        entry.target.classList.add("ng-service-visible");

        observerInstance.unobserve(entry.target);

      });

    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -20px 0px"
    }
  );

  elements.forEach(element => {
    observer.observe(element);
  });

});

/* =====================================================
   END: NEXTGEN SERVICES REVEAL
===================================================== */

/* =====================================================
   START: NEXTGEN PROJECTS REVEAL
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

  const section = document.querySelector("#projects");

  if (!section) return;

  const elements = section.querySelectorAll(
    ".ng-projects-top, " +
    ".ng-projects-heading, " +
    ".ng-project-card, " +
    ".ng-projects-footer"
  );

  const revealAll = () => {
    elements.forEach(element => {
      element.classList.add("ng-project-visible");
    });
  };

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    revealAll();
    return;
  }

  elements.forEach(element => {
    element.classList.add("ng-project-reveal");
  });

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        entry.target.classList.add("ng-project-visible");

        observerInstance.unobserve(entry.target);

      });

    },
    {
      threshold: 0.10,
      rootMargin: "0px 0px -20px 0px"
    }
  );

  elements.forEach(element => {
    observer.observe(element);
  });

});

/* =====================================================
   END: NEXTGEN PROJECTS REVEAL
===================================================== */

/* =====================================================
   START: NEXTGEN CATALOGUE JAVASCRIPT
===================================================== */

(() => {
  const catalogue = document.querySelector(".ng-catalogue");

  if (!catalogue) return;

  const revealElements = catalogue.querySelectorAll(
    ".ng-cat-header, .ng-cat-info, .ng-cat-preview"
  );

  revealElements.forEach((element) => {
    element.classList.add("ng-cat-reveal");
  });

  // Accessibility: show content immediately if reduced motion is preferred.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealElements.forEach((element) => {
      element.classList.add("ng-cat-visible");
    });
    return;
  }

  // Lightweight scroll reveal using IntersectionObserver.
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ng-cat-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px 40px 0px"
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("ng-cat-visible");
    });
  }
})();

/* =====================================================
   END: NEXTGEN CATALOGUE JAVASCRIPT
===================================================== */

/* =====================================================
   START: NEXTGEN GET IN TOUCH JAVASCRIPT
===================================================== */

(() => {
  const section = document.querySelector(".ng-contact");

  if (!section) return;

  const elements = section.querySelectorAll(
    ".ng-contact-header, .ng-contact-info, .ng-contact-card, .ng-contact-bottom"
  );

  elements.forEach((element) => {
    element.classList.add("ng-contact-reveal");
  });

  const showAll = () => {
    elements.forEach((element) => {
      element.classList.add("ng-contact-visible");
    });
  };

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    showAll();
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("ng-contact-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px 40px 0px"
    }
  );

  elements.forEach((element) => {
    observer.observe(element);
  });
})();

/* =====================================================
   END: NEXTGEN GET IN TOUCH JAVASCRIPT
===================================================== */

/* =====================================================
   START: NEXTGEN FOOTER JAVASCRIPT
===================================================== */

(() => {

  // Automatically update copyright year
  const yearElement = document.getElementById("ngFooterYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Smooth back-to-top interaction
  const backTop = document.querySelector(
    ".ng-footer-back-top"
  );

  if (backTop) {
    backTop.addEventListener("click", (event) => {
      event.preventDefault();

      const home = document.getElementById("home");

      if (home) {
        home.scrollIntoView({
          behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches ? "auto" : "smooth",
          block: "start"
        });
      } else {
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches ? "auto" : "smooth"
        });
      }
    });
  }

})();

/* =====================================================
   END: NEXTGEN FOOTER JAVASCRIPT
===================================================== */

/* =====================================================
   START: NEXTGEN SCROLL PROGRESS JAVASCRIPT
===================================================== */

(() => {
  const progress = document.getElementById("ngScrollProgress");
  const fill = document.getElementById("ngScrollProgressFill");

  if (!progress || !fill) return;

  let ticking = false;

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;

    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollHeight > 0
      ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100))
      : 0;

    fill.style.transform = `scaleX(${percentage / 100})`;

    progress.setAttribute(
      "aria-valuenow",
      Math.round(percentage)
    );

    ticking = false;
  };

  const requestUpdate = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateProgress);
      ticking = true;
    }
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });

  updateProgress();
})();

/* =====================================================
   END: NEXTGEN SCROLL PROGRESS JAVASCRIPT
===================================================== */

/* =========================================
   NEXTGEN — FULL WEBSITE SEARCH ENGINE
========================================= */

(() => {
  "use strict";

  const wrapper = document.getElementById("ngSearchWrapper");
  const trigger = document.getElementById("ngSearchTrigger");
  const panel = document.getElementById("ngSearchPanel");
  const input = document.getElementById("ngSearchInput");
  const closeBtn = document.getElementById("ngSearchClose");
  const resultsBox = document.getElementById("ngSearchResults");

  if (!wrapper || !trigger || !panel || !input || !closeBtn || !resultsBox) {
    return;
  }

  const projectData = [
    {
      title: "Nexora Institute",
      description: "Educational institute website project.",
      url: "https://chandankumarpanda0820-code.github.io/nexora-institute/",
      type: "Project"
    },
    {
      title: "Portfolio Chandan",
      description: "Personal portfolio website.",
      url: "https://chandankumarpanda0820-code.github.io/Portfolio-chandan/",
      type: "Project"
    },
    {
      title: "Chandan's Digital World",
      description: "Personal digital portfolio and creative website.",
      url: "https://chandankumarpanda0820-code.github.io/chandans-digital-world/",
      type: "Project"
    },
    {
      title: "Luxora Estates",
      description: "Luxury real estate website.",
      url: "https://chandankumarpanda0820-code.github.io/luxora-estates/",
      type: "Project"
    },
    {
      title: "LifeDrop",
      description: "Blood support network website.",
      url: "https://chandankumarpanda0820-code.github.io/LifeDrop/",
      type: "Project"
    }
  ];

  const serviceData = [
    {
      title: "Website Development",
      description: "Professional and responsive website development.",
      url: "#services",
      type: "Service"
    },
    {
      title: "E-Commerce Development",
      description: "Online stores and e-commerce solutions.",
      url: "#services",
      type: "Service"
    },
    {
      title: "Digital Marketing",
      description: "Digital marketing solutions for businesses.",
      url: "#services",
      type: "Service"
    },
    {
      title: "Social Media Management",
      description: "Social media growth and management.",
      url: "#services",
      type: "Service"
    },
    {
      title: "SEO Services",
      description: "Search engine optimization and online visibility.",
      url: "#services",
      type: "Service"
    },
    {
      title: "Branding & Graphic Design",
      description: "Logo design, graphics and creative branding.",
      url: "#services",
      type: "Service"
    }
  ];

  const sectionData = [
    {
      title: "Home",
      description: "Welcome to NextGen Digital Solutions.",
      url: "#home",
      type: "Section"
    },
    {
      title: "About Us",
      description: "Learn about NextGen Digital Solutions.",
      url: "#about",
      type: "Section"
    },
    {
      title: "Founder",
      description: "Meet Chandan Kumar Panda.",
      url: "#founder",
      type: "Section"
    },
    {
      title: "Services",
      description: "Explore our digital services.",
      url: "#services",
      type: "Section"
    },
    {
      title: "Projects",
      description: "Explore our website projects.",
      url: "#projects",
      type: "Section"
    },
    {
      title: "Catalogue",
      description: "View our digital service catalogue.",
      url: "#catalogue",
      type: "Section"
    },
    {
      title: "Contact",
      description: "Contact NextGen Digital Solutions.",
      url: "#contact",
      type: "Section"
    },
    {
      title: "Footer",
      description: "Quick links and company information.",
      url: "#footer",
      type: "Section"
    }
  ];

  const icons = {
    Project: "bi-globe",
    Service: "bi-briefcase",
    Section: "bi-layout-text-window"
  };

  let searchIndex = [];
  let selectedIndex = -1;

  function buildSearchIndex() {
    const existingIds = new Set();

    const pageElements = document.querySelectorAll(
      "main section, body > section, footer, " +
      "[id='home'], [id='about'], [id='founder'], " +
      "[id='services'], [id='projects'], [id='catalogue'], " +
      "[id='contact'], [id='footer']"
    );

    pageElements.forEach(section => {
      const id = section.id;

      if (!id || existingIds.has(id)) return;

      existingIds.add(id);

      const heading = section.querySelector(
        "h1, h2, h3, h4"
      );

      const title = heading
        ? heading.innerText.trim()
        : id.replace(/[-_]/g, " ");

      const description = section.innerText
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 180);

      if (title || description) {
        searchIndex.push({
          title,
          description,
          url: "#" + id,
          type: "Section"
        });
      }
    });

    // Search all visible text inside website sections.
    const contentElements = document.querySelectorAll(
      "main section p, main section h1, main section h2, " +
      "main section h3, main section h4, " +
      "section p, section h1, section h2, section h3, " +
      "footer p, footer h2, footer h3"
    );

    contentElements.forEach(element => {
      const text = element.innerText.trim();
      const section = element.closest("section, footer");

      if (!text || !section) return;

      const sectionId = section.id;

      if (!sectionId || text.length < 3) return;

      searchIndex.push({
        title: text.slice(0, 85),
        description: "Website content",
        url: "#" + sectionId,
        type: "Content"
      });
    });

    searchIndex.push(
      ...sectionData,
      ...serviceData,
      ...projectData
    );
  }

  function openSearch() {
    panel.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    input.focus();
  }

  function closeSearch() {
    panel.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    trigger.focus();
  }

  function normalize(value) {
    return value.toLowerCase().trim();
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function searchWebsite(query) {
    const term = normalize(query);

    if (!term) {
      resultsBox.innerHTML =
        '<p class="ng-search-hint">' +
        'Start typing to search the entire website.' +
        '</p>';
      selectedIndex = -1;
      return;
    }

    const words = term.split(/\s+/);

    const matches = searchIndex
      .map(item => {
        const title = normalize(item.title);
        const description = normalize(item.description);
        const combined = title + " " + description;

        const matchedWords = words.filter(word =>
          combined.includes(word)
        );

        if (!matchedWords.length) return null;

        const score = matchedWords.reduce((total, word) => {
          if (title === word) return total + 12;
          if (title.startsWith(word)) return total + 8;
          if (title.includes(word)) return total + 5;
          return total + 2;
        }, 0);

        return { ...item, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .filter((item, index, array) =>
        array.findIndex(other =>
          other.url === item.url &&
          other.title === item.title
        ) === index
      )
      .slice(0, 12);

    selectedIndex = -1;

    if (!matches.length) {
      resultsBox.innerHTML =
        '<p class="ng-search-empty">' +
        '<i class="bi bi-search"></i><br>' +
        'No results found. Try another keyword.' +
        '</p>';
      return;
    }

    resultsBox.innerHTML = matches.map((item, index) => {
      const safeTitle = escapeHTML(item.title);
      const safeDescription = escapeHTML(item.description);
      const safeUrl = escapeHTML(item.url);
      const icon = icons[item.type] || "bi-file-text";

      return `
        <a
          href="${safeUrl}"
          class="ng-search-result"
          data-search-index="${index}"
        >
          <span class="ng-search-result-icon">
            <i class="bi ${icon}"></i>
          </span>

          <span class="ng-search-result-content">
            <span class="ng-search-result-title">${safeTitle}</span>
            <span class="ng-search-result-description">
              ${safeDescription}
            </span>
          </span>

          <span class="ng-search-result-type">
            ${escapeHTML(item.type)}
          </span>
        </a>
      `;
    }).join("");
  }

  trigger.addEventListener("click", openSearch);
  closeBtn.addEventListener("click", closeSearch);

  input.addEventListener("input", () => {
    searchWebsite(input.value);
  });

  document.addEventListener("keydown", event => {
    if (
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === "k"
    ) {
      event.preventDefault();

      if (panel.hidden) openSearch();
      else input.focus();
    }

    if (event.key === "Escape" && !panel.hidden) {
      closeSearch();
    }

    if (!panel.hidden && event.key === "ArrowDown") {
      event.preventDefault();
      const items = resultsBox.querySelectorAll(".ng-search-result");

      if (!items.length) return;

      selectedIndex = Math.min(selectedIndex + 1, items.length - 1);

      items[selectedIndex].focus();
    }

    if (!panel.hidden && event.key === "ArrowUp") {
      event.preventDefault();
      const items = resultsBox.querySelectorAll(".ng-search-result");

      if (!items.length) return;

      selectedIndex = Math.max(selectedIndex - 1, 0);

      items[selectedIndex].focus();
    }
  });

  document.addEventListener("click", event => {
    if (!wrapper.contains(event.target) && !panel.hidden) {
      panel.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    }
  });

  // Build index after page content has loaded.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildSearchIndex, {
      once: true
    });
  } else {
    buildSearchIndex();
  }

  // Close panel after selecting a result.
  resultsBox.addEventListener("click", event => {
    const result = event.target.closest(".ng-search-result");

    if (!result) return;

    panel.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    input.value = "";

    const target = document.querySelector(
      result.getAttribute("href")
    );

    if (target) {
      setTimeout(() => {
        target.scrollIntoView({
          behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches ? "auto" : "smooth",
          block: "start"
        });
      }, 50);
    }
  });

})();


/* ==========================================
   START: NEXTGEN WHY CHOOSE US JAVASCRIPT
========================================== */

(() => {
  "use strict";

  const section = document.querySelector("#why-us");

  if (!section) return;

  const cards = section.querySelectorAll(".ng-why-card");

  // Stop if browser does not support IntersectionObserver.
  if (!("IntersectionObserver" in window)) {
    cards.forEach(card => {
      card.style.opacity = "1";
      card.style.transform = "none";
    });
    return;
  }

  // Respect user's reduced-motion preference.
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion) return;

  // Add reveal animation class to cards.
  cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(18px)";
    card.style.transition =
      "opacity .55s ease, transform .55s ease";
  });

  // Reveal cards when they enter the viewport.
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const card = entry.target;
        const index = Array.from(cards).indexOf(card);

        card.style.transitionDelay = `${index * 70}ms`;
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";

        currentObserver.unobserve(card);

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  cards.forEach(card => observer.observe(card));

})();

/* ==========================================
   END: NEXTGEN WHY CHOOSE US JAVASCRIPT
========================================== */


/* ==================================================
   START: NEXTGEN EDITORIAL WORK PROCESS JAVASCRIPT
================================================== */

(() => {
  "use strict";

  const section = document.querySelector("#process");

  if (!section) return;

  const stages = Array.from(
    section.querySelectorAll("[data-process-stage]")
  );

  const progressFill = section.querySelector(
    ".ng-ep-track-fill"
  );

  if (!stages.length || !progressFill) return;

  // Respect reduced-motion preferences.
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let activeIndex = 0;
  let ticking = false;

  // Update the active stage and timeline progress.
  function updateTimeline() {

    const sectionRect = section.getBoundingClientRect();

    const sectionHeight = section.offsetHeight;
    const viewportHeight = window.innerHeight;

    const totalScrollable = Math.max(
      1,
      sectionHeight - viewportHeight
    );

    const progress = Math.min(
      1,
      Math.max(0, -sectionRect.top / totalScrollable)
    );

    progressFill.style.height = `${progress * 100}%`;

    // Find the stage nearest to the viewport focus point.
    const focusPoint = viewportHeight * 0.48;

    let closestIndex = 0;
    let closestDistance = Infinity;

    stages.forEach((stage, index) => {

      const rect = stage.getBoundingClientRect();

      const stageCenter = rect.top + rect.height * 0.35;
      const distance = Math.abs(stageCenter - focusPoint);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }

    });

    if (closestIndex !== activeIndex) {
      activeIndex = closestIndex;

      stages.forEach((stage, index) => {
        stage.classList.toggle(
          "is-active",
          index === activeIndex
        );
      });
    }

    ticking = false;
  }

  // Schedule updates using requestAnimationFrame.
  function requestTimelineUpdate() {

    if (ticking) return;

    ticking = true;

    window.requestAnimationFrame(updateTimeline);
  }

  // Avoid unnecessary animation transitions for reduced motion.
  if (reduceMotion) {
    progressFill.style.transition = "none";
  }

  // Passive listeners keep scrolling responsive.
  window.addEventListener(
    "scroll",
    requestTimelineUpdate,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    requestTimelineUpdate,
    { passive: true }
  );

  // Initial state.
  updateTimeline();

})();

/* ==================================================
   END: NEXTGEN EDITORIAL WORK PROCESS JAVASCRIPT
================================================== */


/* ==================================================
   START: NEXTGEN EDITORIAL FAQ JAVASCRIPT
================================================== */

(() => {
  "use strict";

  const section = document.querySelector("#faq");

  if (!section) return;

  const entries = section.querySelectorAll(".ng-faq-entry");

  function closeEntry(entry) {
    const button = entry.querySelector(".ng-faq-question");
    const answer = entry.querySelector(".ng-faq-answer");

    entry.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    answer.hidden = true;
  }

  function openEntry(entry) {
    const button = entry.querySelector(".ng-faq-question");
    const answer = entry.querySelector(".ng-faq-answer");

    entry.classList.add("is-open");
    button.setAttribute("aria-expanded", "true");
    answer.hidden = false;
  }

  entries.forEach(entry => {

    const button = entry.querySelector(".ng-faq-question");

    button.addEventListener("click", () => {

      const alreadyOpen = entry.classList.contains("is-open");

      // Close all other FAQ entries.
      entries.forEach(closeEntry);

      // Open the selected entry if it was previously closed.
      if (!alreadyOpen) {
        openEntry(entry);
      }

    });

  });

})();

/* ==================================================
   END: NEXTGEN EDITORIAL FAQ JAVASCRIPT
================================================== */


/* ==================================================
   START: NEXTGEN INDUSTRIES CAROUSEL & POPUP
================================================== */

(() => {

  function initializeIndustries() {

    /* ==========================================
       INDUSTRY DATA
    ========================================== */

    const industries = [
      {
        title: "E-Commerce & Retail",
        description:
          "Build powerful online stores and digital retail platforms that help businesses showcase products, connect with customers and grow their online sales.",

        image:
          "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&auto=format&fit=crop",

        icon: "bi-cart3",

        services: [
          "E-Commerce Website Development",
          "Online Shopping Platforms",
          "Product Catalogues",
          "Payment Integration",
          "Digital Branding"
        ]
      },

      {
        title: "Education & Training",
        description:
          "Create modern educational experiences with professional websites, online learning platforms and digital student management solutions.",

        image:
          "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1400&auto=format&fit=crop",

        icon: "bi-mortarboard",

        services: [
          "School & College Websites",
          "Coaching Institute Websites",
          "Learning Management Systems",
          "Student Portals",
          "Online Course Platforms"
        ]
      },

      {
        title: "Real Estate",
        description:
          "Showcase properties, residential projects and real estate services through professional digital platforms designed to attract potential buyers.",

        image:
          "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&auto=format&fit=crop",

        icon: "bi-buildings",

        services: [
          "Real Estate Websites",
          "Property Listing Platforms",
          "Project Showcases",
          "Property Enquiry Systems",
          "Business Branding"
        ]
      },

      {
        title: "Healthcare",
        description:
          "Help healthcare providers build a strong digital presence with accessible and professional websites for patients and visitors.",

        image:
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1400&auto=format&fit=crop",

        icon: "bi-heart-pulse",

        services: [
          "Hospital & Clinic Websites",
          "Doctor Profile Pages",
          "Healthcare Information Portals",
          "Appointment Enquiry Systems",
          "Healthcare Branding"
        ]
      },

      {
        title: "Food & Hospitality",
        description:
          "Create memorable online experiences for restaurants, cafes, hotels and hospitality businesses with modern digital platforms.",

        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&auto=format&fit=crop",

        icon: "bi-cup-hot",

        services: [
          "Restaurant Websites",
          "Digital Food Menus",
          "Food Ordering Platforms",
          "Hotel Websites",
          "Online Enquiry Systems"
        ]
      },

      {
        title: "Corporate & Business",
        description:
          "Establish a professional business identity with modern company websites, digital portfolios and custom web solutions.",

        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400&auto=format&fit=crop",

        icon: "bi-briefcase",

        services: [
          "Corporate Websites",
          "Company Profile Websites",
          "Business Portfolios",
          "Custom Web Solutions",
          "IT Consultancy"
        ]
      },

      {
        title: "Marketing & Media",
        description:
          "Grow brand visibility through creative digital marketing, visual identity, social media and engaging digital communication.",

        image:
          "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&auto=format&fit=crop",

        icon: "bi-megaphone",

        services: [
          "Digital Marketing",
          "Social Media Management",
          "Graphic Designing",
          "Brand Identity",
          "Creative Campaigns"
        ]
      },

      {
        title: "Manufacturing & Industrial",
        description:
          "Bring industrial businesses online with professional websites, product showcases and digital platforms for manufacturers and suppliers.",

        image:
          "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=1400&auto=format&fit=crop",

        icon: "bi-gear-wide-connected",

        services: [
          "Industrial Websites",
          "Manufacturer Profiles",
          "Product Catalogues",
          "Supplier Platforms",
          "Corporate Branding"
        ]
      }
    ];


    /* ==========================================
       ELEMENTS
    ========================================== */

    const previousSlide =
      document.getElementById("industryPrevious");

    const nextSlide =
      document.getElementById("industryNext");

    const activeImage =
      document.getElementById("industryActiveImage");

    const activeTitle =
      document.getElementById("industryActiveTitle");

    const activeDescription =
      document.getElementById("industryActiveDescription");

    const activeNumber =
      document.getElementById("industryActiveNumber");

    const activeIcon =
      document.getElementById("industryActiveIcon");

    const counter =
      document.getElementById("industryCounter");

    const pagination =
      document.getElementById("industryPagination");

    const previousButton =
      document.getElementById("industryPrev");

    const nextButton =
      document.getElementById("industryNextButton");

    const detailsButton =
      document.getElementById("industryDetailsButton");

    const imageClick =
      document.getElementById("industryImageClick");


    /* POPUP ELEMENTS */

    const modal =
      document.getElementById("industryDetailsModal");

    const modalClose =
      document.getElementById("industryDetailsClose");

    const modalImage =
      document.getElementById("detailsIndustryImage");

    const modalNumber =
      document.getElementById("detailsIndustryNumber");

    const modalTitle =
      document.getElementById("detailsIndustryTitle");

    const modalDescription =
      document.getElementById("detailsIndustryDescription");

    const modalServices =
      document.getElementById("detailsIndustryServices");


    /* CHECK REQUIRED ELEMENTS */

    if (
      !previousSlide ||
      !nextSlide ||
      !activeImage ||
      !previousButton ||
      !nextButton ||
      !pagination ||
      !modal ||
      !modalClose
    ) {
      return;
    }


    /* ==========================================
       CAROUSEL STATE
    ========================================== */

    let currentIndex = 0;
    let previousFocus = null;

    function getIndex(index) {
      return (index + industries.length) % industries.length;
    }


    /* ==========================================
       SIDE PREVIEW
    ========================================== */

    function updatePreview(element, industry) {

      const image = document.createElement("img");
      image.src = industry.image;
      image.alt = industry.title;

      const shade = document.createElement("div");
      shade.className = "industry-slide-shade";

      const caption = document.createElement("div");
      caption.className = "industry-side-caption";

      const icon = document.createElement("i");
      icon.className = `bi ${industry.icon}`;

      const title = document.createElement("h3");
      title.textContent = industry.title;

      caption.append(icon, title);

      element.replaceChildren(image, shade, caption);
    }


    /* ==========================================
       RENDER CAROUSEL
    ========================================== */

    function renderCarousel() {

      const current = industries[currentIndex];

      const previousIndustry =
        industries[getIndex(currentIndex - 1)];

      const nextIndustry =
        industries[getIndex(currentIndex + 1)];


      activeImage.src = current.image;
      activeImage.alt = current.title;

      activeTitle.textContent = current.title;

      activeDescription.textContent =
        current.description;

      activeNumber.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} / 08`;

      activeIcon.innerHTML =
        `<i class="bi ${current.icon}"></i>`;


      updatePreview(previousSlide, previousIndustry);
      updatePreview(nextSlide, nextIndustry);


      counter.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} — 08`;


      pagination.querySelectorAll("button").forEach(
        (dot, index) => {

          dot.classList.toggle(
            "active",
            index === currentIndex
          );

          dot.setAttribute(
            "aria-current",
            index === currentIndex ? "true" : "false"
          );

        }
      );

    }


    /* ==========================================
       CHANGE INDUSTRY
    ========================================== */

    function changeIndustry(direction) {

      currentIndex = getIndex(
        currentIndex + direction
      );

      renderCarousel();

    }


    previousButton.addEventListener("click", () => {
      changeIndustry(-1);
    });

    nextButton.addEventListener("click", () => {
      changeIndustry(1);
    });


    /* PAGINATION CLICK */

    pagination.querySelectorAll("button").forEach(
      (dot) => {

        dot.addEventListener("click", () => {

          currentIndex = getIndex(
            Number(dot.dataset.index)
          );

          renderCarousel();

        });

      }
    );


    /* ==========================================
       OPEN DETAILS POPUP
    ========================================== */

    function openIndustryDetails() {

      const industry = industries[currentIndex];

      previousFocus = document.activeElement;

      modalImage.src = industry.image;
      modalImage.alt = industry.title;

      modalNumber.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} / 08`;

      modalTitle.textContent = industry.title;

      modalDescription.textContent =
        industry.description;


      /* SERVICES LIST */

      modalServices.replaceChildren();

      industry.services.forEach((service) => {

        const li = document.createElement("li");

        const icon = document.createElement("i");

        icon.className = "bi bi-check-circle-fill";

        li.append(
          icon,
          document.createTextNode(service)
        );

        modalServices.appendChild(li);

      });


      /* SHOW POPUP */

      modal.classList.add("active");

      modal.setAttribute(
        "aria-hidden",
        "false"
      );

      document.body.style.overflow = "hidden";

      modalClose.focus();

    }


    /* ==========================================
       CLOSE DETAILS POPUP
    ========================================== */

    function closeIndustryDetails() {

      modal.classList.remove("active");

      modal.setAttribute(
        "aria-hidden",
        "true"
      );

      document.body.style.overflow = "";

      if (previousFocus) {
        previousFocus.focus();
      }

    }


    /* IMAGE CLICK */

    activeImage.addEventListener(
      "click",
      openIndustryDetails
    );

    imageClick.addEventListener(
      "click",
      openIndustryDetails
    );


    /* EXPLORE DETAILS BUTTON */

    if (detailsButton) {

      detailsButton.addEventListener(
        "click",
        openIndustryDetails
      );

    }


    /* CLOSE BUTTON */

    modalClose.addEventListener(
      "click",
      closeIndustryDetails
    );


    /* CLICK OUTSIDE POPUP */

    modal.addEventListener("click", (event) => {

      if (event.target === modal) {
        closeIndustryDetails();
      }

    });


    /* ESCAPE KEY */

    document.addEventListener("keydown", (event) => {

      if (
        event.key === "Escape" &&
        modal.classList.contains("active")
      ) {
        closeIndustryDetails();
      }

    });


    /* ==========================================
       KEYBOARD CAROUSEL NAVIGATION
    ========================================== */

    const carouselSection =
      document.getElementById("industries");

    carouselSection.addEventListener("keydown", (event) => {

      if (
        event.target.closest("button") &&
        (event.key === "ArrowLeft" || event.key === "ArrowRight")
      ) {

        event.preventDefault();

        if (event.key === "ArrowLeft") {
          changeIndustry(-1);
        }

        if (event.key === "ArrowRight") {
          changeIndustry(1);
        }

      }

    });


    /* INITIAL RENDER */

    renderCarousel();

  }


  /* ==========================================
     DOM INITIALIZATION
  ========================================== */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeIndustries
    );

  } else {

    initializeIndustries();

  }

})();

/* ==================================================
   END: NEXTGEN INDUSTRIES CAROUSEL & POPUP
================================================== */


/* =====================================================
   NEXTGEN DIGITAL SOLUTIONS
   OUR TECHNOLOGY STACK
   Interactive Tabs JavaScript
===================================================== */

function initTechnologyStack() {

  const section = document.querySelector("#tech-stack");

  if (!section || section.dataset.initialized === "true") {
    return;
  }

  section.dataset.initialized = "true";

  /* TECHNOLOGY DATA */

  const techData = {

    /* FRONTEND */

    frontend: {
      title: "Frontend Development",

      description:
        "We create responsive, interactive and user-friendly interfaces using modern frontend technologies.",

      technologies: [
        {
          name: "HTML5",
          icon: "devicon-html5-plain colored"
        },
        {
          name: "CSS3",
          icon: "devicon-css3-plain colored"
        },
        {
          name: "JavaScript",
          icon: "devicon-javascript-plain colored"
        },
        {
          name: "React.js",
          icon: "devicon-react-original colored"
        },
        {
          name: "Bootstrap",
          icon: "devicon-bootstrap-plain colored"
        },
        {
          name: "Tailwind CSS",
          icon: "devicon-tailwindcss-original colored"
        }
      ]
    },

    /* BACKEND */

    backend: {
      title: "Backend Development",

      description:
        "We develop secure, scalable and efficient server-side applications, business logic and APIs.",

      technologies: [
        {
          name: "Node.js",
          icon: "devicon-nodejs-plain colored"
        },
        {
          name: "Express.js",
          icon: "devicon-express-original"
        },
        {
          name: "PHP",
          icon: "devicon-php-plain colored"
        },
        {
          name: "Python",
          icon: "devicon-python-plain colored"
        },
        {
          name: "Java",
          icon: "devicon-java-plain colored"
        },
        {
          name: "REST API",
          icon: "bi bi-braces"
        }
      ]
    },

    /* DATABASE */

    database: {
      title: "Database Management",

      description:
        "We manage application data using reliable database technologies for performance, security and scalability.",

      technologies: [
        {
          name: "MongoDB",
          icon: "devicon-mongodb-plain colored"
        },
        {
          name: "MySQL",
          icon: "devicon-mysql-plain colored"
        },
        {
          name: "PostgreSQL",
          icon: "devicon-postgresql-plain colored"
        },
        {
          name: "Firebase",
          icon: "devicon-firebase-plain colored"
        },
        {
          name: "SQLite",
          icon: "devicon-sqlite-plain colored"
        },
        {
          name: "Redis",
          icon: "devicon-redis-plain colored"
        }
      ]
    },

    /* TOOLS & OTHERS */

    tools: {
      title: "Tools & Others",

      description:
        "We use professional development, design, version control and deployment tools to deliver quality projects.",

      technologies: [
        {
          name: "Git",
          icon: "devicon-git-plain colored"
        },
        {
          name: "GitHub",
          icon: "devicon-github-original"
        },
        {
          name: "VS Code",
          icon: "devicon-vscode-plain colored"
        },
        {
          name: "Figma",
          icon: "devicon-figma-plain colored"
        },
        {
          name: "Docker",
          icon: "devicon-docker-plain colored"
        },
        {
          name: "Postman",
          icon: "devicon-postman-plain colored"
        }
      ]
    }

  };

  /* SELECT HTML ELEMENTS */

  const tabs = section.querySelectorAll(".tech-tab");

  const title = section.querySelector(
    "#tech-category-title"
  );

  const description = section.querySelector(
    "#tech-category-description"
  );

  const grid = section.querySelector(
    "#tech-grid"
  );

  /* RENDER TECHNOLOGY CARDS */

  function renderTechnology(category) {

    const data = techData[category];

    if (!data || !grid || !title || !description) {
      return;
    }

    /* ACTIVE TAB */

    tabs.forEach(tab => {

      const isActive =
        tab.dataset.category === category;

      tab.classList.toggle("active", isActive);

      tab.setAttribute(
        "aria-pressed",
        String(isActive)
      );

    });

    /* UPDATE HEADING */

    title.textContent = data.title;

    description.textContent = data.description;

    /* UPDATE TECHNOLOGY CARDS */

    grid.innerHTML = data.technologies.map(
      (tech, index) => {

        return `
          <div
            class="tech-card"
            style="animation-delay: ${index * 0.06}s"
          >

            <div class="tech-card-icon">
              <i class="${tech.icon}" aria-hidden="true"></i>
            </div>

            <div class="tech-card-name">
              ${tech.name}
            </div>

          </div>
        `;

      }
    ).join("");

  }

  /* TAB CLICK EVENTS */

  tabs.forEach(tab => {

    tab.addEventListener("click", () => {

      const category = tab.dataset.category;

      renderTechnology(category);

    });

  });

  /* DEFAULT CATEGORY */

  renderTechnology("frontend");

}

/* INITIALIZATION */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initTechnologyStack
  );

} else {

  initTechnologyStack();

}

/* END: OUR TECHNOLOGY STACK */
