
document.addEventListener("DOMContentLoaded", function () {

  // AOS initialisation
  if (typeof AOS !== "undefined") {

    AOS.init({
      duration: 850,
      once: true,
      offset: 65,
      easing: "ease-out-cubic"
    });

  }

  // Dashboard chart animation
  const chartBars = document.querySelectorAll(".chart-bars i");

  if ("IntersectionObserver" in window) {

    const chartObserver = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("chart-animated");
          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.3
    });

    chartBars.forEach(bar => {
      chartObserver.observe(bar);
    });

  }

  // Service row reveal
  const serviceItems = document.querySelectorAll(".bms-service-item");

  if ("IntersectionObserver" in window) {

    const serviceObserver = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("bms-visible");
          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    serviceItems.forEach(item => {
      serviceObserver.observe(item);
    });

  } else {

    serviceItems.forEach(item => {
      item.classList.add("bms-visible");
    });

  }

  // Dashboard pointer movement
  const dashboard = document.querySelector(".bms-hero-visual");
  const floatingTag = document.querySelector(".dashboard-floating-tag");

  if (
    dashboard &&
    floatingTag &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {

    dashboard.addEventListener("mousemove", function (event) {

      const rect = dashboard.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      floatingTag.style.translate =
        `${x * 10}px ${y * 10}px`;

    });

    dashboard.addEventListener("mouseleave", function () {
      floatingTag.style.translate = "0 0";
    });

  }

});
