
(() => {
  "use strict";

  function initNGDS() {

    /* =====================================
       1. GET HTML ELEMENTS
    ===================================== */

(() => {
    "use strict";

    function initNGDS() {

        /* =====================================
           1. GET HTML ELEMENTS
        ===================================== */

        const header = document.getElementById("ngdsHeader");
        const menuButton = document.getElementById("ngdsMenuToggle");
        const navMenu = document.getElementById("ngdsNavMenu");
        const overlay = document.getElementById("ngdsMobileOverlay");

        const servicesDropdown = document.getElementById("ngdsServicesDropdown");
        const servicesButton = document.getElementById("ngdsServicesToggle");

        // Theme button is OPTIONAL
        const themeButton = document.getElementById("ngdsThemeToggle");

        // Required navbar elements
        if (
            !header ||
            !menuButton ||
            !navMenu ||
            !overlay ||
            !servicesDropdown ||
            !servicesButton
        ) {
            console.error("NGDS: Required navbar elements are missing.");
            return;
        }

        // Prevent duplicate initialization
        if (header.dataset.ngdsInitialized === "true") return;
        header.dataset.ngdsInitialized = "true";

        const root = document.documentElement;
        const mobileQuery = window.matchMedia("(max-width: 1199.98px)");

        /* =====================================
           2. DARK MODE / LIGHT MODE
           OPTIONAL THEME BUTTON
        ===================================== */

        function applyTheme(theme) {

            const selectedTheme = theme === "dark" ? "dark" : "light";

            root.setAttribute("data-ngds-theme", selectedTheme);

            // Update button only if it exists
            if (themeButton) {

                const icon = themeButton.querySelector("i");
                const label = themeButton.querySelector(".ngds-theme-label");

                if (selectedTheme === "dark") {

                    if (icon) icon.className = "bi bi-sun-fill";
                    if (label) label.textContent = "Light";

                    themeButton.setAttribute(
                        "aria-label",
                        "Switch to light mode"
                    );

                } else {

                    if (icon) icon.className = "bi bi-moon-stars-fill";
                    if (label) label.textContent = "Dark";

                    themeButton.setAttribute(
                        "aria-label",
                        "Switch to dark mode"
                    );
                }
            }

            try {
                localStorage.setItem("ngds-theme", selectedTheme);
            } catch (error) {
                console.warn("NGDS: Theme preference could not be saved.");
            }
        }

        let savedTheme = "light";

        try {
            savedTheme = localStorage.getItem("ngds-theme") || "light";
        } catch (error) {
            savedTheme = "light";
        }

        applyTheme(savedTheme);

        // Attach event only if theme button exists
        if (themeButton) {

            themeButton.addEventListener("click", function () {

                const currentTheme = root.getAttribute("data-ngds-theme");

                applyTheme(
                    currentTheme === "dark" ? "light" : "dark"
                );

            });

        }


        /* =====================================
           3. SERVICES DROPDOWN
        ===================================== */

        function openServices() {

            servicesDropdown.classList.add("open");

            servicesButton.setAttribute(
                "aria-expanded",
                "true"
            );

        }

        function closeServices() {

            servicesDropdown.classList.remove("open");

            servicesButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

        servicesButton.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            if (servicesDropdown.classList.contains("open")) {
                closeServices();
            } else {
                openServices();
            }

        });


        /* =====================================
           4. MOBILE MENU
        ===================================== */

        function openMenu() {

            navMenu.classList.add("open");
            menuButton.classList.add("active");
            overlay.classList.add("show");

            menuButton.setAttribute("aria-expanded", "true");
            menuButton.setAttribute("aria-label", "Close navigation");

            if (mobileQuery.matches) {
                document.body.style.overflow = "hidden";
            }

        }

        function closeMenu() {

            navMenu.classList.remove("open");
            menuButton.classList.remove("active");
            overlay.classList.remove("show");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");

            document.body.style.overflow = "";

            closeServices();

            navMenu.scrollTop = 0;

        }

        menuButton.addEventListener("click", function () {

            if (navMenu.classList.contains("open")) {
                closeMenu();
            } else {
                openMenu();
            }

        });

        overlay.addEventListener("click", closeMenu);


        /* =====================================
           5. NAVIGATION LINKS
        ===================================== */

        const navLinks = Array.from(
            navMenu.querySelectorAll(
                ".ngds-nav-links > a.ngds-nav-link"
            )
        );

        const sections = navLinks
            .map(function (link) {

                const href = link.getAttribute("href");

                if (!href || !href.startsWith("#")) {
                    return null;
                }

                return document.getElementById(href.substring(1));

            })
            .filter(function (section) {
                return section !== null;
            });


        /* =====================================
           6. ACTIVE NAVIGATION
        ===================================== */

        function setActiveLink(sectionId) {

            navLinks.forEach(function (link) {

                const href = link.getAttribute("href");

                link.classList.toggle(
                    "active",
                    href === "#" + sectionId
                );

            });

        }


        /* =====================================
           7. ACTIVE SECTION DETECTION
        ===================================== */

        function updateActiveSection() {

            if (sections.length === 0) return;

            const scrollPosition = window.scrollY + 150;

            let currentSection = sections[0];

            sections.forEach(function (section) {

                if (section.getBoundingClientRect().top <= 150) {
                    currentSection = section;
                }

            });

            if (currentSection) {
                setActiveLink(currentSection.id);
            }

        }

        /* =====================================
           8. HEADER SCROLL FUNCTION
        ===================================== */

        function updateHeader() {

            if (!header) return;

            header.classList.toggle(
                "scrolled",
                window.scrollY > 30
            );

        }


        /* =====================================
           9. SCROLL EVENT
        ===================================== */

        let scrollTicking = false;

        window.addEventListener("scroll", function () {

            if (scrollTicking) return;

            scrollTicking = true;

            window.requestAnimationFrame(function () {

                updateActiveSection();
                updateHeader();

                scrollTicking = false;

            });

        }, { passive: true });


        /* =====================================
           10. HASH CHANGE
        ===================================== */

        function updateFromHash() {

            const hash = window.location.hash;

            if (!hash || hash.length < 2) {
                updateActiveSection();
                return;
            }

            const sectionId = hash.substring(1);

            const target = document.getElementById(sectionId);

            if (target && sections.includes(target)) {
                setActiveLink(sectionId);
            }

        }

        window.addEventListener("hashchange", updateFromHash);


        /* =====================================
           11. CLOSE MENU AFTER NAVIGATION
        ===================================== */

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                if (mobileQuery.matches) {
                    closeMenu();
                }

            });

        });


        /* =====================================
           12. SERVICE LINKS
        ===================================== */

        const serviceLinks = servicesDropdown.querySelectorAll(
            ".ngds-dropdown-menu a"
        );

        serviceLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                closeServices();

                if (mobileQuery.matches) {
                    closeMenu();
                }

            });

        });


        /* =====================================
           13. OUTSIDE CLICK
        ===================================== */

        document.addEventListener("click", function (event) {

            if (!servicesDropdown.contains(event.target)) {
                closeServices();
            }

            if (
                mobileQuery.matches &&
                navMenu.classList.contains("open") &&
                !header.contains(event.target)
            ) {
                closeMenu();
            }

        });


        /* =====================================
           14. ESCAPE KEY
        ===================================== */

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        /* =====================================
           15. RESPONSIVE RESIZE
        ===================================== */

        function handleResize() {

            if (!mobileQuery.matches) {
                closeMenu();
            }

        }

        if (mobileQuery.addEventListener) {

            mobileQuery.addEventListener(
                "change",
                handleResize
            );

        } else {

            mobileQuery.addListener(handleResize);

        }


        /* =====================================
           16. INITIAL UPDATE
        ===================================== */

        updateHeader();
        updateActiveSection();
        updateFromHash();

        console.log("NGDS Navbar initialized successfully.");

    }


    /* =====================================
       INITIALIZE
    ===================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initNGDS,
            { once: true }
        );

    } else {

        initNGDS();

    }

})();

    const header = document.getElementById("ngdsHeader");
    const menuButton = document.getElementById("ngdsMenuToggle");
    const navMenu = document.getElementById("ngdsNavMenu");
    const overlay = document.getElementById("ngdsMobileOverlay");

    const servicesDropdown = document.getElementById("ngdsServicesDropdown");
    const servicesButton = document.getElementById("ngdsServicesToggle");

    const themeButton = document.getElementById("ngdsThemeToggle");

    if (!header || !menuButton || !navMenu || !overlay ||
      !servicesDropdown || !servicesButton || !themeButton) {
      console.error("NGDS: Navbar HTML elements missing. Check element IDs.");
      return;
    }

    // Prevent duplicate initialization
    if (header.dataset.ngdsInitialized === "true") return;
    header.dataset.ngdsInitialized = "true";

    const root = document.documentElement;
    const mobileQuery = window.matchMedia("(max-width: 1199.98px)");

    /* =====================================
       2. DARK MODE / LIGHT MODE
    ===================================== */

    function applyTheme(theme) {

      const selectedTheme = theme === "dark" ? "dark" : "light";

      root.setAttribute("data-ngds-theme", selectedTheme);

      const icon = themeButton.querySelector("i");
      const label = themeButton.querySelector(".ngds-theme-label");

      if (selectedTheme === "dark") {
        if (icon) icon.className = "bi bi-sun-fill";
        if (label) label.textContent = "Light";

        themeButton.setAttribute("aria-label", "Switch to light mode");
      } else {
        if (icon) icon.className = "bi bi-moon-stars-fill";
        if (label) label.textContent = "Dark";

        themeButton.setAttribute("aria-label", "Switch to dark mode");
      }

      try {
        localStorage.setItem("ngds-theme", selectedTheme);
      } catch (error) {
        console.warn("NGDS: Theme preference could not be saved.");
      }
    }

    let savedTheme = "light";

    try {
      savedTheme = localStorage.getItem("ngds-theme") || "light";
    } catch (error) { }

    applyTheme(savedTheme);

    themeButton.addEventListener("click", function () {
      const currentTheme = root.getAttribute("data-ngds-theme");

      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });

    /* =====================================
       3. SERVICES DROPDOWN
    ===================================== */

    function openServices() {
      servicesDropdown.classList.add("open");
      servicesButton.setAttribute("aria-expanded", "true");
    }

    function closeServices() {
      servicesDropdown.classList.remove("open");
      servicesButton.setAttribute("aria-expanded", "false");
    }

    servicesButton.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (servicesDropdown.classList.contains("open")) {
        closeServices();
      } else {
        openServices();
      }
    });

    /* =====================================
       4. MOBILE MENU
    ===================================== */

    function openMenu() {
      navMenu.classList.add("open");
      menuButton.classList.add("active");
      overlay.classList.add("show");

      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "Close navigation");

      if (mobileQuery.matches) {
        document.body.style.overflow = "hidden";
      }
    }

    function closeMenu() {
      navMenu.classList.remove("open");
      menuButton.classList.remove("active");
      overlay.classList.remove("show");

      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");

      document.body.style.overflow = "";

      closeServices();
      navMenu.scrollTop = 0;
    }

    menuButton.addEventListener("click", function () {
      if (navMenu.classList.contains("open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    overlay.addEventListener("click", closeMenu);

    /* =====================================
       5. NAVIGATION LINKS
    ===================================== */

    const navLinks = Array.from(
      navMenu.querySelectorAll(".ngds-nav-links > a.ngds-nav-link")
    );

    const sections = navLinks
      .map(function (link) {
        const href = link.getAttribute("href");

        if (!href || href.charAt(0) !== "#") return null;

        return document.getElementById(href.substring(1));
      })
      .filter(function (section) {
        return section !== null;
      });

    function setActiveLink(sectionId) {
      navLinks.forEach(function (link) {
        const href = link.getAttribute("href");
        const active = href === "#" + sectionId;

        link.classList.toggle("active", active);
      });
    }

    /* =====================================
       6. CORRECT ACTIVE SECTION DETECTION
    ===================================== */

    function updateActiveSection() {

      if (sections.length === 0) return;

      const scrollPosition = window.scrollY + 150;

      let currentSection = sections[0];

      sections.forEach(function (section) {
        if (section.offsetTop <= scrollPosition) {
          currentSection = section;
        }
      });

      if (currentSection) {
        setActiveLink(currentSection.id);
      }
    }

    let scrollTicking = false;

    window.addEventListener("scroll", function () {

      if (scrollTicking) return;

      scrollTicking = true;

      window.requestAnimationFrame(function () {
        updateActiveSection();
        updateHeader();
        scrollTicking = false;
      });

    }, { passive: true });

    /* =====================================
       7. HASH CHANGE
    ===================================== */

    function updateFromHash() {

      const hash = window.location.hash;

      if (!hash || hash.length < 2) {
        updateActiveSection();
        return;
      }

      const sectionId = hash.substring(1);
      const target = document.getElementById(sectionId);

      if (target && sections.includes(target)) {
        setActiveLink(sectionId);
      }
    }

    window.addEventListener("hashchange", updateFromHash);

    /* =====================================
       8. CLOSE MENU AFTER NAVIGATION
    ===================================== */

    navLinks.forEach(function (link) {

      link.addEventListener("click", function () {

        if (mobileQuery.matches) {
          closeMenu();
        }

      });

    });

    const serviceLinks = servicesDropdown.querySelectorAll(
      ".ngds-dropdown-menu a"
    );

    serviceLinks.forEach(function (link) {

      link.addEventListener("click", function () {
        closeServices();

        if (mobileQuery.matches) {
          closeMenu();
        }
      });

    });

    /* =====================================
       9. OUTSIDE CLICK
    ===================================== */

    document.addEventListener("click", function (event) {

      if (!servicesDropdown.contains(event.target)) {
        closeServices();
      }

      if (
        mobileQuery.matches &&
        navMenu.classList.contains("open") &&
        !header.contains(event.target)
      ) {
        closeMenu();
      }

    });

    /* =====================================
       10. ESCAPE KEY
    ===================================== */

    document.addEventListener("keydown", function (event) {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

    /* =====================================
       11. RESPONSIVE RESIZE
    ===================================== */

    function handleResize() {

      if (!mobileQuery.matches) {
        closeMenu();
      }

    }

    if (mobileQuery.addEventListener) {
      mobileQuery.addEventListener("change", handleResize);
    } else {
      mobileQuery.addListener(handleResize);
    }

    /* =====================================
       12. HEADER SCROLL EFFECT
    ===================================== */

    function updateHeader() {
      header.classList.toggle("scrolled", window.scrollY > 20);
    }

    /* =====================================
       13. INITIAL PAGE STATE
    ===================================== */

    function initializeActiveSection() {

      const hash = window.location.hash;

      if (hash && hash.length > 1) {

        const sectionId = hash.substring(1);
        const target = document.getElementById(sectionId);

        if (target && sections.includes(target)) {
          setActiveLink(sectionId);
          return;
        }

      }

      updateActiveSection();
    }

    updateHeader();

    // Wait for layout and images before calculating section positions
    window.addEventListener("load", function () {
      initializeActiveSection();
      updateHeader();
    });

    // Initial state for pages already loaded
    initializeActiveSection();

    console.log("NGDS: Navbar initialized successfully.");

  }

  /* =====================================
     14. START SCRIPT
  ===================================== */

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNGDS, { once: true });
  } else {
    initNGDS();
  }

})();



// =====================================================
// NGDS HERO V3 INTERACTIONS
// Scroll Reveal + Subtle Mouse Movement
// =====================================================

(() => {
  "use strict";

  function initNGDSHero() {

    const hero = document.querySelector(".ngds-hero-v3");
    const visual = document.getElementById("ngdsHeroVisual");

    if (!hero || !visual) return;

    if (hero.dataset.heroInitialized === "true") return;
    hero.dataset.heroInitialized = "true";

    const motionReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Reveal animation
    if ("IntersectionObserver" in window && !motionReduced) {

      const revealItems = hero.querySelectorAll(
        ".ngds-hero-v3-content, .ngds-hero-v3-visual"
      );

      revealItems.forEach((item, index) => {

        item.style.opacity = "0";
        item.style.transition =
          "opacity .8s ease, transform .8s ease";

        item.style.transform = index === 0
          ? "translateY(18px)"
          : "translateY(22px)";

      });

      const observer = new IntersectionObserver(
        (entries) => {

          entries.forEach((entry) => {

            if (!entry.isIntersecting) return;

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            observer.unobserve(entry.target);

          });

        },
        {
          threshold: 0.12
        }
      );

      revealItems.forEach(item => observer.observe(item));

    }

    // Mouse par subtle visual movement
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (finePointer && !motionReduced) {

      let animationFrame = null;

      visual.addEventListener("pointermove", (event) => {

        const rect = visual.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const moveX = (x - 0.5) * 10;
        const moveY = (y - 0.5) * 10;

        if (animationFrame) {
          cancelAnimationFrame(animationFrame);
        }

        animationFrame = requestAnimationFrame(() => {

          visual.style.setProperty(
            "--hero-mouse-x",
            `${moveX}px`
          );

          visual.style.setProperty(
            "--hero-mouse-y",
            `${moveY}px`
          );

        });

      });

      visual.addEventListener("pointerleave", () => {

        visual.style.setProperty("--hero-mouse-x", "0px");
        visual.style.setProperty("--hero-mouse-y", "0px");

      });

    }

    console.log("NGDS Hero V3 initialized.");

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initNGDSHero,
      { once: true }
    );

  } else {

    initNGDSHero();

  }

})();



