
/* =========================================================
   NEXTGEN DIGITAL SOLUTIONS
   File: assets/js/navbar.js

   NAVBAR FUNCTIONALITY

   Features:
   1. Mobile menu toggle
   2. Services dropdown
   3. Industries dropdown
   4. Close menu on outside click
   5. Close menu with Escape key
   6. Close menu after navigation
   7. Update accessibility attributes
========================================================= */

window.initNavbar = function () {

    // Get navbar elements
    const menuToggle = document.getElementById("ngMenuToggle");
    const navMenu = document.getElementById("ngNavMenu");

    const servicesDropdown = document.getElementById("ngServicesDropdown");
    const servicesToggle = document.getElementById("ngServicesToggle");

    const industriesDropdown = document.getElementById("ngIndustriesDropdown");
    const industriesToggle = document.getElementById("ngIndustriesToggle");

    // Stop if required navbar elements are missing
    if (
        !menuToggle ||
        !navMenu ||
        !servicesDropdown ||
        !servicesToggle ||
        !industriesDropdown ||
        !industriesToggle
    ) {
        console.warn("Navbar elements could not be found.");
        return;
    }


    /* =========================================
       1. MOBILE MENU OPEN / CLOSE
    ========================================= */

    function openMobileMenu() {

        navMenu.classList.add("is-open");
        menuToggle.classList.add("is-active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

    }

    function closeMobileMenu() {

        navMenu.classList.remove("is-open");
        menuToggle.classList.remove("is-active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        closeDropdowns();

    }

    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.contains("is-open");

        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }

    });


    /* =========================================
       2. DROPDOWN OPEN / CLOSE
    ========================================= */

    function closeDropdowns() {

        servicesDropdown.classList.remove("is-open");
        industriesDropdown.classList.remove("is-open");

        servicesToggle.setAttribute("aria-expanded", "false");
        industriesToggle.setAttribute("aria-expanded", "false");

    }


    function toggleDropdown(dropdown, toggleButton, otherDropdown, otherButton) {

        const isOpen = dropdown.classList.contains("is-open");

        // Close the other dropdown first
        otherDropdown.classList.remove("is-open");
        otherButton.setAttribute("aria-expanded", "false");

        // Toggle the selected dropdown
        dropdown.classList.toggle("is-open", !isOpen);

        toggleButton.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

    }


    /* Services dropdown */

    servicesToggle.addEventListener("click", function (event) {

        event.stopPropagation();

        toggleDropdown(
            servicesDropdown,
            servicesToggle,
            industriesDropdown,
            industriesToggle
        );

    });


    /* Industries dropdown */

    industriesToggle.addEventListener("click", function (event) {

        event.stopPropagation();

        toggleDropdown(
            industriesDropdown,
            industriesToggle,
            servicesDropdown,
            servicesToggle
        );

    });


    /* =========================================
       3. CLOSE ON OUTSIDE CLICK
    ========================================= */

    document.addEventListener("click", function (event) {

        if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {

            closeDropdowns();

            if (window.innerWidth < 1200) {
                closeMobileMenu();
            }

        }

    });


    /* =========================================
       4. CLOSE ON ESCAPE KEY
    ========================================= */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeMobileMenu();

        }

    });


    /* =========================================
       5. CLOSE AFTER NAVIGATION
    ========================================= */

    const navigationLinks = navMenu.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            closeMobileMenu();

        });

    });


    /* =========================================
       6. HANDLE WINDOW RESIZE
    ========================================= */

    window.addEventListener("resize", function () {

        if (window.innerWidth >= 1200) {

            closeMobileMenu();

        }

    });

};
