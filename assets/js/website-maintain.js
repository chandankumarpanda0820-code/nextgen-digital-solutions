
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("wm-year");
  if (year) year.textContent = new Date().getFullYear();

  const cards = document.querySelectorAll(".wm-service");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    cards.forEach((card, index) => {
      card.style.transitionDelay = `${index * 50}ms`;
      observer.observe(card);
    });
  }
});
