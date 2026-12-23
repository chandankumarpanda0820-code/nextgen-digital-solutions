document.addEventListener("DOMContentLoaded", () => {

  const elements = document.querySelectorAll(
    ".ec-service-row, .ec-statement, .ec-cta, .ec-services-header"
  );

  elements.forEach(element => {
    element.classList.add("ec-reveal");
  });

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("ec-visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  elements.forEach(element => observer.observe(element));

});