document.addEventListener("DOMContentLoaded", function () {

  const categories = document.querySelectorAll(".ng-faq-category");
  const panels = document.querySelectorAll(".ng-faq-panel");

  // CATEGORY SWITCHING
  categories.forEach(category => {

    category.addEventListener("click", function () {

      const selectedCategory = this.dataset.category;

      categories.forEach(item => {
        item.classList.remove("active");
      });

      panels.forEach(panel => {
        panel.classList.remove("active");

        panel.querySelectorAll(".ng-faq-item").forEach(item => {
          item.classList.remove("open");
        });
      });

      this.classList.add("active");

      const selectedPanel = document.querySelector(
        `.ng-faq-panel[data-panel="${selectedCategory}"]`
      );

      if (selectedPanel) {
        selectedPanel.classList.add("active");
      }

    });

  });


  // ACCORDION OPEN / CLOSE
  document.querySelectorAll(".ng-faq-question").forEach(question => {

    question.addEventListener("click", function () {

      const currentItem = this.closest(".ng-faq-item");
      const currentPanel = this.closest(".ng-faq-panel");
      const isAlreadyOpen = currentItem.classList.contains("open");

      currentPanel.querySelectorAll(".ng-faq-item").forEach(item => {
        item.classList.remove("open");
      });

      if (!isAlreadyOpen) {
        currentItem.classList.add("open");
      }

    });

  });

});



