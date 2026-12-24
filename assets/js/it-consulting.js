document.addEventListener("DOMContentLoaded", function () {

  // Smooth scroll
  document.querySelectorAll('.it-hero a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });


  // Service cards reveal
  const cards = document.querySelectorAll(".it-service-card");

  const cardObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("it-card-visible");
        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.15
  });

  cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(25px)";
    card.style.transition = "opacity .6s ease, transform .6s ease";

    cardObserver.observe(card);

  });


  const animationStyle = document.createElement("style");

  animationStyle.textContent = `
    .it-service-card.it-card-visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;

  document.head.appendChild(animationStyle);


  // Workflow reveal
  const workflowItems = document.querySelectorAll(".it-workflow-item");

  const workflowObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateX(0)";

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.2
  });

  workflowItems.forEach((item, index) => {

    item.style.opacity = "0";
    item.style.transform = "translateX(-20px)";
    item.style.transition =
      `opacity .5s ease ${index * .1}s, transform .5s ease ${index * .1}s`;

    workflowObserver.observe(item);

  });


  // Network visual movement
  const network = document.querySelector(".it-network");
  const core = document.querySelector(".it-network-core");

  if (network && core && window.matchMedia("(hover: hover)").matches) {

    network.addEventListener("mousemove", function (event) {

      const rect = network.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      core.style.transform = `translate(${x * 8}px, ${y * 8}px)`;

    });

    network.addEventListener("mouseleave", function () {
      core.style.transform = "translate(0,0)";
    });

  }


  // Dynamic year
  const footer = document.querySelector(".it-footer > span");

  if (footer) {
    footer.textContent =
      `© ${new Date().getFullYear()} NextGen Digital Solutions`;
  }

});