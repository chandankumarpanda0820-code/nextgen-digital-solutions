/* =========================================
   NGDS WIFI & CONNECTIVITY
========================================= */

(() => {
  "use strict";

  const servicesGrid = document.getElementById("wifiServicesGrid");
  const processGrid = document.getElementById("wifiProcessGrid");
  const routerFeaturesGrid = document.getElementById("wifiRouterFeatures");

  const dataPath = "/assets/data/wifi-connectivity.json";

  /* ALLOWED BOOTSTRAP ICONS */

  const allowedIcons = new Set([
    "bi-wifi",
    "bi-router",
    "bi-router-fill",
    "bi-house-wifi",
    "bi-broadcast",
    "bi-buildings",
    "bi-tools",
    "bi-diagram-3",
    "bi-speedometer2",
    "bi-laptop",
    "bi-phone",
    "bi-tv",
    "bi-geo-alt",
    "bi-search",
    "bi-check-circle",
    "bi-gear",
    "bi-shield-check",
    "bi-plug",
    "bi-hdd-network",
    "bi-arrow-repeat",
    "bi-headset",
    "bi-globe2",
    "bi-wrench-adjustable",
    "bi-key",
    "bi-person-check",
    "bi-check-lg"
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
    return allowedIcons.has(icon) ? icon : "bi-wifi";
  }

  /* =========================================
     SCROLL REVEAL
     Animation repeats when elements re-enter
     the viewport.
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

  function renderServices(items) {
    if (!servicesGrid) return;

    if (!Array.isArray(items) || items.length === 0) {
      servicesGrid.innerHTML = `
        <div class="wifi-error">
          No connectivity services are available right now.
        </div>
      `;
      return;
    }

    servicesGrid.innerHTML = items.map((item, index) => {
      const delay = (index % 5) + 1;

      return `
        <article class="wifi-service-card reveal reveal-delay-${delay}">

          <div class="wifi-service-top">

            <span class="wifi-service-icon">
              <i class="bi ${safeIcon(item.icon)}"></i>
            </span>

            <span class="wifi-service-number">
              ${escapeHTML(item.number || String(index + 1).padStart(2, "0"))}
            </span>

          </div>

          <h3>${escapeHTML(item.title)}</h3>

          <p>${escapeHTML(item.description)}</p>

          <a
            href="${escapeHTML(item.link || "#wifi-contact")}"
            class="wifi-service-link"
          >
            Know More
            <i class="bi bi-arrow-up-right"></i>
          </a>

        </article>
      `;
    }).join("");

    observeRevealElements(servicesGrid);
  }

  /* =========================================
     RENDER PROCESS
  ========================================= */

  function renderProcess(items) {
    if (!processGrid) return;

    if (!Array.isArray(items) || items.length === 0) {
      processGrid.innerHTML = `
        <div class="wifi-error">
          Process information is currently unavailable.
        </div>
      `;
      return;
    }

    processGrid.innerHTML = items.map((item, index) => {
      const delay = (index % 4) + 1;

      return `
        <article class="wifi-process-card reveal reveal-delay-${delay}">

          <span class="wifi-process-number">
            ${escapeHTML(item.number || String(index + 1).padStart(2, "0"))}
          </span>

          <span class="wifi-process-icon">
            <i class="bi ${safeIcon(item.icon)}"></i>
          </span>

          <h3>${escapeHTML(item.title)}</h3>

          <p>${escapeHTML(item.description)}</p>

        </article>
      `;
    }).join("");

    observeRevealElements(processGrid);
  }

  /* =========================================
     RENDER ROUTER FEATURES
  ========================================= */

  function renderRouterFeatures(items) {
    if (!routerFeaturesGrid) return;

    if (!Array.isArray(items) || items.length === 0) {
      routerFeaturesGrid.innerHTML = `
        <div class="wifi-error">
          Router setup information is currently unavailable.
        </div>
      `;
      return;
    }

    routerFeaturesGrid.innerHTML = items.map((item, index) => {
      const delay = (index % 4) + 1;

      return `
        <article class="wifi-router-feature reveal reveal-delay-${delay}">

          <i class="bi ${safeIcon(item.icon)}"></i>

          <h3>${escapeHTML(item.title)}</h3>

          <p>${escapeHTML(item.description)}</p>

        </article>
      `;
    }).join("");

    observeRevealElements(routerFeaturesGrid);
  }

  /* =========================================
     LOAD JSON
  ========================================= */

  async function loadWifiContent() {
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

      renderServices(data.services || []);
      renderProcess(data.process || []);
      renderRouterFeatures(data.routerFeatures || []);

    } catch (error) {
      console.error("NGDS WiFi Connectivity Error:", error);

      const errorMessage = `
        <div class="wifi-error">
          Unable to load content. Please check the JSON file path.
        </div>
      `;

      if (servicesGrid) servicesGrid.innerHTML = errorMessage;
      if (processGrid) processGrid.innerHTML = errorMessage;
      if (routerFeaturesGrid) routerFeaturesGrid.innerHTML = errorMessage;
    }
  }

  /* =========================================
     INITIALIZE
  ========================================= */

  function init() {
    observeRevealElements(document);
    loadWifiContent();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();