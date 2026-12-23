
document.addEventListener("DOMContentLoaded", () => {

    const header = document.getElementById("ngdsHeader");

    const menuToggle = document.getElementById("ngdsMenuToggle");
    const mobileMenu = document.getElementById("ngdsMobileMenu");

    const dropdowns = document.querySelectorAll(".editorial-dropdown");

    const mobileServices = document.querySelector(".mobile-services");
    const mobileServicesToggle = document.getElementById("mobileServicesToggle");

    const searchToggle = document.getElementById("ngdsSearchToggle");
    const searchOverlay = document.getElementById("ngdsSearchOverlay");
    const searchClose = document.getElementById("ngdsSearchClose");
    const searchInput = document.getElementById("ngdsSearchInput");
    const searchResults = document.getElementById("ngdsSearchResults");
    const searchCount = document.getElementById("ngdsSearchCount");

    /* ===================================
       SCROLL EFFECT
    =================================== */

    function handleScroll() {
        header.classList.toggle("scrolled", window.scrollY > 30);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });


    /* ===================================
       DESKTOP DROPDOWNS
    =================================== */

    dropdowns.forEach(dropdown => {

        const trigger = dropdown.querySelector(".editorial-dropdown-trigger");

        trigger.addEventListener("click", event => {

            event.stopPropagation();

            const wasOpen = dropdown.classList.contains("active");

            dropdowns.forEach(item => {
                item.classList.remove("active");
                item.querySelector(".editorial-dropdown-trigger")
                    .setAttribute("aria-expanded", "false");
            });

            if (!wasOpen) {
                dropdown.classList.add("active");
                trigger.setAttribute("aria-expanded", "true");
            }

        });

    });


    document.addEventListener("click", event => {

        if (!event.target.closest(".editorial-dropdown")) {

            dropdowns.forEach(dropdown => {
                dropdown.classList.remove("active");
                dropdown.querySelector(".editorial-dropdown-trigger")
                    .setAttribute("aria-expanded", "false");
            });

        }

    });


    /* ===================================
       MOBILE NAVIGATION
    =================================== */

    function closeMobileMenu() {

        mobileMenu.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");

        mobileServices.classList.remove("active");
        mobileServicesToggle.setAttribute("aria-expanded", "false");

    }


    menuToggle.addEventListener("click", () => {

        const isOpen = mobileMenu.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

        if (!isOpen) {
            mobileServices.classList.remove("active");
            mobileServicesToggle.setAttribute("aria-expanded", "false");
        }

    });


    /* MOBILE SERVICES ACCORDION */

    mobileServicesToggle.addEventListener("click", () => {

        const isOpen = mobileServices.classList.toggle("active");

        mobileServicesToggle.setAttribute("aria-expanded", String(isOpen));

    });


    /* CLOSE MENU ON NAVIGATION */

    mobileMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMobileMenu);

    });


    /* ===================================
       SEARCH DATABASE
    =================================== */

    const searchData = [

        {
            title: "Home",
            description: "Explore the NGDS digital world.",
            url: "/#home",
            keywords: "home homepage main"
        },

        {
            title: "About Us",
            description: "Discover NextGen Digital Solutions.",
            url: "/#about",
            keywords: "about company introduction"
        },

        {
            title: "Website Development",
            description: "Websites, landing pages and web applications.",
            url: "/services/website-development.html",
            keywords: "website web development web design"
        },

        {
            title: "Website Maintenance",
            description: "Website updates, security and support.",
            url: "/services/website-maintenance.html",
            keywords: "maintenance updates security support"
        },

        {
            title: "Digital Marketing",
            description: "Digital campaigns and online business growth.",
            url: "/services/digital-marketing.html",
            keywords: "marketing social media campaigns advertising"
        },

        {
            title: "SEO Services",
            description: "Search visibility and website optimization.",
            url: "/services/seo-services.html",
            keywords: "seo google search ranking optimization"
        },

        {
            title: "Creative & Branding",
            description: "Logo, graphics and visual brand identity.",
            url: "/services/creative-branding.html",
            keywords: "creative logo branding graphics identity"
        },

        {
            title: "E-Commerce Solutions",
            description: "Online shopping stores and commerce systems.",
            url: "/services/ecommerce-solutions.html",
            keywords: "ecommerce shopping store online shop"
        },

        {
            title: "Hosting & Domain",
            description: "Hosting, domains and digital infrastructure.",
            url: "/services/hosting-domain.html",
            keywords: "hosting domain server website"
        },

        {
            title: "WiFi & Networking",
            description: "WiFi, internet and networking services.",
            url: "/services/wifi-networking.html",
            keywords: "wifi internet networking connectivity"
        },

        {
            title: "App Development",
            description: "Android and iOS mobile applications.",
            url: "/services/app-development.html",
            keywords: "app android ios mobile application"
        },

        {
            title: "Business Management Software",
            description: "Business systems and management solutions.",
            url: "/services/business-management-software.html",
            keywords: "business management crm erp software"
        },

        {
            title: "Software Development",
            description: "Custom software and digital platforms.",
            url: "/services/software-development.html",
            keywords: "custom software application development"
        },

        {
            title: "IT Consulting & Support",
            description: "Technical consulting and IT support.",
            url: "/services/it-consulting-support.html",
            keywords: "it consulting technical support"
        },

        {
            title: "AI & Automation Solutions",
            description: "AI-powered tools and automation systems.",
            url: "/services/ai-automation-solutions.html",
            keywords: "ai artificial intelligence automation chatbot"
        },

        {
            title: "Founder",
            description: "Meet the founder of NGDS.",
            url: "/#founder",
            keywords: "founder leadership"
        },

        {
            title: "Projects",
            description: "Explore our portfolio and completed work.",
            url: "/#projects",
            keywords: "projects portfolio work"
        },

        {
            title: "Our Process",
            description: "Discover our development workflow.",
            url: "/#our-process",
            keywords: "process workflow development"
        },

        {
            title: "Why Choose Us",
            description: "Discover what makes NGDS different.",
            url: "/#why-choose-us",
            keywords: "why choose us benefits"
        },

        {
            title: "FAQ",
            description: "Frequently asked questions.",
            url: "/#faq",
            keywords: "faq questions help"
        },

        {
            title: "Contact",
            description: "Connect with NextGen Digital Solutions.",
            url: "/contact.html",
            keywords: "contact enquiry email phone message"
        },

        {
            title: "Service Catalogue",
            description: "Explore all 13 categories and 77 offerings.",
            url: "/assets/documents/NGDS.pdf",
            keywords: "catalogue pdf services offerings"
        },

        {
            title: "MSME Registration",
            description: "View the official Udyam registration certificate.",
            url: "/assets/documents/Udyam Registration Certificate.pdf",
            keywords: "msme udyam certificate registration"
        }

    ];


    /* ===================================
       OPEN SEARCH
    =================================== */

    function openSearch() {

        searchOverlay.classList.add("active");
        searchOverlay.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeMobileMenu();

        dropdowns.forEach(dropdown => dropdown.classList.remove("active"));

        setTimeout(() => {
            searchInput.focus();
        }, 250);

    }


    /* ===================================
       CLOSE SEARCH
    =================================== */

    function closeSearch() {

        searchOverlay.classList.remove("active");
        searchOverlay.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        searchInput.value = "";

        renderSearchResults("");

    }


    searchToggle.addEventListener("click", openSearch);
    searchClose.addEventListener("click", closeSearch);


    /* CLOSE BY CLICKING OUTSIDE */

    searchOverlay.addEventListener("click", event => {

        if (event.target === searchOverlay) {
            closeSearch();
        }

    });


    /* ===================================
       LIVE SEARCH
    =================================== */

    function renderSearchResults(query) {

        const value = query.trim().toLowerCase();

        if (!value) {

            searchCount.textContent = "0 RESULTS";

            searchResults.innerHTML = `
        <p>Explore our services, projects and digital solutions.</p>
      `;

            return;

        }

        const words = value.split(/\s+/);

        const filtered = searchData.filter(item => {

            const content = (
                item.title + " " +
                item.description + " " +
                item.keywords
            ).toLowerCase();

            return words.every(word => content.includes(word));

        });

        searchCount.textContent = `${filtered.length} RESULTS`;

        if (!filtered.length) {

            searchResults.innerHTML = `
        <div class="editorial-search-empty">
          No matching results found. Try another keyword.
        </div>
      `;

            return;

        }

        searchResults.replaceChildren();

        filtered.forEach(item => {

            const link = document.createElement("a");
            link.className = "editorial-search-result";
            link.href = item.url;

            const content = document.createElement("span");

            const title = document.createElement("b");
            title.textContent = item.title;

            const description = document.createElement("small");
            description.textContent = item.description;

            content.append(title, description);

            const icon = document.createElement("i");
            icon.className = "bi bi-arrow-up-right";

            link.append(content, icon);

            searchResults.appendChild(link);

        });

    }


    searchInput.addEventListener("input", () => {

        renderSearchResults(searchInput.value);

    });


    /* ===================================
       KEYBOARD SHORTCUTS
    =================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeSearch();

            if (mobileMenu.classList.contains("active")) {
                closeMobileMenu();
            }

            dropdowns.forEach(dropdown => {
                dropdown.classList.remove("active");
                dropdown.querySelector(".editorial-dropdown-trigger")
                    .setAttribute("aria-expanded", "false");
            });

        }

        if (
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k"
        ) {

            event.preventDefault();
            openSearch();

        }

    });


    /* ===================================
       RESPONSIVE CLEANUP
    =================================== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 1000) {
            closeMobileMenu();
        }

    });


});





/* =====================================================
   NEXTGEN DIGITAL SOLUTIONS (NGDS)
   MAIN JAVASCRIPT
   HERO JSON + AOS + SWIPER + SWEETALERT2
===================================================== */

