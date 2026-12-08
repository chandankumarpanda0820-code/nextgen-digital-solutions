
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("ngdsContactForm");

  if (!contactForm) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("ngdsName").value.trim();
    const phone = document.getElementById("ngdsPhone").value.trim();
    const email = document.getElementById("ngdsEmail").value.trim();
    const service = document.getElementById("ngdsService").value;
    const budget = document.getElementById("ngdsBudget").value || "Not specified";
    const message = document.getElementById("ngdsMessage").value.trim();

    if (!contactForm.reportValidity()) return;

    const whatsappNumber = "918984240820";

    const whatsappMessage = `
Hello NextGen Digital Solutions!

I would like to enquire about your services.

*Name:* ${name}
*Phone:* ${phone}
*Email:* ${email || "Not provided"}
*Required Service:* ${service}
*Estimated Budget:* ${budget}

*Project Details:*
${message}

I look forward to hearing from you.

Thank you!
    `.trim();

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
});