document.addEventListener("DOMContentLoaded", function () {

  const contactForm = document.getElementById("ngContactForm");

  if (!contactForm) return;

  contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const fullName = document.getElementById("ngFullName").value.trim();
    const email = document.getElementById("ngEmail").value.trim();
    const phone = document.getElementById("ngPhone").value.trim();
    const service = document.getElementById("ngService").value;
    const message = document.getElementById("ngMessage").value.trim();

    const genderInput = document.querySelector(
      'input[name="ngGender"]:checked'
    );

    const gender = genderInput ? genderInput.value : "Not specified";

    const whatsappNumber = "918984240820";

    const whatsappMessage =
      `*NEW WEBSITE INQUIRY*
*NextGen Digital Solutions*

Hello Team,

I would like to enquire about your services.

*Full Name:* ${fullName}
*Email:* ${email}
*Contact Number:* ${phone}
*Service Required:* ${service}
*Gender:* ${gender}

*Message:*
${message}

Submitted through the NextGen Digital Solutions website.`;

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

  });

});



document.addEventListener("DOMContentLoaded", function () {

  // AUTOMATIC COPYRIGHT YEAR
  const footerYear = document.getElementById("ngFooterYear");

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }


  // SMOOTH BACK TO TOP
  const backToTop = document.querySelector(
    '.ng-footer-bottom-links a[href="#home"]'
  );

  if (backToTop) {
    backToTop.addEventListener("click", function (event) {
      const homeSection = document.querySelector("#home");

      if (homeSection) {
        event.preventDefault();

        homeSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        history.replaceState(null, "", "#home");
      }
    });
  }

});



