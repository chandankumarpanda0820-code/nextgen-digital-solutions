document.addEventListener("DOMContentLoaded", () => {

  // Scroll reveal animation
  const revealElements = document.querySelectorAll(
    ".wd-service-card, .wd-process-item, .wd-section-heading, .wd-intro-strip, .wd-cta"
  );

  revealElements.forEach(element => {
    element.classList.add("wd-reveal");
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("wd-visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

});