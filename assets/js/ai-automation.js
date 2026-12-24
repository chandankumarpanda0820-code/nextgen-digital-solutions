document.addEventListener("DOMContentLoaded", function () {

  // Smooth scrolling
  document.querySelectorAll('.ai-hero a[href^="#"]').forEach(link => {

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


  // Service card reveal
  const cards = document.querySelectorAll(".ai-service-card");

  const cardObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("ai-visible");
        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.15
  });

  cards.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(25px)";
    card.style.transition =
      `opacity .6s ease ${index * .12}s, transform .6s ease ${index * .12}s`;

    cardObserver.observe(card);

  });


  const cardStyle = document.createElement("style");

  cardStyle.textContent = `
    .ai-service-card.ai-visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;

  document.head.appendChild(cardStyle);


  // Process step reveal
  const steps = document.querySelectorAll(".ai-step");

  const stepObserver = new IntersectionObserver((entries, observer) => {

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

  steps.forEach((step, index) => {

    step.style.opacity = "0";
    step.style.transform = "translateY(20px)";
    step.style.transition =
      `opacity .6s ease ${index * .1}s, transform .6s ease ${index * .1}s`;

    stepObserver.observe(step);

  });


  // AI visual pointer interaction
  const visual = document.querySelector(".ai-visual");
  const core = document.querySelector(".ai-core");

  if (visual && core && window.matchMedia("(hover: hover)").matches) {

    visual.addEventListener("mousemove", function (event) {

      const rect = visual.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      core.style.transform = `translate(${x * 8}px, ${y * 8}px)`;

    });

    visual.addEventListener("mouseleave", function () {
      core.style.transform = "translate(0,0)";
    });

  }


  // Dynamic footer year
  const footer = document.querySelector(".ai-footer > span");

  if (footer) {
    footer.textContent =
      `© ${new Date().getFullYear()} NextGen Digital Solutions`;
  }

});