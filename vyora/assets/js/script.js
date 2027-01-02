
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  const header = document.getElementById("vyoraHeader");
  const toggle = document.getElementById("vyoraMenuToggle");
  const menu = document.getElementById("vyoraNavMenu");

  const links = document.querySelectorAll(".vyora-nav-link");
  const sections = document.querySelectorAll(".nav-test-section");

  // MOBILE MENU

  function closeMenu() {
    menu.classList.remove("open");
    toggle.classList.remove("active");

    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
  }

  toggle.addEventListener("click", () => {

    const isOpen = menu.classList.toggle("open");

    toggle.classList.toggle("active", isOpen);

    toggle.setAttribute("aria-expanded", String(isOpen));

    toggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

  });

  // CLOSE AFTER CLICK

  links.forEach(link => {

    link.addEventListener("click", () => {
      closeMenu();
    });

  });

  // CLOSE ON OUTSIDE CLICK

  document.addEventListener("click", event => {

    if (
      !menu.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      closeMenu();
    }

  });

  // CLOSE ON ESCAPE

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeMenu();
      toggle.focus();
    }

  });

  // HEADER SCROLL EFFECT

  function handleScroll() {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }

  window.addEventListener("scroll", handleScroll, {
    passive: true
  });

  handleScroll();

  // ACTIVE NAV LINK

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          links.forEach(link => {

            link.classList.toggle(
              "active",
              link.getAttribute("href") ===
              "#" + entry.target.id
            );

          });

        }

      });

    }, {
      rootMargin: "-25% 0px -60% 0px"
    });

    sections.forEach(section => {
      observer.observe(section);
    });

  }

});


document.addEventListener("DOMContentLoaded", () => {

  const elements = document.querySelectorAll(".about-reveal");

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {
        entry.target.classList.add("about-visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.15
  });

  elements.forEach((element) => {
    observer.observe(element);
  });

});

document.addEventListener("DOMContentLoaded", () => {

  const programmeElements =
    document.querySelectorAll(".programme-reveal");

  const programmeObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          entry.target.classList.add("programme-visible");
          observer.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0.12
    }
  );

  programmeElements.forEach((element) => {
    programmeObserver.observe(element);
  });

});


document.addEventListener("DOMContentLoaded", () => {

  const elements = document.querySelectorAll(".assess-reveal");

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {
        entry.target.classList.add("assess-visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  elements.forEach((element) => {
    observer.observe(element);
  });

});


/* VYORA LEARNING EXPERIENCE REVEAL */

document.addEventListener("DOMContentLoaded", () => {

  const elements = document.querySelectorAll(".experience-reveal");

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {
        entry.target.classList.add("experience-visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  elements.forEach((element) => {
    observer.observe(element);
  });

});



document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("vyoraAdmissionForm");
  const programme = document.getElementById("programme");
  const course = document.getElementById("course");

  const courseOptions = {

    "School Education": [
      "Class 6",
      "Class 7",
      "Class 8",
      "Class 9",
      "Class 10"
    ],

    "Higher Secondary": [
      "+2 Science",
      "+2 Arts",
      "+2 Commerce"
    ],

    "Competitive Exams": [
      "NEET",
      "JEE",
      "SSC",
      "Railway"
    ],

    "Computer, IT & Professional Skills": [
      "MERN Stack Development",
      "Data Analytics",
      "C and C++ Programming",
      "Python Programming",
      "Java Programming",
      "Data Structures & Algorithms (DSA)",
      "DCA",
      "PGDCA",
      "Tally Prime & GST",
      "Digital Marketing",
      "Video Editing"
    ]

  };


  // UPDATE COURSE OPTIONS

  programme.addEventListener("change", () => {

    const selectedProgramme = programme.value;

    course.innerHTML = "";

    if (!selectedProgramme || !courseOptions[selectedProgramme]) {

      course.disabled = true;

      course.add(new Option(
        "Select programme first",
        ""
      ));

      return;
    }

    course.disabled = false;

    course.add(new Option(
      "Choose your class / course",
      ""
    ));

    courseOptions[selectedProgramme].forEach(item => {
      course.add(new Option(item, item));
    });

  });


  // WHATSAPP FORM SUBMISSION

  form.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    const name = document.getElementById("studentName").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const selectedProgramme = programme.value;
    const selectedCourse = course.value;
    const message = document.getElementById("studentMessage").value.trim();

    const whatsappMessage =
      `Hello VYORA Learning Hub!

I would like to enquire about admission.

*Student Details*
Name: ${name}
Mobile Number: ${phone}
Email: ${email || "Not provided"}

*Programme Details*
Programme: ${selectedProgramme}
Class / Course: ${selectedCourse}

*Additional Message*
${message || "No additional message"}

Please share the admission details and next steps.

Thank you!
`;

    const whatsappURL =
      "https://wa.me/918984240820?text=" +
      encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

  });

});



document.addEventListener("DOMContentLoaded", () => {

  const elements = document.querySelectorAll(".contact-reveal");

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("contact-visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  elements.forEach(element => {
    observer.observe(element);
  });

});


document.addEventListener("DOMContentLoaded", () => {

    const yearElement = document.getElementById("vyoraCopyrightYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});