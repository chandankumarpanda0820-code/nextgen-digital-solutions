
/* =========================================
   NGDS HOSTING & DOMAIN MODULE
   Fetch API + Dynamic Service Cards
========================================== */

(() => {
  "use strict";

  const initHosting = async () => {

    const grid = document.getElementById("ngdsHostingServicesGrid");

    if (!grid) return;

    const allowedIcons = new Set([
      "bi-globe2",
      "bi-server",
      "bi-shield-check",
      "bi-envelope-at",
      "bi-arrow-left-right",
      "bi-gear-wide-connected"
    ]);

    const escapeHTML = (value) => {
      return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[char]);
    };

    const renderServices = (services) => {

      if (!Array.isArray(services) || services.length === 0) {
        throw new Error("Hosting services not found.");
      }

      grid.innerHTML = services.map((service) => {

        const number = escapeHTML(service.number);
        const title = escapeHTML(service.title);
        const description = escapeHTML(service.description);

        const icon = allowedIcons.has(service.icon)
          ? service.icon
          : "bi-globe2";

        const message =
          `Hello NGDS, I am interested in ${service.title}. Please share more details about this service.`;

        const whatsappURL =
          `https://wa.me/918984240820?text=${encodeURIComponent(message)}`;

        return `
          <div class="col-md-6 col-lg-4" data-aos="fade-up">

            <article class="hosting-service-card">

              <div class="hosting-service-top">

                <span class="hosting-service-number">
                  ${number}
                </span>

                <span class="hosting-service-icon">
                  <i class="bi ${icon}" aria-hidden="true"></i>
                </span>

              </div>

              <h3>${title}</h3>

              <p>${description}</p>

              <a
                href="${whatsappURL}"
                class="hosting-service-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Enquire about ${title} on WhatsApp"
              >
                Get Started
                <i class="bi bi-arrow-up-right"></i>
              </a>

            </article>

          </div>
        `;

      }).join("");

      if (typeof AOS !== "undefined") {
        AOS.refreshHard();
      }

    };

    try {

      const response = await fetch(
        "/assets/data/hosting.json",
        {
          headers: {
            "Accept": "application/json"
          }
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      renderServices(data.services);

    } catch (error) {

      console.error("NGDS Hosting Module Error:", error);

      grid.innerHTML = `
        <div class="col-12">
          <div class="hosting-loading">
            <i class="bi bi-exclamation-circle"></i>
            Unable to load hosting services. Please refresh the page.
          </div>
        </div>
      `;

    }

  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHosting);
  } else {
    initHosting();
  }

})();