"use strict";


/* =====================================================
   01. DOM CONTENT LOADED
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("NGDS Website Initialized");


    /* =================================================
       02. AOS INITIALIZATION
    ================================================= */

    if (typeof AOS !== "undefined") {

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        AOS.init({
            duration: prefersReducedMotion ? 0 : 850,
            easing: "ease-out-cubic",
            once: true,
            offset: 60,
            delay: 0,
            disable: prefersReducedMotion
        });

    }


    /* =================================================
       03. SWEETALERT2 TOAST FUNCTION
    ================================================= */

    window.ngdsToast = function (
        message,
        icon = "success"
    ) {

        if (typeof Swal === "undefined") {
            console.warn("SweetAlert2 is not loaded.");
            return;
        }

        Swal.fire({
            toast: true,
            position: "bottom-end",
            icon: icon,
            title: message,
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
            customClass: {
                popup: "ngds-swal-toast"
            }
        });

    };


    /* =================================================
       04. HERO JSON LOADER
       FILE: /assets/data/hero.json
    ================================================= */

    async function loadHeroData() {

        try {

            const response = await fetch(
                "/assets/data/hero.json",
                {
                    method: "GET",
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (!response.ok) {
                throw new Error(
                    "Hero JSON loading failed: " + response.status
                );
            }

            const data = await response.json();

            if (!data || !data.hero) {
                throw new Error("Invalid Hero JSON structure.");
            }

            console.log("NGDS Hero JSON Loaded:", data.hero);

            renderHeroData(data.hero);

        } catch (error) {

            console.error("NGDS Hero Data Error:", error);

        }

    }


    /* =================================================
       05. HERO JSON RENDER FUNCTION
       Updates matching HTML elements if present.
    ================================================= */

    function renderHeroData(hero) {

        if (!hero) return;


        // Hero eyebrow
        const eyebrow = document.querySelector(
            ".ngds-hero-kicker span:last-child"
        );

        if (eyebrow && hero.eyebrow) {
            eyebrow.textContent = hero.eyebrow;
        }


        // Hero location
        const location = document.querySelector(
            ".ngds-hero-location"
        );

        if (location && hero.location) {
            location.textContent = hero.location;
        }


        // Hero heading
        const heading = hero.heading;

        if (heading) {

            const title = document.querySelector(
                ".ngds-hero-title"
            );

            if (title) {

                const line1 = document.createTextNode(
                    heading.line1 + " "
                );

                const line2 = document.createElement("span");
                line2.className = "ngds-title-outline";
                line2.textContent = heading.line2;

                const line3 = document.createElement("span");
                line3.className = "ngds-title-last";
                line3.textContent = heading.line3;

                const accent = document.createElement("span");
                accent.className = "ngds-red-dot";
                accent.textContent = heading.accent || ".";

                line3.appendChild(accent);

                title.replaceChildren(
                    line1,
                    line2,
                    line3
                );

            }

        }


        // Hero description
        const description = document.querySelector(
            ".ngds-hero-description"
        );

        if (description && hero.description) {

            // Preserve SEO description as text.
            description.textContent = hero.description;

        }


        // Hero CTA buttons
        if (hero.buttons) {

            hero.buttons.forEach(function (button) {

                const selector = button.type === "primary"
                    ? ".ngds-hero-primary"
                    : ".ngds-hero-secondary";

                const element = document.querySelector(selector);

                if (!element) return;

                element.href = button.url;
                element.setAttribute("aria-label", button.text);

                const textElement = element.querySelector("span");

                if (textElement) {
                    textElement.textContent = button.text;
                } else {
                    const icon = element.querySelector("i");

                    element.textContent = button.text + " ";

                    if (icon) {
                        element.appendChild(icon);
                    }
                }

            });

        }


        // MSME trust information
        if (hero.trust) {

            const trustTitle = document.querySelector(
                ".ngds-trust-text strong"
            );

            const trustDescription = document.querySelector(
                ".ngds-trust-text span"
            );

            const trustLink = document.querySelector(
                ".ngds-hero-trust > a"
            );

            if (trustTitle) {
                trustTitle.textContent = hero.trust.title;
            }

            if (trustDescription) {
                trustDescription.textContent = hero.trust.description;
            }

            if (trustLink) {
                trustLink.href = hero.trust.url;
            }

        }


        // Visual labels
        if (hero.visual) {

            const visualLabel = document.querySelector(
                ".ngds-visual-label span"
            );

            const visualHeading = document.querySelector(
                ".ngds-visual-heading"
            );

            const visualFooter = document.querySelector(
                ".ngds-visual-bottom span:first-child"
            );

            const visualBrand = document.querySelector(
                ".ngds-visual-bottom span:last-child"
            );

            if (visualLabel) {
                visualLabel.textContent = hero.visual.label;
            }

            if (visualHeading && Array.isArray(hero.visual.heading)) {

                visualHeading.replaceChildren();

                hero.visual.heading.forEach(function (item, index) {

                    const span = document.createElement("span");

                    if (index === 2) {
                        span.className = "ngds-visual-red";
                    }

                    span.textContent = item;

                    visualHeading.appendChild(span);

                });

            }

            if (visualFooter) {
                visualFooter.textContent = hero.visual.footer;
            }

            if (visualBrand) {
                visualBrand.textContent = hero.visual.brand;
            }

        }


        // Hero bottom text
        if (hero.bottom) {

            const bottomNumber = document.querySelector(
                ".ngds-bottom-number"
            );

            const bottomText = document.querySelector(
                ".ngds-bottom-left span:last-child"
            );

            const scrollLink = document.querySelector(
                ".ngds-scroll-link"
            );

            if (bottomNumber) {
                bottomNumber.textContent = hero.bottom.number;
            }

            if (bottomText) {
                bottomText.textContent = hero.bottom.text;
            }

            if (scrollLink) {

                scrollLink.href = hero.bottom.scrollUrl;

                const icon = scrollLink.querySelector("i");

                scrollLink.textContent = hero.bottom.scrollText + " ";

                if (icon) {
                    scrollLink.appendChild(icon);
                }

            }

        }


        // Rebuild service preview from JSON
        if (Array.isArray(hero.services)) {

            const wrapper = document.querySelector(
                ".ngdsHeroSwiper .swiper-wrapper"
            );

            if (wrapper) {

                wrapper.replaceChildren();

                hero.services.forEach(function (service) {

                    const slide = document.createElement("div");
                    slide.className = "swiper-slide";

                    const card = document.createElement("div");
                    card.className = "ngds-service-slide";

                    const number = document.createElement("span");
                    number.textContent = service.number;

                    const content = document.createElement("div");

                    const title = document.createElement("h3");
                    title.textContent = service.title;

                    const description = document.createElement("p");
                    description.textContent = service.description;

                    const icon = document.createElement("i");
                    icon.className = "bi " + service.icon;
                    icon.setAttribute("aria-hidden", "true");

                    content.append(title, description);
                    card.append(number, content, icon);
                    slide.appendChild(card);

                    wrapper.appendChild(slide);

                });

            }

        }


        // Refresh AOS after content updates
        if (typeof AOS !== "undefined") {
            AOS.refreshHard();
        }


        // Initialize Swiper after JSON rendering
        initializeHeroSwiper();

    }


    /* =================================================
       06. HERO SWIPER INITIALIZATION
    ================================================= */

    let heroSwiper = null;

    function initializeHeroSwiper() {

        const swiperElement = document.querySelector(
            ".ngdsHeroSwiper"
        );

        if (!swiperElement || typeof Swiper === "undefined") {
            return;
        }

        // Destroy previous instance if present
        if (heroSwiper) {
            heroSwiper.destroy(true, true);
            heroSwiper = null;
        }

        const slideCount = swiperElement.querySelectorAll(
            ".swiper-slide"
        ).length;

        if (slideCount === 0) return;

        heroSwiper = new Swiper(swiperElement, {

            slidesPerView: 1,
            spaceBetween: 15,
            loop: slideCount > 1,
            speed: 650,

            autoplay: slideCount > 1 ? {
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            } : false,

            navigation: {
                nextEl: ".ngds-swiper-next",
                prevEl: ".ngds-swiper-prev"
            },

            keyboard: {
                enabled: true
            },

            a11y: {
                enabled: true
            }

        });

    }


    /* =================================================
       07. HERO CONTACT BUTTON
    ================================================= */

    const projectButton = document.querySelector(
        ".ngds-hero-primary"
    );

    if (projectButton) {

        projectButton.addEventListener("click", function () {

            console.log("NGDS Project Enquiry Clicked");

        });

    }


    /* =================================================
       08. HERO SCROLL LINK
    ================================================= */

    const scrollLink = document.querySelector(
        ".ngds-scroll-link"
    );

    if (scrollLink) {

        scrollLink.addEventListener("click", function (event) {

            const target = document.querySelector("#services");

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    }


    /* =================================================
       09. START HERO JSON LOADING
    ================================================= */

    loadHeroData();


});





/* =====================================================
   NGDS ABOUT SECTION
   JSON DATA LOADER + CONTENT RENDERER
   FILE: /assets/data/about.json
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    async function loadAboutData() {

        try {

            const response = await fetch("/assets/data/about.json");

            if (!response.ok) {
                throw new Error("About JSON loading failed: " + response.status);
            }

            const data = await response.json();

            if (!data || !data.about) {
                throw new Error("Invalid About JSON structure.");
            }

            renderAboutSection(data.about);

            console.log("NGDS About Section Loaded Successfully.");

        } catch (error) {

            console.error("NGDS About Section Error:", error);

        }

    }


    /* =============================================
       RENDER ABOUT CONTENT
    ============================================= */

    function renderAboutSection(about) {

        // Eyebrow
        const eyebrow = document.querySelector(
            ".ngds-about-eyebrow"
        );

        if (eyebrow && about.eyebrow) {

            const line = eyebrow.querySelector("span");

            eyebrow.textContent = about.eyebrow;

            if (line) {
                eyebrow.prepend(line);
            }

        }


        // Main heading
        const heading = document.querySelector(
            ".ngds-about-title"
        );

        if (heading && about.heading) {

            heading.replaceChildren();

            const line1 = document.createTextNode(
                about.heading.line1 + " "
            );

            const line2 = document.createElement("span");
            line2.className = "ngds-about-outline";
            line2.textContent = about.heading.line2;

            const line3 = document.createElement("span");
            line3.textContent = about.heading.line3;

            const line4 = document.createElement("span");
            line4.className = "ngds-about-red";
            line4.textContent = about.heading.line4;

            heading.append(
                line1,
                line2,
                line3,
                line4
            );

        }


        // Intro
        const intro = document.querySelector(
            "#ngdsAboutIntro"
        );

        if (intro && about.intro) {
            intro.textContent = about.intro;
        }


        // Description
        const description = document.querySelector(
            "#ngdsAboutDescription"
        );

        if (description && about.description) {
            description.textContent = about.description;
        }


        // CTA
        const cta = document.querySelector(
            ".ngds-about-link"
        );

        if (cta && about.cta) {

            cta.href = about.cta.url;

            const text = cta.querySelector("span");

            if (text) {
                text.textContent = about.cta.text;
            }

        }


        // Visual card
        if (about.visual) {

            const visual = about.visual;

            const label = document.querySelector(
                ".ngds-about-card-top span:first-child"
            );

            const reference = document.querySelector(
                ".ngds-about-card-top span:last-child"
            );

            const monogram = document.querySelector(
                ".ngds-about-monogram"
            );

            const purposeLabel = document.querySelector(
                ".ngds-about-card-message > span"
            );

            const purpose = document.querySelector(
                "#ngdsAboutPurpose"
            );

            const footer = document.querySelector(
                ".ngds-about-card-footer span:first-child"
            );

            const brand = document.querySelector(
                ".ngds-about-card-footer span:last-child"
            );

            if (label) label.textContent = visual.label;

            if (reference) reference.textContent = visual.reference;

            if (monogram) {

                monogram.textContent = visual.monogram;

                const registered = document.createElement("span");
                registered.textContent = "®";

                monogram.appendChild(registered);

            }

            if (purposeLabel) {
                purposeLabel.textContent = visual.purposeLabel;
            }

            if (purpose) {
                purpose.textContent = visual.purpose;
            }

            if (footer) {
                footer.textContent = visual.footer;
            }

            if (brand) {
                brand.textContent = visual.brand;
            }

        }


        // Floating note
        if (about.note) {

            const noteTitle = document.querySelector(
                ".ngds-about-note strong"
            );

            const noteDescription = document.querySelector(
                ".ngds-about-note > div span"
            );

            if (noteTitle) {
                noteTitle.textContent = about.note.title;
            }

            if (noteDescription) {
                noteDescription.textContent = about.note.description;
            }

        }


        // Highlights heading
        if (about.highlightsHeading) {

            const highlightEyebrow = document.querySelector(
                ".ngds-about-highlight-heading > span"
            );

            const highlightDescription = document.querySelector(
                ".ngds-about-highlight-heading p"
            );

            if (highlightEyebrow) {
                highlightEyebrow.textContent =
                    about.highlightsHeading.eyebrow;
            }

            if (highlightDescription) {
                highlightDescription.textContent =
                    about.highlightsHeading.description;
            }

        }


        // Highlights cards
        const highlightGrid = document.querySelector(
            ".ngds-about-highlight-grid"
        );

        if (highlightGrid && Array.isArray(about.highlights)) {

            highlightGrid.replaceChildren();

            about.highlights.forEach(function (item) {

                const card = document.createElement("div");
                card.className = "ngds-about-highlight";

                const number = document.createElement("span");
                number.className = "ngds-about-highlight-number";
                number.textContent = item.number;

                const icon = document.createElement("i");
                icon.className = "bi " + item.icon;
                icon.setAttribute("aria-hidden", "true");

                const title = document.createElement("h3");
                title.textContent = item.title;

                const text = document.createElement("p");
                text.textContent = item.description;

                card.append(
                    number,
                    icon,
                    title,
                    text
                );

                highlightGrid.appendChild(card);

            });

        }


        // Bottom ecosystem information
        if (about.bottom) {

            const bottomLabel = document.querySelector(
                ".ngds-about-bottom-label span"
            );

            const bottomCount = document.querySelector(
                ".ngds-about-bottom-label strong"
            );

            const bottomLink = document.querySelector(
                ".ngds-about-bottom > a"
            );

            if (bottomLabel) {
                bottomLabel.textContent = about.bottom.label;
            }

            if (bottomCount) {
                bottomCount.textContent = about.bottom.count;
            }

            if (bottomLink) {

                bottomLink.href = about.bottom.linkUrl;

                const icon = bottomLink.querySelector("i");

                bottomLink.textContent = about.bottom.linkText + " ";

                if (icon) {
                    bottomLink.appendChild(icon);
                }

            }

        }


        // Refresh AOS after dynamic content rendering
        if (typeof AOS !== "undefined") {
            AOS.refreshHard();
        }

    }


    /* =============================================
       INITIALIZE ABOUT SECTION
    ============================================= */

    loadAboutData();

});





