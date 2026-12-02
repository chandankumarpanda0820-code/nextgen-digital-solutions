
/* =========================================
   NEXTGEN DIGITAL SOLUTIONS
   SCROLL REVEAL ANIMATIONS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Check browser support
    if (!("IntersectionObserver" in window)) {
        return;
    }

    // Respect user's motion preference
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
        return;
    }

    // Elements to animate
    const animationSelectors = [
        ".ng-about",
        ".ng-founder",
        ".ng-why-us",
        ".ng-services",
        ".ng-industries",
        ".ng-process",
        ".ng-projects",
        ".ng-catalogue",
        ".ng-faq",
        ".ng-contact",
        ".ng-footer"
    ];

    // Select all available sections
    const sections = document.querySelectorAll(
        animationSelectors.join(", ")
    );

    // Add reveal class
    sections.forEach(function (section) {
        section.classList.add("ng-reveal");
    });

    // Select individual cards
    const cardSelectors = [
        ".ng-service-card",
        ".ng-industry-card",
        ".ng-process-step",
        ".ng-project-card",
        ".ng-faq-item"
    ];

    const cards = document.querySelectorAll(
        cardSelectors.join(", ")
    );

    cards.forEach(function (card) {
        card.classList.add("ng-reveal");
    });

    // Intersection Observer
    const observer = new IntersectionObserver(
        function (entries, observerInstance) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("ng-visible");

                    // Stop observing once visible
                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    // Observe all animated elements
    document.querySelectorAll(".ng-reveal").forEach(
        function (element) {
            observer.observe(element);
        }
    );

});
