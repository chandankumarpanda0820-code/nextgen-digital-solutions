document.addEventListener("DOMContentLoaded", () => {

  // Scroll reveal
  const revealItems = document.querySelectorAll(
    ".wn-service-card, .wn-statement, .wn-services-heading, .wn-cta"
  );

  revealItems.forEach((item, index) => {
    item.classList.add("wn-reveal");
    item.style.transitionDelay = `${(index % 3) * 100}ms`;
  });

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("wn-visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealItems.forEach(item => observer.observe(item));

  // Subtle pointer movement for network nodes
  const scene = document.querySelector(".wn-network-scene");
  const nodes = document.querySelectorAll(".wn-node");

  if (scene && window.matchMedia("(pointer: fine)").matches) {

    scene.addEventListener("mousemove", event => {

      const rect = scene.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      nodes.forEach((node, index) => {
        const factor = (index + 1) * 3;

        node.style.marginLeft = `${x * factor}px`;
        node.style.marginTop = `${y * factor}px`;
      });

    });

    scene.addEventListener("mouseleave", () => {

      nodes.forEach(node => {
        node.style.marginLeft = "0px";
        node.style.marginTop = "0px";
      });

    });

  }

});