/* =========================================================
   NEXTGEN DIGITAL SOLUTIONS (NGDS)
   MAIN WEBSITE JAVASCRIPT
   HERO + ABOUT + SERVICES
   JSON DATA LOADING + AOS + SWIPER + SWEETALERT2
========================================================= */

"use strict";


/* =========================================================
   01. MAIN INITIALIZATION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("NGDS Website Initialized");


    /* =====================================================
       02. AOS INITIALIZATION
    ===================================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (typeof AOS !== "undefined") {

        AOS.init({
            duration: reducedMotion ? 0 : 850,
            easing: "ease-out-cubic",
            once: true,
            offset: 60,
            delay: 0,
            disable: reducedMotion
        });

    }


    /* =====================================================
       03. SWEETALERT2 TOAST
    ===================================================== */

    window.ngdsToast = function (
        message,
        icon = "success"
    ) {

        if (typeof Swal === "undefined") {
            console.warn("SweetAlert2 is not loaded.");
            return;
        }

        Swal.fire({
            toast: true,
            position: "bottom-end",
            icon: icon,
            title: message,
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
            customClass: {
                popup: "ngds-swal-toast"
            }
        });

    };


    /* =====================================================
       04. COMMON JSON LOADER
    ===================================================== */

    async function fetchNGDSData(path) {

        const response = await fetch(path, {
            method: "GET",
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error(
                "Unable to load " + path +
                " | Status: " + response.status
            );
        }

        return await response.json();

    }


    /* =====================================================
       05. HERO SECTION
       FILE: /assets/data/hero.json
    ===================================================== */

    let heroSwiper = null;


    async function loadHeroData() {

        const heroSection = document.querySelector(".ngds-hero");

        if (!heroSection) return;

        try {

            const data = await fetchNGDSData(
                "/assets/data/hero.json"
            );

            if (!data || !data.hero) {
                throw new Error("Invalid hero JSON structure.");
            }

            renderHeroData(data.hero);

            console.log("NGDS Hero Loaded Successfully.");

        } catch (error) {

            console.error("NGDS Hero Error:", error);

        }

    }


    function renderHeroData(hero) {

        if (!hero) return;


        /* HERO EYEBROW */

        const eyebrow = document.querySelector(
            ".ngds-hero-kicker span:last-child"
        );

        if (eyebrow && hero.eyebrow) {
            eyebrow.textContent = hero.eyebrow;
        }


        /* LOCATION */

        const location = document.querySelector(
            ".ngds-hero-location"
        );

        if (location && hero.location) {
            location.textContent = hero.location;
        }


        /* MAIN HEADING */

        const title = document.querySelector(
            ".ngds-hero-title"
        );

        if (title && hero.heading) {

            const line1 = document.createTextNode(
                hero.heading.line1 + " "
            );

            const line2 = document.createElement("span");
            line2.className = "ngds-title-outline";
            line2.textContent = hero.heading.line2;

            const line3 = document.createElement("span");
            line3.className = "ngds-title-last";
            line3.textContent = hero.heading.line3;

            const accent = document.createElement("span");
            accent.className = "ngds-red-dot";
            accent.textContent = hero.heading.accent || ".";

            line3.appendChild(accent);

            title.replaceChildren(line1, line2, line3);

        }


        /* DESCRIPTION */

        const description = document.querySelector(
            ".ngds-hero-description"
        );

        if (description && hero.description) {
            description.textContent = hero.description;
        }


        /* CTA BUTTONS */

        if (Array.isArray(hero.buttons)) {

            hero.buttons.forEach(function (button) {

                const selector = button.type === "primary"
                    ? ".ngds-hero-primary"
                    : ".ngds-hero-secondary";

                const element = document.querySelector(selector);

                if (!element) return;

                element.href = button.url;

                element.setAttribute(
                    "aria-label",
                    button.text
                );

                const textElement = element.querySelector("span");

                if (textElement) {
                    textElement.textContent = button.text;
                }

            });

        }


        /* TRUST / MSME */

        if (hero.trust) {

            const trustTitle = document.querySelector(
                ".ngds-trust-text strong"
            );

            const trustDescription = document.querySelector(
                ".ngds-trust-text span"
            );

            const trustLink = document.querySelector(
                ".ngds-hero-trust > a"
            );

            if (trustTitle) {
                trustTitle.textContent = hero.trust.title;
            }

            if (trustDescription) {
                trustDescription.textContent =
                    hero.trust.description;
            }

            if (trustLink) {
                trustLink.href = hero.trust.url;
            }

        }


        /* VISUAL CARD */

        if (hero.visual) {

            const visualLabel = document.querySelector(
                ".ngds-visual-label span"
            );

            const visualHeading = document.querySelector(
                ".ngds-visual-heading"
            );

            const visualFooter = document.querySelector(
                ".ngds-visual-bottom span:first-child"
            );

            const visualBrand = document.querySelector(
                ".ngds-visual-bottom span:last-child"
            );

            if (visualLabel) {
                visualLabel.textContent = hero.visual.label;
            }

            if (
                visualHeading &&
                Array.isArray(hero.visual.heading)
            ) {

                visualHeading.replaceChildren();

                hero.visual.heading.forEach(function (item, index) {

                    const span = document.createElement("span");

                    if (index === 2) {
                        span.className = "ngds-visual-red";
                    }

                    span.textContent = item;

                    visualHeading.appendChild(span);

                });

            }

            if (visualFooter) {
                visualFooter.textContent = hero.visual.footer;
            }

            if (visualBrand) {
                visualBrand.textContent = hero.visual.brand;
            }

        }


        /* HERO BOTTOM */

        if (hero.bottom) {

            const bottomNumber = document.querySelector(
                ".ngds-bottom-number"
            );

            const bottomText = document.querySelector(
                ".ngds-bottom-left span:last-child"
            );

            const scrollLink = document.querySelector(
                ".ngds-scroll-link"
            );

            if (bottomNumber) {
                bottomNumber.textContent = hero.bottom.number;
            }

            if (bottomText) {
                bottomText.textContent = hero.bottom.text;
            }

            if (scrollLink) {

                scrollLink.href = hero.bottom.scrollUrl;

                const icon = scrollLink.querySelector("i");

                scrollLink.textContent =
                    hero.bottom.scrollText + " ";

                if (icon) {
                    scrollLink.appendChild(icon);
                }

            }

        }


        /* HERO SERVICE SLIDER */

        if (Array.isArray(hero.services)) {

            const wrapper = document.querySelector(
                ".ngdsHeroSwiper .swiper-wrapper"
            );

            if (wrapper) {

                wrapper.replaceChildren();

                hero.services.forEach(function (service) {

                    const slide = document.createElement("div");
                    slide.className = "swiper-slide";

                    const card = document.createElement("div");
                    card.className = "ngds-service-slide";

                    const number = document.createElement("span");
                    number.textContent = service.number;

                    const content = document.createElement("div");

                    const heading = document.createElement("h3");
                    heading.textContent = service.title;

                    const text = document.createElement("p");
                    text.textContent = service.description;

                    const icon = document.createElement("i");
                    icon.className = "bi " + service.icon;

                    content.append(heading, text);
                    card.append(number, content, icon);
                    slide.appendChild(card);
                    wrapper.appendChild(slide);

                });

            }

        }


        initializeHeroSwiper();

    }


    /* =====================================================
       06. HERO SWIPER
    ===================================================== */

    function initializeHeroSwiper() {

        const swiperElement = document.querySelector(
            ".ngdsHeroSwiper"
        );

        if (!swiperElement || typeof Swiper === "undefined") {
            return;
        }

        if (heroSwiper) {
            heroSwiper.destroy(true, true);
            heroSwiper = null;
        }

        const slideCount = swiperElement.querySelectorAll(
            ".swiper-slide"
        ).length;

        if (slideCount === 0) return;

        heroSwiper = new Swiper(swiperElement, {

            slidesPerView: 1,
            spaceBetween: 15,
            loop: slideCount > 1,
            speed: 650,

            autoplay: slideCount > 1 ? {
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            } : false,

            navigation: {
                nextEl: ".ngds-swiper-next",
                prevEl: ".ngds-swiper-prev"
            },

            keyboard: {
                enabled: true
            },

            a11y: {
                enabled: true
            }

        });

    }


    /* =====================================================
       07. ABOUT SECTION
       FILE: /assets/data/about.json
    ===================================================== */

    async function loadAboutData() {

        const aboutSection = document.querySelector(".ngds-about");

        if (!aboutSection) return;

        try {

            const data = await fetchNGDSData(
                "/assets/data/about.json"
            );

            if (!data || !data.about) {
                throw new Error("Invalid About JSON structure.");
            }

            renderAboutData(data.about);

            console.log("NGDS About Loaded Successfully.");

        } catch (error) {

            console.error("NGDS About Error:", error);

        }

    }


    function renderAboutData(about) {

        if (!about) return;


        /* EYEBROW */

        const eyebrow = document.querySelector(
            ".ngds-about-eyebrow"
        );

        if (eyebrow && about.eyebrow) {

            const line = eyebrow.querySelector("span");

            eyebrow.textContent = about.eyebrow;

            if (line) {
                eyebrow.prepend(line);
            }

        }


        /* MAIN HEADING */

        const heading = document.querySelector(
            ".ngds-about-title"
        );

        if (heading && about.heading) {

            const fragment = document.createDocumentFragment();

            const line1 = document.createTextNode(
                about.heading.line1 + " "
            );

            const line2 = document.createElement("span");
            line2.className = "ngds-about-outline";
            line2.textContent = about.heading.line2;

            const line3 = document.createTextNode(
                about.heading.line3 + " "
            );

            const line4 = document.createElement("span");
            line4.className = "ngds-about-red";
            line4.textContent = about.heading.line4;

            fragment.append(line1, line2, line3, line4);

            heading.replaceChildren(fragment);

        }


        /* INTRO */

        const intro = document.querySelector("#ngdsAboutIntro");

        if (intro && about.intro) {
            intro.textContent = about.intro;
        }


        /* DESCRIPTION */

        const description = document.querySelector(
            "#ngdsAboutDescription"
        );

        if (description && about.description) {
            description.textContent = about.description;
        }


        /* CTA */

        const cta = document.querySelector(".ngds-about-link");

        if (cta && about.cta) {

            cta.href = about.cta.url;

            const text = cta.querySelector("span");

            if (text) {
                text.textContent = about.cta.text;
            }

        }


        /* VISUAL CARD */

        if (about.visual) {

            const visual = about.visual;

            const label = document.querySelector(
                ".ngds-about-card-top span:first-child"
            );

            const reference = document.querySelector(
                ".ngds-about-card-top span:last-child"
            );

            const monogram = document.querySelector(
                ".ngds-about-monogram"
            );

            const purposeLabel = document.querySelector(
                ".ngds-about-card-message > span"
            );

            const purpose = document.querySelector(
                "#ngdsAboutPurpose"
            );

            const footer = document.querySelector(
                ".ngds-about-card-footer span:first-child"
            );

            const brand = document.querySelector(
                ".ngds-about-card-footer span:last-child"
            );

            if (label) label.textContent = visual.label;

            if (reference) reference.textContent = visual.reference;

            if (monogram) {

                monogram.textContent = visual.monogram;

                const registered = document.createElement("span");
                registered.textContent = "®";

                monogram.appendChild(registered);

            }

            if (purposeLabel) {
                purposeLabel.textContent = visual.purposeLabel;
            }

            if (purpose) {
                purpose.textContent = visual.purpose;
            }

            if (footer) {
                footer.textContent = visual.footer;
            }

            if (brand) {
                brand.textContent = visual.brand;
            }

        }


        /* FLOATING NOTE */

        if (about.note) {

            const noteTitle = document.querySelector(
                ".ngds-about-note strong"
            );

            const noteDescription = document.querySelector(
                ".ngds-about-note > div span"
            );

            if (noteTitle) {
                noteTitle.textContent = about.note.title;
            }

            if (noteDescription) {
                noteDescription.textContent =
                    about.note.description;
            }

        }


        /* HIGHLIGHTS HEADING */

        if (about.highlightsHeading) {

            const title = document.querySelector(
                ".ngds-about-highlight-heading > span"
            );

            const text = document.querySelector(
                ".ngds-about-highlight-heading p"
            );

            if (title) {
                title.textContent = about.highlightsHeading.eyebrow;
            }

            if (text) {
                text.textContent =
                    about.highlightsHeading.description;
            }

        }


        /* HIGHLIGHT CARDS */

        const highlightGrid = document.querySelector(
            ".ngds-about-highlight-grid"
        );

        if (
            highlightGrid &&
            Array.isArray(about.highlights)
        ) {

            highlightGrid.replaceChildren();

            about.highlights.forEach(function (item) {

                const card = document.createElement("div");
                card.className = "ngds-about-highlight";

                const number = document.createElement("span");
                number.className = "ngds-about-highlight-number";
                number.textContent = item.number;

                const icon = document.createElement("i");
                icon.className = "bi " + item.icon;
                icon.setAttribute("aria-hidden", "true");

                const title = document.createElement("h3");
                title.textContent = item.title;

                const text = document.createElement("p");
                text.textContent = item.description;

                card.append(number, icon, title, text);

                highlightGrid.appendChild(card);

            });

        }


        /* BOTTOM STRIP */

        if (about.bottom) {

            const label = document.querySelector(
                ".ngds-about-bottom-label span"
            );

            const count = document.querySelector(
                ".ngds-about-bottom-label strong"
            );

            const link = document.querySelector(
                ".ngds-about-bottom > a"
            );

            if (label) {
                label.textContent = about.bottom.label;
            }

            if (count) {
                count.textContent = about.bottom.count;
            }

            if (link) {

                link.href = about.bottom.linkUrl;

                const icon = link.querySelector("i");

                link.textContent =
                    about.bottom.linkText + " ";

                if (icon) {
                    link.appendChild(icon);
                }

            }

        }

    }


    /* =====================================================
       08. SERVICES SECTION
       FILE: /assets/data/services.json
    ===================================================== */

    const categoryList = document.getElementById(
        "ngdsCategoryList"
    );

    const serviceItems = document.getElementById(
        "ngdsServiceItems"
    );

    const searchInput = document.getElementById(
        "ngdsServiceSearch"
    );

    const activeCategory = document.getElementById(
        "ngdsActiveCategory"
    );

    const activeNumber = document.getElementById(
        "ngdsActiveNumber"
    );

    const categoryDescription = document.getElementById(
        "ngdsCategoryDescription"
    );

    const resultCount = document.getElementById(
        "ngdsServiceResultCount"
    );

    const categoryCount = document.getElementById(
        "ngdsCategoryCount"
    );

    const footerText = document.getElementById(
        "ngdsServicesFooterText"
    );

    const categoryEnquiry = document.getElementById(
        "ngdsCategoryEnquiry"
    );

    const emptyState = document.getElementById(
        "ngdsServicesEmpty"
    );


    let serviceCategories = [];
    let selectedCategoryIndex = 0;


    /* =====================================================
       09. LOAD SERVICES JSON
    ===================================================== */

    async function loadServicesData() {

        if (!categoryList || !serviceItems) return;

        try {

            const data = await fetchNGDSData(
                "/assets/data/services.json"
            );

            if (
                !data ||
                !data.services ||
                !Array.isArray(data.services.categories)
            ) {
                throw new Error(
                    "Invalid services JSON structure."
                );
            }

            serviceCategories = data.services.categories;

            const totalOfferings = serviceCategories.reduce(
                function (total, category) {
                    return total + category.offerings.length;
                },
                0
            );

            console.log(
                "NGDS Categories:",
                serviceCategories.length
            );

            console.log(
                "NGDS Offerings:",
                totalOfferings
            );

            if (
                serviceCategories.length !== 13 ||
                totalOfferings !== 77
            ) {
                console.warn(
                    "Check NGDS service catalogue counts."
                );
            }

            renderCategoryNavigation();

            selectCategory(0, false);

            console.log("NGDS Services Loaded Successfully.");

        } catch (error) {

            console.error("NGDS Services Error:", error);

        }

    }


    /* =====================================================
       10. RENDER CATEGORY NAVIGATION
    ===================================================== */

    function renderCategoryNavigation() {

        categoryList.replaceChildren();

        if (categoryCount) {
            categoryCount.textContent = String(
                serviceCategories.length
            ).padStart(2, "0");
        }

        serviceCategories.forEach(function (category, index) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "ngds-category-button";

            button.dataset.index = index;

            button.setAttribute("aria-pressed", "false");

            const number = document.createElement("span");
            number.className = "ngds-category-number";
            number.textContent = category.number;

            const name = document.createElement("span");
            name.className = "ngds-category-name";
            name.textContent = category.name;

            const count = document.createElement("span");
            count.className = "ngds-category-count";
            count.textContent = category.count;

            button.append(number, name, count);

            button.addEventListener("click", function () {
                selectCategory(index, true);
            });

            categoryList.appendChild(button);

        });

    }


    /* =====================================================
       11. MOBILE CATEGORY SCROLL
       Scroll category strip only.
       Do not move the entire page.
    ===================================================== */

    function keepActiveCategoryVisible(button) {

        if (!button || window.innerWidth > 767) {
            return;
        }

        const container = categoryList;

        const buttonLeft = button.offsetLeft;
        const buttonWidth = button.offsetWidth;

        const visibleLeft = container.scrollLeft;
        const visibleRight = visibleLeft + container.clientWidth;

        const buttonRight = buttonLeft + buttonWidth;

        let targetLeft = visibleLeft;

        if (buttonLeft < visibleLeft) {

            targetLeft = buttonLeft - 13;

        } else if (buttonRight > visibleRight) {

            targetLeft =
                buttonRight - container.clientWidth + 13;

        }

        container.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: "smooth"
        });

    }


    /* =====================================================
       12. SELECT CATEGORY
    ===================================================== */

    function selectCategory(index, moveToVisible = true) {

        if (!serviceCategories[index]) return;

        selectedCategoryIndex = index;

        const category = serviceCategories[index];

        const buttons = categoryList.querySelectorAll(
            ".ngds-category-button"
        );

        buttons.forEach(function (button, buttonIndex) {

            const isActive = buttonIndex === index;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });


        // Update category information.
        if (activeCategory) {
            activeCategory.textContent = category.name;
        }

        if (activeNumber) {
            activeNumber.textContent = category.number;
        }

        if (categoryDescription) {
            categoryDescription.textContent =
                category.description;
        }


        // Reset search.
        if (searchInput) {
            searchInput.value = "";
        }


        // Update category enquiry URL.
        if (categoryEnquiry) {

            const url = new URL(
                "/contact.html",
                window.location.origin
            );

            url.searchParams.set(
                "category",
                category.name
            );

            categoryEnquiry.href =
                url.pathname + url.search;

        }


        // Render selected category offerings.
        renderServiceItems(category);


        // Scroll horizontal category list only.
        if (moveToVisible) {

            const activeButton = buttons[index];

            keepActiveCategoryVisible(activeButton);

        }

    }


    /* =====================================================
       13. CREATE SERVICE ENQUIRY URL
    ===================================================== */

    function createServiceEnquiryURL(category, service) {

        const url = new URL(
            "/contact.html",
            window.location.origin
        );

        url.searchParams.set(
            "category",
            category.name
        );

        url.searchParams.set(
            "service",
            service
        );

        return url.pathname + url.search;

    }


    /* =====================================================
       14. RENDER SERVICE ITEMS
    ===================================================== */

    function renderServiceItems(category, searchTerm = "") {

        serviceItems.replaceChildren();

        const query = searchTerm.trim().toLowerCase();

        const filteredServices = category.offerings.filter(
            function (service) {
                return service.toLowerCase().includes(query);
            }
        );


        // Result count.
        if (resultCount) {

            resultCount.textContent =
                filteredServices.length +
                (
                    filteredServices.length === 1
                        ? " SERVICE"
                        : " SERVICES"
                );

        }


        // Footer count.
        if (footerText) {

            footerText.textContent =
                filteredServices.length +
                " OF " +
                category.offerings.length +
                " SERVICES IN THIS CATEGORY";

        }


        // Empty state.
        if (emptyState) {
            emptyState.hidden = filteredServices.length !== 0;
        }

        serviceItems.hidden = filteredServices.length === 0;


        filteredServices.forEach(function (service) {

            const originalIndex = category.offerings.indexOf(
                service
            );

            const item = document.createElement("a");

            item.className = "ngds-service-item";

            item.href = createServiceEnquiryURL(
                category,
                service
            );

            item.setAttribute(
                "aria-label",
                "Enquire about " + service
            );


            // Service number.
            const number = document.createElement("span");

            number.className = "ngds-service-item-number";

            number.textContent = String(
                originalIndex + 1
            ).padStart(2, "0");


            // Service title.
            const content = document.createElement("div");

            content.className = "ngds-service-item-content";

            const title = document.createElement("h4");

            title.textContent = service;

            content.appendChild(title);


            // Arrow icon.
            const icon = document.createElement("i");

            icon.className = "bi bi-arrow-up-right";

            icon.setAttribute("aria-hidden", "true");


            item.append(number, content, icon);

            serviceItems.appendChild(item);

        });

    }


    /* =====================================================
       15. SERVICE SEARCH
    ===================================================== */

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const category = serviceCategories[
                selectedCategoryIndex
            ];

            if (!category) return;

            renderServiceItems(
                category,
                searchInput.value
            );

        });

    }


    /* =====================================================
       16. HERO SCROLL LINK
    ===================================================== */

    const heroScrollLink = document.querySelector(
        ".ngds-scroll-link"
    );

    if (heroScrollLink) {

        heroScrollLink.addEventListener("click", function (event) {

            const target = document.querySelector("#services");

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    }


    /* =====================================================
       17. INITIALIZE ALL SECTIONS
    ===================================================== */

    loadHeroData();

    loadAboutData();

    loadServicesData();


    /* =====================================================
       18. PAGE READY
    ===================================================== */

    console.log(
        "NGDS Hero, About and Services modules initialized."
    );

});



