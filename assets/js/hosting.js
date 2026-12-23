document.addEventListener("DOMContentLoaded", () => {

  // Scroll reveal animation
  const revealItems = document.querySelectorAll(
    ".hd-service-card, .hd-intro, .hd-services-heading, .hd-banner"
  );

  revealItems.forEach((item, index) => {
    item.classList.add("hd-reveal");
    item.style.transitionDelay = `${(index % 3) * 100}ms`;
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("hd-visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealItems.forEach(item => {
    revealObserver.observe(item);
  });

});