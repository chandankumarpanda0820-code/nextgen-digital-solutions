
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("dm-year");
  if (year) year.textContent = new Date().getFullYear();

  const services = document.querySelectorAll(".dm-service");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    services.forEach((item, index) => {
      item.style.transitionDelay = `${index * 45}ms`;
      observer.observe(item);
    });
  }
});