/* =====================================================
   NGDS WHY CHOOSE US SECTION
   JSON DATA LOADER + DYNAMIC RENDERING
   FILE: /assets/data/why-us.json
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const whySection = document.querySelector(".ngds-why");

    if (!whySection) return;


    /* =============================================
       01. LOAD WHY US JSON
    ============================================= */

    async function loadWhyUsData() {

        try {

            const response = await fetch(
                "/assets/data/why-us.json",
                {
                    method: "GET",
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (!response.ok) {
                throw new Error(
                    "Why Us JSON loading failed: " + response.status
                );
            }

            const data = await response.json();

            if (!data || !data.whyUs) {
                throw new Error("Invalid Why Us JSON structure.");
            }

            renderWhyUs(data.whyUs);

            console.log("NGDS Why Us Loaded Successfully.");

        } catch (error) {

            console.error("NGDS Why Us Error:", error);

        }

    }


    /* =============================================
       02. RENDER WHY US CONTENT
    ============================================= */

    function renderWhyUs(why) {

        if (!why) return;


        /* EYEBROW */

        const eyebrow = whySection.querySelector(
            ".ngds-why-eyebrow"
        );

        if (eyebrow && why.eyebrow) {
            eyebrow.textContent = why.eyebrow;
        }


        /* MAIN HEADING */

        const heading = whySection.querySelector(
            ".ngds-why-heading h2"
        );

        if (heading && why.heading) {

            heading.replaceChildren();

            const line1 = document.createElement("span");
            line1.textContent = why.heading.line1;

            const line2 = document.createElement("span");
            line2.textContent = why.heading.line2;

            const line3 = document.createElement("span");
            line3.className = "ngds-why-red";
            line3.textContent = why.heading.line3;

            heading.append(line1, line2, line3);

        }


        /* INTRO DESCRIPTION */

        const intro = whySection.querySelector(
            "#ngdsWhyIntro"
        );

        if (intro && why.intro) {
            intro.textContent = why.intro;
        }


        /* FEATURE PANEL */

        if (why.feature) {

            const feature = why.feature;

            const featureTop = whySection.querySelector(
                ".ngds-why-feature-top"
            );

            const featureLabel = whySection.querySelector(
                ".ngds-why-feature-label"
            );

            const featureHeading = whySection.querySelector(
                "#ngdsWhyFeatureHeading"
            );

            const featureDescription = whySection.querySelector(
                "#ngdsWhyFeatureDescription"
            );

            const featureFooter = whySection.querySelector(
                ".ngds-why-feature-bottom"
            );

            if (featureTop) {

                const spans = featureTop.querySelectorAll("span");

                if (spans[0]) {
                    spans[0].textContent = feature.reference;
                }

                if (spans[1]) {
                    spans[1].textContent = feature.code;
                }

            }

            if (featureLabel) {
                featureLabel.textContent = feature.label;
            }

            if (featureHeading) {
                featureHeading.textContent = feature.heading;
            }

            if (featureDescription) {
                featureDescription.textContent =
                    feature.description;
            }

            if (featureFooter) {

                const footerText = featureFooter.querySelector(
                    "span:first-child"
                );

                const footerBrand = featureFooter.querySelector(
                    ".ngds-why-feature-mark"
                );

                if (footerText) {
                    footerText.textContent = feature.footer;
                }

                if (footerBrand) {

                    footerBrand.replaceChildren();

                    footerBrand.appendChild(
                        document.createTextNode(feature.brand)
                    );

                    const registered = document.createElement("span");
                    registered.textContent = "®";

                    footerBrand.appendChild(registered);

                }

            }

        }


        /* STATS */

        if (Array.isArray(why.stats)) {

            const statCards = whySection.querySelectorAll(
                ".ngds-why-stat"
            );

            why.stats.forEach(function (stat, index) {

                const card = statCards[index];

                if (!card) return;

                const number = card.querySelector("strong");

                const label = card.querySelector(
                    "span:not(.ngds-why-stat-number)"
                );

                const description = card.querySelector("p");

                if (number) {
                    number.textContent = stat.number;
                }

                if (label) {
                    label.textContent = stat.label;
                }

                if (description) {
                    description.textContent = stat.description;
                }

            });

        }


        /* REASONS HEADING */

        if (why.reasonsHeading) {

            const reasonsEyebrow = whySection.querySelector(
                ".ngds-why-reasons-header > div > span"
            );

            const reasonsTitle = whySection.querySelector(
                ".ngds-why-reasons-header h3"
            );

            const reasonsDescription = whySection.querySelector(
                ".ngds-why-reasons-header > p"
            );

            if (reasonsEyebrow) {
                reasonsEyebrow.textContent =
                    why.reasonsHeading.eyebrow;
            }

            if (reasonsTitle) {
                reasonsTitle.textContent =
                    why.reasonsHeading.title;
            }

            if (reasonsDescription) {
                reasonsDescription.textContent =
                    why.reasonsHeading.description;
            }

        }


        /* REASONS CARDS */

        const reasonsGrid = whySection.querySelector(
            "#ngdsWhyGrid"
        );

        if (
            reasonsGrid &&
            Array.isArray(why.reasons)
        ) {

            reasonsGrid.replaceChildren();

            why.reasons.forEach(function (reason) {

                const card = document.createElement("article");

                card.className = "ngds-why-card";


                const number = document.createElement("span");

                number.className = "ngds-why-card-number";

                number.textContent = reason.number;


                const icon = document.createElement("i");

                icon.className = "bi " + reason.icon;

                icon.setAttribute("aria-hidden", "true");


                const title = document.createElement("h4");

                title.textContent = reason.title;


                const description = document.createElement("p");

                description.textContent = reason.description;


                const arrow = document.createElement("span");

                arrow.className = "ngds-why-card-arrow";


                const arrowIcon = document.createElement("i");

                arrowIcon.className = "bi bi-arrow-up-right";

                arrow.appendChild(arrowIcon);


                card.append(
                    number,
                    icon,
                    title,
                    description,
                    arrow
                );

                reasonsGrid.appendChild(card);

            });

        }


        /* MSME TRUST */

        if (why.trust) {

            const trustTitle = whySection.querySelector(
                "#ngdsWhyTrustTitle"
            );

            const trustDescription = whySection.querySelector(
                "#ngdsWhyTrustDescription"
            );

            const trustLink = whySection.querySelector(
                "#ngdsWhyTrustLink"
            );

            if (trustTitle) {
                trustTitle.textContent = why.trust.title;
            }

            if (trustDescription) {
                trustDescription.textContent =
                    why.trust.description;
            }

            if (trustLink) {
                trustLink.href = why.trust.url;
            }

        }


        /* CTA */

        if (why.cta) {

            const ctaEyebrow = whySection.querySelector(
                ".ngds-why-cta > div > span"
            );

            const ctaHeading = whySection.querySelector(
                "#ngdsWhyCtaHeading"
            );

            const ctaLink = whySection.querySelector(
                "#ngdsWhyCtaLink"
            );

            if (ctaEyebrow) {
                ctaEyebrow.textContent = why.cta.eyebrow;
            }

            if (ctaHeading) {
                ctaHeading.textContent = why.cta.heading;
            }

            if (ctaLink) {

                ctaLink.href = why.cta.url;

                const icon = ctaLink.querySelector("i");

                ctaLink.textContent = why.cta.text + " ";

                if (icon) {
                    ctaLink.appendChild(icon);
                }

            }

        }


        /* FOOTER */

        if (why.footer) {

            const footer = whySection.querySelector(
                ".ngds-why-footer"
            );

            if (footer) {

                const spans = footer.querySelectorAll("span");

                if (spans[0]) {
                    spans[0].textContent = why.footer.left;
                }

                if (spans[1]) {
                    spans[1].textContent = why.footer.center;
                }

                if (spans[2]) {
                    spans[2].textContent = why.footer.right;
                }

            }

        }


        /* REFRESH AOS */

        if (typeof AOS !== "undefined") {
            AOS.refreshHard();
        }

    }


    /* =============================================
       03. INITIALIZE WHY US
    ============================================= */

    loadWhyUsData();

});




