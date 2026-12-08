
/* ==========================================
   NGDS NAVBAR FUNCTIONALITY
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("ngdsMenuToggle");
  const navContent = document.getElementById("ngdsNavContent");

  const dropdowns = document.querySelectorAll(".ngds-dropdown");

  if (!menuToggle || !navContent) return;


  // MOBILE MENU

  function closeMobileMenu() {
    navContent.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  menuToggle.addEventListener("click", () => {

    const isOpen = navContent.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });


  // DROPDOWN

  dropdowns.forEach((dropdown) => {

    const button = dropdown.querySelector(".ngds-dropdown-toggle");

    if (!button) return;

    button.addEventListener("click", () => {

      const shouldOpen = !dropdown.classList.contains("open");

      dropdowns.forEach((item) => {

        item.classList.remove("open");

        const itemButton = item.querySelector(".ngds-dropdown-toggle");

        if (itemButton) {
          itemButton.setAttribute("aria-expanded", "false");
        }

      });

      if (shouldOpen) {

        dropdown.classList.add("open");

        button.setAttribute("aria-expanded", "true");

      }

    });

  });


  // CLOSE MENU AFTER NAVIGATION

  navContent.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      closeMobileMenu();

      dropdowns.forEach((dropdown) => {

        dropdown.classList.remove("open");

        const button = dropdown.querySelector(".ngds-dropdown-toggle");

        if (button) {
          button.setAttribute("aria-expanded", "false");
        }

      });

    });

  });


  // CLICK OUTSIDE

  document.addEventListener("click", (event) => {

    if (!event.target.closest(".ngds-navbar")) {

      closeMobileMenu();

      dropdowns.forEach((dropdown) => {

        dropdown.classList.remove("open");

        const button = dropdown.querySelector(".ngds-dropdown-toggle");

        if (button) {
          button.setAttribute("aria-expanded", "false");
        }

      });

    }

  });


  // ESCAPE KEY

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

      closeMobileMenu();

      dropdowns.forEach((dropdown) => {

        dropdown.classList.remove("open");

        const button = dropdown.querySelector(".ngds-dropdown-toggle");

        if (button) {
          button.setAttribute("aria-expanded", "false");
        }

      });

      menuToggle.focus();

    }

  });


  // RESET ON DESKTOP RESIZE

  window.addEventListener("resize", () => {

    if (window.innerWidth > 1050) {

      closeMobileMenu();

      dropdowns.forEach((dropdown) => {

        dropdown.classList.remove("open");

        const button = dropdown.querySelector(".ngds-dropdown-toggle");

        if (button) {
          button.setAttribute("aria-expanded", "false");
        }

      });

    }

  });

});



// ==========================================
// NGDS NAVBAR ACTIVE LINK ON SCROLL
// ==========================================

const sections = document.querySelectorAll(
  "#home, #about, #services, #industries, #why-choose-us, #projects, #process, #founder, #faq, #contact"
);

const navLinks = document.querySelectorAll(
  ".ngds-nav-links > .ngds-nav-link, .ngds-nav-links > .ngds-dropdown > .ngds-nav-link"
);

function updateActiveNav() {

  let currentSection = "home";

  const scrollPosition = window.scrollY + 180;

  sections.forEach((section) => {

    if (scrollPosition >= section.offsetTop) {
      currentSection = section.id;
    }

  });

  navLinks.forEach((link) => {

    const href = link.getAttribute("href");

    link.classList.remove("active");

    if (href === `#${currentSection}`) {
      link.classList.add("active");
    }

    // Highlight dropdown when one of its sections is active
    const dropdown = link.closest(".ngds-dropdown");

    if (dropdown) {

      const dropdownLinks = dropdown.querySelectorAll(
        ".ngds-dropdown-menu a"
      );

      const hasActiveChild = Array.from(dropdownLinks).some(
        (item) => item.getAttribute("href") === `#${currentSection}`
      );

      if (hasActiveChild) {
        link.classList.add("active");
      }

    }

  });

}

window.addEventListener("scroll", updateActiveNav, {
  passive: true
});

updateActiveNav();
