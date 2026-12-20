/* =========================================
   NGDS WEBSITE MAINTENANCE
========================================= */

(() => {
  "use strict";

  const servicesGrid = document.getElementById("maintenanceServicesGrid");

  const dataPath = "/assets/data/website-maintain.json";

  /* ALLOWED BOOTSTRAP ICONS */

  const allowedIcons = new Set([
    "bi-arrow-repeat",
    "bi-tools",
    "bi-shield-check",
    "bi-speedometer2",
    "bi-database-check",
    "bi-headset"
  ]);

  /* HTML ESCAPE */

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

  /* ICON VALIDATION */

  function safeIcon(icon) {
    return allowedIcons.has(icon) ? icon : "bi-gear";
  }

  /* =========================================
     SCROLL REVEAL
     Repeat animation whenever elements
     enter the viewport.
  ========================================= */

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

  function observeRevealElements(parent = document) {
    parent.querySelectorAll(".reveal").forEach(element => {
      revealObserver.observe(element);
    });
  }

  /* =========================================
     RENDER SERVICES
  ========================================= */

  function renderServices(services) {
    if (!servicesGrid) return;

    if (!Array.isArray(services) || services.length === 0) {
      servicesGrid.innerHTML = `
        <div class="maintenance-error">
          No maintenance services are available right now.
        </div>
      `;
      return;
    }

    servicesGrid.innerHTML = services.map((service, index) => {
      const delay = (index % 5) + 1;

      return `
        <article class="maintenance-service-card reveal reveal-delay-${delay}">

          <div class="maintenance-service-top">

            <span class="maintenance-service-icon">
              <i class="bi ${safeIcon(service.icon)}"></i>
            </span>

            <span class="maintenance-service-number">
              ${escapeHTML(service.number || String(index + 1).padStart(2, "0"))}
            </span>

          </div>

          <h3>${escapeHTML(service.title)}</h3>

          <p>${escapeHTML(service.description)}</p>

          <span class="maintenance-service-category">
            ${escapeHTML(service.category)}
          </span>

        </article>
      `;
    }).join("");

    observeRevealElements(servicesGrid);
  }

  /* =========================================
     LOAD JSON DATA
  ========================================= */

  async function loadMaintenanceServices() {
    if (!servicesGrid) return;

    try {
      const response = await fetch(dataPath, {
        method: "GET",
        headers: {
          "Accept": "application/json"
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();

      renderServices(data.services);

    } catch (error) {
      console.error("NGDS Website Maintenance Error:", error);

      servicesGrid.innerHTML = `
        <div class="maintenance-error">
          Unable to load maintenance services.
          Please check the JSON file path and try again.
        </div>
      `;
    }
  }

  /* =========================================
     INITIALIZE PAGE
  ========================================= */

  function init() {
    observeRevealElements(document);
    loadMaintenanceServices();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();