document.addEventListener("DOMContentLoaded", async () => {
  const filterContainer = document.getElementById("ngdsProjectFilters");
  const searchInput = document.getElementById("ngdsProjectSearch");
  const projectGrid = document.getElementById("ngdsProjectGrid");
  const emptyState = document.getElementById("ngdsProjectEmpty");
  const totalElement = document.getElementById("ngdsProjectTotal");

  if (!filterContainer || !searchInput || !projectGrid) return;

  let projects = [];
  let activeCategory = "all";

  const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const safeIcon = value =>
    /^bi-[a-z0-9-]+$/.test(value || "") ? value : "bi-folder";

  const validGitHubURL = value => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" &&
        url.hostname === "github.com";
    } catch {
      return false;
    }
  };

  try {
    const response = await fetch("/assets/data/projects.json");

    if (!response.ok) {
      throw new Error("Projects JSON could not be loaded.");
    }

    const data = await response.json();

    projects = Array.isArray(data.projects) ? data.projects : [];

    if (totalElement) {
      totalElement.textContent = String(projects.length).padStart(2, "0");
    }

    // Render filters
    filterContainer.innerHTML = (data.filters || []).map(filter => `
      <button
        type="button"
        class="ngds-project-filter ${filter.value === "all" ? "active" : ""}"
        data-category="${escapeHTML(filter.value)}">
        ${escapeHTML(filter.label)}
      </button>
    `).join("");

    // Profile link
    const profileLink = document.querySelector(".ngds-github-profile");

    if (profileLink && validGitHubURL(data.profile?.url)) {
      profileLink.href = data.profile.url;
    }

    renderProjects();

  } catch (error) {
    console.error("NGDS Projects Error:", error);

    projectGrid.textContent =
      "Projects could not be loaded. Please refresh the page.";
  }

  function renderProjects() {
    const searchTerm = searchInput.value.trim().toLowerCase();

    const filtered = projects.filter(project => {
      const matchesCategory =
        activeCategory === "all" ||
        project.filter === activeCategory;

      const searchable = [
        project.name,
        project.category,
        project.description,
        ...(project.technologies || [])
      ].join(" ").toLowerCase();

      return matchesCategory && searchable.includes(searchTerm);
    });

    projectGrid.innerHTML = filtered.map(project => {
      const name = escapeHTML(project.name);
      const category = escapeHTML(project.category);
      const description = escapeHTML(project.description);
      const status = escapeHTML(project.status);
      const number = escapeHTML(project.number);
      const icon = safeIcon(project.icon);

      const technologies = (project.technologies || [])
        .map(tech => `<span>${escapeHTML(tech)}</span>`)
        .join("");

      const image = typeof project.image === "string"
        ? project.image
        : "";

      const imageMarkup = image
        ? `<img src="${escapeHTML(image)}"
             alt="${name} project preview" loading="lazy">`
        : "";

      const githubMarkup = validGitHubURL(project.github)
        ? `<a class="ngds-project-github"
             href="${escapeHTML(project.github)}"
             target="_blank"
             rel="noopener noreferrer">
             <i class="bi bi-github"></i>
             View on GitHub
             <i class="bi bi-arrow-up-right"></i>
           </a>`
        : "";

      return `
        <article class="ngds-project-card">

          <div class="ngds-project-image">
            <span class="ngds-project-number">${number}</span>

            ${imageMarkup}

            <div class="ngds-project-placeholder"
                 ${image ? 'hidden' : ''}>
              <i class="bi ${icon}"></i>
              <span>${name}</span>
            </div>

            ${validGitHubURL(project.github) ? `
              <a class="ngds-project-open"
                 href="${escapeHTML(project.github)}"
                 target="_blank"
                 rel="noopener noreferrer"
                 aria-label="Open ${name} on GitHub">
                <i class="bi bi-arrow-up-right"></i>
              </a>
            ` : ""}
          </div>

          <div class="ngds-project-info">

            <div class="ngds-project-meta">
              <span class="ngds-project-category">${category}</span>
              <span class="ngds-project-status">${status}</span>
            </div>

            <h3>${name}</h3>
            <p>${description}</p>

            <div class="ngds-project-tech">
              ${technologies}
            </div>

            ${githubMarkup}

          </div>
        </article>
      `;
    }).join("");

    // Handle missing project screenshots
    projectGrid.querySelectorAll(".ngds-project-image").forEach(wrapper => {
      const img = wrapper.querySelector("img");
      const placeholder = wrapper.querySelector(".ngds-project-placeholder");

      if (!img || !placeholder) return;

      const showPlaceholder = () => {
        img.hidden = true;
        placeholder.hidden = false;
      };

      img.addEventListener("error", showPlaceholder, { once: true });

      if (img.complete && img.naturalWidth === 0) {
        showPlaceholder();
      }
    });

    if (emptyState) {
      emptyState.hidden = filtered.length > 0;
    }
  }

  // Category filtering
  filterContainer.addEventListener("click", event => {
    const button = event.target.closest(".ngds-project-filter");
    if (!button) return;

    activeCategory = button.dataset.category || "all";

    filterContainer.querySelectorAll(".ngds-project-filter")
      .forEach(item => {
        item.classList.toggle("active", item === button);
      });

    renderProjects();
  });

  // Live search
  searchInput.addEventListener("input", renderProjects);
});





