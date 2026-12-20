/* =========================================
   NGDS WEBSITE DEVELOPMENT
========================================= */

(() => {
  "use strict";

  const servicesGrid = document.getElementById("wdServicesGrid");
  const benefitsGrid = document.getElementById("wdBenefitsGrid");
  const industriesGrid = document.getElementById("wdIndustriesGrid");
  const processGrid = document.getElementById("wdProcessGrid");
  const faqList = document.getElementById("wdFaqList");

  const dataPath = "/assets/data/website-development.json";

  const allowedIcons = new Set([
    "bi-building",
    "bi-cart3",
    "bi-mortarboard",
    "bi-person-workspace",
    "bi-newspaper",
    "bi-window-stack",
    "bi-layout-text-window",
    "bi-palette",
    "bi-plug",
    "bi-house-door",
    "bi-heart-pulse",
    "bi-gear-wide-connected",
    "bi-globe2",
    "bi-clock",
    "bi-patch-check",
    "bi-chat-dots",
    "bi-phone",
    "bi-diagram-3",
    "bi-shop",
    "bi-cup-hot",
    "bi-airplane",
    "bi-briefcase",
    "bi-calendar-event",
    "bi-chat-square-text",
    "bi-code-slash",
    "bi-clipboard-check",
    "bi-rocket-takeoff",
    "bi-lightning-charge",
    "bi-shield-check",
    "bi-graph-up-arrow",
    "bi-search",
    "bi-envelope",
    "bi-tools",
    "bi-check-circle",
    "bi-globe",
    "bi-people",
    "bi-headset"
  ]);

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };

      return entities[character];
    });
  }

  function safeIcon(icon) {
    return allowedIcons.has(icon) ? icon : "bi-globe2";
  }

  function addReveal(element, delay = 0) {
    element.classList.add("reveal");

    if (delay > 0) {
      element.classList.add(`reveal-delay-${delay}`);
    }

    return element;
  }

  function revealExistingElements() {
    document
      .querySelectorAll(".ngds-webdev-page .reveal")
      .forEach(element => {
        revealObserver.observe(element);
      });
  }

  /* SCROLL REVEAL
     Elements animate when entering the viewport.
     Animation repeats when the user scrolls away and returns.
  */

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  function renderServices(items) {
    if (!servicesGrid) return;

    servicesGrid.innerHTML = items.map((item, index) => `
      <div class="col-md-6 col-lg-4">
        <article class="wd-service-card reveal">
          <div class="wd-service-top">
            <span class="wd-service-icon">
              <i class="bi ${safeIcon(item.icon)}"></i>
            </span>
            <span class="wd-service-number">
              ${String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3>${escapeHTML(item.title)}</h3>

          <p>${escapeHTML(item.description)}</p>

          <a
            class="wd-service-link"
            href="${escapeHTML(item.whatsappUrl || defaultWhatsApp(item.title))}"
            target="_blank"
            rel="noopener"
          >
            Discuss This Service
            <i class="bi bi-arrow-up-right"></i>
          </a>
        </article>
      </div>
    `).join("");
  }

  function renderBenefits(items) {
    if (!benefitsGrid) return;

    benefitsGrid.innerHTML = items.map(item => `
      <article class="wd-benefit-card reveal">
        <i class="bi ${safeIcon(item.icon)}"></i>
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.description)}</p>
      </article>
    `).join("");
  }

  function renderIndustries(items) {
    if (!industriesGrid) return;

    industriesGrid.innerHTML = items.map(item => `
      <article class="wd-industry-card reveal">
        <span class="wd-industry-icon">
          <i class="bi ${safeIcon(item.icon)}"></i>
        </span>
        <h3>${escapeHTML(item.title)}</h3>
      </article>
    `).join("");
  }

  function renderProcess(items) {
    if (!processGrid) return;

    processGrid.innerHTML = items.map((item, index) => `
      <article class="wd-process-card reveal">
        <span class="wd-process-number">
          ${String(index + 1).padStart(2, "0")}
        </span>

        <i class="bi ${safeIcon(item.icon)}"></i>

        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.description)}</p>
      </article>
    `).join("");
  }

  function renderFAQs(items) {
    if (!faqList) return;

    faqList.innerHTML = items.map((item, index) => `
      <details class="wd-faq-item reveal" ${index === 0 ? "open" : ""}>
        <summary>${escapeHTML(item.question)}</summary>
        <p>${escapeHTML(item.answer)}</p>
      </details>
    `).join("");

    faqList.querySelectorAll("details").forEach(current => {
      current.addEventListener("toggle", () => {
        if (!current.open) return;

        faqList.querySelectorAll("details").forEach(other => {
          if (other !== current) {
            other.open = false;
          }
        });
      });
    });
  }

  function defaultWhatsApp(title) {
    const message = `Hello NGDS, I am interested in ${title}. Please share more details.`;

    return `https://wa.me/918984240820?text=${encodeURIComponent(message)}`;
  }

  function showError(container, message) {
    if (!container) return;

    container.innerHTML = `
      <div class="webdev-error">
        ${escapeHTML(message)}
      </div>
    `;
  }

  async function initWebsiteDevelopment() {
    try {
      const response = await fetch(dataPath, {
        method: "GET",
        headers: {
          "Accept": "application/json"
        }
      });

      if (!response.ok) {
        throw new Error(`Unable to load website data (${response.status}).`);
      }

      const data = await response.json();

      renderServices(data.services || []);
      renderBenefits(data.benefits || []);
      renderIndustries(data.industries || []);
      renderProcess(data.process || []);
      renderFAQs(data.faqs || []);

      revealExistingElements();

    } catch (error) {
      console.error("NGDS Website Development Error:", error);

      const errorMessage =
        "Content could not be loaded. Please check the JSON file path and try again.";

      showError(servicesGrid, errorMessage);
      showError(benefitsGrid, errorMessage);
      showError(industriesGrid, errorMessage);
      showError(processGrid, errorMessage);
      showError(faqList, errorMessage);
    }
  }

  /* Observe static hero and section content */
  revealExistingElements();

  /* Load dynamic page content */
  initWebsiteDevelopment();

})();