document.addEventListener("DOMContentLoaded", function () {

  // Smooth scrolling for internal links
  document.querySelectorAll('.sd-hero a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        e.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });


  // Service row reveal animation
  const serviceRows = document.querySelectorAll(".sd-service-row");

  const serviceObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("sd-row-visible");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  serviceRows.forEach(row => {
    row.style.opacity = "0";
    row.style.transform = "translateY(22px)";
    row.style.transition = "opacity 0.6s ease, transform 0.6s ease";

    serviceObserver.observe(row);
  });


  // Add visible animation
  const style = document.createElement("style");

  style.textContent = `
    .sd-service-row.sd-row-visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;

  document.head.appendChild(style);


  // Process reveal animation
  const processItems = document.querySelectorAll(".sd-process-item");

  const processObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.2
  });

  processItems.forEach((item, index) => {

    item.style.opacity = "0";
    item.style.transform = "translateY(20px)";
    item.style.transition = `opacity 0.6s ease ${index * 0.12}s,
                            transform 0.6s ease ${index * 0.12}s`;

    processObserver.observe(item);

  });


  // Architecture mouse movement
  const architecture = document.querySelector(".sd-architecture");
  const core = document.querySelector(".sd-core");

  if (architecture && core && window.matchMedia("(hover: hover)").matches) {

    architecture.addEventListener("mousemove", function (e) {

      const rect = architecture.getBoundingClientRect();

      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      core.style.transform = `translate(${x * 9}px, ${y * 9}px)`;

    });

    architecture.addEventListener("mouseleave", function () {
      core.style.transform = "translate(0, 0)";
    });

  }


  // Current year support
  const footerText = document.querySelector(".sd-footer > span");

  if (footerText) {
    footerText.textContent =
      `© ${new Date().getFullYear()} NextGen Digital Solutions`;
  }

});