document.addEventListener("DOMContentLoaded", async () => {
  const processGrid = document.getElementById("ngdsProcessGrid");
  const progressBar = document.getElementById("ngdsProcessProgress");

  if (!processGrid) return;

  const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const safeIcon = value =>
    /^bi-[a-z0-9-]+$/.test(value || "")
      ? value
      : "bi-check-circle";

  try {
    const response = await fetch("/assets/data/process.json");

    if (!response.ok) {
      throw new Error("Unable to load process data.");
    }

    const data = await response.json();
    const steps = data.process?.steps || [];

    processGrid.innerHTML = steps.map((step, index) => `
      <article class="ngds-process-card"
        style="animation-delay:${index * 100}ms">

        <div class="ngds-process-card-top">

          <span class="ngds-process-step">
            ${escapeHTML(step.number)}
          </span>

          <i class="ngds-process-icon bi ${safeIcon(step.icon)}"></i>

        </div>

        <h3>${escapeHTML(step.title)}</h3>

        <p>${escapeHTML(step.description)}</p>

        <span class="ngds-process-card-label">
          ${escapeHTML(step.label)}
        </span>

      </article>
    `).join("");

    // Scroll-based progress indicator
    if (progressBar && "IntersectionObserver" in window) {
      const section = document.getElementById("process");

      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            progressBar.style.width = "100%";
            progressBar.style.height = "100%";
          } else {
            progressBar.style.width = "0";
            progressBar.style.height = "0";
          }
        });
      }, {
        threshold: 0.2
      });

      if (section) observer.observe(section);
    }

  } catch (error) {
    console.error("NGDS Process Error:", error);

    processGrid.innerHTML = `
      <p class="ngds-process-error">
        Our process information could not be loaded.
      </p>
    `;
  }
});



