
document.addEventListener("DOMContentLoaded", function () {

  // AOS animation initialization
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 850,
      once: true,
      offset: 70,
      easing: "ease-out-cubic"
    });
  }

  // Phone mouse interaction
  const heroArt = document.querySelector(".app-hero-art");
  const androidPhone = document.querySelector(".phone-android");
  const iosPhone = document.querySelector(".phone-ios");

  const desktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (heroArt && androidPhone && iosPhone && desktopPointer.matches) {

    heroArt.addEventListener("mousemove", function (event) {

      const rect = heroArt.getBoundingClientRect();

      const mouseX = (event.clientX - rect.left) / rect.width - 0.5;
      const mouseY = (event.clientY - rect.top) / rect.height - 0.5;

      androidPhone.style.translate =
        `${mouseX * 12}px ${mouseY * 10}px`;

      iosPhone.style.translate =
        `${mouseX * -12}px ${mouseY * -10}px`;

    });

    heroArt.addEventListener("mouseleave", function () {

      androidPhone.style.translate = "0 0";
      iosPhone.style.translate = "0 0";

    });

  }

  // Service card reveal animation fallback
  const cards = document.querySelectorAll(".app-service-card");

  if ("IntersectionObserver" in window) {

    const cardObserver = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("app-card-visible");
          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12
    });

    cards.forEach(card => {
      cardObserver.observe(card);
    });

  } else {

    cards.forEach(card => {
      card.classList.add("app-card-visible");
    });

  }

});
