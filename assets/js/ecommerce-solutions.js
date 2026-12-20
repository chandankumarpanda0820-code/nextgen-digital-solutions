
/* =========================================
   NGDS E-COMMERCE MODULE
   Fetch API + Dynamic Services
========================================== */

(() => {
  "use strict";

  const initEcommerce = async () => {

    const grid = document.getElementById("ngdsEcommerceServicesGrid");

    if (!grid) return;

    const allowedIcons = new Set([
      "bi-shop",
      "bi-cart-check",
      "bi-credit-card",
      "bi-box-seam",
      "bi-clipboard2-check",
      "bi-speedometer2"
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
        throw new Error("No e-commerce services found.");
      }

      grid.innerHTML = services.map((service) => {

        const number = escapeHTML(service.number);
        const title = escapeHTML(service.title);
        const description = escapeHTML(service.description);

        const icon = allowedIcons.has(service.icon)
          ? service.icon
          : "bi-shop";

        const whatsappMessage =
          `Hello NGDS, I am interested in ${service.title}. Please share more details about this service.`;

        const whatsappURL =
          `https://wa.me/918984240820?text=${encodeURIComponent(whatsappMessage)}`;

        return `
          <div class="col-md-6 col-lg-4" data-aos="fade-up">

            <article class="ngds-eco-service-card">

              <div class="ngds-eco-service-top">

                <span class="ngds-eco-service-icon">
                  <i class="bi ${icon}" aria-hidden="true"></i>
                </span>

                <span class="ngds-eco-service-number">
                  ${number}
                </span>

              </div>

              <h3>${title}</h3>

              <p>${description}</p>

              <a
                href="${whatsappURL}"
                class="ngds-eco-service-link"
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
        "/assets/data/ecommerce-solutions.json",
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

      console.error("NGDS E-Commerce Error:", error);

      grid.innerHTML = `
        <div class="col-12">
          <div class="ngds-eco-loading">
            <i class="bi bi-exclamation-circle"></i>
            E-commerce services could not be loaded.
            Please refresh the page or contact NGDS.
          </div>
        </div>
      `;

    }

  };

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initEcommerce
    );
  } else {
    initEcommerce();
  }

})();