document.addEventListener("DOMContentLoaded", () => {

  const faqList = document.getElementById("ngdsFaqList");

  if (!faqList) return;

  const faqs = [
    {
      question: "What services does NextGen Digital Solutions offer?",
      answer: "NGDS offers a wide range of digital services, including website development, website maintenance, digital marketing, SEO, creative branding, e-commerce solutions, hosting and domain, WiFi and networking, app development, business management software, software development, IT consulting and AI automation solutions."
    },
    {
      question: "How can I start a project with NGDS?",
      answer: "You can start by contacting our team through the Contact page. Share your business requirements and project idea. We will review your requirements and discuss the appropriate next steps."
    },
    {
      question: "Do you provide customised website development?",
      answer: "Yes. Website solutions can be planned according to your business requirements, design preferences, functionality and project scope."
    },
    {
      question: "Can you develop e-commerce websites?",
      answer: "Yes. NGDS provides e-commerce development solutions. Features, integrations, payment options and overall functionality are planned according to the agreed project requirements."
    },
    {
      question: "Do you develop Android and iOS applications?",
      answer: "NGDS offers Android and iOS application development services. The application scope, features and technical requirements are discussed before project execution."
    },
    {
      question: "How much does a website or software project cost?",
      answer: "Project pricing depends on the required features, complexity, design, technology and overall scope. After understanding your requirements, we can prepare a suitable quotation."
    },
    {
      question: "How long does it take to complete a project?",
      answer: "The development timeline depends on project size, functionality, integrations and approval stages. A project-specific timeline is discussed during planning."
    },
    {
      question: "What is the payment process?",
      answer: "Payment terms are discussed and documented in the project quotation or agreement. Depending on the project, payments may be structured into advance, milestone and final payments."
    },
    {
      question: "Do you provide website maintenance and technical support?",
      answer: "Yes. NGDS provides website maintenance and technical support services. The exact scope, coverage and duration depend on the selected service or maintenance agreement."
    },
    {
      question: "Can I request changes during development?",
      answer: "Yes. Requirements and feedback can be discussed during the development process. Changes are reviewed against the agreed project scope, and additional work may require a revised quotation."
    },
    {
      question: "Do you work with businesses outside Odisha?",
      answer: "Yes. NGDS operates online, so project discussions and service delivery can be coordinated remotely with clients from different locations."
    },
    {
      question: "How can I get a quotation for my project?",
      answer: "Visit our Contact page and share your project details, required services and expectations. Our team can review the information and discuss the quotation process."
    }
  ];

  const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  // Generate FAQ items
  faqList.innerHTML = faqs.map((faq, index) => `
    <article class="ngds-faq-item">

      <button
        type="button"
        class="ngds-faq-question"
        id="ngdsFaqQuestion${index}"
        aria-expanded="false"
        aria-controls="ngdsFaqAnswer${index}">

        <span class="ngds-faq-number">
          ${String(index + 1).padStart(2, "0")}
        </span>

        <span class="ngds-faq-question-text">
          ${escapeHTML(faq.question)}
        </span>

        <span class="ngds-faq-toggle" aria-hidden="true">
          <i class="bi bi-plus-lg"></i>
        </span>

      </button>

      <div
        class="ngds-faq-answer"
        id="ngdsFaqAnswer${index}"
        role="region"
        aria-labelledby="ngdsFaqQuestion${index}"
        aria-hidden="true">

        <div class="ngds-faq-answer-inner">
          <p>${escapeHTML(faq.answer)}</p>
        </div>

      </div>

    </article>
  `).join("");

  const faqItems = faqList.querySelectorAll(".ngds-faq-item");

  // Accordion functionality
  faqItems.forEach(item => {

    const button = item.querySelector(".ngds-faq-question");
    const answer = item.querySelector(".ngds-faq-answer");
    const icon = item.querySelector(".ngds-faq-toggle i");

    button.addEventListener("click", () => {

      const isCurrentlyOpen = item.classList.contains("active");

      // Close all other FAQs
      faqItems.forEach(otherItem => {

        otherItem.classList.remove("active");

        const otherButton =
          otherItem.querySelector(".ngds-faq-question");

        const otherAnswer =
          otherItem.querySelector(".ngds-faq-answer");

        const otherIcon =
          otherItem.querySelector(".ngds-faq-toggle i");

        otherButton.setAttribute("aria-expanded", "false");
        otherAnswer.setAttribute("aria-hidden", "true");

        otherIcon.className = "bi bi-plus-lg";

      });

      // Open selected FAQ
      if (!isCurrentlyOpen) {

        item.classList.add("active");

        button.setAttribute("aria-expanded", "true");
        answer.setAttribute("aria-hidden", "false");

        icon.className = "bi bi-dash-lg";

      }

    });

  });

});



