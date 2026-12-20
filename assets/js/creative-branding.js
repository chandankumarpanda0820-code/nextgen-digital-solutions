
/* =========================================
   NGDS CREATIVE BRANDING MODULE
   Fetch API + Dynamic Rendering + AOS
========================================== */

(() => {
  "use strict";

  const initCreativeBranding = async () => {

    const grid = document.getElementById("ngdsBrandingServicesGrid");

    if (!grid) return;

    const allowedIcons = new Set([
      "bi-bezier2",
      "bi-fingerprint",
      "bi-share",
      "bi-printer",
      "bi-easel",
      "bi-box-seam"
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
        throw new Error("No branding services available.");
      }

      grid.innerHTML = services.map((service) => {

        const number = escapeHTML(service.number);
        const title = escapeHTML(service.title);
        const description = escapeHTML(service.description);
        const icon = allowedIcons.has(service.icon)
          ? service.icon
          : "bi-palette";

        const whatsappText =
          `Hello NGDS, I am interested in ${service.title} service. Please share the details.`;

        const whatsappURL =
          `https://wa.me/918984240820?text=${encodeURIComponent(whatsappText)}`;

        return `
          <div class="col-md-6 col-lg-4" data-aos="fade-up">

            <article class="ngds-branding-service-card">

              <div class="ngds-branding-service-top">

                <span class="ngds-branding-service-icon">
                  <i class="bi ${icon}" aria-hidden="true"></i>
                </span>

                <span class="ngds-branding-service-number">
                  ${number}
                </span>

              </div>

              <h3>${title}</h3>

              <p>${description}</p>

              <a
                href="${whatsappURL}"
                class="ngds-branding-service-link"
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
        "/assets/data/creative-branding.json",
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

      console.error("NGDS Creative Branding:", error);

      grid.innerHTML = `
        <div class="col-12">
          <div class="ngds-branding-loading">
            <i class="bi bi-exclamation-circle"></i>
            Creative services could not be loaded.
            Please refresh the page or contact NGDS.
          </div>
        </div>
      `;

    }

  };

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initCreativeBranding
    );
  } else {
    initCreativeBranding();
  }

})();
