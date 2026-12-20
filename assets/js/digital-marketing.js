
/* =========================================
   NGDS DIGITAL MARKETING MODULE
   Fetch API + AJAX + Dynamic Services
========================================== */

(() => {
  "use strict";

  const initDigitalMarketing = async () => {

    const grid = document.getElementById("ngdsDigitalMarketingGrid");

    if (!grid) return;

    const allowedIcons = new Set([
      "bi-share",
      "bi-search",
      "bi-bullseye",
      "bi-file-earmark-text",
      "bi-envelope-paper",
      "bi-megaphone"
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
        throw new Error("No digital marketing services found.");
      }

      grid.innerHTML = services.map((service) => {

        const number = escapeHTML(service.number);
        const title = escapeHTML(service.title);
        const description = escapeHTML(service.description);

        const icon = allowedIcons.has(service.icon)
          ? service.icon
          : "bi-megaphone";

        const tags = Array.isArray(service.tags)
          ? service.tags.slice(0, 4)
          : [];

        const tagsHTML = tags.map((tag) => `
          <span>${escapeHTML(tag)}</span>
        `).join("");

        const whatsappMessage =
          `Hello NGDS, I am interested in ${service.title}. Please share more details about this service.`;

        const whatsappURL =
          `https://wa.me/918984240820?text=${encodeURIComponent(whatsappMessage)}`;

        return `
          <div class="col-md-6 col-lg-4" data-aos="fade-up">

            <article class="ngds-dm-service-card">

              <div class="ngds-dm-service-top">

                <span class="ngds-dm-service-icon">
                  <i class="bi ${icon}" aria-hidden="true"></i>
                </span>

                <span class="ngds-dm-service-number">
                  ${number}
                </span>

              </div>

              <h3>${title}</h3>

              <p>${description}</p>

              <div class="ngds-dm-service-tags">
                ${tagsHTML}
              </div>

              <a
                href="${whatsappURL}"
                class="ngds-dm-service-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Enquire about ${title} on WhatsApp"
              >
                Explore Service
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
        "/assets/data/digital-marketing.json",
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

      console.error("NGDS Digital Marketing Error:", error);

      grid.innerHTML = `
        <div class="col-12">
          <div class="ngds-dm-loading">
            <i class="bi bi-exclamation-circle"></i>
            Digital marketing services could not be loaded.
            Please refresh the page or contact NGDS.
          </div>
        </div>
      `;

    }

  };

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initDigitalMarketing
    );
  } else {
    initDigitalMarketing();
  }

})();
