
/* =========================================================
   NEXTGEN DIGITAL SOLUTIONS
   File: assets/js/script.js

   COMPONENT LOADER

   Responsibilities:
   1. Load Preloader component
   2. Load Navbar component
   3. Initialize Navbar after loading
   4. Load Footer component
   5. Update Dynamic Footer Year
   6. Hide Preloader after components load
   7. Support Homepage and Nested Pages
========================================================= */


/* =========================================
   1. DETECT WEBSITE ROOT DIRECTORY
========================================= */

// Capture the current script URL
const currentScriptURL = document.currentScript
    ? document.currentScript.src
    : window.location.href;


// Resolve website root directory
// assets/js/script.js -> Project root
const SITE_ROOT = new URL("../../", currentScriptURL);


/* =========================================
   2. LOAD HTML COMPONENT
========================================= */

async function loadComponent(containerId, filePath) {

    // Find component container
    const container = document.getElementById(containerId);

    // Check whether container exists
    if (!container) {

        console.warn(
            `Component container not found: ${containerId}`
        );

        return false;
    }

    try {

        // Build component URL
        const componentURL = new URL(filePath, SITE_ROOT);

        // Fetch component HTML
        const response = await fetch(componentURL);

        // Check response
        if (!response.ok) {

            throw new Error(
                `Failed to load ${filePath}: ${response.status}`
            );

        }

        // Read HTML
        const html = await response.text();

        // Insert component into container
        container.innerHTML = html;

        return true;

    } catch (error) {

        console.error(
            `Component loading error (${filePath}):`,
            error
        );

        return false;
    }
}


/* =========================================
   3. INITIALIZE NAVBAR
========================================= */

function initializeNavbar() {

    if (typeof window.initNavbar === "function") {

        window.initNavbar();

    } else {

        console.warn(
            "Navbar initialization function not found. Check navbar.js."
        );

    }

}


/* =========================================
   4. UPDATE FOOTER YEAR
========================================= */

function updateFooterYear() {

    const yearElement = document.getElementById("ngFooterYear");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }

}


/* =========================================
   5. HIDE PRELOADER
========================================= */

function hideWebsitePreloader() {

    const preloader = document.getElementById("ngPreloader");

    if (!preloader) return;

    // Add hide animation class
    preloader.classList.add("ng-preloader-hidden");

    // Remove preloader after animation
    setTimeout(function () {

        preloader.remove();

    }, 450);

}


/* =========================================
   6. INITIALIZE WEBSITE COMPONENTS
========================================= */

async function initializeWebsite() {

    // -------------------------------------
    // STEP 1: LOAD PRELOADER
    // -------------------------------------

    await loadComponent(
        "preloader-container",
        "components/preloader.html"
    );


    // -------------------------------------
    // STEP 2: LOAD NAVBAR
    // -------------------------------------

    const navbarLoaded = await loadComponent(
        "navbar-container",
        "components/navbar.html"
    );


    // -------------------------------------
    // STEP 3: INITIALIZE NAVBAR
    // -------------------------------------

    if (navbarLoaded) {

        initializeNavbar();

    }


    // -------------------------------------
    // STEP 4: LOAD FOOTER
    // -------------------------------------

    await loadComponent(
        "footer-container",
        "components/footer.html"
    );


    // -------------------------------------
    // STEP 5: UPDATE FOOTER YEAR
    // -------------------------------------

    updateFooterYear();


    // -------------------------------------
    // STEP 6: HIDE PRELOADER
    // -------------------------------------

    setTimeout(function () {

        hideWebsitePreloader();

    }, 500);

}


/* =========================================
   7. START WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    initializeWebsite();

});


/* =========================================================
   END OF COMPONENT LOADER
========================================================= */