/* =====================================
   DIGITAL MARKETING FAQ ACCORDION
===================================== */

document.querySelectorAll(".dm-faq-question").forEach((button) => {

    button.addEventListener("click", () => {

        const currentItem = button.closest(".dm-faq-item");
        const isActive = currentItem.classList.contains("active");

        document.querySelectorAll(".dm-faq-item").forEach((item) => {
            item.classList.remove("active");

            const question = item.querySelector(".dm-faq-question");
            question.setAttribute("aria-expanded", "false");
        });

        if (!isActive) {
            currentItem.classList.add("active");
            button.setAttribute("aria-expanded", "true");
        }

    });

});



/* =========================================
   NGDS PRELOADER CONTROLLER
========================================= */

(function () {
    const preloader = document.getElementById("ngdsPreloader");
    const progressBar = document.getElementById("ngdsLoaderProgress");
    const percentageText = document.getElementById("ngdsLoaderPercentage");
    const statusText = document.getElementById("ngdsLoaderStatus");

    if (!preloader || !progressBar || !percentageText || !statusText) {
        return;
    }

    let progress = 0;
    let finished = false;

    const loadingMessages = [
        "INITIALIZING EXPERIENCE",
        "LOADING DIGITAL ASSETS",
        "PREPARING YOUR EXPERIENCE",
        "ALMOST READY"
    ];

    function updateProgress(value) {
        progress = Math.min(100, Math.max(0, value));

        progressBar.style.width = progress + "%";
        percentageText.textContent =
            String(Math.floor(progress)).padStart(2, "0") + "%";

        if (progress < 30) {
            statusText.textContent = loadingMessages[0];
        } else if (progress < 60) {
            statusText.textContent = loadingMessages[1];
        } else if (progress < 90) {
            statusText.textContent = loadingMessages[2];
        } else {
            statusText.textContent = loadingMessages[3];
        }
    }

    function animateProgress() {
        if (finished) return;

        if (progress < 90) {
            updateProgress(progress + Math.max(0.15, (90 - progress) * 0.025));
        }

        requestAnimationFrame(animateProgress);
    }

    function completePreloader() {
        if (finished) return;

        finished = true;
        updateProgress(100);
        statusText.textContent = "EXPERIENCE READY";

        setTimeout(function () {
            preloader.classList.add("ngds-loaded");

            setTimeout(function () {
                preloader.style.display = "none";
            }, 800);

        }, 350);
    }

    // Start loading animation
    animateProgress();

    // Hide only after the complete page has loaded
    if (document.readyState === "complete") {
        completePreloader();
    } else {
        window.addEventListener("load", completePreloader, {
            once: true
        });
    }

})();


function completePreloader() {
    if (finished) return;

    finished = true;
    updateProgress(400);
    statusText.textContent = "EXPERIENCE READY";

    setTimeout(function () {
        preloader.classList.add("ngds-loaded");

        setTimeout(function () {
            preloader.style.display = "none";
        }, 1000);

    }, 1000);
}



document.querySelectorAll(".cb-tech-logo img").forEach((logo) => {
    const showFallback = () => {
        logo.style.display = "none";
        const fallback = logo.nextElementSibling;
        if (fallback) {
            fallback.style.display = "block";
        }
    };

    logo.addEventListener("error", showFallback);

    if (logo.complete && logo.naturalWidth === 0) {
        showFallback();
    }
});