/* =========================================
   NGDS CONTACT PAGE
   Dynamic Content + Enquiry Form
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  loadContactData();
  initContactForm();
});


/* =========================================
   LOAD CONTACT JSON
========================================= */

async function loadContactData() {

  try {

    const response = await fetch("/assets/data/contact.json");

    if (!response.ok) {
      throw new Error("Unable to load contact data.");
    }

    const data = await response.json();

    renderContactServices(data);
    renderContactProcess(data);

    requestAnimationFrame(() => {
      initContactAnimations();
    });

  } catch (error) {

    console.error("NGDS Contact Page:", error);

  }

}


/* =========================================
   SAFE TEXT
========================================= */

function contactEscape(value = "") {

  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);

}


/* =========================================
   SERVICE DROPDOWN
========================================= */

function renderContactServices(data) {

  const select = document.getElementById("contactService");

  if (!select || !Array.isArray(data.services)) return;

  select.innerHTML = `
    <option value="">Select a service</option>

    ${data.services.map(service => `
      <option value="${contactEscape(service)}">
        ${contactEscape(service)}
      </option>
    `).join("")}
  `;

  // Preselect service from URL query
  const params = new URLSearchParams(window.location.search);
  const requestedService = params.get("service");
  const requestedCategory = params.get("category");

  if (requestedService) {
    const option = [...select.options].find(
      item => item.value.toLowerCase() === requestedService.toLowerCase()
    );

    if (option) {
      select.value = option.value;
      return;
    }
  }

  if (requestedCategory) {
    const option = [...select.options].find(
      item => item.value.toLowerCase() === requestedCategory.toLowerCase()
    );

    if (option) {
      select.value = option.value;
    }
  }

}


/* =========================================
   PROCESS CARDS
========================================= */

function renderContactProcess(data) {

  const container = document.getElementById("contactProcessGrid");

  if (!container || !Array.isArray(data.process)) return;

  container.innerHTML = data.process.map(item => `

    <article class="contact-process-card">

      <div class="contact-process-card-top">

        <span>${contactEscape(item.number)}</span>

        <i class="bi ${contactEscape(item.icon)}"></i>

      </div>

      <h3>${contactEscape(item.title)}</h3>

      <p>${contactEscape(item.description)}</p>

    </article>

  `).join("");

}


/* =========================================
   FORM VALIDATION
========================================= */

function initContactForm() {

  const form = document.getElementById("ngdsContactForm");

  if (!form) return;

  const fields = [
    "contactName",
    "contactEmail",
    "contactPhone",
    "contactService",
    "contactMessage"
  ];

  fields.forEach(id => {

    const field = document.getElementById(id);

    if (!field) return;

    field.addEventListener("input", () => {
      clearContactError(field);
    });

    field.addEventListener("change", () => {
      clearContactError(field);
    });

  });


  form.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("contactName");
    const email = document.getElementById("contactEmail");
    const phone = document.getElementById("contactPhone");
    const company = document.getElementById("contactCompany");
    const service = document.getElementById("contactService");
    const budget = document.getElementById("contactBudget");
    const message = document.getElementById("contactMessage");
    const consent = document.getElementById("contactConsent");

    let valid = true;

    fields.forEach(id => {
      clearContactError(document.getElementById(id));
    });

    document.querySelector(".contact-consent-error").textContent = "";


    // Name
    if (name.value.trim().length < 2) {
      showContactError(name, "Please enter your name.");
      valid = false;
    }

    // Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
      showContactError(email, "Please enter a valid email address.");
      valid = false;
    }

    // Phone
    const phoneDigits = phone.value.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      showContactError(phone, "Please enter a valid phone number.");
      valid = false;
    }

    // Service
    if (!service.value) {
      showContactError(service, "Please select a service.");
      valid = false;
    }

    // Message
    if (message.value.trim().length < 10) {
      showContactError(message, "Please describe your project in at least 10 characters.");
      valid = false;
    }

    // Consent
    if (!consent.checked) {
      document.querySelector(".contact-consent-error").textContent =
        "Please agree before submitting your enquiry.";

      valid = false;
    }

    if (!valid) {

      const firstError = form.querySelector(".contact-error:not(:empty)");

      firstError?.parentElement?.querySelector("input, select, textarea")?.focus();

      return;

    }


    // Prepare enquiry message
    const enquiry = [
      "NEW PROJECT ENQUIRY — NGDS",
      "",
      `Name: ${name.value.trim()}`,
      `Email: ${email.value.trim()}`,
      `Phone: ${phone.value.trim()}`,
      `Business: ${company.value.trim() || "Not provided"}`,
      `Service: ${service.value}`,
      `Budget: ${budget.value || "Not specified"}`,
      "",
      "Project Details:",
      message.value.trim()
    ].join("\n");


    // WhatsApp destination
    const whatsappNumber = "918984240820";

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiry)}`;

    const button = form.querySelector(".contact-submit-btn");

    button.classList.add("is-loading");

    button.querySelector("span").textContent = "OPENING WHATSAPP...";

    // Open WhatsApp in a new tab
    const newWindow = window.open(whatsappURL, "_blank");

    if (!newWindow) {
      button.classList.remove("is-loading");
      button.querySelector("span").textContent = "SEND YOUR ENQUIRY";

      window.location.href = whatsappURL;
      return;
    }

    newWindow.opener = null;

    button.classList.remove("is-loading");
    button.querySelector("span").textContent = "SEND YOUR ENQUIRY";

  });

}


/* =========================================
   ERROR HELPERS
========================================= */

function showContactError(field, message) {

  if (!field) return;

  field.classList.add("has-error");

  const error = field.parentElement.querySelector(".contact-error");

  if (error) {
    error.textContent = message;
  }

}


function clearContactError(field) {

  if (!field) return;

  field.classList.remove("has-error");

  const error = field.parentElement.querySelector(".contact-error");

  if (error) {
    error.textContent = "";
  }

}


/* =========================================
   SCROLL ANIMATIONS
========================================= */

function initContactAnimations() {

  const elements = document.querySelectorAll(`
    .contact-main-section,
    .contact-process,
    .contact-final-cta,
    .contact-info-item,
    .contact-process-card
  `);

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {

    elements.forEach(element => {
      element.classList.add("is-visible");
    });

    return;

  }


  const observer = new IntersectionObserver((entries, currentObserver) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("is-visible");

        currentObserver.unobserve(entry.target);

      }

    });

  }, {

    threshold: 0.12,
    rootMargin: "0px 0px -30px 0px"

  });


  elements.forEach((element, index) => {

    element.classList.add("contact-reveal");

    if (
      element.classList.contains("contact-info-item") ||
      element.classList.contains("contact-process-card")
    ) {

      element.style.setProperty(
        "--contact-delay",
        `${(index % 4) * 100}ms`
      );

    }

    observer.observe(element);

  });

}



document.addEventListener("DOMContentLoaded", () => {

  const CTA_DATA_URL = "/assets/data/cta.json";

  async function loadCTA() {

    try {

      const response = await fetch(CTA_DATA_URL);

      if (!response.ok) {
        throw new Error("Unable to load CTA content.");
      }

      const data = await response.json();

      renderCTA(data);

    } catch (error) {

      console.error("CTA Error:", error);

    }

  }


  function renderCTA(data) {

    // Hero content
    document.getElementById("ctaEyebrow").textContent =
      data.eyebrow;

    document.getElementById("ctaHeading").innerHTML =
      data.heading;

    document.getElementById("ctaDescription").textContent =
      data.description;

    document.getElementById("ctaPrimaryText").textContent =
      data.primaryButton;

    document.getElementById("ctaSecondaryText").textContent =
      data.secondaryButton;

    document.getElementById("ctaNote").textContent =
      data.note;


    // Primary button
    document.getElementById("ctaPrimary").href =
      "/contact.html";


    // WhatsApp button
    const whatsappMessage =
      encodeURIComponent(
        "Hello NGDS, I am interested in your digital services. Let's discuss my project."
      );

    document.getElementById("ctaSecondary").href =
      `https://wa.me/${data.whatsappNumber}?text=${whatsappMessage}`;

    document.getElementById("ctaSecondary").target = "_blank";

    document.getElementById("ctaSecondary").rel =
      "noopener noreferrer";


    // Services
    const serviceContainer =
      document.getElementById("ctaServices");

    serviceContainer.innerHTML = "";

    data.services.forEach(service => {

      const item = document.createElement("div");

      item.className = "cta-service-item";

      const icon = document.createElement("i");
      icon.className = `bi ${service.icon}`;
      icon.setAttribute("aria-hidden", "true");

      const heading = document.createElement("h3");
      heading.textContent = service.title;

      item.append(icon, heading);

      serviceContainer.appendChild(item);

    });


    // Final CTA
    document.getElementById("ctaFinalHeading").textContent =
      data.finalHeading;

    document.getElementById("ctaFinalDescription").textContent =
      data.finalDescription;

  }


  loadCTA();

});




const copyrightYear = document.getElementById("ngdsCopyrightYear");

if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
}


