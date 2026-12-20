
/* =========================================================
   NGDS SEO SERVICES PAGE
   JSON + FETCH + DYNAMIC CONTENT
   ========================================================= */

(() => {
  "use strict";

  const DATA_URL = "../assets/data/seo-services.json";

  const escapeHTML = (value = "") => {
    return String(value).replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };

      return entities[character];
    });
  };

  const isValidIcon = (icon = "") => {
    return /^bi-[a-z0-9-]+$/.test(icon);
  };

  const renderServices = (services) => {
    const grid = document.getElementById("seoServicesGrid");

    if (!grid) return;

    if (!Array.isArray(services) || services.length === 0) {
      grid.innerHTML = `
        <div class="col-12">
          <p class="seo-empty-message">SEO services are currently unavailable.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = services.map((service) => {
      const icon = isValidIcon(service.icon) ? service.icon : "bi-search";

      const tags = Array.isArray(service.tags)
        ? service.tags.map(tag => `
            <span class="seo-service-tag">${escapeHTML(tag)}</span>
          `).join("")
        : "";

      return `
        <div class="col-md-6 col-lg-4" data-aos="fade-up">
          <article class="seo-service-card">

            <div class="seo-service-top">
              <span class="seo-service-number">
                ${escapeHTML(service.number)}
              </span>

              <span class="seo-service-icon">
                <i class="bi ${icon}" aria-hidden="true"></i>
              </span>
            </div>

            <h3>${escapeHTML(service.title)}</h3>

            <p>${escapeHTML(service.description)}</p>

            <div class="seo-service-tags">
              ${tags}
            </div>

            <div class="seo-service-divider"></div>

            <a class="seo-service-link"
              href="#seo-contact"
              aria-label="Enquire about ${escapeHTML(service.title)}">
              Explore Service
              <i class="bi bi-arrow-up-right"></i>
            </a>

          </article>
        </div>
      `;
    }).join("");

    refreshAnimations();
  };

  const renderFAQs = (faqs) => {
    const faqContainer = document.getElementById("seoFaqList");

    if (!faqContainer) return;

    if (!Array.isArray(faqs) || faqs.length === 0) {
      faqContainer.innerHTML = `
        <p class="seo-empty-message">FAQs are currently unavailable.</p>
      `;
      return;
    }

    faqContainer.innerHTML = faqs.map((faq, index) => `
      <details class="seo-faq-item">
        <summary>
          <span class="seo-faq-number">
            ${String(index + 1).padStart(2, "0")}
          </span>

          <span class="seo-faq-question">
            ${escapeHTML(faq.question)}
          </span>

          <span class="seo-faq-toggle">
            <i class="bi bi-plus"></i>
          </span>
        </summary>

        <div class="seo-faq-answer">
          <p>${escapeHTML(faq.answer)}</p>
        </div>
      </details>
    `).join("");
  };

  const refreshAnimations = () => {
    if (typeof AOS !== "undefined") {
      AOS.refreshHard();
    }
  };

  const initSEOPage = async () => {
    const servicesGrid = document.getElementById("seoServicesGrid");
    const faqContainer = document.getElementById("seoFaqList");

    if (!servicesGrid && !faqContainer) return;

    try {
      const response = await fetch(DATA_URL, {
        headers: {
          "Accept": "application/json"
        }
      });

      if (!response.ok) {
        throw new Error(`Unable to load SEO data: ${response.status}`);
      }

      const data = await response.json();

      renderServices(data.services);
      renderFAQs(data.faqs);

    } catch (error) {
      console.error("NGDS SEO Page Error:", error);

      if (servicesGrid) {
        servicesGrid.innerHTML = `
          <div class="col-12">
            <p class="seo-empty-message">
              We could not load the SEO services right now. Please refresh the page.
            </p>
          </div>
        `;
      }

      if (faqContainer) {
        faqContainer.innerHTML = `
          <p class="seo-empty-message">
            FAQs could not be loaded. Please refresh the page.
          </p>
        `;
      }
    }
  };

  const initAOS = () => {
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 750,
        once: true,
        offset: 65,
        easing: "ease-out-cubic"
      });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initAOS();
      initSEOPage();
    }, { once: true });
  } else {
    initAOS();
    initSEOPage();
  }

})();
